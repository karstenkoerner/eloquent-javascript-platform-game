/**
 * The main game loop class.
 */
export default class GameLoop {
	/**
	 * @param {function(number): void} update - Advances the simulation by the supplied number of seconds.
	 * @param {function(): void} render - Renders the current game state.
	 */
	constructor(update, render, onError) {
		this.update = update;
		this.render = render;
		this.onError = onError;

		this.running = false;
		this.frameId = null;
		this.previousTime = null;
		this.accumulator = 0;
		this.destroyed = false;
	}

	/**
	 * The callback method called by requestAnimationFrame().
	 * @param {number} timestamp - The timestamp in milliseconds
	 */
	frame = (timestamp) => {
		if (!this.running) return;
		this.frameId = null;

		try {
			if (Number.isFinite(timestamp)) {
				if (this.previousTime === null) {
					this.previousTime = timestamp;
				}

				if (timestamp >= this.previousTime) {
					const elapsed = Math.min((timestamp - this.previousTime) / 1000, 0.1);
					this.previousTime = timestamp;
					this.accumulator += elapsed;
				}
			}

			const step = 1 / 120;
			let updates = 0;

			while (this.running && this.accumulator >= step && updates < 12) {
				this.accumulator -= step;
				updates++;
				this.update(step);
			}

			this.render();

			if (this.running) {
				this.frameId = requestAnimationFrame(this.frame);
			}
		} catch (err) {
			this.stop();
			this.onError(err);
		}
	};

	/**
	 * Starts the game loop
	 */
	start() {
		if (this.destroyed || this.running) return;

		this.running = true;
		this.previousTime = null;
		this.accumulator = 0;

		this.frameId = requestAnimationFrame(this.frame);
	}

	/**
	 * Stops the game loop
	 */
	stop() {
		this.running = false;

		if (this.frameId !== null) {
			cancelAnimationFrame(this.frameId);

			this.frameId = null;
		}
	}

	/**
	 * Resets the game loop
	 */
	destroy() {
		if (this.destroyed) return;

		this.stop();
		this.destroyed = true;
	}
}
