import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

type ExpectedResult = 'Dashboard' | 'Invalid credentials';

interface LoginData {
  Username: string;
  Password: string;
  Expected: ExpectedResult;
}

const csvPath = join(__dirname, '../test_data/loginData.csv');
const loginData = parse<LoginData>(readFileSync(csvPath, 'utf8'), {
  columns: true,
  skip_empty_lines: true,
  trim: true,
});

if (loginData.length === 0) {
  throw new Error(`No login test data found in ${csvPath}`);
}

for (const [index, row] of loginData.entries()) {
  if (!row.Username || !row.Password || !row.Expected) {
    throw new Error(`Incomplete login data on CSV row ${index + 2}`);
  }
  if (row.Expected !== 'Dashboard' && row.Expected !== 'Invalid credentials') {
    throw new Error(`Unsupported expected result on CSV row ${index + 2}: ${row.Expected}`);
  }
}

test.describe('CSV-driven login validation', () => {
  test.afterEach(async ({}, testInfo) => {
    const result = testInfo.status === 'passed' ? 'PASS' : 'FAIL';
    console.log(`${result}: ${testInfo.title}`);
  });

  for (const data of loginData) {
    test(`${data.Username} expects ${data.Expected}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.login(data.Username, data.Password);

      if (data.Expected === 'Dashboard') {
        const dashboardPage = new DashboardPage(page);
        await expect(page).toHaveURL(/\/dashboard\/index$/);
        await expect(dashboardPage.heading).toBeVisible();
      } else {
        await expect(loginPage.invalidCredentialsMessage).toBeVisible();
      }
    });
  }
});
