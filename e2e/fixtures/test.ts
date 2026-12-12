import { test as base, expect } from '@playwright/test';
import { AuthPage } from '../pages/AuthPage';
import { AppShell } from '../pages/AppShell';
import { API_URL, MOCKS_URL } from './testData';

type Fixtures = {
  auth: AuthPage;
  shell: AppShell;
  apiReady: void;
  mocksReady: void;
  /** Auto-annotates each case and captures a success screenshot for the console. */
  annotated: void;
};

export const test = base.extend<Fixtures>({
  auth: async ({ page }, use) => {
    await use(new AuthPage(page));
  },
  shell: async ({ page }, use) => {
    await use(new AppShell(page));
  },
  apiReady: async ({ request }, use) => {
    const res = await request.get(`${API_URL}/health`);
    expect(res.ok(), 'KyConnect API must be running on :8000').toBeTruthy();
    await use();
  },
  mocksReady: async ({ request }, use) => {
    const res = await request.get(`${MOCKS_URL}/health`);
    expect(res.ok(), 'Mocks server must be running on :8090').toBeTruthy();
    await use();
  },
  annotated: [
    async ({ page }, use, testInfo) => {
      testInfo.annotations.push({ type: 'suite', description: testInfo.titlePath.slice(0, -1).join(' › ') });
      testInfo.annotations.push({ type: 'flow', description: testInfo.title });
      await use();
      if (testInfo.status === 'passed' || testInfo.status === 'expected') {
        await page
          .screenshot({
            path: testInfo.outputPath('success.png'),
            fullPage: true,
          })
          .catch(() => undefined);
        await testInfo.attach('success-screenshot', {
          path: testInfo.outputPath('success.png'),
          contentType: 'image/png',
        }).catch(() => undefined);
        testInfo.annotations.push({ type: 'result', description: 'passed+screenshot' });
      }
    },
    { auto: true },
  ],
});

export { expect };
