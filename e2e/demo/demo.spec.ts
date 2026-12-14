import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { testUser } from '../credentials';

// Presentation walkthrough: only run through playwright.demo.config.ts.
test('demo walkthrough', async ({ page }) => {
  const suffix = randomUUID().slice(0, 8);
  const initialName = `Ortodontia ${suffix}`;
  const editedName = `Ortodontia Infantil ${suffix}`;

  await page.goto('/especialidade');
  await expect(page).toHaveURL(/\/login$/);
  await page.waitForTimeout(1000);

  await page.getByLabel('E-mail').fill(testUser.email);
  await page.getByLabel('Senha', { exact: true }).fill(testUser.password);
  await page.getByRole('button', { name: 'Acessar conta' }).click();
  await expect(page).toHaveURL('/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  await page.goto('/especialidade');
  await page.getByTitle('inserir novo registro').click();
  await page.getByLabel('Nome', { exact: true }).fill(initialName);
  await page.getByTitle('salvar').click();
  await expect(page).toHaveURL(/\/especialidade$/);
  await page.getByRole('link', { name: initialName }).click();

  await page.getByLabel('Nome', { exact: true }).fill(editedName);
  await page.getByTitle('salvar').click();
  await expect(page.getByRole('link', { name: editedName })).toBeVisible();
  await page.waitForTimeout(1500);
});
