// Strongest Gen 1 Flying Pokémon: the ten Flying-type Pokémon from #1-151 (all have a second type)
// with the highest base stat total (HP + Attack + Defense + Sp. Atk + Sp. Def + Speed, as in the current games,
// like Strongest Gen 1 Pokémon). Types and stats from PokeAPI (pokeapi.co), checked December 2026; none of
// these has changed type since Gen 1. Best first, so ties sit side by side. Next in line: Golbat 455.
// Format per line: Name|total|clue
const RAW = `
Dragonite|600|A kind orange dragon that can fly around the world in 16 hours
Articuno|580|The legendary bird of ice
Zapdos|580|The legendary bird of lightning
Moltres|580|The legendary bird of fire
Gyarados|540|A fierce sea serpent that evolves from a weak, splashing fish
Charizard|534|An orange dragon that breathes fire, the last evolution of a fire starter
Aerodactyl|515|An ancient flying reptile brought back to life from a piece of amber
Scyther|500|A green bug with sharp scythes for arms that moves like a ninja
Pidgeot|479|A big, fast bird with a long, colourful crest on its head
Dodrio|470|A bird with three heads that runs very fast
`;

const GAME = {
  id: "flyingpokemonquiz", // localStorage key
  category: "top10", // a CATEGORIES id in games/index.js
  group: "top10-pokemon", // a GROUPS id: shows in the Pokémon folder
  title: "Strongest Gen 1 Flying Pokémon",
  rule: "The ten Flying-type Pokémon from the first 151 with the highest total of all six base stats.",
  source: "Types and base stats from the Pokémon games, via pokeapi.co, checked December 2026. Tied Pokémon share a rank.",
  placeholder: "Type a Pokémon…",
  valueLabel: "total",
  items: RAW.trim().split("\n").map(line => {
    const [name, value, clue] = line.split("|");
    return { name, value: +value, clue };
  }),
};

if (typeof module !== "undefined") module.exports = GAME;
