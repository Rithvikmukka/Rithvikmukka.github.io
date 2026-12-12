# Design system

The concept: an interactive terminal on a Windows-style desktop. The terminal is the whole page; projects open as windows; the taskbar is the navigation. The short rules are in [`CLAUDE.md`](../CLAUDE.md). This page lists what exists.

## Tokens (`:root` in `assets/portfolio.css`)

| Group | Tokens | Use |
| --- | --- | --- |
| Desktop and chrome | `--wall`, `--chrome`, `--term`, `--edge`, `--close` | Wallpaper base, title bars, terminal background, window edges, red close-button hover. |
| Surfaces | `--bg`, `--tile`, `--tile-2` | Window body, panels and figures inside windows. |
| Lines | `--line`, `--line-2` | Dividers and control borders. |
| Text | `--text`, `--muted`, `--faint` | Main text, secondary text, hints. |
| Accent | `--accent` (#60cdff), `--accent-ink` | Primary buttons, links, focus rings, active taskbar marker. |
| Status | `--ok`, `--warn`, `--bad`, `--mag` | Terminal colours and figure states only. |
| Fonts | `--mono`, `--ui`, `--display` | Cascadia Code for the terminal; Segoe UI Variable (Geist fallback) for chrome and windows. |
| Shape | `--r-ctl` 4px, `--r-win` 8px, `--tb-h` taskbar height | Corner radii and layout. |

Only the dark theme exists. The wallpaper is original: layered radial gradients over deep blue. It is not Microsoft artwork.

## Terminal output classes

| Class | Meaning |
| --- | --- |
| `.out` | One block of output (keeps line breaks). |
| `.echo` | The prompt and the command that was run. |
| `.hello` | The large name in `about`. |
| `.c-blue`, `.c-green`, `.c-yellow`, `.c-red`, `.c-mag`, `.c-muted`, `.c-bright` | Terminal colours. |
| `.cmd` | A clickable command (yellow, dotted underline). |
| `.openbtn` | The primary action inside output, such as "Open résumé". |
| `.tbl` | Two-column table; `.tbl.dir` is the project list (date, then repository name with its description underneath). |
| `.bar` | Bars in the `leetcode` output. |

## Components

| Component | Markup | Notes |
| --- | --- | --- |
| Terminal window | `.wt`, `.wt-bar`, `.wt-tab`, `.wt-screen`, `.wt-line`, `.wt-chips` | `.max` fills the desktop. |
| Caption buttons | `.caps` > `.cap` (`.cap.x` for close) | Shared by the terminal and project windows. |
| Taskbar | `.taskbar`, `.tb` (with `data-tip`), `.tb.on`, `.tray`, `.status`, `.clock` | `.tb.on` draws the accent marker under the active app. |
| Desktop icons | `.desk-icons` > `.desk-icon`; `.desk-icons.right` for projects | Hidden below 1240px. Labels clamp to two lines; the full name is in the tooltip. |
| Terminal tabs | `.wt-tablist` > `.wt-tab` (`.on` active) > `.tab-main` + `.tab-x` | Built by `drawTabs()`. On phones, with more than one tab, the label becomes the tab number (`.tab-s`). |
| Desktop centrepiece | `.desk-hero` > `.dh-date`, `.dh-name`, `.dh-line`, `.dh-status`, `.dh-actions`, `.dh-cards` > `.dh-card` | Visible only when the terminal is hidden (`.wt[hidden] ~ .desk-hero`). Date updated by `tick()`. Cards stack below 900px. |
| Start-up guide | `.guide` (a `.tbl` inside) | Printed by `guide()` whenever the terminal starts fresh. |
| Start menu | `.start`, `.st-search`, `.st-feature`, `.st-grid` > `.st-app`, `.st-foot` | Opened by `.tb.startbtn`. |
| Taskbar window buttons | `#tb-wins` > `.tbw` (`.on` active, `.open` in background) | Hidden on phones. |
| Project window | `dialog.win` > `.win-bar` + `.win-body` | `.max` fills the screen above the taskbar. Content: `h2`, `.chips.meta`, `.sheet-lead`, `h3`, `.list`, `.chips`, `.sheet-links`. |
| Buttons | `.btn`, `.btn-primary`, `.icon-btn`, `.seg` (segmented control) | Inside windows. |
| Panels and figures | `.panel`, `.demo`, `.chart`, `.sdnfig`, `.gcfig`, `.steps` | The three interactive figures. |

## Icons

Inline sprite at the top of `index.html`, used as `<svg class="ic"><use href="#i-name"/></svg>`. Bootstrap Icons (MIT) and Simple Icons (CC0, LeetCode only). Available: `github`, `linkedin`, `mail`, `download`, `close`, `arrow`, `replay`, `leetcode`, `terminal`, `folder`, `pdf`, `notes`, `min`, `max`, `plus`, `chev`, `window`, `search`, `star` (the final-year project), `person`, `code`.

## Motion

Kept to: the one start-up typing moment, windows opening, the status dot, and figures answering clicks. Everything respects `prefers-reduced-motion`.
