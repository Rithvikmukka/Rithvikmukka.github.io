# Portfolio: design rules

Read this before changing anything visual. Load the `frontend-design` skill first, and check every change with Playwright screenshots at 1440px and 390px.

## Concept
An interactive terminal on a Windows-style desktop.
- **The terminal is the page.** A Windows Terminal-style window (tab strip with real tabs: **+** opens up to four, each with its own screen and history; minimise/maximise/close, `PS C:\Users\rithvik>` prompt) sits on an original blue gradient wallpaper. On load it types `about` once, then hands over to the visitor.
- **Commands** live in the `C` object in `assets/portfolio.js` (`help`, `about`, `projects`, `slam`, `skills`, `education`, `leetcode`, `resume`, `contact`, `notes`, `clear`, plus aliases in `ALIAS`). Every command is also reachable by clicking: the chip row under the screen, `[data-cmd]` buttons inside output, and the taskbar. Nobody has to type.
- **Projects open as windows** (`<dialog class="win" id="win-<id>">`, deep-linkable as `#<id>`). The list is `FINAL` (the final-year SLAM project, shown first) and `PROJECTS` in `assets/portfolio.js`; each id needs a matching window in `index.html`. Ids: `slam`, `prescriptions`, `sdn`, `safesafar`, `gigcare`, `ev`, `crop`. Each project has a `name` (readable: desktop icons, Start tiles, taskbar buttons, `about`), a `repo` (the GitHub repository name: window title bars and the `projects` listing) and a short id (the typed command and the `#id` link). Windows can be dragged by the title bar, maximised (button or double-click) and closed. Long content and the interactive figures live in these windows.
- **First screen**: a "How to get around" guide (`guide()`: click, use the buttons, type) is printed first whenever the terminal starts fresh; then `about` prints the name (the page's only `<h1>`), the status line, the final-year project, and three highlights from team projects with their headline results. It must fit a 1366×768 screen without scrolling.
- **Taskbar** (centred icons, tray with the status "Open to internships and full-time roles" and a clock) is the site navigation. The RM button opens the **Start menu** (`#start`): search, the final-year project as a featured card, pinned projects and links, and an email button. Each open project window gets its own taskbar button (`#tb-wins`); clicking it brings the window to the front or minimises it.
- **Windows are non-modal**: several can be open at once, cascaded; clicking one brings it to the front, Escape closes the front one. On phones only one is open at a time.
- **Desktop centrepiece** (`.desk-hero`): shown only while the terminal is minimised or closed. The date, the name, education, the status, Open terminal / Projects / Résumé buttons, and three highlight cards (SLAMLab, Emergency network, GigCare) that open their windows. It follows the terminal in the markup (`.wt[hidden] ~ .desk-hero`); keep it that way.
- **Desktop icons**: system shortcuts on the left, one icon per project on the right (wide screens only, 1240px and up).
- **Link preview**: Open Graph and Twitter tags in `<head>` use `assets/og.png` (1200×630, a screenshot of the start-up screen). Retake it when the look changes.
- On phones (≤700px) the terminal and windows fill the screen above the taskbar; dragging and maximise are off.
- Only the dark theme exists in this design.

## Tokens (all in `assets/portfolio.css`, `:root`)
- Chrome: `--wall`, `--chrome`, `--term`, `--edge`, `--close` (the red close-button hover).
- Shared: `--bg`, `--tile`, `--tile-2`, `--line`, `--line-2`, `--text`, `--muted`, `--faint`, accent `--accent` (#60cdff) with `--accent-ink`, and `--ok`, `--warn`, `--bad`, `--mag`.
- Terminal colours use classes `.c-blue`, `.c-green`, `.c-yellow`, `.c-red`, `.c-mag`, `.c-muted`, `.c-bright`.
- Type: Cascadia Code (terminal, self-hosted) and the system Segoe UI Variable for window chrome, with Geist as the fallback for non-Windows visitors.
- Radius: windows `8px`, controls `4px`.

## Components
`.wt` (terminal window), `.out` / `.echo` (output lines), `.tbl` (two-column output; `.tbl.dir` for the project listing), `.cmd` (clickable command), `.openbtn` (primary action in output), `.win` (project window), `.tb` (taskbar button, with `data-tip` tooltip), `.desk-icon`, `.seg`, `.chips`, `.panel`. Icons come from the inline sprite at the top of `index.html` (`<use href="#i-name"/>`; Bootstrap Icons, MIT, and Simple Icons, CC0).

## Avoid
- Copying real Microsoft artwork, logos or the Windows wallpaper. The look is Windows-inspired, built from our own shapes and gradients.
- Network imagery in the chrome. Diagrams belong only inside a project window.
- Motion beyond the one start-up typing moment, window opening, and the figures responding to clicks.
- New colours written inline. Add a token instead.

## Facts
Every link opens in a new tab (`target="_blank" rel="noopener"`), except in-page `#` links and `mailto:`.
The final-year project is Team 98's "Edge-Based Multi-Robot System for Collaborative SLAM and Autonomous Task Coordination"; facts come from the SLAMLab README and `docs/project/README.md` (github.com/Kanishk-Rungta/SLAMLab), and its main link is https://kanishk-rungta.github.io/SLAMLab/. Describe it as in progress; don't claim collaborative mapping, task coordination or physical robot results as finished.
All projects are presented as team collaborations: "Team project", "What we built". Each window has one "My focus" line naming the areas Rithvik concentrated on within the team; no commit counts, no "I wrote it all" (see `docs/projects.md`).
Status: open to internships, and full-time roles from 2027. No location.
LeetCode stays behind the `leetcode` command and the contact links; it is not on the chips or the Start menu.
Security: a Content Security Policy `<meta>` in `index.html` allows only our own files plus the one inline script by its hash. If you change that inline script, recompute the hash. `_config.yml` keeps CLAUDE.md, README.md, docs/ and design/ off the published site.
Project numbers and claims come from the study notes (`interview-hub`), which were checked against the code. Don't invent new figures. The résumé PDF is a web copy with the phone number removed; keep it that way.

## Inspiration
Put screenshots of sites or components you like in `design/inspiration/` (not published), with a line saying what you like about each.
