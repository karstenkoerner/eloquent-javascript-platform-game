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

	await page.evaluate(() => window.displayFixture.renderCoinCollectSnapshot());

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
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(levelName).toHaveCount(1);
	await expect(controlsText).toHaveCount(3);
});

test('game status and clearing renders correctly', async ({ page }) => {
	await page.goto('/tests/browser/fixtures/display.html');

	// Playing status
	await page.evaluate(() => window.displayFixture.renderPlayingSnapshot());

	const gameInfo = page.locator('.game-info');
	const levelName = page.locator('.level-name');
	const controlsText1 = page.locator('.controls-text').nth(0);
	const controlsText2 = page.locator('.controls-text').nth(1);
	const controlsText3 = page.locator('.controls-text').nth(2);
	const world = page.locator('.world');
	const gameContainer = page.locator('#game');
	const endGamePopup = page.locator('.end-game-popup');

	await gameContainer.focus();

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.clear());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(0);
	await expect(gameContainer).toHaveCount(1);
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.renderPlayingSnapshot());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	// Lost status
	await page.evaluate(() => window.displayFixture.renderLostSnapshot());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(1);
	await expect(endGamePopup).toContainClass('lost');
	await expect(endGamePopup).toContainText('You lost!');
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.clear());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(0);
	await expect(gameContainer).toHaveCount(1);
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.renderLostSnapshot());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(1);
	await expect(endGamePopup).toContainClass('lost');
	await expect(endGamePopup).toContainText('You lost!');
	await expect(gameContainer).toBeFocused();

	// Won status
	await page.evaluate(() => window.displayFixture.renderWonSnapshot());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(1);
	await expect(endGamePopup).toContainClass('won');
	await expect(endGamePopup).toContainText('You won!');
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.clear());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(0);
	await expect(gameContainer).toHaveCount(1);
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.renderWonSnapshot());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(1);
	await expect(endGamePopup).toContainClass('won');
	await expect(endGamePopup).toContainText('You won!');
	await expect(gameContainer).toBeFocused();

	// Return to playing status
	await page.evaluate(() => window.displayFixture.renderPlayingSnapshot());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.clear());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(0);
	await expect(gameContainer).toHaveCount(1);
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.renderPlayingSnapshot());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	// Render a playing snapshot without re-initializing the world
	// (the previous window.displayFixture methods all call display.initializeWorld() before calling display.render())
	await page.evaluate(() => window.displayFixture.renderPlayingSnapshotWithoutReInitializing());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.renderPlayingSnapshotWithoutReInitializing());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(0);
	await expect(gameContainer).toBeFocused();

	// Render a won snapshot without re-initializing the world
	await page.evaluate(() => window.displayFixture.renderWonSnapshotWithoutReInitializing());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(1);
	await expect(endGamePopup).toContainClass('won');
	await expect(endGamePopup).toContainText('You won!');
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.renderWonSnapshotWithoutReInitializing());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(1);
	await expect(endGamePopup).toContainClass('won');
	await expect(endGamePopup).toContainText('You won!');
	await expect(gameContainer).toBeFocused();

	// Render a lost snapshot without re-initializing the world
	await page.evaluate(() => window.displayFixture.renderLostSnapshotWithoutReInitializing());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(1);
	await expect(endGamePopup).toContainClass('lost');
	await expect(endGamePopup).toContainText('You lost!');
	await expect(gameContainer).toBeFocused();

	await page.evaluate(() => window.displayFixture.renderLostSnapshotWithoutReInitializing());

	await expect(gameInfo).toHaveCount(1);
	await expect(levelName).toHaveCount(1);
	await expect(levelName).toContainText('Current Level: Test Level');
	await expect(controlsText1).toHaveCount(1);
	await expect(controlsText1).toContainText('Left Arrow/Right Arrow: Move');
	await expect(controlsText2).toHaveCount(1);
	await expect(controlsText2).toContainText('Up Arrow: Jump');
	await expect(controlsText3).toHaveCount(1);
	await expect(controlsText3).toContainText('Click-focus the game to use the controls');
	await expect(world).toHaveCount(1);
	await expect(gameContainer).toHaveCount(1);
	await expect(gameContainer).toHaveAttribute('tabindex', '0');
	await expect(gameContainer).toHaveAttribute('aria-label', 'Platform Game');
	await expect(endGamePopup).toHaveCount(1);
	await expect(endGamePopup).toContainClass('lost');
	await expect(endGamePopup).toContainText('You lost!');
	await expect(gameContainer).toBeFocused();
});
