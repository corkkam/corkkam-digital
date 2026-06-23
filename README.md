# Corkkam Digital website

Independent Next.js 16 (App Router) + React + TypeScript site for Corkkam Digital, using Bun.

## Run locally

```bash
bun install
bun run dev
```

The dev server runs at http://localhost:3000.

## Build for deployment

```bash
bun run build
bun run start
```

## Project layout
- `app/layout.tsx` — root layout and page metadata.
- `app/page.tsx` — entry route rendering the site.
- `app/globals.css` — global styles.
- `src/App.tsx` — the page UI (client component).

## Before launch
- Connect the form submission inside `ContactForm` in `src/App.tsx` to your preferred provider.
- Confirm the public contact email in the footer.
- Replace any access-status wording as products move from beta to launch.

The project does not depend on files outside this folder and can be moved or deployed independently.
