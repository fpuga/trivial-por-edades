import { test, expect } from '@playwright/test';

test('app loads and displays title', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Trivial por Edades'
  );
  await expect(
    page.getByText('¿Cuál es el planeta más grande del Sistema Solar?')
  ).toBeVisible();
});
