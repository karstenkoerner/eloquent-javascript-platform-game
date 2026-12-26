/**
 * Manages keyboard input from the game container
 */
export default class KeyboardInput {
	/**
	 * Sets up keyboard listeners and initializes input state.
	 * @param {HTMLElement} container - Game container to listen for keyboard events on. Container must be focusable.
	 */
	constructor(container) {
		this.container = container;

		this.left = false;
		this.right = false;
		this.jump = false;

		this.handleKeyUp = (event) => {
			if (event.key === 'ArrowLeft') {
				event.preventDefault();
				this.left = false;
			}

			if (event.key === 'ArrowRight') {
				event.preventDefault();
				this.right = false;
			}

			if (event.key === 'ArrowUp') {
				event.preventDefault();
				this.jump = false;
			}
		};

		this.handleKeyDown = (event) => {
			if (event.key === 'ArrowLeft') {
				event.preventDefault();
				this.left = true;
			}

			if (event.key === 'ArrowRight') {
				event.preventDefault();
				this.right = true;
			}

			if (event.key === 'ArrowUp') {
				event.preventDefault();
				this.jump = true;
			}
		};

		this.handleBlur = () => {
			this.left = false;
			this.right = false;
			this.jump = false;
		};

		this.container.addEventListener('keyup', this.handleKeyUp);
		this.container.addEventListener('keydown', this.handleKeyDown);
		this.container.addEventListener('blur', this.handleBlur);
		window.addEventListener('blur', this.handleBlur);
	}

	/**
	 * Remove event listeners and clear the state
	 */
	destroy() {
		this.container.removeEventListener('keyup', this.handleKeyUp);
		this.container.removeEventListener('keydown', this.handleKeyDown);
		this.container.removeEventListener('blur', this.handleBlur);
		window.removeEventListener('blur', this.handleBlur);

		this.handleBlur();
	}
}
