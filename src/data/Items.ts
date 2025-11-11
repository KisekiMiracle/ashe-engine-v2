import { Item } from "./Game_Data";

export function itemTemplate() {
	console.log(
		new Item({
			name: "Small Health Potion",
			description:
				"A small flask containing a green liquid that heals 20 hp upon consumption.",
			icon: "mdi:home",
			value: 20,
			cost: 5,
			key: false,
			consumable: true,
			cooldown: 0,
			stats: [],
			states: [],
		}),
	);
}

export function itemList() {
	return [
		new Item({
			name: "Small Health Potion",
			description:
				"A small flask containing a green liquid that heals 20 hp upon consumption.",
			icon: "mdi:home",
			value: 20,
			cost: 5,
			key: false,
			consumable: true,
			cooldown: 0,
			stats: [],
			states: [],
		}),
		{
			name: "Small Mana Potion",
			description:
				"A small flask with a blue liquid that heals 10 MP upon comsumption",
			icon: "mdi:home",
			value: 10,
			cost: 25,
			key: false,
			consumable: true,
			cooldown: 0,
			stats: [],
			states: [],
		},
	];
}
