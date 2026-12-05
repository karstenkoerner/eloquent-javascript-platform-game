// Renders the supplied game state within a DOM container.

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

		this.world.appendChild(this.staticWorldLayer);

		// Actor layer
		this.actorWorldLayer = document.createElement('div');
		this.actorWorldLayer.className = 'actor-world-layer';

		this.world.appendChild(this.actorWorldLayer);

		// Append the world to the viewport
		// (and replace any older worlds)
		this.viewport.replaceChildren(this.world);
	}

	// Render the world within the viewport for one given state snapshot.
	render(state) {}
}
