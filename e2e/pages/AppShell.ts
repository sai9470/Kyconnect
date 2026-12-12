import { expect, Page } from '@playwright/test';

export class AppShell {
  constructor(private readonly page: Page) {}

  async openSidebarItem(label: string) {
    const sidebar = this.page.locator('#left-sidebar');
    await expect(sidebar).toBeVisible({ timeout: 15000 });
    const item = sidebar.getByRole('button', { name: new RegExp(label, 'i') }).first();
    await item.scrollIntoViewIfNeeded();
    await expect(item).toBeVisible({ timeout: 10000 });
    await item.click();
  }

  async expectLoggedIn() {
    await expect(this.page.locator('#user-profile-badge')).toBeVisible({ timeout: 15000 });
  }

  async logout() {
    await this.page.locator('#user-profile-badge').click();
    await this.page.getByRole('button', { name: /^logout$/i }).click();
  }

  async clickPrimaryCta(name: RegExp) {
    await this.page.getByRole('button', { name }).first().click();
  }

  async expectPanel(selector: string) {
    await expect(this.page.locator(selector)).toBeVisible({ timeout: 15000 });
  }
}
