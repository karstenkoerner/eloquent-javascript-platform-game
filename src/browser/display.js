/**
 * Manages the DOM representation of the game world,
 * including its viewport, terrain, and actors.
 */
export default class Display {
	/**
	 * Creates and mounts the game viewport and the info container.
	 * @param {HTMLElement} container - The DOM node which the viewport should be appended to
	 */
	constructor(container) {
		this.container = container;
		this.viewport = document.createElement('div');
		this.viewport.className = 'viewport';
		this.tileSize = 20;

		container.id = 'game';
		container.setAttribute('aria-label', 'Platform Game');
		container.tabIndex = 0;

		// Create game info container
		this.gameInfo = document.createElement('div');
		this.gameInfo.className = 'game-info';

		container.replaceChildren(this.gameInfo, this.viewport);
	}

	/**
	 * Initializes the world for a new level or attempt
	 * replacing any previously rendered world.
	 * @param {Object} level - A validated level representation.
	 * @param {string} levelName - The name of the current level.
	 */
	initializeWorld(level, levelName) {
		const width = `${level.width * this.tileSize}px`;
		const height = `${level.height * this.tileSize}px`;

		// Current level name label
		this.levelName = document.createElement('div');
		this.levelName.className = 'level-name';
		this.levelName.textContent = `Current Level: ${levelName}`;

		// Game controls instructions
		this.controls = document.createElement('div');
		this.controls.className = 'controls';

		this.move = document.createElement('div');
		this.move.className = 'controls-text';
		this.move.textContent = `Left Arrow/Right Arrow: Move`;
		this.controls.appendChild(this.move);

		this.jump = document.createElement('div');
		this.jump.className = 'controls-text';
		this.jump.textContent = `Up Arrow: Jump`;
		this.controls.appendChild(this.jump);

		this.focus = document.createElement('div');
		this.focus.className = 'controls-text';
		this.focus.textContent = `Click-focus the game to use the controls`;
		this.controls.appendChild(this.focus);

		this.gameInfo.replaceChildren(this.levelName, this.controls);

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
	 * (Internal helper method for initializeWorld())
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
		const actors = [player, ...coins, ...lava];
		const tileClasses = {
			player: 'player',
			coin: 'coin',
			'horizontal lava': 'horizontal-lava',
			'vertical lava': 'vertical-lava',
			'dripping lava': 'dripping-lava',
		};

		this.actorWorldLayer.replaceChildren();

		// Render each actor positioned absolutely in the viewports
		for (const actor of actors) {
			const tile = document.createElement('div');
			tile.className = `actor ${tileClasses[actor.type]}`;
			tile.style.position = 'absolute';
			tile.style.inset = `${actor.y * this.tileSize}px auto auto ${actor.x * this.tileSize}px`;
			tile.style.width = `${actor.width * this.tileSize}px`;
			tile.style.height = `${actor.height * this.tileSize}px`;

			this.actorWorldLayer.appendChild(tile);
		}

		// Render or reset the end-game popup when the game status changes
		if (status === 'playing') {
			this.viewport.style.background = '#34a6fb';
			this.overlay?.remove();
		}

		if (status === 'won') {
			this.viewport.style.background = '#26ff005a';
			this.overlay?.remove();

			this.overlay = document.createElement('div');
			this.overlay.className = 'overlay';

			this.viewport.appendChild(this.overlay);

			this.endGamePopup = document.createElement('div');
			this.endGamePopup.className = 'end-game-popup won';
			this.endGamePopup.style.position = 'absolute';
			this.endGamePopup.textContent = 'You won!';

			this.overlay.appendChild(this.endGamePopup);
		}

		if (status === 'lost') {
			this.viewport.style.background = '#ff000053';
			this.overlay?.remove();

			this.overlay = document.createElement('div');
			this.overlay.className = 'overlay';

			this.viewport.appendChild(this.overlay);

			this.endGamePopup = document.createElement('div');
			this.endGamePopup.className = 'end-game-popup lost';
			this.endGamePopup.style.position = 'absolute';
			this.endGamePopup.textContent = 'You lost!';

			this.overlay.appendChild(this.endGamePopup);
		}
	}

	// Clear the viewport
	clear() {
		this.viewport.replaceChildren();
	}
}
