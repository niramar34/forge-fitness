# Forge

Gym and workout tracker, installed as a PWA from Chrome or Safari on Android and iPhone.

## Stack

- No build step: plain JavaScript files loaded by `index.html`. React 18 and htm from a CDN (no JSX, no bundler), Tailwind from its CDN. No Next.js, no shadcn/ui.
- Deploys from `main` to Vercel.
- File roles are listed under "Architecture" in `README.md`.

## Rules

- Bump `V` in `sw.js` on every change to the app, so installed copies update.
- The UI is written in English and translated through `he.js`. Add Hebrew for every new string and check the RTL layout.
- Keep existing storage names (`overload_db`, `overload:*`) so user data keeps loading.
- Run locally with `npx serve .`

## Which skill to use

| Task | Skill |
| --- | --- |
| New feature or behaviour change | `brainstorming`, then `writing-plans` |
| Vague idea, or stress-testing a plan | `idea-refine` (`grill-me` only when asked) |
| Carrying out a plan | `executing-plans` or `subagent-driven-development` |
| Independent parallel tasks, isolated work | `dispatching-parallel-agents`, `using-git-worktrees` |
| Implementing a feature or bugfix | `test-driven-development` |
| Bug or unexpected behaviour | `systematic-debugging` |
| UI design and styling | `frontend-design`, `ui-ux-pro-max` |
| UI and accessibility review | `web-design-guidelines` |
| Testing in a browser | `webapp-testing` |
| React code | `vercel-react-best-practices` (React rules only; ignore Next.js and JSX/bundler advice) |
| Library documentation | `find-docs` |
| Review | `requesting-code-review`, `receiving-code-review`, `code-review-and-quality` |
| Cleaning up working code | `code-simplification` |
| Before saying something is done | `verification-before-completion` |
| Wrapping up a branch | `finishing-a-development-branch` |

For small, clear fixes (text, spacing, colour, a one-line bug) skip `brainstorming` and `writing-plans`: make the change and verify it.

Browser emulation does not replace a real iPhone check for install, offline use and notifications.
