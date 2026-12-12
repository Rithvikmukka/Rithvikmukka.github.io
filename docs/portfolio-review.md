# Portfolio review

An assessment of the site as a portfolio: what works, what is still weak, and what was fixed. Update it after each review.

## Verdict (12 December 2026)

It stands out and earns trust: results show on the first screen, three projects have working interactive figures, and the team wording is honest.
Its weak spots are that most projects have no screenshots or live demos, and a recruiter in a hurry still has to click to see anything beyond the highlights; adding project images would help most.

## What works

- **Distinctive concept.** A terminal on a Windows-style desktop is memorable, and every command can be clicked as well as typed.
- **Results up front.** `about` shows the status, the final-year project and three highlights with their numbers (69.3% → 100% urgent messages on time, Diamond Tier at DEVTrails 2026, no double bookings).
- **Easy to find your way.** The terminal opens with a "How to get around" guide. When it is minimised, the desktop shows the name, education, status, quick actions and highlight cards.
- **Evidence you can try.** Interactive figures in the emergency network, EV charging cluster and GigCare windows.
- **Honest framing.** Every project is a team project, with one "My focus" line per window. The study notes use the same wording.
- **Technically sound.** About 80 KB in total, loads in about a second, no third-party scripts, a Content Security Policy, HTTPS only, and the phone number is not in any version of the résumé.

## Still weak (open)

| Issue | Why it matters | Next step |
| --- | --- | --- |
| Most projects have no screenshots | Recruiters skim pictures before text | Add screenshots of the GigCare dashboards, the crop app's diagnosis screen and the SDN results |
| Few live demos | "Try it" is stronger than "read about it" | Turn on GitHub Pages for Safe Safar (Settings → Pages → `main` / root), then add a "Try the simulation" link |
| The interface still takes a click | A recruiter in a hurry may not explore | Keep the first screen and the desktop cards up to date with the strongest results |
| LeetCode count is modest | 38 solved with no hard problems is not yet a strength | It stays behind the `leetcode` command until it grows |
| The résumé doesn't mention the final-year project | The site leads with SLAMLab, the résumé leaves it out | Left as it is for now, by choice |

## Fixed in the December 2026 review

- Highlights with results on the first screen; the status now says internships, and full-time roles from 2027.
- "My focus" line in every project window; readable project names on icons, tiles and taskbar buttons.
- Crop disease window rewritten from the team repository (`integ` branch); prescriptions dated Feb 2026; publication links to IEEE DataPort.
- LeetCode moved off the chips and the Start menu.
- Desktop icons fit a 1366×768 screen; `#id` links open their windows again; `#constructor`-style links no longer throw; faint text contrast raised to 5.3:1; the name is the page's `<h1>`.
- Content Security Policy, validated LeetCode data, internal docs kept off the published site.
- Study notes: "My part" became "My focus", without commit counts or solo-credit wording.
- Terminal guide on start-up, and the desktop centrepiece for when the terminal is minimised.
