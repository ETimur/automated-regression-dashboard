# automated-regression-dashboard

TypeScript Playwright regression suite with Allure results and a GitHub Pages
dashboard workflow.

## What is included

- Playwright test runner configured for local and CI runs.
- Page object model scaffold under `src/pages`.
- Regression smoke example under `tests/regression`.
- Allure reporter output in `allure-results`.
- GitHub Actions workflow that shards tests, builds an Allure report, and
  publishes dashboard history to GitHub Pages.

## Local setup

```bash
npm ci
npx playwright install chromium
npm run test:regression
```

Open the HTML report locally:

```bash
npm run allure:generate
npm run allure:open
```

## Configuration

Set `BASE_URL` to point tests at the application under test:

```bash
BASE_URL="https://example.com" npm run test:regression
```

If `BASE_URL` is not set, the included example uses `https://example.com`.
