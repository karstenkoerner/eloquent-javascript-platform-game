import Display from './browser/display.js';
import parseLevel from './model/level-parser.js';
import State from './model/state.js';
import KeyboardInput from './browser/keyboard-input.js';
import GameLoop from './browser/game-loop.js';
import { levelPlans } from './levels.js';

const root = document.querySelector('#root');
const game = document.createElement('div');
root.replaceChildren(game);

// Initialize game model.
const plan = levelPlans[2];
const level = parseLevel(plan, 'Level 3');
const state = State.start(level);
const input = new KeyboardInput(game);
const display = new Display(game);
display.initializeWorld(state.level, 'Level 3');

const loop = new GameLoop(
	(dt) => {
		if (input.left) {
			console.log('Left held: timestep: ', dt);
		}
	},
	() => {
		display.render(state);
	},
);

game.focus();
loop.start();
