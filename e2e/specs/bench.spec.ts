import { test, expect } from '../fixtures/test';
import { SIDEBAR } from '../fixtures/testData';

test.describe('Bench Sales flows', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('bench');
  });

  for (const label of SIDEBAR.bench) {
    test(`sidebar opens: ${label}`, async ({ shell, page }) => {
      await shell.openSidebarItem(label);
      await expect(page.locator('#app-root-container')).toBeVisible();
    });
  }

  test('Onboard Candidate CTA opens form', async ({ shell, page }) => {
    await shell.clickPrimaryCta(/onboard candidate/i);
    await expect(page.getByText(/onboard/i).first()).toBeVisible({ timeout: 15000 });
  });
});
