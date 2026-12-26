# [AGENTS.md](http://AGENTS.md)

Guidance for AI agents working in this repository.

## Project overview

Reference implementation of a daisyUI megamenu for the Tredyffrin Easttown Historical Society site (`te-history`). This is a standalone Astro 7 demo with Tailwind CSS 4 (`@tailwindcss/vite`) and daisyUI 5.

Keep this repo runnable as the source of truth. `te-history` imports behavior and markup from here. The import contract lives in [`IMPORT.md`](IMPORT.md). Agents working in this repo maintain the demo and that contract. Agents importing into `te-history` follow `IMPORT.md` and leave this repository’s git history unmerged.

Key paths:

- `src/components/nav.astro`: navbar and megamenu shell
- `src/components/nav/`: `nav-list.astro`, `nav-section.astro`, `nav-columns.astro`, `nav-mobile.astro`
- `src/data/navigation.ts`: demo navigation data and IA shape
- `src/styles/global.css`: Tailwind and daisyUI setup
- `IMPORT.md`: te-history import contract
- `src/content.config.ts`: leftover portfolio content collections; not part of the megamenu

Do not extract an npm package unless asked. Leave leftover portfolio files in place unless they block the docs or the demo.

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
- Use npm. `package-lock.json` is the only lockfile. Scripts: `npm run dev`, `npm run build`, `npm run check` (Ultracite), `npm run typecheck` (`astro check`).
- Run `npm run check` and `npm run typecheck` before committing, and report failures instead of bypassing hooks.
- For UI changes, verify the affected routes at `localhost:4321`. Check console errors and keyboard focus, and say what was checked.

<!-- BEGIN:ultracite-agent-rules -->

# Ultracite

This project lints and formats its code with Ultracite, which runs Oxlint + Oxfmt. The linter enforces the rules, so they aren't listed here. Run it and fix what it reports.

## Commands

- `npx ultracite fix` formats the code and applies the fixes the linter can make itself.
- `npx ultracite check` reports what's left and changes nothing.
- `npx ultracite doctor` checks the setup when a command won't run.

`fix` and `check` take file paths, such as `npx ultracite fix src/app.ts`. Use these commands instead of calling the linter or formatter directly, so the project's config applies.

## After you edit code

1. Run `fix` on the files you changed. Don't format by hand or with another tool.
2. Change the code to resolve whatever it still reports.
3. Run `check` on those files before you call the work done.

Leave problems in code you didn't touch, and say that you saw them.

## Fixing what it reports

- Fix the code, not the report. Write it the way the rule asks. Rewording a comment, renaming something or splitting a string until the rule stops matching isn't a fix.
- Don't add a disable comment, change the lint config, or use `any` or a type assertion to get past a rule, unless you're asked to.
- When a rule reports a bug, such as a promise nobody awaits, fix the behavior instead of hiding it.
- If a fix would change what the code does and that may not be wanted, stop and ask. Adding a hook dependency changes when an effect runs, making a lazy `import()` static changes when a module loads, and hoisting a regex with the `g` flag shares its position between calls.
- If the usual fix doesn't fit, leave the code and say why: a TODO that's still true, a long function that reads clearly from top to bottom, an order the code depends on.
- Make a clickable `<div>` a `<button>` or a link. Don't give the `<div>` a `role` and a key handler.
- Break an import cycle by moving the shared code into a module both sides import.

Configuration, presets and upgrades are covered by the `ultracite` skill, if you have it, and by https://www.ultracite.ai/llms.txt.

<!-- END:ultracite-agent-rules -->
