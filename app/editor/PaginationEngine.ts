import type { Editor } from '@tiptap/react';
import type { Node as PMNode } from '@tiptap/pm/model';

type PageInfo = {
  pos: number;
  node: PMNode;
};

function getPages(editor: Editor): PageInfo[] {
  const pages: PageInfo[] = [];

  editor.state.doc.descendants((node, pos) => {
    if (node.type.name === 'page') {
      pages.push({ pos, node });
      return false;
    }
    return true;
  });

  return pages;
}

function ensureAtLeastOnePage(editor: Editor): void {
  const hasPage = getPages(editor).length > 0;
  if (hasPage) return;

  const { schema } = editor.state;
  const page = schema.nodes.page;
  const paragraph = schema.nodes.paragraph;
  if (!page || !paragraph) return;

  const tr = editor.state.tr;
  tr.insert(0, page.create(null, paragraph.create()));
  editor.view.dispatch(tr);
}

function createEmptyPage(editor: Editor): PMNode | null {
  const { schema } = editor.state;
  const page = schema.nodes.page;
  const paragraph = schema.nodes.paragraph;
  if (!page || !paragraph) return null;
  return page.create(null, paragraph.create());
}

function getPageContentDom(editor: Editor, pagePos: number): HTMLElement | null {
  const dom = editor.view.nodeDOM(pagePos) as HTMLElement | null;
  if (!dom) return null;
  return dom.querySelector('.legal-page-content') as HTMLElement | null;
}

function getLastChildAbsPos(page: PMNode, pagePos: number): { from: number; to: number; node: PMNode } | null {
  let last: { from: number; to: number; node: PMNode } | null = null;
  const base = pagePos + 1;

  page.forEach((child, offset) => {
    const from = base + offset;
    const to = from + child.nodeSize;
    last = { from, to, node: child };
  });

  return last;
}

function getFirstChildAbsPos(page: PMNode, pagePos: number): { from: number; to: number; node: PMNode } | null {
  if (page.childCount === 0) return null;
  const child = page.child(0);
  const from = pagePos + 1;
  const to = from + child.nodeSize;
  return { from, to, node: child };
}

export function paginate(editor: Editor): void {
  if (!editor.isEditable) return;
  ensureAtLeastOnePage(editor);

  const maxPasses = 50;

  for (let pass = 0; pass < maxPasses; pass++) {
    const pages = getPages(editor);
    if (pages.length === 0) return;

    let didChange = false;

    for (let i = 0; i < pages.length; i++) {
      const { pos: pagePos, node: pageNode } = pages[i];
      const contentDom = getPageContentDom(editor, pagePos);
      if (!contentDom) continue;

      const overflows = contentDom.scrollHeight > contentDom.clientHeight + 1;
      if (!overflows) continue;

      const lastChild = getLastChildAbsPos(pageNode, pagePos);
      if (!lastChild) continue;

      const next = pages[i + 1];
      const tr = editor.state.tr;

      let nextPagePos: number;
      if (!next) {
        const newPage = createEmptyPage(editor);
        if (!newPage) return;
        const endPos = editor.state.doc.content.size;
        tr.insert(endPos, newPage);
        nextPagePos = endPos;
      } else {
        nextPagePos = next.pos;
      }

      tr.delete(lastChild.from, lastChild.to);
      const mappedNextPagePos = tr.mapping.map(nextPagePos);
      tr.insert(mappedNextPagePos + 1, lastChild.node);

      editor.view.dispatch(tr);
      didChange = true;
      break;
    }

    if (didChange) continue;

    const pages2 = getPages(editor);
    for (let i = 0; i < pages2.length - 1; i++) {
      const curr = pages2[i];
      const next = pages2[i + 1];

      const currDom = getPageContentDom(editor, curr.pos);
      if (!currDom) continue;

      if (currDom.scrollHeight > currDom.clientHeight + 1) continue;

      const firstOfNext = getFirstChildAbsPos(next.node, next.pos);
      if (!firstOfNext) continue;

      const firstDom = editor.view.nodeDOM(firstOfNext.from) as HTMLElement | null;
      const firstHeight = firstDom?.getBoundingClientRect().height ?? 0;
      if (firstHeight <= 0) continue;

      const remaining = currDom.clientHeight - currDom.scrollHeight;
      if (firstHeight > remaining - 4) continue;

      const tr = editor.state.tr;
      tr.delete(firstOfNext.from, firstOfNext.to);
      const mappedCurrEnd = tr.mapping.map(curr.pos + curr.node.nodeSize - 1);
      tr.insert(mappedCurrEnd, firstOfNext.node);
      editor.view.dispatch(tr);

      didChange = true;
      break;
    }

    if (!didChange) return;
  }
}