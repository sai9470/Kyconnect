import { test, expect } from '../fixtures/test';

test.describe('Public browse', () => {
  test.beforeEach(async ({ apiReady }) => {
    void apiReady;
  });

  test('public jobs page opens from header', async ({ page, auth }) => {
    await auth.openLanding();
    const jobs = page.getByText(/search jobs/i).first();
    await jobs.click();
    await expect(page.locator('#public-jobs-container')).toBeVisible({ timeout: 15000 });
  });

  test('public talent page opens from header', async ({ page, auth }) => {
    await auth.openLanding();
    const talent = page.getByText(/search talent/i).first();
    await talent.click();
    await expect(page.locator('body')).toContainText(/talent|candidate|hotlist/i);
  });
});
