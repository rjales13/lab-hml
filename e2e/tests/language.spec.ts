import { expect, test, type Page } from '@playwright/test';
import { languageTestUser } from '../credentials';

// Better Auth rate-limits sign-ins per client IP (3 every 10 seconds). Specs run
// in parallel from one address, so this spec uses its own address.
const clientIp = { 'x-forwarded-for': '203.0.113.50' };

test.use({ extraHTTPHeaders: clientIp });

async function chooseLanguage(page: Page, language: string) {
  await page
    .getByRole('combobox', { name: /Idioma|Language|Sprache/ })
    .selectOption({ label: language });
}

async function signIn(
  page: Page,
  labels: { email: string; password: string; submit: string }
) {
  await page.getByLabel(labels.email).fill(languageTestUser.email);
  await page
    .getByLabel(labels.password, { exact: true })
    .fill(languageTestUser.password);
  await page.getByRole('button', { name: labels.submit }).click();
}

test('shows the login page in the chosen language and keeps it after a reload', async ({
  page,
}) => {
  await page.goto('/login');
  await expect(page.getByText('Bem-vindo de volta')).toBeVisible();

  await chooseLanguage(page, '🇬🇧');
  await expect(page.getByText('Welcome back')).toBeVisible();

  await page.reload();
  await expect(page.getByText('Welcome back')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('opens in German when no language was chosen', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: clientIp,
    storageState: { cookies: [], origins: [] },
  });
  const freshPage = await context.newPage();
  await freshPage.goto('/login');

  await expect(freshPage.getByText('Willkommen zurück')).toBeVisible();
  await expect(freshPage.locator('html')).toHaveAttribute('lang', 'de');
  await context.close();
});

test('translates the app after signing in and remembers the language on the account', async ({
  page,
  browser,
}) => {
  await page.goto('/login');
  await chooseLanguage(page, '🇬🇧');
  await expect(page.getByText('Welcome back')).toBeVisible();
  await signIn(page, {
    email: 'Email',
    password: 'Password',
    submit: 'Sign in',
  });
  await expect(page).toHaveURL('/');
  await expect(page.getByText('Hello Playwright Test')).toBeVisible();

  await page.goto('/especialidade');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  // A new browser has no cookie (German default): the language saved on the account applies after sign-in.
  const freshContext = await browser.newContext({
    extraHTTPHeaders: clientIp,
    storageState: { cookies: [], origins: [] },
  });
  const freshPage = await freshContext.newPage();
  await freshPage.goto('/login');
  await expect(freshPage.getByText('Willkommen zurück')).toBeVisible();
  await signIn(freshPage, {
    email: 'E-Mail',
    password: 'Passwort',
    submit: 'Anmelden',
  });
  await expect(freshPage).toHaveURL('/', { timeout: 20_000 });
  await expect(freshPage.getByText('Hello Playwright Test')).toBeVisible();

  // Switching back from the header is saved too.
  await chooseLanguage(freshPage, '🇧🇷');
  await expect(freshPage.getByText('Olá Playwright Test')).toBeVisible({
    timeout: 20_000,
  });
  await freshContext.close();
});
