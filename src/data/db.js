/** biome-ignore-all assist/source/organizeImports: <-> */
import { itemList, itemTemplate } from "./Items.ts";

import Dexie from "dexie";

const db = new Dexie("game_data");
const items = itemTemplate();
db.version(1).stores({
  items: `++id, ${items}`,
  inventory: `++id, item`,
});

// + ---------------------------------------------- +
// +  Query Utils
// + ---------------------------------------------- +
itemList.forEach(async (item) => {
  const name = item.name;
  const icon = item.icon;
  const description = item.description;
  const stats = item.stats;
  const states = item.states;
  const cost = item.cost;
  const cooldown = item.cooldown;
  const consumable = item.consumable;
  const key = item.key;
  const value = item.value;

  await db.items.add({
    name,
    icon,
    description,
    stats,
    cost,
    cooldown,
    consumable,
    states,
    key,
    value,
  });
});
// + ---------------------------------------------- +

// await db.items.clear();
// await db.inventory.clear();
// + ---------------------------------------------- +

export { db };
