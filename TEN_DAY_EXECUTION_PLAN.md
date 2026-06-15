# 10-Day Jira to Playwright BDD Rollout Plan

Start date: 2026-06-01
Goal: Pull acceptance criteria from Jira, automate with Playwright BDD, run tests, and update Jira with automation status.

## Day-by-Day Plan

### Day 1 - Baseline Setup and First Passing Test
Status: Completed

Tasks:
- Confirm Node dependencies are installed.
- Confirm Playwright browser is installed.
- Run baseline BDD generation and sample test.

Success criteria:
- `npm run test:bdd` passes.

Output today:
- Baseline project verified and runnable.

### Day 2 - Jira Access Validation
Status: Pending

Tasks:
- Create `.env` from `.env.example`.
- Fill Jira credentials and a real issue key.
- Validate Jira issue fetch with script dry run.

Success criteria:
- Script can read issue summary and description from Jira.

### Day 3 - Acceptance Criteria Mapping
Status: Pending

Tasks:
- Inspect how acceptance criteria is stored in your Jira project.
- Set `JIRA_ACCEPTANCE_CRITERIA_FIELD` if needed.
- Validate extracted criteria lines from issue.

Success criteria:
- Extracted criteria lines are accurate and complete.

### Day 4 - Feature Generation Quality
Status: Pending

Tasks:
- Generate feature from one real Jira issue.
- Review generated scenario text and AC doc string.
- Improve wording rules if needed.

Success criteria:
- Generated feature is readable and reflects Jira AC.

### Day 5 - Step Definitions for Real App
Status: Pending

Tasks:
- Replace sample page assertions with real app flows.
- Add app-specific navigation and validation steps.

Success criteria:
- One meaningful real scenario passes locally.

### Day 6 - Test Data and Stability
Status: Pending

Tasks:
- Add predictable test data assumptions.
- Add robust waits and assertions to reduce flakiness.

Success criteria:
- 3 consecutive local runs pass.

### Day 7 - Jira Commenting and Traceability
Status: Pending

Tasks:
- Validate Jira comment formatting.
- Include issue key, timestamp, and pass/fail result in comment.

Success criteria:
- Jira receives clear automation completion comment.

### Day 8 - Failure Handling
Status: Pending

Tasks:
- Add failure comment path in Jira (if run fails).
- Ensure script exits with non-zero code on failures.

Success criteria:
- Jira receives pass/fail status and run details.

### Day 9 - Scale to Multiple Cards
Status: Pending

Tasks:
- Support running automation for a list of issue keys.
- Summarize multi-card results.

Success criteria:
- Multiple Jira cards can be automated in one command.

### Day 10 - Final Demo and Handover
Status: Pending

Tasks:
- Run full flow on one production-like issue.
- Capture command list and troubleshooting notes.
- Finalize operational runbook.

Success criteria:
- Repeatable end-to-end execution documented and verified.

## Daily Operating Commands

Install dependencies:

```bash
npm install
```

Install browser:

```bash
npx playwright install chromium
```

Run BDD baseline:

```bash
npm run test:bdd
```

Run Jira automation for one issue:

```bash
npm run automate:jira -- --issue=PROJ-123
```

## Next Action (Day 2)

- Create `.env` from `.env.example`.
- Fill Jira credentials.
- Run Jira automation with a real issue key.
