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

const display = new Display(document.querySelector('#root'));
display.initializeWorld(level, 'Test Level');
display.render(state);

window.displayFixture = {
	renderNextSnapshot() {
		display.render({
			...state,
			player: { ...state.player, x: 2 },
			coins: [],
		});
	},

	clear() {
		display.clear();
	},
};
