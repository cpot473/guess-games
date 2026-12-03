// Strongest Gen 1 Fire Pokémon: the ten Fire-type Pokémon from #1-151 (pure Fire or with a second type)
// with the highest base stat total (HP + Attack + Defense + Sp. Atk + Sp. Def + Speed, as in the current games,
// like Strongest Gen 1 Pokémon). Types and stats from PokeAPI (pokeapi.co), checked December 2026; none of
// these has changed type since Gen 1. Gen 1 has only 12 Fire types. Next in line: Charmander 309, then Vulpix 299.
// Format per line: Name|total|clue
const RAW = `
Moltres|580|The legendary bird of fire
Arcanine|555|A fast, fiery dog Pokémon that is very loyal
Charizard|534|An orange dragon that breathes fire, the last evolution of a fire starter
Flareon|525|A fluffy Eevee evolution that uses a Fire Stone
Ninetales|505|A golden fox with nine beautiful tails
Rapidash|500|A galloping horse with a mane of fire and a horn
Magmar|495|A fiery Pokémon that lives near volcanoes
Ponyta|410|A white pony with a flaming mane and tail
Charmeleon|405|A red lizard with a fiery tail, in the middle of its evolution line
Growlithe|350|A playful puppy with orange fur and black stripes
`;

const GAME = {
  id: "firepokemonquiz", // localStorage key
  category: "top10", // a CATEGORIES id in games/index.js
  group: "top10-pokemon", // a GROUPS id: shows in the Pokémon folder
  title: "Strongest Gen 1 Fire Pokémon",
  rule: "The ten Fire-type Pokémon from the first 151 with the highest total of all six base stats.",
  source: "Types and base stats from the Pokémon games, via pokeapi.co, checked December 2026. Tied Pokémon share a rank.",
  placeholder: "Type a Pokémon…",
  valueLabel: "total",
  items: RAW.trim().split("\n").map(line => {
    const [name, value, clue] = line.split("|");
    return { name, value: +value, clue };
  }),
};

if (typeof module !== "undefined") module.exports = GAME;
