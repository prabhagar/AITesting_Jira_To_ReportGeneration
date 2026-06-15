# Jira to Playwright BDD Automation Sample

This project demonstrates an end-to-end automation workflow:

1. Read a Jira card.
2. Extract acceptance criteria from Jira.
3. Generate a Playwright BDD feature from that criteria.
4. Run the Playwright test.
5. Update the Jira card with a comment that the card is automated.

## Prerequisites

- Node.js 18+
- A Jira Cloud project
- Jira API token

## Setup

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browser binaries:

```bash
npx playwright install
```

3. Copy env file and fill credentials:

```bash
cp .env.example .env
```

Required variables:

- `JIRA_BASE_URL` (example: `https://your-domain.atlassian.net`)
- `JIRA_EMAIL`
- `JIRA_API_TOKEN`

Optional:

- `JIRA_ACCEPTANCE_CRITERIA_FIELD` (custom field id like `customfield_12345`)
- `ISSUE_KEY` (default Jira issue key if not passed in CLI)
- `TARGET_BASE_URL` (default `https://example.com` for sample smoke test)

## Run Jira-driven Automation

Use a Jira issue key directly:

```bash
npm run automate:jira -- --issue=PROJ-123
```

Or set `ISSUE_KEY` in `.env` and run:

```bash
npm run automate:jira
```

This fetches the Jira issue, extracts acceptance criteria, generates the BDD feature, runs Playwright, and writes the HTML report to `playwright-report/index.html`.
Only features generated under `features/generated` are executed, so the selected Jira issue is the one under test.

## What Gets Generated

- Generated feature file: `features/generated/<ISSUE_KEY>.feature`
- BDD glue code: `features/step-definitions/jira.steps.js`
- Jira update: comment posted to the issue when tests pass
- HTML report: `playwright-report/index.html`

You can also run generation manually with:

```bash
npm run bdd:generate
```

## Notes

- This includes a sample smoke test against the page at `TARGET_BASE_URL`.
- You can replace the step definitions with app-specific checks once connected to your environment.

## 10-Day Guided Rollout

Follow the day-by-day execution checklist in `TEN_DAY_EXECUTION_PLAN.md`.
