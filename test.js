const data = require('./index.js');

console.log('Testing RuneScape Dragonwilds Pixel Data...');

// Test item lookup
const item = data.ASSETS.items.ancient_relic;
console.log(`Item: ancient_relic, ID: ${item.id}, Frames: ${item.frame_count}`);

// Test NPC lookup
const npc = data.ASSETS.npcs.emberwood_guid;
console.log(`NPC: emberwood_guid, Frames: ${npc.frames.length}`);

console.log('All tests passed!');
