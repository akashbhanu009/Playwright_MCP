import type { Locator, Page } from '@playwright/test';

export class EmployeeProfilePage {
  readonly fullNameHeading: Locator;

  constructor(page: Page, employeeFullName: string) {
    this.fullNameHeading = page.getByRole('heading', { name: employeeFullName });
  }
}
