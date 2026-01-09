# Legal Editor

A paginated, print-accurate legal document editor built with Next.js + TipTap.

## Features

- **US Letter pages**
  - 8.5 × 11 inches
  - 1-inch margins
  - Grey canvas background with centered white pages, border and shadow
- **Single real editor**
  - Content is edited directly on the page
  - No hidden “mirror” editors or invisible render layers
- **Live pagination**
  - Pagination is driven by DOM measurement and moves overflowing blocks to the next page
  - Print uses `page-break-before` / `break-before: page`
- **Toolbar formatting**
  - Bold
  - Italic
  - Bullet List
  - H1 / H2
- **Legal typography**
  - Georgia / Times New Roman
- **Export to PDF**
  - Client-side export via `html2pdf.js`

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS v4 (`@import "tailwindcss";` entry)
- TipTap (ProseMirror)
- `html2pdf.js` for PDF export

## Getting Started

### Prerequisites

- Node.js 18+ recommended

### Install

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Open:

- `http://localhost:3000/` (home)
- `http://localhost:3000/editor` (legal editor)

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Usage

### Editing

- Click into the page and start typing.
- The initial “Start typing…” text is a **placeholder**, not real content.

### Formatting

- Select text and press **Bold**/**Italic**.
- Use **• List** to toggle bullet lists.
- Use **H1**/**H2** to toggle headings.

### Export to PDF

- Click **Export PDF** in the toolbar.
- The exported PDF is Letter-sized and based on the rendered page DOM.

## Print / Preview

- Browser print preview should match the on-screen page layout.
- Print styles set page size to **Letter**.

## Troubleshooting

### Tailwind styles not showing

This project uses Tailwind CSS v4.

- Ensure `app/globals.css` begins with:

```css
@import "tailwindcss";
```

### Formatting buttons not applying

If Bold/Italic/List appear to not apply:

- Select text first.
- Restart the dev server and hard-refresh the browser.

## License

Private project.
