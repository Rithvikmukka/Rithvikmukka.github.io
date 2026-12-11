# Portfolio: design rules

Read this before changing anything visual. Load the `frontend-design` skill first, and check every change with Playwright screenshots at 1440px and 390px, in dark and light mode.

## Concept
A developer-tool interface (in the spirit of Linear, Raycast and Vercel), not a scrolling document.
- **Overview is a bento grid** of 7 tiles: intro, find me, award, education, LeetCode, publication, stack. Keep 6 to 9 tiles. The DOM order is the phone reading order; desktop placement uses `grid-template-areas`.
- **Projects are tiles that open side sheets** (`<dialog class="sheet">`, deep-linkable as `#sdn`, `#ev`, `#gigcare`). Long content lives in sheets, never on the main page.
- **Command menu** (`Ctrl/⌘ K`, `/`, or the Search/Menu button) is the main navigation on phones.
- No network imagery in the UI chrome. Diagrams of a project belong only inside that project's sheet.

## Tokens (all in `assets/portfolio.css`, `:root` and `[data-theme="light"]`)
- Dark is the default. Light is opt-in, stored in `localStorage['ihub.theme']` (shared with the study notes).
- Colours: `--bg`, `--tile`, `--tile-2`, `--line`, `--line-2`, `--text`, `--muted`, `--faint`, one accent `--accent` (soft blue) with `--accent-ink`, and status colours `--ok`, `--warn`, `--bad` used only for state.
- Type: Geist for everything; Geist Mono only for keyboard keys. Self-hosted in `assets/fonts/`.
- Radius: tiles `20px`, controls `10px`, chips `8px`, pills `999px`.
- Depth comes from the top glow and dot grid on `body::before` and the accent glow in the intro and contact tiles, not from shadows on every tile.

## Components
`.tile`, `.btn` / `.btn-primary` / `.btn-soft`, `.icon-btn`, `.seg` (segmented control), `.chips`, `.rows` (link list), `.preview` (inset figure inside a project tile), `.panel` (figure inside a sheet). Icons come from the inline sprite at the top of `index.html` (`<use href="#i-name"/>`; Bootstrap Icons, MIT, and Simple Icons, CC0).

## Avoid
- All-caps labels, eyebrow text above headings, numbered section markers, middle-dot meta strings.
- Arrows typed into link text. Use the `#i-arrow` icon where an external link needs a cue.
- New colours or font sizes written inline. Add a token instead.
- Hover lift or fade-in on every element. Motion is for the status dot, the sheet and menu opening, and the figures responding to clicks.

## Facts
All projects are presented as team collaborations: "Team project", "What we built". Don't claim individual contributions such as "my part", "I wrote" or commit counts.
Project numbers and claims come from the study notes (`interview-hub`), which were checked against the code. Don't invent new figures. The résumé PDF is a web copy with the phone number removed; keep it that way.

## Inspiration
Put screenshots of sites or components you like in `design/inspiration/` (not published), with a line saying what you like about each.
