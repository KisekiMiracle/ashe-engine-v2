/** biome-ignore-all lint/correctness/noUnusedVariables: <-> */
// #region
// + ---------------------------------------------- +
//    Game_Actor
// + ---------------------------------------------- +
export class Actor {
	name: string;
	surname: string;
	level: number;
	hp: number;
	maxHP: number;
	mp: number;
	maxMP: number;
	stats: Array<object>;
	cooldowns: Array<object>;
	attributes: object;

	constructor(
		name: string,
		surname: string,
		maxHP: number,
		maxMP: number,
		level: number,
	) {
		this.name = name;
		this.surname = surname;
		this.level = level;
		this.maxHP = maxHP;
		this.maxMP = maxMP;
		this.hp = maxHP;
		this.mp = maxMP;
		this.stats = [];
		this.cooldowns = [];
		this.attributes = {
			atk: 0,
			def: 0,
			matk: 0,
			mdef: 0,
			agi: 0,
			luck: 0,
		};
	}

	calcDamage(value: number) {
		if (this.hp - value <= 0) this.hp = 0;
		else this.hp -= value;
		return;
	}

	calcHeal(value: number) {
		if (this.hp + value >= this.maxHP) this.hp = this.maxHP;
		else this.hp += value;
		return;
	}

	canPerformAction(id: number) {
		return !this.cooldowns.includes((cooldown: object) =>
			Object.hasOwn(cooldown, id),
		);
	}
}
// #endregion
// #region
// + ---------------------------------------------- +
//    Game_Item
// + ---------------------------------------------- +
export class Item {
	name: string;
	description: string;
	icon: string;
	value: number;
	key: boolean;
	cost: number;
	consumable: boolean;
	cooldown: number;
	stats: Array<object>;
	states: Array<object>;

	constructor({
		name,
		description,
		icon,
		value,
		cost,
		key,
		consumable,
		cooldown,
		stats,
		states,
	}: {
		name: string;
		description: string;
		icon: string;
		value: number;
		cost: number;
		key: boolean;
		consumable: boolean;
		cooldown: number;
		stats: Array<object>;
		states: Array<object>;
	}) {
		this.name = name;
		this.icon = icon;
		this.description = description;
		this.value = value;
		this.cost = cost;
		this.key = key;
		this.consumable = consumable;
		this.cooldown = cooldown;
		this.stats = stats;
		this.states = states;
	}

	getAttributes() {
		return Object.keys(this);
	}
}
// #endregion
