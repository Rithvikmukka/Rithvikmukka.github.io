# Deployment and testing

## Hosting

The site is served by GitHub Pages from the `main` branch of `Rithvikmukka/rithvikmukka.github.io`, at https://rithvikmukka.github.io/. A push to `main` is live within about a minute. There is no build step: the files in the repository are the site.

## Preview locally

From the repository folder:

```sh
python -m http.server 8000
```

Open http://localhost:8000. A local server is needed (rather than opening the file directly) so that `data/leetcode.json` can load.

If the browser shows an old version after a change, reload without the cache: Ctrl+F5, or Ctrl+Shift+R.

## Check before publishing

Look at the page at a desktop width (1440px) and a phone width (390px):

1. The start-up types `about`, and the name, status and buttons appear.
2. Every chip under the terminal runs its command.
3. `projects` lists every project; clicking each name opens its window, and the window title shows the repository name.
4. Each window opens from its link (`/#slam`, `/#sdn`, …), can be maximised and closed, and on desktop can be dragged.
5. The interactive figures respond: the slot-booking chart (three cases and replay), the network mode switch, and the GigCare claim switch.
6. Typing works: Enter, Up/Down history, Tab completion, an unknown command shows the red error.
7. Minimise, then restore from the taskbar.
8. Every link opens in a new tab, and none is broken (a private repository gives visitors a "page not found" error).
9. The browser console shows no errors.
10. On a phone there is no sideways scrolling except the chip row.

The design was checked with Playwright screenshots at these sizes; `CLAUDE.md` asks for the same on every visual change.

## LeetCode workflow

`.github/workflows/leetcode.yml` runs daily at 03:17 UTC and can be run by hand from the Actions tab. It asks LeetCode's GraphQL API for the solved counts of `rithvikmukka`, writes `data/leetcode.json`, and commits only when the counts changed. The workflow asks for `contents: write` itself, so it can commit without changing repository settings. If a run fails, open it in the Actions tab: the usual cause is LeetCode changing or briefly blocking its API, and the page keeps showing the last saved counts.

## Privacy

- The résumé PDF is a web copy with the phone number removed. Keep it that way when replacing it.
- The email address shown on the site is the one chosen for public contact.
- `design/` and `.playwright-mcp/` are ignored by Git and never published.
