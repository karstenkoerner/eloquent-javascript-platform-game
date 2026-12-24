import Display from '/src/browser/display.js';

const level = {
	width: 6,
	height: 4,
	rows: [
		['.', '.', '.', '.', '.', '.'],
		['.', '.', '.', '.', '.', '.'],
		['.', '.', '.', '.', '.', '.'],
		['#', '#', '#', '+', '#', '#'],
	],
	actors: [
		{ type: 'player', x: 1, y: 1.5, width: 0.8, height: 1.5 },
		{ type: 'coin', x: 2.2, y: 2.1, width: 0.6, height: 0.6 },
		{ type: 'horizontal lava', x: 4, y: 2, width: 1, height: 1 },
		{ type: 'vertical lava', x: 5, y: 0, width: 1, height: 1 },
		{ type: 'dripping lava', x: 0, y: 0, width: 1, height: 1 },
	],
};

const state = {
	level,
	player: level.actors[0],
	coins: [level.actors[1]],
	lava: [level.actors[2], level.actors[3], level.actors[4]],
	status: 'playing',
};

const root = document.querySelector('#root');

const game = document.createElement('div');
game.id = 'game';
game.setAttribute('aria-label', 'Platform Game');
game.tabIndex = 0;

root.replaceChildren(game);

const display = new Display(game);
display.initializeWorld(level, 'Test Level');
display.render(state);

// Setting methods on window for re-rendering in display.spec.js
window.displayFixture = {
	renderCoinCollectSnapshot() {
		display.render({
			...state,
			player: { ...state.player, x: 2 },
			coins: [],
		});
	},

	renderPlayingSnapshotWithoutReInitializing() {
		display.render({
			...state,
			status: 'playing',
		});
	},

	renderWonSnapshotWithoutReInitializing() {
		display.render({
			...state,
			status: 'won',
		});
	},

	renderLostSnapshotWithoutReInitializing() {
		display.render({
			...state,
			status: 'lost',
		});
	},

	renderPlayingSnapshot() {
		display.initializeWorld(
			{
				width: 6,
				height: 4,
				rows: [
					['.', '.', '.', '.', '.', '.'],
					['.', '.', '.', '.', '.', '.'],
					['.', '.', '.', '.', '.', '.'],
					['#', '#', '#', '+', '#', '#'],
				],
				actors: [
					{ type: 'player', x: 1, y: 1.5, width: 0.8, height: 1.5 },
					{ type: 'coin', x: 2.2, y: 2.1, width: 0.6, height: 0.6 },
					{ type: 'horizontal lava', x: 4, y: 2, width: 1, height: 1 },
					{ type: 'vertical lava', x: 5, y: 0, width: 1, height: 1 },
					{ type: 'dripping lava', x: 0, y: 0, width: 1, height: 1 },
				],
			},
			'Test Level',
		);

		display.render({
			...state,
			status: 'playing',
		});
	},

	renderLostSnapshot() {
		display.initializeWorld(
			{
				width: 6,
				height: 4,
				rows: [
					['.', '.', '.', '.', '.', '.'],
					['.', '.', '.', '.', '.', '.'],
					['.', '.', '.', '.', '.', '.'],
					['#', '#', '#', '+', '#', '#'],
				],
				actors: [
					{ type: 'player', x: 1, y: 1.5, width: 0.8, height: 1.5 },
					{ type: 'coin', x: 2.2, y: 2.1, width: 0.6, height: 0.6 },
					{ type: 'horizontal lava', x: 4, y: 2, width: 1, height: 1 },
					{ type: 'vertical lava', x: 5, y: 0, width: 1, height: 1 },
					{ type: 'dripping lava', x: 0, y: 0, width: 1, height: 1 },
				],
			},
			'Test Level',
		);

		display.render({
			...state,
			status: 'lost',
		});
	},

	renderWonSnapshot() {
		display.initializeWorld(
			{
				width: 6,
				height: 4,
				rows: [
					['.', '.', '.', '.', '.', '.'],
					['.', '.', '.', '.', '.', '.'],
					['.', '.', '.', '.', '.', '.'],
					['#', '#', '#', '+', '#', '#'],
				],
				actors: [
					{ type: 'player', x: 1, y: 1.5, width: 0.8, height: 1.5 },
					{ type: 'coin', x: 2.2, y: 2.1, width: 0.6, height: 0.6 },
					{ type: 'horizontal lava', x: 4, y: 2, width: 1, height: 1 },
					{ type: 'vertical lava', x: 5, y: 0, width: 1, height: 1 },
					{ type: 'dripping lava', x: 0, y: 0, width: 1, height: 1 },
				],
			},
			'Test Level',
		);

		display.render({
			...state,
			status: 'won',
		});
	},

	clear() {
		display.clear();
	},
};
