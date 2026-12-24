# AGENTS.md

Guidance for AI agents working in this repository.

## Project overview

A website for the Tredyffrin Easttown Historical Society, built with Astro 7, Tailwind CSS 4 (`@tailwindcss/vite`) and daisyUI 5. The main feature is a daisyUI megamenu.

Key paths:

- `src/components/Nav.astro`: navbar and megamenu shell
- `src/components/nav/`: `nav-list.astro`, `nav-section.astro`, `nav-columns.astro`
- `src/data/navigation.ts`: navigation data
- `src/styles/global.css`: Tailwind and daisyUI setup
- `src/content.config.ts`: content collections

## MCP servers

Use these two MCP servers instead of relying on training data, which can be out of date.

There is no separate daisyUI MCP server. daisyUI docs come through Context7.

### Context7

Tools: `resolve-library-id`, then `query-docs`.

Use it for:

- daisyUI 5 component classes, themes and config
- Tailwind CSS 4 syntax
- any other library API, option, default or version-specific behavior

How to use it:

- Call it before writing any daisyUI markup.
- daisyUI library ID: `/saadeghi/daisyui`. Alternates: `/websites/daisyui` and `/llmstxt/daisyui_llms_txt`.
- Pass `version: "5"` for daisyUI and `"4"` for Tailwind CSS.
- Keep each query to one concept, make at most 3 calls per question, and never put secrets in queries.
- You can skip `resolve-library-id` when you already have the library ID.

### Astro docs

Tool: `search_astro_docs`.

Use it for Astro 7 APIs: components, routing, layouts, content collections, config and integrations. Prefer it over Context7 for Astro questions.

### When not to call them

- Edits that only use APIs already present in the code.
- General HTML, CSS or JavaScript concepts.
- Docs the user pasted into the conversation.

### If a server is unavailable

If a server errors, needs auth, or returns no match, continue from the existing code and say which docs you did not check. Do not guess daisyUI class names.

## daisyUI rules

- Use only current daisyUI 5 class names or Tailwind CSS utilities. Check Context7 if unsure.
- Use Tailwind utilities only where daisyUI classes can't do the job (for example `btn px-10`).
- Use a `!` override (for example `btn bg-red-500!`) only as a last resort.
- Add responsive prefixes when using `flex` or `grid` for layout.
- Use semantic colors (`bg-primary`, `border-base-300`, `text-base-content`) instead of fixed palette colors.
- Don't write custom CSS when a daisyUI or Tailwind class works.
- If the user doesn't ask for a variant or color, use the default (`btn`, not `btn btn-primary`).

## Conventions

- Use semantic HTML and meet WCAG 2.2 AA.
- Ultracite (Oxlint + Oxfmt) decides formatting. Don't override it.
- Run `pnpm check` and `pnpm typecheck` before committing, and report failures instead of bypassing hooks.
- For UI changes, verify the affected routes at `localhost:4321`. Check console errors and keyboard focus, and say what was checked.
