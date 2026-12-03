// Strongest Gen 1 Water Pokémon: the Water-type Pokémon from #1-151 (pure Water or with a second type)
// with the highest base stat total (HP + Attack + Defense + Sp. Atk + Sp. Def + Speed, as in the current games,
// like Strongest Gen 1 Pokémon). Types and stats from PokeAPI (pokeapi.co), checked December 2026; none of
// these has changed type since Gen 1. Best first, so ties sit side by side. Omastar and Kabutops tie at 495
// for 10th, so both are in. Next in line: Slowbro 490.
// Format per line: Name|total|clue
const RAW = `
Gyarados|540|A fierce sea serpent that evolves from a weak, splashing fish
Lapras|535|A gentle water Pokémon that ferries people across the sea
Blastoise|530|A big turtle with water cannons on its shell, the last evolution of a water starter
Cloyster|525|A spiky shell that clamps shut so tightly nothing can open it
Vaporeon|525|An Eevee evolution that uses a Water Stone and can melt into water
Starmie|520|A purple star with a glowing red jewel in the middle
Tentacruel|515|A jellyfish with lots of long, stinging tentacles
Poliwrath|510|A strong blue swimmer with a swirl on its tummy and big fists
Golduck|500|A blue duck with a red jewel on its head and psychic powers
Omastar|495|An ancient fossil Pokémon with a spiral shell and tentacles
Kabutops|495|An ancient fossil Pokémon with sharp scythes for arms
`;

const GAME = {
  id: "waterpokemonquiz", // localStorage key
  category: "top10", // a CATEGORIES id in games/index.js
  group: "top10-pokemon", // a GROUPS id: shows in the Pokémon folder
  title: "Strongest Gen 1 Water Pokémon",
  rule: "The Water-type Pokémon from the first 151 with the highest total of all six base stats. Two tie for 10th, so they both count!",
  source: "Types and base stats from the Pokémon games, via pokeapi.co, checked December 2026. Tied Pokémon share a rank.",
  placeholder: "Type a Pokémon…",
  valueLabel: "total",
  items: RAW.trim().split("\n").map(line => {
    const [name, value, clue] = line.split("|");
    return { name, value: +value, clue };
  }),
};

if (typeof module !== "undefined") module.exports = GAME;
