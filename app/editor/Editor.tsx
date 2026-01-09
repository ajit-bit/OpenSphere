'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect, useRef } from 'react';
import { paginate } from './PaginationEngine';
import { LegalDocument } from './LegalDocument';
import { Page } from './PageExtension';
import { Placeholder } from './PlaceholderExtension';
import Toolbar from './Toolbar';

export default function Editor() {
  const isPaginatingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const editor = useEditor({
    extensions: [
      LegalDocument,
      StarterKit.configure({
        document: false,
      }),
      Page,
      Placeholder,
    ],
    content: {
      type: 'doc',
      content: [
        {
          type: 'page',
          content: [{ type: 'paragraph' }],
        },
      ],
    },
    editorProps: {
      attributes: {
        class: 'legal-editor outline-none',
      },
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (!editor) return;

    const schedulePaginate = () => {
      if (isPaginatingRef.current) return;
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

      rafRef.current = window.requestAnimationFrame(() => {
        isPaginatingRef.current = true;
        try {
          paginate(editor);
        } finally {
          isPaginatingRef.current = false;
        }
      });
    };

    schedulePaginate();
    editor.on('update', schedulePaginate);
    editor.on('transaction', schedulePaginate);

    return () => {
      editor.off('update', schedulePaginate);
      editor.off('transaction', schedulePaginate);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [editor]);

  return (
    <div className="min-h-screen bg-gray-100 pt-20 pb-20">
      <Toolbar editor={editor} />

      <div id="legal-editor-canvas" className="flex flex-col items-center px-4">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}