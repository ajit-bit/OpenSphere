'use client';
import { Editor } from '@tiptap/react';

interface ToolbarProps {
  editor: Editor | null;
}

export default function Toolbar({ editor }: ToolbarProps) {
  if (!editor) return null;

  const exportToPdf = async () => {
    const canvas = document.getElementById('legal-editor-canvas');
    if (!canvas) return;

    const pages = canvas.querySelectorAll('div[data-legal-page]');
    if (pages.length === 0) return;

    const wrapper = document.createElement('div');
    wrapper.style.background = '#ffffff';

    pages.forEach((p) => {
      wrapper.appendChild(p.cloneNode(true));
    });

    wrapper.style.position = 'fixed';
    wrapper.style.left = '-100000px';
    wrapper.style.top = '0';
    document.body.appendChild(wrapper);

    try {
      const mod = await import('html2pdf.js');
      const html2pdf = (mod as unknown as { default: any }).default;

      await html2pdf()
        .set({
          filename: 'document.pdf',
          margin: 0,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
          pagebreak: { mode: ['css', 'legacy'] },
        })
        .from(wrapper)
        .save();
    } finally {
      document.body.removeChild(wrapper);
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-white border-b shadow-sm p-2.5 flex gap-2 z-50 items-center justify-center">
      <button
        onMouseDown={(e) => {
          e.preventDefault();
          editor.chain().focus().toggleBold().run();
        }}
        className="px-3 py-1 rounded hover:bg-gray-100 font-medium"
      >
        Bold
      </button>
      <button
        onMouseDown={(e) => {
          e.preventDefault();
          editor.chain().focus().toggleItalic().run();
        }}
        className="px-3 py-1 rounded hover:bg-gray-100 font-medium"
      >
        Italic
      </button>
      <button
        onMouseDown={(e) => {
          e.preventDefault();
          editor.chain().focus().toggleBulletList().run();
        }}
        className="px-3 py-1 rounded hover:bg-gray-100 font-medium"
      >
        • List
      </button>
      <button
        onMouseDown={(e) => {
          e.preventDefault();
          editor.chain().focus().toggleHeading({ level: 1 }).run();
        }}
        className="px-3 py-1 rounded hover:bg-gray-100 font-medium"
      >
        H1
      </button>
      <button
        onMouseDown={(e) => {
          e.preventDefault();
          editor.chain().focus().toggleHeading({ level: 2 }).run();
        }}
        className="px-3 py-1 rounded hover:bg-gray-100 font-medium"
      >
        H2
      </button>
      <button
        onMouseDown={(e) => e.preventDefault()}
        onClick={exportToPdf}
        className="px-3 py-1 rounded hover:bg-gray-100 font-medium"
      >
        Export PDF
      </button>
    </div>
  );
}