'use client';

import { Node } from '@tiptap/core';

export const Page = Node.create({
  name: 'page',

  group: 'block',

  content: 'block+',

  defining: true,
  isolating: true,

  parseHTML() {
    return [
      {
        tag: 'div[data-legal-page]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', { ...HTMLAttributes, 'data-legal-page': '' }, 0];
  },

  addNodeView() {
    return () => {
      const dom = document.createElement('div');
      dom.setAttribute('data-legal-page', '');
      dom.className = 'legal-page';

      const contentDOM = document.createElement('div');
      contentDOM.className = 'legal-page-content';
      dom.appendChild(contentDOM);

      return {
        dom,
        contentDOM,
      };
    };
  },
});
