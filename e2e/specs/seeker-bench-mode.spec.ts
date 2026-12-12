import { test, expect } from '../fixtures/test';

test.describe('Job Seeker bench-sales sidebar mode', () => {
  test('role toggle restricts nav to bench-sales set', async ({ apiReady, auth, shell, page }) => {
    void apiReady;
    await auth.loginAs('seeker');
    await shell.openSidebarItem('Skill Assessments');
    await page.getByRole('button', { name: /pass all tests/i }).click();
    await shell.openSidebarItem('Dashboard');
    await expect(page.locator('#seeker-dashboard-panel')).toBeVisible({ timeout: 15000 });

    // Toggle to Bench Sales signup mode on unlocked dashboard
    const benchToggle = page.getByRole('button', { name: /bench sales signup|bench sales/i }).first();
    await expect(benchToggle).toBeVisible({ timeout: 10000 });
    await benchToggle.click();

    // Restricted sidebar: Public Profile / Post-Placement / Jobs should disappear
    await expect(page.locator('#left-sidebar').getByRole('button', { name: /public profile/i })).toHaveCount(0);
    await expect(page.locator('#left-sidebar').getByRole('button', { name: /post-placement/i })).toHaveCount(0);
    await expect(page.locator('#left-sidebar').getByRole('button', { name: /^jobs$/i })).toHaveCount(0);
    await expect(page.locator('#left-sidebar').getByRole('button', { name: /skill assessments/i })).toBeVisible();
    await expect(page.locator('#left-sidebar').getByRole('button', { name: /recruiter inquiries/i })).toBeVisible();
  });
});
