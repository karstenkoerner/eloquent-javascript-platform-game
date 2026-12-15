/**
 * Represents an initial actor produced by the level parser.
 * @typedef {object} Actor
 * @property {"player" | "coin" | "horizontal lava" | "vertical lava" | "dripping lava"} type - Actor type.
 * @property {number} x - Horizontal position in tile units.
 * @property {number} y - Vertical position in tile units.
 * @property {number} width - Actor width in tile units.
 * @property {number} height - Actor height in tile units.
 */

/**
 * Represents a player actor within a state snapshot.
 * @typedef {Actor & {
 *     type: "player",
 *     vx: number,
 *     vy: number
 * }} Player
 */

/**
 * Represents a coin actor within a state snapshot.
 * @typedef {Actor & {
 *     type: "coin"
 * }} Coin
 */

/**
 * Represents a moving lava actor within a state snapshot.
 * @typedef {Actor & {
 *     type: "horizontal lava" | "vertical lava" | "dripping lava",
 *     vx: number,
 *     vy: number,
 *     originX?: number,
 *     originY?: number
 * }} Lava
 */

/**
 * Represents a validated level produced by the level parser.
 * @typedef {object} Level
 * @property {number} width - Level width in tiles.
 * @property {number} height - Level height in tiles.
 * @property {string[][]} rows - Static terrain rows.
 * @property {Actor[]} actors - Initial actor representations.
 */

/**
 * Represents the current status of a level attempt.
 * @typedef {"playing" | "won" | "lost"} Status
 */

/**
 * Represents a state snapshot intended to be treated as immutable.
 * Initialize the first snapshot using State.start(), then use
 * the constructor to create subsequent snapshots.
 */
export default class State {
	/**
	 * Creates a new state snapshot.
	 * @param {Level} level - A validated level representation.
	 * @param {Player} player - The player actor.
	 * @param {Coin[]} coins - The remaining coin actors.
	 * @param {Lava[]} lava - The moving lava actors.
	 * @param {Status} status - Current level attempt status.
	 */
	constructor(level, player, coins, lava, status) {
		this.level = level;
		this.player = player;
		this.coins = coins;
		this.lava = lava;
		this.status = status;
	}

	/**
	 * Initializes the first state snapshot of a level attempt.
	 * Copies initial actors and initializes their simulation properties.
	 * Subsequent snapshots should be created using the State constructor.
	 * @param {Level} level - A validated level representation.
	 * @returns {State} The initial state snapshot.
	 */
	static start(level) {
		const player = {
			...level.actors.find((a) => a.type === 'player'),
			vx: 0,
			vy: 0,
		};

		const coins = level.actors.filter((a) => a.type === 'coin').map((a) => ({ ...a }));

		const lava = level.actors
			.filter((a) => a.type.includes('lava'))
			.map((a) => {
				const copy = { ...a };

				switch (a.type) {
					case 'horizontal lava':
						copy.vx = 2;
						copy.vy = 0;
						break;

					case 'vertical lava':
						copy.vx = 0;
						copy.vy = 2;
						break;

					case 'dripping lava':
						copy.vx = 0;
						copy.vy = 3;
						copy.originX = a.x;
						copy.originY = a.y;
						break;
				}

				return copy;
			});

		return new State(level, player, coins, lava, 'playing');
	}
}
