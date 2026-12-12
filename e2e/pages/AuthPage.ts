import { expect, Page } from '@playwright/test';
import { PASSWORD, USERS, type DemoUserKey } from '../fixtures/testData';

export class AuthPage {
  constructor(private readonly page: Page) {}

  async openLanding() {
    await this.page.goto('/');
    await expect(this.page.locator('#app-root-container')).toBeVisible();
  }

  async goToLoginFromLanding() {
    await this.openLanding();
    const login = this.page.getByRole('button', { name: /login|sign in/i }).first();
    if (await login.isVisible().catch(() => false)) {
      await login.click();
    } else {
      await this.page.getByText(/sign in/i).first().click();
    }
    await expect(this.page.locator('#auth-login-flow-wrapper')).toBeVisible({
      timeout: 15000,
    });
  }

  async selectRole(role: string) {
    const scope = this.page.locator('#auth-login-flow-wrapper');
    const chip = scope.getByRole('button', { name: new RegExp(`^${role}$`, 'i') }).first();
    await chip.scrollIntoViewIfNeeded();
    await expect(chip).toBeVisible({ timeout: 10000 });
    await chip.click();
    // Selected chip gets a stronger border class — assert the click stuck
    await expect(chip).toHaveClass(/border-(blue|purple|emerald|rose|indigo|cyan|amber)-/);
  }

  async loginAs(key: DemoUserKey) {
    const user = USERS[key];
    await this.goToLoginFromLanding();
    await this.selectRole(user.role);
    await this.page.locator('#auth-login-flow-wrapper input[type="email"]').first().fill(user.email);
    await this.page.locator('#auth-login-flow-wrapper input[type="password"]').first().fill(PASSWORD);
    await this.page
      .locator('#auth-login-flow-wrapper')
      .getByRole('button', { name: /sign in|log in|continue/i })
      .first()
      .click();
    // Logged-in shell — Logout lives inside the profile menu, so assert the badge
    await expect(this.page.locator('#user-profile-badge')).toBeVisible({ timeout: 20000 });
    // Header short-forms the role (e.g. Job Seeker → "Seeker (Own)")
    const roleBadge: Record<string, RegExp> = {
      Recruiter: /recruiter/i,
      'Bench Sales': /bench/i,
      'Job Seeker': /seeker/i,
      'Employer Admin': /employer/i,
      'Hiring Manager': /hiring manager/i,
      'End Client': /end client/i,
      'Platform Admin': /platform admin/i,
    };
    await expect(this.page.locator('#user-profile-badge')).toContainText(
      roleBadge[user.role] || new RegExp(user.role, 'i'),
    );
  }

  async expectLoginError() {
    await expect(this.page.locator('#auth-login-flow-wrapper')).toContainText(/invalid|unable|password|email/i);
  }
}
