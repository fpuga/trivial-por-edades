import { test, expect } from '@playwright/test';

test.describe('Trivial por Edades - Full Game Flow E2E', () => {
  test('loads setup screen, configures game and starts match', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. Check title and default players
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Trivial por Edades'
    );
    await expect(
      page.getByText('Marcos', { exact: true }).first()
    ).toBeVisible();
    await expect(page.getByText('Papá', { exact: true }).first()).toBeVisible();

    // 2. Click start game
    const startBtn = page.getByRole('button', { name: /¡Empezar Partida!/i });
    await startBtn.click();

    // 3. Verify transition to category selection screen
    await expect(
      page.getByText('Marcos', { exact: true }).first()
    ).toBeVisible();
    await expect(
      page.getByRole('button', { name: /¡Girar Ruleta!/i })
    ).toBeVisible();
  });
});
