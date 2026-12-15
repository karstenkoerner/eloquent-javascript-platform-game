// TODO: Add JSDoc support
// TODO: Finish render method

export default class Display {
	// Initialize the viewport
	constructor(container) {
		this.viewport = document.createElement('div');
		this.viewport.className = 'viewport';
		this.tileSize = 20;

		container.replaceChildren(this.viewport);
	}

	// Initialize the world upon each new attempt or level change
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

		// Append the world to the viewport
		// (and replace any older worlds)
		this.viewport.replaceChildren(this.world);
	}

	renderBackground(level) {
		this.staticWorldLayer.style.gridTemplateColumns = `repeat(${level.width}, ${this.tileSize}px)`;
		this.staticWorldLayer.style.gridTemplateRows = `repeat(${level.height}, ${this.tileSize}px)`;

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

	// Render the world within the viewport for one given state snapshot.
	render(state) {
		const { level, player, coins, lava, status } = state;
		/*

		State contains:
		- level
		- player
		- coins
		- lava
		- status

		Step 1: parse the state into a DOM representation in the static world layer
		Step 2: parse all 3 actor types into a DOM representation in the actor world layer
		Step 3: implement status checks for the 3 possible statuses; playing, won, and lost.

		*/
	}

	// Clear the viewport
	clear() {}
}
