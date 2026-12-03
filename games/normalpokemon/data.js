// Strongest Gen 1 Normal Pokémon: the ten Normal-type Pokémon from #1-151 (pure Normal or with a second type)
// with the highest base stat total (HP + Attack + Defense + Sp. Atk + Sp. Def + Speed, as in the current games,
// like Strongest Gen 1 Pokémon). Types and stats from PokeAPI (pokeapi.co), checked December 2026.
// Types are today's: Clefable (483) was Normal in Gen 1 but is Fairy now, so it is not in.
// Best first, so ties sit side by side. Next in line: Porygon 395.
// Format per line: Name|total|clue
const RAW = `
Snorlax|540|A huge sleepy Pokémon that blocks the road
Kangaskhan|490|A mother who carries her baby in a pouch on her tummy
Tauros|490|A wild bull with three tails that it whips as it charges
Pidgeot|479|A big, fast bird with a long, colourful crest on its head
Dodrio|470|A bird with three heads that runs very fast but cannot fly
Chansey|450|A kind pink Pokémon that carries an egg in its pouch and helps nurses
Fearow|442|A bird with a long, sharp beak and huge wings
Persian|440|An elegant cat with a red jewel on its forehead
Wigglytuff|435|A big, bouncy pink balloon Pokémon with soft fur
Raticate|413|A big brown rat with long whiskers and sharp front teeth
`;

const GAME = {
  id: "normalpokemonquiz", // localStorage key
  category: "top10", // a CATEGORIES id in games/index.js
  group: "top10-pokemon", // a GROUPS id: shows in the Pokémon folder
  title: "Strongest Gen 1 Normal Pokémon",
  rule: "The ten Normal-type Pokémon from the first 151 with the highest total of all six base stats.",
  source: "Types and base stats from the Pokémon games, via pokeapi.co, checked December 2026. Tied Pokémon share a rank.",
  placeholder: "Type a Pokémon…",
  valueLabel: "total",
  items: RAW.trim().split("\n").map(line => {
    const [name, value, clue] = line.split("|");
    return { name, value: +value, clue };
  }),
};

if (typeof module !== "undefined") module.exports = GAME;
