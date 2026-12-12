import { test, expect } from '../fixtures/test';
import { PASSWORD, USERS } from '../fixtures/testData';

test.describe('Every demo role can sign in', () => {
  const roles = Object.keys(USERS) as (keyof typeof USERS)[];

  for (const key of roles) {
    test(`login as ${USERS[key].role}`, async ({ apiReady, auth, shell, page }) => {
      void apiReady;
      await auth.loginAs(key);
      await shell.expectLoggedIn();
      await expect(page.locator('#user-profile-badge')).toContainText(
        key === 'seeker' ? /seeker/i : new RegExp(USERS[key].role.split(' ')[0], 'i'),
      );
    });
  }
});

test.describe('Seeker assessment unlock path', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('seeker');
  });

  test('Pass All Tests unlocks Dashboard', async ({ shell, page }) => {
    await shell.openSidebarItem('Skill Assessments');
    await expect(page.locator('#seeker-assessment-page')).toBeVisible();
    await page.getByRole('button', { name: /pass all tests/i }).click();
    await expect(page.getByText(/unlocked|congratulations|passed/i).first()).toBeVisible({
      timeout: 10000,
    });
    // Locked items become reachable after unlock
    await shell.openSidebarItem('Dashboard');
    await expect(page.locator('#seeker-dashboard-panel')).toBeVisible({ timeout: 15000 });
  });

  test('Simulate 1 Fail keeps gate locked', async ({ shell, page }) => {
    await shell.openSidebarItem('Skill Assessments');
    await page.getByRole('button', { name: /simulate 1 fail/i }).click();
    await shell.openSidebarItem('Dashboard');
    await expect(page.locator('#seeker-assessment-page')).toBeVisible({ timeout: 10000 });
  });
});

test.describe('Recruiter deep actions', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('recruiter');
  });

  test('create job submit publishes requirement', async ({ shell, page }) => {
    await shell.clickPrimaryCta(/post a job/i);
    await expect(page.locator('#full-create-job-page-container')).toBeVisible();
    await page.locator('#full-create-job-page-container input').first().fill('E2E Staff Software Engineer');
    // Contract type select — first select that still says Select
    const selects = page.locator('#full-create-job-page-container select');
    const count = await selects.count();
    for (let i = 0; i < count; i++) {
      const val = await selects.nth(i).inputValue().catch(() => '');
      if (val === 'Select' || val.toLowerCase().includes('select')) {
        const options = selects.nth(i).locator('option');
        const optCount = await options.count();
        if (optCount > 1) {
          await selects.nth(i).selectOption({ index: 1 });
          break;
        }
      }
    }
    // State select
    for (let i = 0; i < count; i++) {
      const text = await selects.nth(i).locator('option').first().textContent();
      if (/select state/i.test(text || '')) {
        await selects.nth(i).selectOption({ index: 1 });
        break;
      }
    }
    const desc =
      'E2E published job description with enough characters to satisfy the one hundred fifty character minimum validation rule for Create Job Posting on KyConnect.';
    await page.locator('#full-create-job-page-container textarea').first().fill(desc);
    await page.locator('#full-create-job-page-container button[type="submit"]').click();
    await expect(page.getByText(/published|job requirement/i).first()).toBeVisible({ timeout: 15000 });
  });

  test('ATS sync shows placeholder', async ({ page }) => {
    await page.locator('#sync-ats-profile-btn').click();
    await expect(page.locator('#ats-sync-placeholder')).toBeVisible({ timeout: 10000 });
  });

  test('open candidate card from home feed', async ({ page }) => {
    await expect(page.locator('#feed-panel')).toBeVisible();
    const view = page.getByRole('button', { name: /view hotlist profile/i }).first();
    await expect(view).toBeVisible({ timeout: 10000 });
    await view.click();
    await expect(
      page.getByText(/skills|experience|visa|hotlist|profile|years/i).first(),
    ).toBeVisible({ timeout: 10000 });
  });

  test('messaging widget opens', async ({ page }) => {
    await page.locator('#collapsed-messaging-button').click();
    await expect(page.locator('#floating-messaging-card')).toBeVisible({ timeout: 10000 });
  });

  test('account settings opens from profile menu', async ({ page }) => {
    await page.locator('#user-profile-badge').click();
    await page.locator('#profile-dropdown-account-profile-btn').click();
    await expect(page.getByText(/account|profile|settings/i).first()).toBeVisible({ timeout: 10000 });
  });

  test('notifications mark all read', async ({ shell, page }) => {
    await shell.openSidebarItem('Notifications');
    await expect(page.locator('#notifications-center')).toBeVisible();
    await page.getByRole('button', { name: /mark all read/i }).click();
  });

  test('documents upload control is present', async ({ shell, page }) => {
    await shell.openSidebarItem('Documents Vault');
    await expect(page.locator('#documents-vault')).toBeVisible();
    await expect(page.getByRole('button', { name: /upload/i }).first()).toBeVisible();
  });
});

test.describe('Bench deep actions', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('bench');
  });

  test('search requirements page loads', async ({ shell, page }) => {
    await shell.openSidebarItem('Search Requirements');
    await expect(page.getByText(/requirement|search|job|filter/i).first()).toBeVisible({
      timeout: 15000,
    });
  });

  test('hotlist page loads with marketing card', async ({ shell, page }) => {
    await shell.openSidebarItem('My Hotlist');
    await expect(page.getByText(/hotlist|approved|candidate|market/i).first()).toBeVisible({
      timeout: 15000,
    });
  });
});

test.describe('Employer deep actions', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('employer');
  });

  test('candidate approvals shows approve action', async ({ shell, page }) => {
    await shell.openSidebarItem('Candidate Approvals');
    await expect(page.getByText(/candidate|approval|bench/i).first()).toBeVisible({ timeout: 10000 });
    const approve = page.getByRole('button', { name: /approve/i }).first();
    await expect(approve).toBeVisible({ timeout: 10000 });
    await approve.click();
  });

  test('clients & accounts panel loads', async ({ shell, page }) => {
    await shell.openSidebarItem('Clients & Accounts');
    await expect(page.getByText(/client|account|end client/i).first()).toBeVisible({ timeout: 10000 });
  });
});

test.describe('Admin / client / HM deep actions', () => {
  test('admin disputes review case', async ({ apiReady, auth, shell, page }) => {
    void apiReady;
    await auth.loginAs('admin');
    await shell.openSidebarItem('Disputes & Moderation');
    await expect(page.getByText(/dispute|moderation|case|resolved/i).first()).toBeVisible({
      timeout: 10000,
    });
    const review = page.getByRole('button', { name: /review case/i }).first();
    if (await review.isVisible().catch(() => false)) {
      await review.click();
    }
  });

  test('client can reject a timesheet', async ({ apiReady, auth, shell, page }) => {
    void apiReady;
    await auth.loginAs('client');
    await shell.openSidebarItem('Timesheets');
    const reject = page.getByRole('button', { name: /reject/i }).first();
    await expect(reject).toBeVisible({ timeout: 10000 });
    await reject.click();
    await expect(page.getByText(/rejected|timesheet/i).first()).toBeVisible({ timeout: 10000 });
  });

  test('HM shortlists panel loads', async ({ apiReady, auth, shell, page }) => {
    void apiReady;
    await auth.loginAs('hm');
    await shell.openSidebarItem('Review Shortlists');
    await expect(page.getByText(/shortlist|candidate|review/i).first()).toBeVisible({
      timeout: 10000,
    });
  });
});

test.describe('Signup enterprise roles no longer dead-end', () => {
  test('Employer Admin signup reaches org setup step', async ({ page, auth }) => {
    await auth.openLanding();
    await page.getByRole('button', { name: /sign up|get started/i }).first().click();
    // Auth step → continue to role if needed
    const email = page.locator('#auth-signup-flow-wrapper input[type="email"], input[type="email"]').first();
    if (await email.isVisible().catch(() => false)) {
      await email.fill(`employer.e2e.${Date.now()}@example.com`);
      const pass = page.locator('input[type="password"]').first();
      if (await pass.isVisible().catch(() => false)) {
        await pass.fill(PASSWORD);
      }
      const name = page.getByPlaceholder(/name|surendra/i).first();
      if (await name.isVisible().catch(() => false)) {
        await name.fill('E2E Employer');
      }
      const cont = page.getByRole('button', { name: /continue|next|create/i }).first();
      if (await cont.isVisible().catch(() => false)) {
        await cont.click();
      }
    }
    await page.getByRole('button', { name: /employer admin/i }).first().click();
    await page.getByRole('button', { name: /continue/i }).first().click();
    await expect(page.locator('#signup-enterprise-org-flow')).toBeVisible({ timeout: 15000 });
    await page.locator('#signup-enterprise-org').fill('E2E Employer Org');
    await page.locator('#signup-enterprise-title').fill('Account Admin');
    await page.locator('#signup-enterprise-finish').click();
    await expect(page.locator('#user-profile-badge')).toBeVisible({ timeout: 20000 });
  });
});

test.describe('Header role switch', () => {
  test('switching role from profile menu changes workspace', async ({ apiReady, auth, page }) => {
    void apiReady;
    await auth.loginAs('recruiter');
    await page.locator('#user-profile-badge').click();
    await page.getByRole('button', { name: /bench sales specialist/i }).click();
    await expect(page.locator('#user-profile-badge')).toContainText(/bench/i, { timeout: 10000 });
    await expect(page.getByRole('button', { name: /onboard candidate/i }).first()).toBeVisible({
      timeout: 10000,
    });
  });
});
