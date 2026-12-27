/**
 * The main game loop.
 */
export default class GameLoop {
	/**
	 * @param {function(number): void} update - Advances the simulation by the supplied number of seconds.
	 * @param {function(): void} render - Renders the current game state.
	 */
	constructor(update, render) {
		this.update = update;
		this.render = render;

		this.running = false;
		this.frameId = null;
		this.previousTime = null;
		this.accumulator = 0;
	}

	frame = (timestamp) => {
		// Stuff here
	};

	start() {
		if (this.running) return;

		this.running = true;
		this.previousTime = null;
		this.accumulator = 0;

		this.frameId = requestAnimationFrame(this.frame);
	}

	stop() {}

	destroy() {}
}
