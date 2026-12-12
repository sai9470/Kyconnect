import { test, expect } from '../fixtures/test';
import { SIDEBAR } from '../fixtures/testData';

test.describe('Recruiter flows', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('recruiter');
  });

  const panelByLabel: Record<string, string> = {
    Notifications: '#notifications-center',
    'Analytics & Reports': '#analytics-reports',
    'Documents Vault': '#documents-vault',
    Settings: '#settings-page',
    'Help & Support': '#help-support',
  };

  for (const label of SIDEBAR.recruiter) {
    test(`sidebar opens: ${label}`, async ({ shell, page }) => {
      await shell.openSidebarItem(label);
      const panel = panelByLabel[label];
      if (panel) {
        await expect(page.locator(panel)).toBeVisible({ timeout: 15000 });
      } else {
        await expect(page.locator('#app-root-container')).toBeVisible();
      }
    });
  }

  test('Post a Job CTA opens create form', async ({ shell, page }) => {
    await shell.clickPrimaryCta(/post a job/i);
    await expect(page.getByText(/create job posting/i).first()).toBeVisible({ timeout: 15000 });
  });
});
