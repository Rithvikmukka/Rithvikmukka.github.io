# rithvikmukka.github.io

My portfolio. One page of plain HTML, CSS and JavaScript, no build step.

- `index.html`: the page. `assets/portfolio.css` and `assets/portfolio.js` hold the styles and the interactive figures.
- `assets/fonts/`: Cascadia Code (terminal) and Geist (fallback for window text), self-hosted (SIL Open Font License).
- `CLAUDE.md`: the design rules and tokens. Read it before changing the look.
- `assets/RithvikMukka_Resume.pdf`: web copy of my résumé, with the phone number removed. Replace this file to update it.
- `data/leetcode.json`: solved counts. `.github/workflows/leetcode.yml` refreshes it once a day and commits only when the numbers change. Run it by hand from the Actions tab.

To preview locally: `python -m http.server` in this folder, then open http://localhost:8000.

Study notes for the projects live in a separate repo: https://github.com/Rithvikmukka/interview-hub
