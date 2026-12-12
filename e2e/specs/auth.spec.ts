import { test, expect } from '../fixtures/test';
import { PASSWORD, USERS } from '../fixtures/testData';

test.describe('Auth & acquisition', () => {
  test.beforeEach(async ({ apiReady }) => {
    void apiReady;
  });

  test('landing page loads with brand CTAs', async ({ page, auth }) => {
    await auth.openLanding();
    await expect(page.getByText(/kyconnect/i).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /sign up|get started|login|sign in/i }).first()).toBeVisible();
  });

  test('recruiter can sign in with demo credentials', async ({ auth, shell }) => {
    await auth.loginAs('recruiter');
    await shell.expectLoggedIn();
  });

  test('invalid password shows error', async ({ page, auth }) => {
    await auth.goToLoginFromLanding();
    await auth.selectRole(USERS.recruiter.role);
    await page.locator('input[type="email"]').first().fill(USERS.recruiter.email);
    await page.locator('input[type="password"]').first().fill('bad-password');
    await page.getByRole('button', { name: /sign in|log in|continue/i }).first().click();
    await auth.expectLoginError();
  });

  test('forgot password flow is reachable and submits', async ({ page, auth }) => {
    await auth.goToLoginFromLanding();
    const forgot = page.getByText(/forgot/i).first();
    await forgot.click();
    await expect(page.locator('#forgot-password-page')).toBeVisible({ timeout: 10000 });
    await page.locator('#forgot-email, input[type="email"]').first().fill(USERS.recruiter.email);
    await page.getByRole('button', { name: /send|reset|continue/i }).first().click();
    await expect(page.getByText(/check your email|reset/i).first()).toBeVisible({ timeout: 10000 });
  });

  test('LinkedIn stub login completes for recruiter', async ({ page, auth, shell }) => {
    await auth.goToLoginFromLanding();
    await auth.selectRole(USERS.recruiter.role);
    await page.getByRole('button', { name: /linkedin/i }).first().click();
    await shell.expectLoggedIn();
  });

  test('mismatched workspace role is rejected', async ({ page, auth }) => {
    await auth.goToLoginFromLanding();
    // Seeker account + Platform Admin chip must not escalate
    await auth.selectRole(USERS.admin.role);
    await page.locator('#auth-login-flow-wrapper input[type="email"]').fill(USERS.seeker.email);
    await page.locator('#auth-login-flow-wrapper input[type="password"]').fill(PASSWORD);
    await page
      .locator('#auth-login-flow-wrapper')
      .getByRole('button', { name: /sign in|log in|continue/i })
      .first()
      .click();
    await expect(page.locator('#auth-login-flow-wrapper')).toContainText(/membership|role|invalid|unable/i, {
      timeout: 10000,
    });
    await expect(page.locator('#user-profile-badge')).toHaveCount(0);
  });
});
