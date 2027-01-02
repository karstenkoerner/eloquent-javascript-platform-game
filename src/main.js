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
display.render(state);
window.debugInput = input;
const loop = new GameLoop(
	// this.update()
	(dt) => {
		if (input.left) {
			// Future: simulation.update(dt, input, state);
			console.log('Left held: timestep: ', dt);
		}
	},
	// this.render()
	() => {
		display.render(state);
	},
	// this.onError()
	(err) => {
		console.log('An error occurred in the game loop: ', err);
	},
);

/**
 * Pauses/resumes the game loop based on window focus, region focus, and visibility
 */
function syncActivity() {
	const regionFocused = document.activeElement === game;
	const windowFocused = document.hasFocus();
	const visible = !document.hidden;

	if (regionFocused && windowFocused && visible) {
		game.focus();
		loop.start();
	} else {
		loop.stop();
		input.reset();
	}
}

game.addEventListener('focus', syncActivity);
game.addEventListener('blur', syncActivity);
window.addEventListener('focus', syncActivity);
window.addEventListener('blur', syncActivity);
document.addEventListener('visibilitychange', syncActivity);

syncActivity();
