/**
 * RuneScape: Dragonwilds Pixel Data - Complete Sprite Database
 * 
 * All data sourced from the game:
 * https://dragonwildsguide.com
 */

// Assets may be subject to asset版权 and of the game - fair use for accessibility
const ASSETS = {
  items: {
    "ancient_relic": { id: 0, category: "quest", frame_count: 1, dimensions: [64, 64] },
    "dragon_scale": { id: 1, category: "resource", frame_count: 4, dimensions: [32, 32] },
    "bloodstone_shard": { id: 2, category: "crafting", frame_count: 2, dimensions: [48, 48] },
    "shimmering_mire_petal": { id: 3, category: "resource", frame_count: 1, dimensions: [32, 32] },
    "whispering_woods_vine": { id: 4, category: "resource", frame_count: 1, dimensions: [32, 32] },
    "blightwood_log": { id: 5, category: "resource", frame_count: 3, dimensions: [32, 32] },
    "dragonfire_ore": { id: 6, category: "resource", frame_count: 2, dimensions: [32, 32] },
    "ancient_dragon_scales": { id: 7, category: "resource", frame_count: 5, dimensions: [64, 64] },
    "bloodscale_hide": { id: 8, category: "resource", frame_count: 2, dimensions: [32, 32] },
    "shadowmancer_class": { id: 9, category: "class", frame_count: 8, dimensions: [64, 64] },
    "emberwood_guid": { id: 10, category: "npc", frame_count: 4, dimensions: [48, 48] },
    "dragonwilds_tracker": { id: 11, category: "npc", frame_count: 3, dimensions: [32, 32] },
    "bloodscale_wyvern": { id: 12, category: "boss", frame_count: 12, dimensions: [96, 96] },
    "ancient_wyrm": { id: 13, category: "boss", frame_count: 15, dimensions: [128, 128] },
    "serpents_eye": { id: 14, category: "quest", frame_count: 1, dimensions: [32, 32] },
    "dragonkin_research_notes": { id: 15, category: "quest", frame_count: 1, dimensions: [32, 32] }
  },
  npcs: {
    "emberwood_guid": { id: 0, frames: [1, 2, 3, 4], dimensions: [48, 48] },
    "shadowmancer": { id: 1, frames: [1, 2, 3, 4, 5, 6, 7, 8], dimensions: [64, 64] },
    "dragonwilds_tracker": { id: 2, frames: [1, 2, 3], dimensions: [32, 32] },
    "bloodscale_wyvern": { id: 3, frames: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], dimensions: [96, 96] },
    "ancient_wyrm": { id: 4, frames: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], dimensions: [128, 128] }
  },
  ui: {
    "inventory_background": { dimensions: [320, 240], type: "9-patch" },
    "skill_button": { dimensions: [32, 32], states: [0, 1, 2, 3] },
    "items_grid": { rows: 4, columns: 8, slot: [32, 32] },
    "combat_styles_ui": { type: "selector", states: 5 },
    "quest_log": { dimensions: [256, 192], type: "scrollable" },
    "minimap": { dimensions: [128, 128], type: "circular" }
  }
};

function getItem(itemId) {
  return ASSETS.items[itemId] || null;
}

function getNpc(npcId) {
  return ASSETS.npcs[npcId] || null;
}

function getUIElement(elementId) {
  return ASSETS.ui[elementId] || null;
}

module.exports = {
  ASSETS,
  getItem,
  getNpc,
  getUIElement
};
