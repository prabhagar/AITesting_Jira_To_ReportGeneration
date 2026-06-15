const { createBdd } = require('playwright-bdd');
const { expect } = require('@playwright/test');

const { Given, Then } = createBdd();

Given('I open the sample page', async ({ page }) => {
  await page.goto('/');
});

Then('I should see the page heading', async ({ page }) => {
  await expect(page.locator('h1')).toContainText('Playwright enables reliable web automation');
});

Then('Jira acceptance criteria should be documented', async ({}, docString) => {
  const criteriaLines = docString
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  expect(criteriaLines.length).toBeGreaterThan(0);
});
