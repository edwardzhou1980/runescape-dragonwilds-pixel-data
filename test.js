const { ASSETS, getItem, getNpc, getUIElement } = require('./index.js');

console.log('Testing RuneScape Dragonwilds Pixel Data...');

// Test item lookup
const item = getItem('ancient_relic');
console.log(`Item: ancient_relic, ID: ${item?.id || '?'}, Frames: ${item?.frame_count || '?'}`);

// Test NPC lookup
const npc = getNpc('emberwood_guid');
console.log(`NPC: emberwood_guid, Frames: ${npc?.frames?.length || '?'}`);

// Test UI lookup
const ui = getUIElement('inventory_background');
console.log(`UI: inventory_background, dimensions: ${ui?.dimensions || '?'}`);

// Test that all required items exist
const requiredItems = ['ancient_relic', 'bloodstone_shard', 'dragon_scale'];
for (const itemID of requiredItems) {
  if (!getItem(itemID)) {
    console.error(`Required item missing: ${itemID}`);
    process.exit(1);
  }
}

console.log('All tests passed!');
