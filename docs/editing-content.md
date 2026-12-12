# Editing the content

Common changes, step by step. After any change, preview locally (see [deployment and testing](deployment-and-testing.md)).

## Rules for wording

- Every project is a **team project**. Use "Team project" and "What we built". Do not claim individual contributions ("my part", "I wrote", commit counts).
- Numbers and claims must come from the project's code, its README, or the study notes, which were checked against the code. Do not invent figures.
- Describe work in progress honestly: say what works now and what comes next.
- Write in plain words for someone who has never seen the project. Explain a term (SLAM, quorum, SDN) the first time it appears.
- Every link opens in a new tab: `target="_blank" rel="noopener"`. In-page `#` links and `mailto:` links are the only exceptions.

## Add a project

A project needs two things: an entry in the script and a window in the page.

1. **Script entry.** In `assets/portfolio.js`, add an object to `PROJECTS` (newest first):

   ```js
   { id: 'myproject', repo: 'My-GitHub-Repo-Name', when: 'Jan 2027', title: 'One plain sentence about what it does' },
   ```

   - `id`: short, lower case, no spaces. It becomes the command (`myproject`) and the link (`rithvikmukka.github.io/#myproject`).
   - `repo`: the exact GitHub repository name. It is shown in the project list and in the window title bar, and typing it also opens the window.

2. **Window.** In `index.html`, copy an existing `<dialog class="win" …>` block, placed with the other windows before the `<script>` tag, and change:
   - `id="win-myproject"` and `aria-labelledby="myproject-title"`;
   - the `win-title` text to the repository name;
   - the `<h2 id="myproject-title">`, the meta chips (date, "Team project", context), the lead paragraph, the "What we built" list, "Stack" chips and the links at the bottom.

3. Optional: add more aliases in `ALIAS` (for example `'my project': 'myproject'`).

The `projects` command, Tab completion and the `#myproject` link pick up the new entry automatically.

## Change the final-year project

It is the `FINAL` object in `assets/portfolio.js` and the `win-slam` window in `index.html`. Its facts come from the SLAMLab repository: the [README](https://github.com/Kanishk-Rungta/SLAMLab) and its project overview, `docs/project/README.md`. Its main link is the SLAMLab website, https://kanishk-rungta.github.io/SLAMLab/. When the project reaches a new stage, update the "Where it stands" list.

## Add or change a command

1. Add a function to `C` in `assets/portfolio.js`. It returns HTML to print. Use the builders:
   - `c('blue', text)` for colour (`blue`, `green`, `yellow`, `red`, `mag`, `muted`, `bright`);
   - `cmd('projects')` or `cmd('slam', 'label')` for a clickable command;
   - `ext(url, label)` for a link (opens in a new tab);
   - `<div class="tbl">…</div>` for a two-column table.
2. Add it to the `help` list in the same file.
3. If it is common, add a chip to `.wt-chips` in `index.html`: `<button type="button" data-cmd="name">name</button>`.
4. Text typed by visitors must go through `esc()` before it is printed.

## Update the résumé

Replace `assets/RithvikMukka_Resume.pdf` with a new file of the same name. **Remove the phone number first**: the web copy must not contain it.

## Update personal details

- Email: `EMAIL` in `assets/portfolio.js` and the `<noscript>` text in `index.html`.
- GitHub, LinkedIn and LeetCode links: the taskbar in `index.html` and the `contact` command in the script.
- The status: the taskbar tray, the Start menu footer, the `<noscript>` summary and `about` (currently "Open to internships, and full-time roles from 2027").
- Skills: the `skills` command. Education, award and publication: the `education` command.

## LeetCode counts

Nothing to do: the daily workflow updates `data/leetcode.json`. To refresh now, run **Update LeetCode stats** from the repository's Actions tab. The username is set in `.github/workflows/leetcode.yml`.

## Interactive figures

The emergency network, slot-booking and GigCare windows have figures driven by the script (sections "SDN", "sequence chart" and "GigCare"). Their numbers come from the study notes; change them only if the project changes.
