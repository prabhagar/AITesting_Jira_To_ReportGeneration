require('dotenv').config();

const { defineConfig } = require('@playwright/test');
const { defineBddConfig } = require('playwright-bdd');

const testDir = defineBddConfig({
  paths: ['features/generated/**/*.feature'],
  require: ['features/step-definitions/**/*.js']
});

module.exports = defineConfig({
  testDir,
  fullyParallel: false,
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],
  timeout: 30_000,
  use: {
    baseURL: process.env.TARGET_BASE_URL || 'https://example.com',
    video: 'on',
    trace: 'on-first-retry'
  }
});
