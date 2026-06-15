require('dotenv').config();

const path = require('path');
const { execSync } = require('child_process');
const { getIssue, addIssueComment } = require('./jira-client');
const {
  adfFieldToText,
  extractAcceptanceCriteria,
  writeFeatureFromIssue
} = require('./jira-utils');

function getIssueKey() {
  const cliArg = process.argv.find((arg) => arg.startsWith('--issue='));
  if (cliArg) {
    return cliArg.split('=')[1];
  }
  return process.env.ISSUE_KEY;
}

function requireEnv(name) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value.trim();
}

function runCommand(command) {
  execSync(command, { stdio: 'inherit' });
}

async function main() {
  const issueKey = getIssueKey();
  if (!issueKey) {
    throw new Error('Provide issue key with --issue=ABC-123 or ISSUE_KEY env var.');
  }

  const baseUrl = requireEnv('JIRA_BASE_URL');
  const email = requireEnv('JIRA_EMAIL');
  const apiToken = requireEnv('JIRA_API_TOKEN');
  const acceptanceCriteriaFieldId = process.env.JIRA_ACCEPTANCE_CRITERIA_FIELD || '';
  const repoRoot = path.resolve(__dirname, '..');

  console.log(`[1/5] Fetching Jira issue ${issueKey}...`);
  const issue = await getIssue({
    baseUrl,
    email,
    apiToken,
    issueKey,
    acceptanceCriteriaFieldId
  });

  const summary = (issue.fields.summary || 'No summary').replace(/\s+/g, ' ').trim();
  const descriptionText = adfFieldToText(issue.fields.description);
  const customFieldText = acceptanceCriteriaFieldId
    ? adfFieldToText(issue.fields[acceptanceCriteriaFieldId])
    : '';

  const acceptanceCriteria = extractAcceptanceCriteria({
    descriptionText,
    fieldText: customFieldText
  });

  console.log(`[2/5] Generating feature from acceptance criteria (${acceptanceCriteria.length} items)...`);
  const featureFile = writeFeatureFromIssue({
    repoRoot,
    issueKey,
    summary,
    acceptanceCriteria
  });
  console.log(`Generated: ${featureFile}`);

  console.log('[3/5] Generating Playwright-BDD tests...');
  runCommand('npx bddgen');

  console.log('[4/5] Running Playwright tests...');
  runCommand('npx playwright test');

  const comment = `Automation completed with Playwright BDD on ${new Date().toISOString()}. Feature generated from acceptance criteria and test run passed.`;
  console.log('[5/5] Posting automation status back to Jira...');
  await addIssueComment({
    baseUrl,
    email,
    apiToken,
    issueKey,
    comment
  });

  console.log(`Done. Jira card ${issueKey} has been updated as automated.`);
}

main().catch(async (error) => {
  console.error('Automation flow failed:', error.message);
  process.exitCode = 1;
});
