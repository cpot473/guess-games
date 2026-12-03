// Smallest Gen 1 Pokémon: the shortest Pokémon from #1-151, by the height in their Pokédex entry
// (the same in every game). Heights from PokeAPI (pokeapi.co), checked December 2026.
// Diglett alone is 0.2 m; ten Pokémon tie at 0.3 m for 2nd, so all ten are in (in Pokédex order).
// Next in line: eleven Pokémon at 0.4 m, Pikachu among them.
// Format per line: Name|metres|clue
const RAW = `
Diglett|0.2|A tiny mole that pokes its head up out of the ground
Caterpie|0.3|A little green caterpillar, the very first bug you meet in the forest
Weedle|0.3|A hairy bug with a sharp poison stinger on its head
Pidgey|0.3|A small brown bird that is very common in grass
Rattata|0.3|A purple rat with big front teeth
Spearow|0.3|A grumpy little bird that flaps its short wings very fast
Paras|0.3|A bug with two mushrooms growing on its back
Magnemite|0.3|A floating metal ball with one eye and magnets for arms
Shellder|0.3|A shellfish that sticks its long tongue out of its shell
Ditto|0.3|A pink blob that can transform into any Pokémon it sees
Eevee|0.3|A fluffy brown fox-like Pokémon that can evolve in lots of different ways
`;

const GAME = {
  id: "smallestpokemonquiz", // localStorage key
  category: "top10", // a CATEGORIES id in games/index.js
  group: "top10-pokemon", // a GROUPS id: shows in the Pokémon folder
  title: "Smallest Gen 1 Pokémon",
  rule: "The shortest Pokémon from the first 151, by their Pokédex height. Number 1 is the smallest, and ten tie for 2nd, so they all count!",
  source: "Pokédex heights from the Pokémon games, via pokeapi.co, checked December 2026. Tied Pokémon share a rank.",
  placeholder: "Type a Pokémon…",
  valueLabel: "m",
  lowestFirst: true, // number 1 has the lowest value
  items: RAW.trim().split("\n").map(line => {
    const [name, value, clue] = line.split("|");
    return { name, value: +value, clue };
  }),
};

if (typeof module !== "undefined") module.exports = GAME;
