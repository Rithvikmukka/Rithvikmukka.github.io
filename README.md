# rithvikmukka.github.io

My portfolio: **https://rithvikmukka.github.io/**

The site is an interactive terminal on a Windows-style desktop. Visitors can type commands such as `about`, `projects`, `skills`, `leetcode`, `resume` and `contact`, or simply click; every command also has a button. Each project opens in its own window, which can be dragged, maximised and closed, and three of them contain interactive figures. The taskbar is the navigation.

It is one static page of plain HTML, CSS and JavaScript, with no build step and no dependencies, served by GitHub Pages.

## What's on the site

- **Final-year project:** SLAMLab. Team 98's edge-based multi-robot system for collaborative SLAM: robots that map a building together.
- **Team projects:** an emergency network that reprograms itself (SDN), slot booking across a cluster of servers (Go), GigCare (parametric insurance for delivery riders; Diamond Tier, Guidewire DEVTrails 2026), Safe Safar (decentralised aircraft collision avoidance), verifiable medical prescriptions, and a crop disease diagnosis app in four Indian languages. Each project window has a "My focus" line.
- Education, skills, LeetCode counts (updated daily), the résumé, and contact links.
- Links to the [study notes](https://rithvikmukka.github.io/interview-hub/), which explain each main project in depth.

Every project window can be linked to directly, for example https://rithvikmukka.github.io/#slam or `/#sdn`, `/#ev`, `/#gigcare`, `/#safesafar`, `/#prescriptions`, `/#crop`.

## Repository layout

```text
index.html                      the page: desktop, terminal, taskbar, project windows
assets/portfolio.css            all styles
assets/portfolio.js             command engine, windows, figures, LeetCode counts
assets/fonts/                   Cascadia Code and Geist, self-hosted (SIL Open Font License)
assets/RithvikMukka_Resume.pdf  web copy of the résumé, phone number removed
data/leetcode.json              solved counts, refreshed by the workflow below
.github/workflows/leetcode.yml   daily LeetCode update; commits only when counts change
CLAUDE.md                       design rules: read before changing the look
docs/                           documentation (below)
```

## Documentation

| Guide | What it covers |
| --- | --- |
| [How the site works](docs/architecture.md) | Page structure, the command engine, windows, figures, responsive layout, accessibility, the LeetCode data flow. |
| [Editing the content](docs/editing-content.md) | Wording rules; adding a project or a command; updating the résumé, details and the final-year project. |
| [Design system](docs/design-system.md) | Tokens, output classes, components, icons and motion. |
| [Deployment and testing](docs/deployment-and-testing.md) | Hosting, local preview, the pre-publish checklist, the LeetCode workflow, privacy. |
| [Projects on the site](docs/projects.md) | Each project's repository, sources of facts and links. |
| [Portfolio review](docs/portfolio-review.md) | The latest assessment: verdict, what works, what is still weak, and what was fixed. |

## Preview locally

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Credits

Icons: [Bootstrap Icons](https://icons.getbootstrap.com/) (MIT) and [Simple Icons](https://simpleicons.org/) (CC0). Fonts: [Cascadia Code](https://github.com/microsoft/cascadia-code) and [Geist](https://vercel.com/font) (SIL Open Font License). The Windows-style look is drawn from original shapes and gradients; no Microsoft artwork is used.
