import { expect, test } from '@playwright/test';
import { testUser } from '../credentials';

test('redirects an unauthenticated user to login', async ({ page }) => {
  await page.goto('/especialidade');
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole('button', { name: 'Acessar conta' })).toBeVisible();
});

test('rejects invalid credentials', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('E-mail').fill(testUser.email);
  await page.getByLabel('Senha', { exact: true }).fill('Wrong-password-42!');
  await page.getByRole('button', { name: 'Acessar conta' }).click();
  await expect(page.getByText('E-mail ou senha inválidos. Tente novamente.')).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
});
