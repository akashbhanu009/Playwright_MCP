import { test, expect } from '@playwright/test';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { EmployeeProfilePage } from '../pages/EmployeeProfilePage';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

test('adds an employee and displays their profile', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const pimPage = new PimPage(page);
  const addEmployeePage = new AddEmployeePage(page);
  const employeeProfilePage = new EmployeeProfilePage(page, 'John123 Doe456');

  await loginPage.login('Admin', 'admin123');
  await pimPage.open();
  await pimPage.openAddEmployee();
  await addEmployeePage.addEmployee('John123', 'Doe456');

  await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/);
  await expect(employeeProfilePage.fullNameHeading).toBeVisible({ timeout: 15_000 });
});
