// TODO: Initialize actors positions in render()

/**
 * Manages the DOM representation of the game world,
 * including its viewport, terrain, and actors.
 */
export default class Display {
	/**
	 * Creates and mounts the game viewport.
	 * @param {HTMLElement} container - The DOM node which the viewport should be appended to
	 */
	constructor(container) {
		this.viewport = document.createElement('div');
		this.viewport.className = 'viewport';
		this.tileSize = 20;

		container.replaceChildren(this.viewport);
	}

	/**
	 * Initializes the world for a new level or attempt,
	 * replacing any previously rendered world.
	 * @param {Object} level - A validated level representation.
	 */
	initializeWorld(level) {
		const width = `${level.width * this.tileSize}px`;
		const height = `${level.height * this.tileSize}px`;

		// Change viewport size according to level width and height.
		// (max-width and max-height properties are defined in index.css at 450x600).
		this.viewport.style.width = width;
		this.viewport.style.height = height;

		// Create world container.
		// Consists of two layers: static and actor.
		this.world = document.createElement('div');
		this.world.className = 'world';
		this.world.style.width = width;
		this.world.style.height = height;

		// Static layer
		this.staticWorldLayer = document.createElement('div');
		this.staticWorldLayer.className = 'static-world-layer';

		this.staticWorldLayer.style.gridTemplateColumns = `repeat(${level.width}, ${this.tileSize}px)`;
		this.staticWorldLayer.style.gridTemplateRows = `repeat(${level.height}, ${this.tileSize}px)`;

		this.world.appendChild(this.staticWorldLayer);

		// Actor layer
		this.actorWorldLayer = document.createElement('div');
		this.actorWorldLayer.className = 'actor-world-layer';

		this.world.appendChild(this.actorWorldLayer);

		this.renderBackground(level);

		// Prevent DOM elements from accumulating between attempts.
		this.viewport.replaceChildren(this.world);
	}

	/**
	 * Populates the static world layer with terrain tiles.
	 * Assumes the static world layer has been initialized.
	 * @param {Object} level - A validated level representation.
	 */
	renderBackground(level) {
		// Static terrain mapping
		const tileClasses = {
			'.': 'empty',
			'#': 'wall',
			'+': 'static-lava',
		};

		for (const row of level.rows) {
			for (const symbol of row) {
				const tile = document.createElement('div');
				tile.className = `tile ${tileClasses[symbol]}`;

				this.staticWorldLayer.appendChild(tile);
			}
		}
	}

	/**
	 * Updates the actor layer and visual status to reflect
	 * the provided state snapshot without modifying it.
	 * @param {import('../model/state.js').default} state
	 */
	render(state) {
		const { level, player, coins, lava, status } = state;
		/*

		State contains:
		- level
		- player
		- coins
		- lava
		- status

		Step 1: parse all 3 actor types into a DOM representation in the actor world layer
		Step 2: implement status checks for the 3 possible statuses; playing, won, and lost.

		*/

		const actors = [player, ...coins, ...lava];

		for (const actor of actors) {
			// Render each actor at pos * this.tileSize
			// (position absolute)
		}
	}

	// Clear the viewport
	clear() {}
}
