// Strongest Gen 1 Poison Pokémon: the ten Poison-type Pokémon from #1-151 (pure Poison or with a second type)
// with the highest base stat total (HP + Attack + Defense + Sp. Atk + Sp. Def + Speed, as in the current games,
// like Strongest Gen 1 Pokémon). Types and stats from PokeAPI (pokeapi.co), checked December 2026; none of
// these has changed type since Gen 1. Best first, so ties sit side by side.
// Next in line: Venomoth 450, then Arbok 448.
// Format per line: Name|total|clue
const RAW = `
Venusaur|525|The last evolution of a grass starter, with a big flower on its back
Tentacruel|515|A jellyfish with lots of long, stinging tentacles
Nidoqueen|505|A big blue Pokémon with tough scales, the mother of its family
Nidoking|505|A purple Pokémon with a huge horn and a powerful tail
Muk|500|A big pile of purple sludge that smells awful
Gengar|500|A grinning purple ghost that hides in shadows
Vileplume|490|A flower with huge red petals that spread poison pollen
Victreebel|490|A giant pitcher plant that swallows bugs whole
Weezing|490|Two gas-filled balls joined together, puffing out smoke
Golbat|455|A blue bat with an enormous mouth that swoops through dark caves
`;

const GAME = {
  id: "poisonpokemonquiz", // localStorage key
  category: "top10", // a CATEGORIES id in games/index.js
  group: "top10-pokemon", // a GROUPS id: shows in the Pokémon folder
  title: "Strongest Gen 1 Poison Pokémon",
  rule: "The ten Poison-type Pokémon from the first 151 with the highest total of all six base stats.",
  source: "Types and base stats from the Pokémon games, via pokeapi.co, checked December 2026. Tied Pokémon share a rank.",
  placeholder: "Type a Pokémon…",
  valueLabel: "total",
  items: RAW.trim().split("\n").map(line => {
    const [name, value, clue] = line.split("|");
    return { name, value: +value, clue };
  }),
};

if (typeof module !== "undefined") module.exports = GAME;
