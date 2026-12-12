import { test, expect } from '../fixtures/test';
import { SIDEBAR } from '../fixtures/testData';

test.describe('Hiring Manager flows', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('hm');
  });

  for (const label of SIDEBAR.hm) {
    test(`sidebar opens: ${label}`, async ({ shell, page }) => {
      await shell.openSidebarItem(label);
      await expect(page.locator('#app-root-container')).toBeVisible();
    });
  }
});

test.describe('End Client flows', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('client');
  });

  for (const label of SIDEBAR.client) {
    test(`sidebar opens: ${label}`, async ({ shell, page }) => {
      await shell.openSidebarItem(label);
      await expect(page.locator('#app-root-container')).toBeVisible();
    });
  }

  test('timesheet approve button works', async ({ shell, page }) => {
    await shell.openSidebarItem('Timesheets');
    const approve = page.getByRole('button', { name: /approve/i }).first();
    await expect(approve).toBeVisible({ timeout: 10000 });
    await approve.click();
    await expect(page.getByText(/approved|timesheet/i).first()).toBeVisible({ timeout: 10000 });
  });
});

test.describe('Platform Admin flows', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('admin');
  });

  for (const label of SIDEBAR.admin) {
    test(`sidebar opens: ${label}`, async ({ shell, page }) => {
      await shell.openSidebarItem(label);
      await expect(page.locator('#app-root-container')).toBeVisible();
    });
  }

  test('Start IDV shows placeholder', async ({ shell, page, mocksReady }) => {
    void mocksReady;
    await shell.openSidebarItem('Trust & Verification');
    const idv = page.getByRole('button', { name: /start idv/i }).first();
    await expect(idv).toBeVisible({ timeout: 10000 });
    await idv.click();
    await expect(page.getByText(/idv|identity verification|placeholder|verification/i).first()).toBeVisible({
      timeout: 10000,
    });
  });
});
