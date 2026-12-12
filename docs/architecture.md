# How the site works

The portfolio is one static page with no build step and no dependencies. Everything a visitor sees comes from three files:

| File | What it holds |
| --- | --- |
| `index.html` | The page: icon sprite, desktop, terminal window, taskbar, and one `<dialog>` window per project. |
| `assets/portfolio.css` | All styles: tokens, desktop, terminal, taskbar, project windows, the interactive figures, and the phone layout. |
| `assets/portfolio.js` | All behaviour: the command engine, window management, the clock, the three interactive figures, and the LeetCode counts. |

Supporting files:

| File | Purpose |
| --- | --- |
| `assets/fonts/cascadia-code-latin.woff2` | Terminal font (SIL Open Font License), self-hosted. |
| `assets/fonts/geist-latin.woff2` | Fallback for window text on computers without Segoe UI (SIL Open Font License). |
| `assets/RithvikMukka_Resume.pdf` | Web copy of the résumé, with the phone number removed. |
| `data/leetcode.json` | Solved counts, refreshed daily by `.github/workflows/leetcode.yml`. |
| `CLAUDE.md` | Design rules for anyone, human or AI, changing the look. |

## Page structure (`index.html`)

```text
<body>
  <svg> icon sprite (Bootstrap Icons, MIT; Simple Icons, CC0)
  <main class="desktop">
    <section class="wt" id="wt">            terminal window
      <header class="wt-bar">                tab, new-tab and menu buttons, minimise / maximise / close
      <div class="wt-screen" id="screen">
        <div id="log" role="log">            command output (and a <noscript> summary)
        <form id="prompt"> PS C:\Users\rithvik> <input id="in">
      <div class="wt-chips">                 one button per common command
    <div class="desk-icons">                 Terminal, Projects, Résumé.pdf, Study notes (wide screens only)
  <nav class="taskbar">                      start button, app icons, tray with status and clock
  <dialog class="win" id="win-…">            one per project, opened by commands and by #id links
  <script src="assets/portfolio.js">
```

## The command engine (`assets/portfolio.js`)

The script is one immediately-invoked function. Its sections, in order:

1. **Helpers and constants.** `$`, `$$`, `esc()` (escapes typed text before it is shown), `EMAIL`, `RESUME`, and `LC` (LeetCode counts, replaced by `data/leetcode.json` once it loads).
2. **Output builders.** `c(colour, text)` wraps text in a colour class; `cmd(name, label)` makes a clickable command; `ext(url, label)` makes a link that opens in a new tab (except `mailto:`).
3. **Projects.** `FINAL` (the final-year project, listed first) and `PROJECTS` (team projects, newest first). Each entry has `id`, `repo` (GitHub repository name shown to visitors), `when` and `title`. `ALL` joins them.
4. **Commands.** `C` maps a command name to a function that returns HTML to print, or `null` if it prints later itself (as `copy-email` does after the clipboard answers). A command is generated for every project id; it opens that project's window.
5. **Aliases.** `ALIAS` maps other spellings to commands: PowerShell and Unix habits (`ls`, `dir`, `cls`, `Get-Help`), short forms (`cv`, `lc`, `fyp`), and every repository name in lower case. `NAMES` is the list Tab completion searches.
6. **Terminal.** `run(text)` echoes the command after the prompt, records it in the history, normalises it (lower case; `open x`, `start x`, `cat x` and `type x` become `x`), resolves aliases, and prints the result or a PowerShell-style "not recognised" error. Keys: Enter runs, Up and Down walk the history, Tab completes, Ctrl+L clears.
7. **Clicks.** One document-level listener handles every `[data-cmd]` (chips, taskbar, commands inside output) and `[data-open]`. Clicking empty terminal space focuses the prompt unless text is being selected.
8. **Terminal window controls.** Minimise hides the terminal (the taskbar icon, the Terminal desktop icon or the desktop's Open terminal button restores it), which reveals the desktop centrepiece (`.desk-hero`); close also clears the log, and reopening prints the guide and `about` again; maximise toggles `.max`; double-clicking the title bar maximises on wide screens; the **+** button opens a real terminal tab (up to four), each with its own screen (a `[role=log]` element inside `#screen`) and its own command history; tabs switch on click and close with × or a middle-click; closing the last tab or the window closes the terminal and leaves one fresh tab for next time.
9. **Clock.** Updates the taskbar time and date, and the date on the desktop centrepiece, every 20 seconds.
10. **Sequence chart** (slot-booking window). Draws an SVG message diagram for three cases (nothing broken, a copy down, the owner down), animated with CSS custom properties, and redraws when its width changes.
11. **Window manager and project windows.** Windows open with `show()` (not modal), so several can be open at once; each new one is offset so they cascade. A stacking counter (`zTop`) decides which is in front; `activeId()` names the front window (a project id or `'term'`), and `sync()` updates the address bar, the dimmed title bars of inactive windows, and the taskbar buttons for open windows. Minimise hides a window but keeps its taskbar button; Escape closes the front window. On phones opening a window closes the others. The **Start menu** (`#start`) lists the projects and links from `PINS`; its search filters them, and Enter runs unmatched text as a terminal command.
   Each window can be dragged by its title bar (pointer events; it cannot be dragged above the top of the screen), maximised (button or double-click), minimised, or closed by its close button or Escape. Loading the page with `#id` opens that window.
12. **SDN figure.** Switches the emergency-network diagram between normal and evacuation mode.
13. **GigCare figure.** Follows an honest claim or a fake-GPS claim through the six steps.
14. **LeetCode counts.** Fetches `data/leetcode.json` and replaces `LC`.
15. **Start-up.** Prints the "How to get around" guide (`guide()`: click, use the buttons, type), types `about` into the prompt letter by letter, runs it, then opens a window if the address has a `#id`.

## Responsive behaviour

| Width | Layout |
| --- | --- |
| Above 1240px | Terminal centred on the desktop, desktop icons on the left. |
| 701 to 1240px | Same, without desktop icons. |
| 700px and below | Terminal and project windows fill the screen above the taskbar. Maximise, dragging, the tray status and the date are hidden; the command chips scroll sideways. |

On touch screens the prompt is not focused automatically, so the keyboard does not cover the page; visitors use the chips.

## Accessibility

- The output area is a live `role="log"`, so screen readers announce new output.
- Every icon-only button has an `aria-label` or visually hidden text; taskbar buttons also show a tooltip.
- Windows are native modal `<dialog>` elements: focus moves into them and Escape closes them. Focus returns to where it was on desktop.
- Every action is reachable without typing, through buttons.
- `prefers-reduced-motion` turns off the typing start-up, window animations and figure animations.
- Without JavaScript, a `<noscript>` summary with contact details and the résumé link is shown.

## Data flow for LeetCode

```text
GitHub Actions (daily, 03:17 UTC)  ->  LeetCode GraphQL API  ->  data/leetcode.json (committed only if counts changed)
page load  ->  fetch data/leetcode.json  ->  `leetcode` command shows the latest counts
```
