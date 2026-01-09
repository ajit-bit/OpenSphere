'use client';

import { Extension } from '@tiptap/core';
import { Plugin } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';

function isDocEmpty(editor: any): boolean {
  const doc = editor.state.doc;

  if (doc.childCount !== 1) return false;
  const page = doc.child(0);
  if (page.type.name !== 'page') return false;
  if (page.childCount !== 1) return false;
  const first = page.child(0);
  if (first.type.name !== 'paragraph') return false;

  return first.content.size === 0;
}

export const Placeholder = Extension.create<{ text: string }>({
  name: 'legalPlaceholder',

  addOptions() {
    return {
      text: 'Start typing your legal document here...',
    };
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        props: {
          decorations: (state) => {
            const editor = this.editor;
            if (!editor) return null;
            if (!editor.isEditable) return null;

            if (!isDocEmpty(editor)) {
              return DecorationSet.empty;
            }

            const deco = Decoration.widget(1, () => {
              const span = document.createElement('span');
              span.className = 'legal-placeholder';
              span.textContent = this.options.text;
              return span;
            });

            return DecorationSet.create(state.doc, [deco]);
          },
        },
      }),
    ];
  },
});
