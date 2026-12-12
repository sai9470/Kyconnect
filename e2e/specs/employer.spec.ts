import { test, expect } from '../fixtures/test';
import { SIDEBAR } from '../fixtures/testData';

test.describe('Employer Admin flows', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('employer');
  });

  for (const label of SIDEBAR.employer) {
    test(`sidebar opens: ${label}`, async ({ shell, page }) => {
      await shell.openSidebarItem(label);
      await expect(page.locator('#app-root-container')).toBeVisible();
    });
  }

  test('subscription upgrade surfaces Stripe stub', async ({ shell, page, mocksReady }) => {
    void mocksReady;
    await shell.openSidebarItem('Manage Subscription');
    const upgrade = page.getByRole('button', { name: /upgrade plan/i }).first();
    await expect(upgrade).toBeVisible({ timeout: 10000 });
    await upgrade.click();
    await expect(page.getByText(/stripe|placeholder|billing/i).first()).toBeVisible({ timeout: 10000 });
  });
});
