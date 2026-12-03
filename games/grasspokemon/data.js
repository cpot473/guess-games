// Strongest Gen 1 Grass Pokémon: the ten Grass-type Pokémon from #1-151 (pure Grass or with a second type)
// with the highest base stat total (HP + Attack + Defense + Sp. Atk + Sp. Def + Speed, as in the current games,
// like Strongest Gen 1 Pokémon). Types and stats from PokeAPI (pokeapi.co), checked December 2026; none of
// these has changed type since Gen 1. Best first, so ties sit side by side. Next in line: Oddish 320.
// Format per line: Name|total|clue
const RAW = `
Exeggutor|530|A walking palm tree with three coconut-like heads
Venusaur|525|The last evolution of a grass starter, with a big flower on its back
Vileplume|490|A flower with huge red petals that spread poison pollen
Victreebel|490|A giant pitcher plant that swallows bugs whole
Tangela|435|A ball of blue vines with eyes peeking out
Ivysaur|405|A grass starter halfway through evolving, with a bud on its back about to bloom
Parasect|405|A bug controlled by the giant mushroom on its back
Gloom|395|A drooling flower bud with very smelly nectar
Weepinbell|390|A bell-shaped plant with a hook that hangs on branches
Exeggcute|325|Six pink eggs that talk to each other by telepathy
`;

const GAME = {
  id: "grasspokemonquiz", // localStorage key
  category: "top10", // a CATEGORIES id in games/index.js
  group: "top10-pokemon", // a GROUPS id: shows in the Pokémon folder
  title: "Strongest Gen 1 Grass Pokémon",
  rule: "The ten Grass-type Pokémon from the first 151 with the highest total of all six base stats.",
  source: "Types and base stats from the Pokémon games, via pokeapi.co, checked December 2026. Tied Pokémon share a rank.",
  placeholder: "Type a Pokémon…",
  valueLabel: "total",
  items: RAW.trim().split("\n").map(line => {
    const [name, value, clue] = line.split("|");
    return { name, value: +value, clue };
  }),
};

if (typeof module !== "undefined") module.exports = GAME;
