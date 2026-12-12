import { test, expect } from '../fixtures/test';

test.describe('Shared workspace utilities', () => {
  test.beforeEach(async ({ apiReady, auth }) => {
    void apiReady;
    await auth.loginAs('recruiter');
  });

  test('notifications center loads', async ({ shell, page }) => {
    await shell.openSidebarItem('Notifications');
    await expect(page.locator('#notifications-center')).toBeVisible({ timeout: 15000 });
  });

  test('analytics loads', async ({ shell, page }) => {
    await shell.openSidebarItem('Analytics & Reports');
    await expect(page.locator('#analytics-reports')).toBeVisible({ timeout: 15000 });
  });

  test('documents vault loads', async ({ shell, page }) => {
    await shell.openSidebarItem('Documents Vault');
    await expect(page.locator('#documents-vault')).toBeVisible({ timeout: 15000 });
  });

  test('settings loads', async ({ shell, page }) => {
    await shell.openSidebarItem('Settings');
    await expect(page.locator('#settings-page')).toBeVisible({ timeout: 15000 });
  });

  test('help loads and topic is clickable', async ({ shell, page }) => {
    await shell.openSidebarItem('Help & Support');
    await expect(page.locator('#help-support')).toBeVisible({ timeout: 15000 });
    await page.locator('#help-support button').first().click();
  });
});

test.describe('Third-party mocks health', () => {
  test('mock server endpoints respond', async ({ request, mocksReady }) => {
    void mocksReady;
    const mail = await request.post('http://127.0.0.1:8090/v3/mail/send', {
      data: { to: 'qa@kyconnect.demo', subject: 'e2e', content: 'hello' },
    });
    expect(mail.ok()).toBeTruthy();

    const stripe = await request.post('http://127.0.0.1:8090/v1/checkout/sessions', {
      data: { plan: 'Growth', customer_email: 'employer@kyconnect.demo' },
    });
    expect(stripe.ok()).toBeTruthy();
    const body = await stripe.json();
    expect(body.url).toContain('8090');

    const idv = await request.post('http://127.0.0.1:8090/idv/sessions', {
      data: { external_user_id: 'admin-demo' },
    });
    expect(idv.ok()).toBeTruthy();
  });
});
