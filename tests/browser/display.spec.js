import { test, expect } from '@playwright/test';

test('renders the game viewport', async ({ page }) => {
	await page.goto('/');

	const viewport = page.locator('.viewport');

	await expect(viewport).toBeVisible();
	await expect(viewport).toHaveCount(1);
});
