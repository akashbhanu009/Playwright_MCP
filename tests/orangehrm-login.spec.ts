import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

test('logs in and displays the dashboard', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.login('Admin', 'admin123');

  await expect(page).toHaveURL(/\/dashboard\/index$/);
  await expect(dashboardPage.heading).toBeVisible();
});
