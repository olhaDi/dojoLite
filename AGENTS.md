# AGENTS.md

Guidance for AI coding agents working in this repo.

## Project

Playwright + TypeScript end-to-end tests for [Dojo LMS Lite](https://github.com/qa-senpai/dojo.lms.lite).
The app is a separate repo cloned into `dojo.lms.lite/` (git-ignored). **Never edit anything in
`dojo.lms.lite/`.**

## Layout

```
e2e-tests/
  data/users.ts        seeded accounts (USERS.admin, USERS.student)
  pages/               page objects: <Name>Page.ts + <Name>PageLocators.ts, extend BasePage
  tests/               <feature>-tests.spec.ts, plus seed.spec.ts
specs/                 test plans (<feature>.plan.md)
.claude/agents/        playwright-test-planner, -generator, -healer
.claude/skills/        page-object-creator, create-playwright-seed, playwright-cli
.github/workflows/     playwright.yml (manual trigger)
playwright.config.ts   starts the built app on 127.0.0.1:3106 with a fresh seeded DB
```

## Commands

```bash
npx playwright test                          # all tests (needs the app built in dojo.lms.lite/)
npx playwright test --grep @smoke            # by tag
npx playwright test --grep AUTH-001          # by ID
BASE_URL=http://localhost:3000 npx playwright test   # against an already running app
npm run check                                # typecheck + lint + format check + spellcheck
```

Run `npm run check` and the affected tests before you report work as done.

## Test conventions

- One file per feature: `e2e-tests/tests/<feature>-tests.spec.ts`, with one `test.describe` per feature.
- Test title: `<ID> <scenario name>`. ID format is `<AREA>-<NNN>` (e.g. `AUTH-001`). IDs are unique and
  never reused. Find the next free number with `grep -rhoE "[A-Z]+-[0-9]{3}" e2e-tests/tests`.
- Tags go in the details object, not the title: `test("<title>", { tag: [...] }, ...)`. Use one feature tag
  (`@auth`, `@courses`, ...), one level tag (`@smoke` or `@regression`), and a role tag (`@admin`,
  `@student`) when it applies.
- Wrap each plan step in `await test.step("<n>. <step text>", async () => { ... })`.
- Use page objects and `USERS`. Never hard-code credentials. Shared setup goes in `test.beforeEach`.

## Page objects

- Follow `.claude/skills/page-object-creator/SKILL.md`.
- The app has **no `data-test` attributes**, so use `getByLabel` / `getByRole` with `exact: true`.
  The UI is in Ukrainian; copy the text exactly.
- Assertion methods start with `expect` and use web-first assertions. ESLint counts `expect*` methods as
  assertions.
- Never use `waitForTimeout`, `networkidle` or `page.pause()`.

## Code style

Prettier (double quotes, printWidth 100, LF) and type-aware ESLint with `eslint-plugin-playwright`.
CSpell checks English and Ukrainian (`cspell.json`); add real project words to its `words` list.
TypeScript is strict.

## Known issues

- With `--debug=cli`, `playwright-cli resume` runs the seed to completion and closes the browser. Until
  that is fixed, record steps against a running app (e.g. `npx playwright-cli open http://localhost:3000/sign-in`).
- The `playwright-test-generator` agent still says "one test per file". Follow this file instead
  (one file per feature).

## Git

Work on `final-project-1`. Commit only when asked.
