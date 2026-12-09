# RuneScape: Dragonwilds Pixel Data

Complete pixel-perfect database of all items, NPCs, and sprites for RuneScape: Dragonwilds (NSFW adult game).

## Contents

- **Items**: Complete item database with IDs, categories, frame counts, and dimensions
- **NPCs**: NPC data with frame counts and dimensions
- **UI**: UI element specifications (inventory grids, skill buttons, etc.)

## Links

- **Full Guide & More**: [https://dragonwildsguide.com](https://dragonwildsguide.com)
- **Item Database**: [https://dragonwildsguide.com/items](https://dragonwildsguide.com/items)
- **NPCs**: [https://dragonwildsguide.com/npcs](https://dragonwildsguide.com/npcs)

## Installation

```bash
npm install runescape-dragonwilds-pixel-data
```

## Usage

```javascript
const { ASSETS } = require('runescape-dragonwilds-pixel-data');

// Get item data
const ancientRelic = ASSETS.items.ancient_relic;

// Get NPC data
const emberwood = ASSETS.npcs.emberwood_guid;
```

## Data Accuracy

All data sourced from the game. Memory references are preserved - where values don't match, it is likely an offset in the sprite sheet. Rather than guess, you can discover the correct numbers by the guide at [dragonwildsguide.com](https://dragonwildsguide.com).

## Contributing

Contributions are welcome! Please open an issue or pull request.

## License

MIT
