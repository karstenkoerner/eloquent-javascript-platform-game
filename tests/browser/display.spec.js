import { test, expect } from '@playwright/test';

test('renders the game viewport', async ({ page }) => {
	await page.goto('/');

	const viewport = page.locator('.viewport');

	await expect(viewport).toBeVisible();
	await expect(viewport).toHaveCount(1);
});

test('renders terrain types and representative cells correctly', async ({ page }) => {
	await page.goto('/tests/browser/fixtures/display.html');

	const tiles = page.locator('.tile');
	const wall = page.locator('.wall');
	const staticLava = page.locator('.static-lava');

	await expect(tiles).toHaveCount(24);
	await expect(wall).toHaveCount(5);
	await expect(staticLava).toHaveCount(1);

	const width = 6;

	const wallTile1 = tiles.nth(width * 3 + 2);
	const wallTile2 = tiles.nth(width * 3 + 4);

	const emptyTile1 = tiles.nth(width * 0 + 2);
	const emptyTile2 = tiles.nth(width * 2 + 5);

	const lavaTile = tiles.nth(width * 3 + 3);

	await expect(wallTile1).toContainClass('wall');
	await expect(wallTile2).toContainClass('wall');
	await expect(emptyTile1).toContainClass('empty');
	await expect(emptyTile2).toContainClass('empty');
	await expect(lavaTile).toContainClass('static-lava');
});

test('renders actor positions and sizes correctly', async ({ page }) => {
	await page.goto('/tests/browser/fixtures/display.html');

	const player = page.locator('.actor.player');

	await expect(player).toHaveCSS('left', '20px');
	await expect(player).toHaveCSS('top', '30px');
	await expect(player).toHaveCSS('width', '16px');
	await expect(player).toHaveCSS('height', '30px');

	const coin = page.locator('.actor.coin');

	await expect(coin).toHaveCount(1);
	await expect(coin).toHaveCSS('left', '44px');
	await expect(coin).toHaveCSS('top', '42px');
	await expect(coin).toHaveCSS('width', '12px');
	await expect(coin).toHaveCSS('height', '12px');

	const horizontalLava = page.locator('.actor.horizontal-lava');

	await expect(horizontalLava).toHaveCount(1);
	await expect(horizontalLava).toHaveCSS('left', '80px');
	await expect(horizontalLava).toHaveCSS('top', '40px');
	await expect(horizontalLava).toHaveCSS('width', '20px');
	await expect(horizontalLava).toHaveCSS('height', '20px');

	const verticalLava = page.locator('.actor.vertical-lava');

	await expect(verticalLava).toHaveCount(1);
	await expect(verticalLava).toHaveCSS('left', '100px');
	await expect(verticalLava).toHaveCSS('top', '0px');
	await expect(verticalLava).toHaveCSS('width', '20px');
	await expect(verticalLava).toHaveCSS('height', '20px');

	const drippingLava = page.locator('.actor.dripping-lava');

	await expect(drippingLava).toHaveCount(1);
	await expect(drippingLava).toHaveCSS('left', '0px');
	await expect(drippingLava).toHaveCSS('top', '0px');
	await expect(drippingLava).toHaveCSS('width', '20px');
	await expect(drippingLava).toHaveCSS('height', '20px');
});

test('updates actors without duplicating them or the terrain', async ({ page }) => {
	await page.goto('/tests/browser/fixtures/display.html');

	await expect(page.locator('.tile')).toHaveCount(24);
	await expect(page.locator('.actor.coin')).toHaveCount(1);

	await page.evaluate(() => window.displayFixture.renderNextSnapshot());

	await expect(page.locator('.actor.player')).toHaveCSS('left', '40px');
	await expect(page.locator('.actor.player')).toHaveCount(1);
	await expect(page.locator('.actor.horizontal-lava')).toHaveCount(1);
	await expect(page.locator('.actor.coin')).toHaveCount(0);
	await expect(page.locator('.tile')).toHaveCount(24);
});

test('game region is focusable, labelled, and accompanied by instructions', async ({ page }) => {
	await page.goto('/');

	const gameContainer = page.locator('#game');
	const levelName = page.locator('.level-name');
	const controlsText = page.locator('.controls-text');

	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(levelName).toHaveCount(1);
	await expect(controlsText).toHaveCount(3);
});
