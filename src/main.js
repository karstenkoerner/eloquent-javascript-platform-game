import Display from './browser/display.js';
import parseLevel from './model/level-parser.js';
import State from './model/state.js';
import { levelPlans } from './levels.js';

const root = document.querySelector('.root');

// Initialize game model.
const plan = levelPlans[2];
const level = parseLevel(plan, 'Level 3');
const state = State.start(level);

// Create accessible game wrapper.
const game = document.createElement('div');
game.id = 'game';
game.setAttribute('aria-label', 'Platform Game');
game.tabIndex = 0;

// Replace fallback after successful initialization.
root.replaceChildren(game);

// Initialize display
// (this code will eventually be moved to the simulation model instead of main.js)
const display = new Display(game);
display.initializeWorld(state.level, 'Level 3');
display.render(state);
