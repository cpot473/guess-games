// Strongest Gen 1 Electric Pokémon: every Electric-type Pokémon from #1-151 (pure Electric or with a second
// type), by base stat total (HP + Attack + Defense + Sp. Atk + Sp. Def + Speed, as in the current games,
// like Strongest Gen 1 Pokémon). Types and stats from PokeAPI (pokeapi.co), checked December 2026.
// Gen 1 has only nine Electric types, so this list has nine (GAME.everyOne). Magnemite and Magneton were
// pure Electric in Gen 1 and are Electric/Steel now: Electric either way. Best first, so ties sit side by side.
// Format per line: Name|total|clue
const RAW = `
Zapdos|580|The legendary bird of lightning
Jolteon|525|A spiky yellow Eevee evolution that uses a Thunder Stone
Electrode|490|A grinning ball, coloured like an upside-down Poké Ball, that explodes easily
Electabuzz|490|A yellow Pokémon with black stripes that loves power stations
Raichu|485|An orange mouse with a long tail shaped like a lightning bolt
Magneton|465|Three magnet Pokémon stuck together
Voltorb|330|A small ball that looks just like a Poké Ball, hiding in power plants
Magnemite|325|A floating metal ball with one eye and magnets for arms
Pikachu|320|A yellow mouse that stores electricity in its red cheeks
`;

const GAME = {
  id: "electricpokemonquiz", // localStorage key
  category: "top10", // a CATEGORIES id in games/index.js
  group: "top10-pokemon", // a GROUPS id: shows in the Pokémon folder
  title: "Strongest Gen 1 Electric Pokémon",
  rule: "Every Electric-type Pokémon from the first 151, from the highest total of all six base stats to the lowest. There are only nine!",
  source: "Types and base stats from the Pokémon games, via pokeapi.co, checked December 2026. Tied Pokémon share a rank.",
  placeholder: "Type a Pokémon…",
  valueLabel: "total",
  everyOne: true, // fewer than ten of this type exist: the list is all of them
  items: RAW.trim().split("\n").map(line => {
    const [name, value, clue] = line.split("|");
    return { name, value: +value, clue };
  }),
};

if (typeof module !== "undefined") module.exports = GAME;
