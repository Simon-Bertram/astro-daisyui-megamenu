# Astro daisyUI megamenu

Reference implementation of a daisyUI 5 megamenu for the Tredyffrin Easttown Historical Society site. This repo is a standalone Astro demo. Import behavior and markup into `te-history`; keep this repository as the source of truth.

Stack: Astro 7, Tailwind CSS 4 (`@tailwindcss/vite`), daisyUI 5.

Import contract for `te-history`: [IMPORT.md](IMPORT.md).

## Commands

Run from the project root:

| Command             | Action                                          |
| :------------------ | :---------------------------------------------- |
| `npm install`       | Installs dependencies                           |
| `npm run dev`       | Starts the local dev server at `localhost:4321` |
| `npm run build`     | Builds the site to `./dist/`                    |
| `npm run preview`   | Previews the production build                   |
| `npm run check`     | Lint and format check with Ultracite            |
| `npm run typecheck` | Type-checks `.astro` and `.ts` files            |

## Megamenu files

- `src/components/nav.astro` — navbar and megamenu shell
- `src/components/nav/` — `nav-section.astro`, `nav-list.astro`, `nav-columns.astro`, `nav-mobile.astro`
- `src/data/navigation.ts` — demo information architecture
- `src/styles/global.css` — Tailwind and daisyUI setup
