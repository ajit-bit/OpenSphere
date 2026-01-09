import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'   // ← this line

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    // ... any other paths
  ],
  theme: {
    extend: {},
  },
  plugins: [
    typography,   // ← use the imported variable here (no require)
  ],
} satisfies Config