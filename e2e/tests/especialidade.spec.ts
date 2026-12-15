import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { testUser } from '../credentials';

test('logs in and creates and edits a specialty', async ({ page }) => {
  const suffix = randomUUID();
  const initialName = `Especialidade Playwright ${suffix}`;
  const editedName = `Especialidade Editada ${suffix}`;
  await page.goto('/login');
  await page.getByLabel('E-mail').fill(testUser.email);
  await page.getByLabel('Senha', { exact: true }).fill(testUser.password);
  await page.getByRole('button', { name: 'Acessar conta' }).click();
  await expect(page).toHaveURL('/');

  await page.goto('/especialidade');
  await page.getByTitle('inserir novo registro').click();
  await page.getByLabel('Nome', { exact: true }).fill(initialName);
  await page.getByTitle('salvar').click();
  await expect(page).toHaveURL(/\/especialidade$/);
  await page.getByRole('link', { name: initialName }).click();

  await page.getByLabel('Nome', { exact: true }).fill(editedName);
  await page.getByTitle('salvar').click();
  await expect(page).toHaveURL(/\/especialidade$/);
  await expect(page.getByRole('link', { name: editedName })).toBeVisible();
  await expect(page.getByRole('link', { name: initialName })).toHaveCount(0);
});
