import { test, expect } from '../fixtures/test';

/**
 * Own-signup seekers start with assessments incomplete.
 * Locked nav items redirect to Skill Assessments (sidebar isLocked).
 * Public Profile + Post-Placement stay reachable before assessments complete.
 */
const SEEKER_NAV: { label: string; panel: string }[] = [
  { label: 'Dashboard', panel: '#seeker-assessment-page' },
  { label: 'Profile Page', panel: '#seeker-assessment-page' },
  { label: 'Public Profile', panel: '#seeker-public-profile-panel' },
  { label: 'Post-Placement', panel: '#seeker-placement-panel' },
  { label: 'Jobs', panel: '#seeker-assessment-page' },
  { label: 'Skill Assessments', panel: '#seeker-assessment-page' },
  { label: 'Recruiter Inquiries', panel: '#seeker-assessment-page' },
];

test.describe('Job Seeker flows', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('seeker');
  });

  for (const item of SEEKER_NAV) {
    test(`sidebar opens: ${item.label}`, async ({ shell, page }) => {
      await shell.openSidebarItem(item.label);
      await expect(page.locator(item.panel)).toBeVisible({ timeout: 15000 });
    });
  }
});
