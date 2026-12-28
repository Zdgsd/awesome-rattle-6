# Contributing

Thank you for helping. This list is for people who want to use or learn from what is built with Rattle, so a short list of useful projects beats a long one.

## What gets in

1. **Rattle does the main work.** The core is in `.rt` files. Link a representative implementation and describe which properties have proofs. Keep tools for Rattle in the tools section.
2. **You can use it today.** It has a release, a live demo, a package to add, or documented build steps.
3. **It shows that it works.** It has tests, a machine-checkable proof or a comparison others can repeat.
4. **It has an open licence. Check the licence file before adding a library.**
5. **It says what is unfinished.** This matters most for security, money, personal data and partial ports.
6. **There is a specific reason to use it.** We can say who it helps and with what. Stars don't count.

A **best pick** meets all six rules. A listed project meets rules 1, 2, 5 and 6, and its entry says so when it has no tests.

An app or game that you can use as it is can be listed with no open licence, and its entry carries a **No licence found** or **Not open source** label. A library can't, because nobody could build on it.

A project comes off the list when it stops building on a recent Rattle version, disappears, or no longer meets the rules.

## Suggest a project

The quickest way is to [open a request](https://github.com/ashutoshpw/awesome-rattle/issues/new?template=project-request.yml). You can suggest your own project; say so.

To send a pull request instead:

1. Add one row to [`data/projects.csv`](data/projects.csv). Don't edit the project list in `README.md`, because it is generated.
2. Run `npm run build`, which updates `README.md`.
3. Run `npm run check`.

Use Node.js 24.5+ with npm or Bun as your script runner. No package installation is needed.

## The columns

| Column | What goes in it |
| --- | --- |
| `id` | A short name that never changes, like `rattle-by-example`. |
| `name` | The name the project uses. |
| `section` | One of the section ids in [`scripts/catalog.ts`](scripts/catalog.ts). |
| `tier` | `listed`, `best`, or `watch` for a promising project that isn't shown yet. |
| `description` | What it does, in one plain sentence of up to 160 characters. |
| `best_for` | Who it helps, and with what. Needed for a best pick. |
| `platforms` | Where the project says it runs or tests it. Empty if it doesn't say. Any of `linux`, `macos`, `windows`, `web`, `ios`, `android`, `playdate`, joined with `;`. |
| `get_it` | `download`, `package`, `browser` or `build`. |
| `install` | One command to copy, if there is one. Never a download piped into a shell. |
| `url` | The repository. |
| `demo_url` | A page where people can try it, if there is one. |
| `license` | The SPDX id, like `MIT`. `none` when there is no licence, `not-open` when the licence isn't an open one. |
| `source` | Direct GitHub blob link to the implementation you inspected. |
| `tests` | `yes` for tests, repeatable comparisons or proof checks. Otherwise `no`. |
| `last_verified` | The day someone last checked the project, as `YYYY-MM-DD`. |
| `status` | `built` if we compiled it and ran its tests, `read` if we only read the code. |
| `risk_notes` | Required. Explain what remains unchecked or unsupported. |

Write descriptions in your own words. Don't copy them from the project or from another list.

## The site

Run `npm run build`, then `python3 -m http.server 8080 --directory web` and open http://localhost:8080. The static site reads web/catalog.json. To refresh repository metadata, set GITHUB_TOKEN locally and run `npm run refresh` before rebuilding. Review any failures before committing. The refresh never changes review dates.

The catalogue scripts and issue form are adapted from [Awesome Blood](https://github.com/ashutoshpw/awesome-blood) under CC0.
