# Import contract: megamenu into te-history

This repository is the reference implementation of the daisyUI megamenu. Import **behavior and markup** into `te-history`. Keep this GitHub repo as the source:

- GitHub: `https://github.com/Simon-Bertram/astro-daisyui-megamenu.git`
- Local sibling folder: `/Users/si/Documents/web-dev/Projects/astro-daisyui-megamenu`

Work in `te-history` as a Plan pass first. Keep this repository as the source. Leave git histories unmerged. Leave `te-history` in place; import files into that app.

```mermaid
flowchart LR
  demoRepo[This megamenu repo]
  contract[IMPORT.md]
  teHistory[te-history]
  sanity[Sanity siteNavigation]
  demoRepo --> contract
  contract --> teHistory
  sanity --> teHistory
```

## Host today

`te-history` is Astro 7 + Tailwind CSS 4, Bun, Cloudflare adapter, Sanity. daisyUI is absent.

| Piece | Path |
| --- | --- |
| Header | `src/components/SiteHeader.astro` |
| Current nav list | `src/components/Navlinks.astro` |
| Search | `src/components/Search.astro` |
| Logo | `src/components/SiteLogo.astro` |
| Skip link and layout chrome | `src/layouts/Layout.astro` |
| Nav types | `src/lib/nav.ts` |
| Sanity query + fallback | `src/lib/siteNavigation.ts`, `src/lib/navFallback.ts` |
| Curated Manuscript tokens | `src/styles/global.css` |
| Product IA | `docs/PRD.md` |

Header items come from Sanity `siteNavigation`. Fallback routes today are `/`, `/quarterly`, `/images`, `/documents`, `/research`, `/search`, entity hubs, and `/about`. Desktop/mobile split is `64rem`, the same 1024px width as Tailwind `lg`.

## Copy these files

Reimplement or copy markup and behavior from:

| Source | Role |
| --- | --- |
| `src/components/nav.astro` | Navbar shell, desktop megamenu, mobile trigger |
| `src/components/nav/nav-section.astro` | Section button + popover panel |
| `src/components/nav/nav-list.astro` | Vertical or horizontal link lists, including two-level children |
| `src/components/nav/nav-columns.astro` | Column layout for grouped links |
| `src/components/nav/nav-mobile.astro` | Mobile accordion of the same sections |
| `src/data/navigation.ts` | Shape of the IA (`NavItem`, `NavSection`, `NavLink`). Demo hrefs are not the long-term data source |
| `src/styles/global.css` | Reference for `@import "tailwindcss"` and `@plugin "daisyui"`. Copy daisyUI setup, not the portfolio tokens |

Copy `src/components/icon.astro` and `src/components/icon-paths.ts` only if `te-history` stops using `SiteLogo` and `astro-icon`. Prefer the existing logo and a Lucide/`astro-icon` menu glyph.

## Leave these files in the demo

Do not copy into `te-history`:

- `src/layouts/base-layout.astro`
- `src/pages/index.astro`
- `src/pages/404.astro`
- `src/content.config.ts`
- `src/components/grid.astro`
- `src/components/main-head.astro`
- `public/assets/` portfolio images and backgrounds
- Portfolio CSS in `src/styles/global.css` (`--gray-*`, `--accent-*`, `.backgrounds`, `.wrapper`, `.stack`)
- `node_modules`, `dist`, `.astro`
- The portfolio starter README

Keep `SiteHeader` as the host. Replace the `Navlinks` details-dropdown with the megamenu. Keep search in the header.

## Component and data flow

```mermaid
flowchart TD
  layout[te-history Layout.astro]
  header[SiteHeader.astro]
  logo[SiteLogo]
  search[Search]
  skip[Skip to content]
  navData[getSiteNavigation]
  adapter[Map NavItem to megamenu model]
  desktop[Desktop megamenu from nav.astro]
  section[nav-section]
  list[nav-list]
  columns[nav-columns]
  mobile[Mobile overlay + nav-mobile accordion]
  layout --> skip
  layout --> header
  layout --> navData
  header --> logo
  header --> search
  header --> desktop
  header --> mobile
  navData --> adapter
  adapter --> desktop
  adapter --> mobile
  desktop --> section
  section --> list
  section --> columns
  mobile --> list
  mobile --> columns
```

Demo `nav.astro` reads static `navItems`. In `te-history`, `Layout.astro` already calls `getSiteNavigation()` and passes `pageLinks(nav.primaryLinks)` into the header. Keep that fetch. Map CMS items into the megamenu model.

This demo compares `href === Astro.url.pathname` for `aria-current`. `te-history` hrefs omit a trailing slash. Reuse the host normalizer in `Navlinks.astro`: strip a trailing slash, then compare.

## daisyUI 5 on te-history

`te-history` already has Tailwind CSS 4 and `@tailwindcss/vite`. daisyUI 5 requires Tailwind CSS 4. Keep `@plugin "@tailwindcss/typography"`. Use Bun:

```sh
bun add daisyui
```

In `src/styles/global.css`:

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@plugin "daisyui";
```

Check current daisyUI 5 docs before changing plugin options. Useful options when you need them:

- `root`: CSS selector that receives daisyUI theme variables. Default is `:root`.
- `themes`: enabled themes. `themes: false` turns off built-in themes.
- `prefix`: class prefix. If you set `prefix: "d-"`, rewrite every copied class (`btn` becomes `d-btn`).
- `include` / `exclude`: limit which daisyUI components ship.
- `logs`: set `false` to silence plugin logs.

This demo uses daisyUI 5.8.x with unprefixed classes: `navbar`, `navbar-start`, `navbar-center`, `navbar-end`, `megamenu`, `megamenu-wide`, `megamenu-active`, `menu`, `menu-lg`, `menu-vertical`, `menu-title`, `collapse`, `collapse-arrow`, `collapse-title`, `collapse-content`, `btn`, `btn-ghost`, `btn-square`, `divider`, plus semantic colors such as `bg-base-100`, `text-base-content`, `border-base-300`.

This demo pins daisyUI to the light theme:

```css
@plugin "daisyui" {
  themes: light --default;
}
```

On `te-history`, map a custom daisyUI theme to Curated Manuscript colors instead of copying this light-only pin.

A megamenu needs the `megamenu-active` span, a unique popover `id` matching each `popovertarget`, and at most 10 popovers. Direct child `<a>` elements are valid top-level items.

Runtime assumptions:

- Native HTML `popover` and CSS anchor positioning
- Desktop megamenu hidden below Tailwind `lg` (`max-lg:hidden`); mobile trigger uses `lg:hidden`
- Match the host split at `64rem` / `lg` so the overlay and megamenu switch together

## Token collision

daisyUI 5 and Curated Manuscript both use Tailwind semantic names. `te-history` already defines:

```css
@theme inline {
  --color-primary: var(--primary);
  --color-secondary: var(--secondary);
  /* surface, on-surface, and related tokens */
}
```

`--primary` is burgundy `#4d0408`. daisyUI’s default theme also writes `--color-primary`, `--color-secondary`, `--color-accent`, and `--color-base-*` on `:root`. After `@plugin "daisyui"`, utilities such as `text-primary`, `bg-surface`, and skip-link color can change across the whole site.

Required before shipping the header:

1. Map a custom daisyUI theme to Curated Manuscript colors (`--surface`, `--on-surface`, `--primary`, `--on-primary`, `--outline-variant`). Disable unused built-in themes, or keep `light` only if the custom theme is the default.
2. Scope daisyUI theme variables so page content keeps the existing look. Prefer `root` set to the header wrapper, plus `data-theme` on that wrapper. Confirm skip link, `#main` links, footer, and catalog pages still use burgundy `text-primary` and parchment surfaces.
3. Restyle only the imported nav chrome. Keep `docs/DESIGN.md` for the rest of the site.

Do not copy this demo’s portfolio `--accent-regular` / `--gradient-stop-*` variables unless you also copy the demo brand icon.

## Map demo types to te-history types

Demo (`src/data/navigation.ts`):

```ts
interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

interface NavSection {
  type: "section";
  id: string;
  label: string;
  layout: "vertical" | "horizontal" | "columns";
  items: NavLink[];
}

interface NavDirectLink {
  type: "link";
  label: string;
  href: string;
}

type NavItem = NavSection | NavDirectLink;
```

te-history (`src/lib/nav.ts`):

```ts
interface NavLink {
  _key: string;
  label: string;
  href: string;
  kind: "page" | "search";
  purpose?: string;
}

interface NavSubLink {
  _key: string;
  label: string;
  href: string;
  purpose?: string;
}

interface NavMenu {
  _key: string;
  label: string;
  children: NavSubLink[];
  purpose?: string;
}

type NavItem = NavLink | NavMenu;
```

Suggested adapter:

| te-history | Megamenu |
| --- | --- |
| `NavLink` with `kind: 'page'` | `NavDirectLink` |
| `NavLink` with `kind: 'search'` | Header `Search` only. `pageLinks()` already drops search leaves |
| `NavMenu` | `NavSection`. Use `_key` or a slug of `label` as `id` |
| `NavSubLink` | `NavLink` with no `children` |
| Missing `layout` | Default `vertical`. Use `columns` only when grouped children exist |

Keep Sanity as the source of truth. Use `navFallback.ts` when the fetch fails or returns an empty list. Demo `navItems` are a reference IA, not production data.

## Two-level CMS vs three-level megamenu

Sanity `navMenu` children are flat `navSubLink`s. That is two levels: section label, then links.

This megamenu’s Explore and Get Involved sections are three levels: section, group heading, then child links. `NavLink.children` drives `nav-columns.astro`.

Pick one path for the first import:

1. **Flatten for now.** Render each `NavMenu` as a two-level section (`layout: "vertical"` or a single columns list). Group headings wait for schema work.
2. **Extend Studio later.** Nested groups belong in `studio-tehs-document-db`. Update GROQ in `siteNavigation.ts`, types in `nav.ts`, and TypeGen after the schema change. That work is a follow-up unless flattening is rejected.

The first import can ship with flattening.

## Href mapping

Demo hrefs use a trailing slash and mostly 404 on `te-history`. PRD pillars are Explore, Research Archives, News & Events, Publications & Store, and Get Involved. Emit only hrefs that exist today, or hrefs you stub on purpose.

Live `te-history` routes:

- `/`
- `/quarterly`, `/quarterly/[slug]`
- `/images`, `/images/[archiveId]`
- `/documents`, `/documents/[archiveId]`
- `/research`, `/research/[slug]`
- `/search`
- `/places`, `/people`, `/families`, `/subjects`, `/organizations`, `/properties`
- `/about`
- `/businesses` redirects to `/organizations`

| Demo / PRD intent | Use on te-history now |
| --- | --- |
| Home | `/` |
| Explore / image database | `/images` |
| People / families | `/people`, `/families` |
| Places / properties | `/places`, `/properties` |
| Organizations | `/organizations` |
| Subjects | `/subjects` |
| Research Archives hub | `/research` |
| Archive search | `/search` (keep header search as well) |
| Quarterly digital archive | `/quarterly` |
| Documents / deeds | `/documents` |
| About the Society | `/about` |
| News & Events, `/news-events/*` | Omit or stub. Pages are not built yet |
| Publications & Store, `/store/` | `/quarterly` for the archive. Store and `/publications` wait for later phases |
| Get Involved membership, donate, forms | Omit or stub. `/about` covers the current about stub |
| Demo `/explore/*`, `/research-archives/*`, `/get-involved/*` | Do not ship these paths unless you add matching pages |

Update `navFallback.ts` to the same hrefs the header renders. Keep footer `secondaryLinks` working through `flattenPageLinks`.

## Accessibility contract

`te-history` should inherit this megamenu accessibility behavior. Keep host layout chrome, and copy the nav semantics below.

- Keep the skip link to `#main` in the host layout (`Layout.astro`). The demo skip link lives in `base-layout.astro` because this repo owns its pages.
- Give `#main` `tabindex="-1"` so the skip link can move focus into the page.
- Wrap the desktop megamenu in `<nav aria-label="Site">` inside `<header>`. Keep the mobile `<nav aria-label="Site">`.
- Desktop section triggers and the mobile menu toggle use `type="button"`, `aria-controls`, and `aria-expanded`. Sync `aria-expanded` from each popover `toggle` event. Prefer a clear mobile name (`Menu` / `Close menu`) together with the expanded state.
- Name each section popover with `aria-labelledby` pointing at its trigger.
- Render column group labels as links to the group `href`, with child links in a list labelled by that parent. Do not inject `h3` group titles into the page outline.
- Restore a 2px `focus-visible` outline on menu links, section buttons, and accordion summaries. daisyUI `.menu` removes the default outline.
- Close open megamenu section popovers and the mobile popover when the `lg` / `64rem` breakpoint changes.
- Keep daisyUI on a single theme that matches the page, or map the host theme so nav and page colors stay consistent.

## Chrome that must survive

Keep these `te-history` behaviors:

- `SiteLogo` wordmark linking to `/`
- Header `Search` form, including the Sanity search control and `/search` action
- Skip link to `#main` in `Layout.astro`
- Mobile overlay accessibility in `SiteHeader.astro`: `aria-expanded`, `aria-controls`, Escape to close, `inert` on `main` and `footer` while the overlay is open, `inert` on the closed panel, focus return to the toggle, and close when the viewport reaches desktop

The demo mobile menu is a `popover` anchored under the menu button. You may reuse that accordion markup from `nav-mobile.astro`. Keep the host overlay contract if you keep the current toggle script. Restore search inside the open mobile panel. Carry over the demo disclosure attributes, group parent links, focus outlines, and popover close on breakpoint change.

Replace `Navlinks.astro` details menus. Keep keyboard access: Tab through logo, search, section buttons, and links; Escape closes an open panel; visible focus on megamenu links. This demo uses `focus-visible` outlines on menu links, section buttons, and accordion summaries.

## Verification checklist

Verify on the `te-history` local URL (Astro default `localhost:4321`) after `bun run dev`.

Desktop (`lg` / `64rem` and up):

- [ ] Five intended top-level items render from Sanity or fallback
- [ ] Each section opens its popover; Store-style direct links navigate
- [ ] Section buttons expose `aria-expanded` and `aria-controls`; panels are named by the trigger
- [ ] Column group labels are links to the group pages
- [ ] Column and list layouts match the imported components
- [ ] Current page sets `aria-current="page"` using slash-normalized hrefs
- [ ] Search stays usable in the header
- [ ] Logo, skip link, and page content keep Curated Manuscript colors

Mobile (below `64rem`):

- [ ] Desktop megamenu is hidden
- [ ] Menu toggle opens the overlay; search remains reachable
- [ ] Toggle `aria-expanded` and name update with the overlay state
- [ ] Accordion sections expand; one section open at a time if you keep `name` on `details`
- [ ] `main` and `footer` are `inert` while open
- [ ] Escape closes the overlay and returns focus to the toggle

Keyboard and quality:

- [ ] Tab order is logical; focus is visible on links, buttons, and accordion summaries
- [ ] Open popovers close when the viewport crosses `64rem`
- [ ] No console errors
- [ ] `bun run check` passes
- [ ] Catalog pages (`/images`, `/documents`, `/research`, `/search`) look unchanged outside the header

## Paste-ready prompt for a te-history chat

```text
Import the daisyUI megamenu from the reference repo into te-history.

Reference (do not merge git histories, do not clone over this app):
- Local: /Users/si/Documents/web-dev/Projects/astro-daisyui-megamenu
- GitHub: https://github.com/Simon-Bertram/astro-daisyui-megamenu.git
- Read IMPORT.md in that repo and follow it. Plan first, then implement.

Keep:
- SiteLogo, Search, skip link, Layout.astro fetch via getSiteNavigation
- Mobile overlay focus, Escape, and inert behavior in SiteHeader.astro
- Curated Manuscript look outside the header
- Bun for installs and scripts

Do:
1. Add daisyUI 5 with bun add daisyui. Keep @tailwindcss/vite, @import "tailwindcss", and @plugin "@tailwindcss/typography". Add @plugin "daisyui".
2. Map daisyUI theme tokens to Curated Manuscript colors and scope daisyUI so --color-primary on the rest of the site stays burgundy.
3. Port nav.astro, nav-section, nav-list, nav-columns, and nav-mobile into the existing header. Replace Navlinks details-dropdowns. Keep the skip link in Layout.astro. Carry over desktop nav landmark, aria-expanded/aria-controls, named popovers, group parent links, 2px focus-visible outlines, and popover close on breakpoint change.
4. Drive items from Sanity siteNavigation with navFallback.ts. Flatten three-level demo groups unless Studio schema is extended in studio-tehs-document-db.
5. Use only hrefs that exist on this site or are intentionally stubbed. Demo paths such as /news-events/ and /store/ must not ship as live 404s.
6. Match current-page detection to te-history hrefs (no trailing slash).
7. Verify desktop megamenu, mobile accordion, search, keyboard focus, disclosure state, group parent links, resize close, and unchanged page chrome at the local te-history URL.

Do not copy the demo layout, portfolio pages, content collections, grid, backgrounds, or portfolio CSS.
```

## Out of scope for the reference repo

- Editing `te-history` or Sanity Studio from this repository
- Publishing this demo as an npm package
- Treating `src/data/navigation.ts` as production CMS content
