# Dojo LMS Lite — E2E Tests

Playwright end-to-end tests for [Dojo LMS Lite](https://github.com/qa-senpai/dojo.lms.lite).

> **AI-generated tests.** The tests and page objects in this repo are generated with
> [Claude Code](https://claude.com/claude-code), using the agents and skills in `.claude/`.
> You need Claude Code to generate or update tests. You do not need it to run them.

## Preconditions

- Node.js 22.17 or newer
- Git
- [Claude Code](https://claude.com/claude-code), only for generating tests

## Setup

```bash
git clone https://github.com/olhaDi/dojoLite.git
cd dojoLite
npm ci

# The app under test lives in its own repo, cloned into dojo.lms.lite/ (git-ignored)
git clone https://github.com/qa-senpai/dojo.lms.lite.git dojo.lms.lite
cd dojo.lms.lite && npm ci && npm run build && cd ..

npx playwright install chromium
```

## Run tests

```bash
npx playwright test
```

Playwright starts the built app on `http://127.0.0.1:3106` with a fresh, seeded database.

To test an app that is already running, set `BASE_URL`:

```bash
BASE_URL=http://localhost:3000 npx playwright test     # bash
$env:BASE_URL="http://localhost:3000"; npx playwright test   # PowerShell
```

Run a subset by tag or test ID:

```bash
npx playwright test --grep @smoke      # tags: @auth, @smoke, @regression, @student, ...
npx playwright test --grep AUTH-001    # one test by its ID
```

Open the last HTML report with `npx playwright show-report`.

## Project structure

```
e2e-tests/
  data/      test users
  pages/     page objects
  tests/     <feature>-tests.spec.ts
specs/       test plans
.claude/     Claude Code agents and skills for planning and generating tests
```

## Generating tests with Claude Code

1. Ask the `playwright-test-planner` agent for a plan; it saves `specs/<feature>.plan.md`.
2. Ask the `playwright-test-generator` agent to turn the plan into tests.
3. If a test fails, ask the `playwright-test-healer` agent to fix it.

Conventions for tests and page objects are in [AGENTS.md](AGENTS.md).

## CI

The **Playwright Tests** workflow runs on demand. Start it in **Actions → Playwright Tests → Run
workflow**, or with:

```bash
gh workflow run playwright.yml --ref final-project-1
```

## Code checks

```bash
npm run check   # typecheck, lint, format check
```
