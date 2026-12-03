// Every Top 10s game: ten ranked answers (more if the last places tie), best first, with a clue that does not give the answer away.
const test = require("node:test");
const assert = require("node:assert/strict");
const { createMatcher, normalize } = require("../engine/match.js");
const { GAMES } = require("../games/index.js");
const fs = require("node:fs"), path = require("node:path");

const top10 = GAMES.filter(g => fs.readFileSync(path.join(__dirname, "..", "games", g, "index.html"), "utf8").includes("top10.js"));
const games = Object.fromEntries(top10.map(g => [g, require(`../games/${g}/data.js`)]));

test("the new Top 10s are there", () => {
  for (const g of ["fastestanimals", "biggestpokemon", "weakestpokemon", "smallestpokemon", "poisonpokemon", "firepokemon", "waterpokemon", "normalpokemon", "flyingpokemon", "electricpokemon", "grasspokemon", "tallestmountains", "longestrivers", "largestcountries", "populatedcountries"]) assert.ok(top10.includes(g), g);
});

for (const [g, GAME] of Object.entries(games)) {
  test(`${g}: ten, best first (more only when they tie for 10th), with a rule, a dated source and a unit`, () => {
    assert.equal(GAME.category, "top10");
    // Fewer than ten only for a list that is all there is (GAME.everyOne: Gen 1 has nine Electric types).
    assert.ok(GAME.everyOne ? GAME.items.length < 10 : GAME.items.length >= 10);
    for (const it of GAME.items.slice(10)) assert.equal(it.value, GAME.items[9].value, it.name);
    assert.ok(GAME.rule && GAME.valueLabel && GAME.placeholder);
    assert.match(GAME.source, /checked \w+ 20\d\d/);
    // Best first: highest value first, or lowest first for a list like Weakest Pokémon (GAME.lowestFirst).
    const inOrder = (a, b) => GAME.lowestFirst ? a <= b : a >= b;
    for (let i = 1; i < GAME.items.length; i++) assert.ok(inOrder(GAME.items[i - 1].value, GAME.items[i].value), GAME.items[i].name);
    for (const it of GAME.items) assert.ok(typeof it.value === "number" && it.value > 0 && it.clue, it.name);
  });

  test(`${g}: every name and alias is accepted, none shared, and no clue says its answer`, () => {
    const { match, exact } = createMatcher(GAME.items);
    const seen = new Map();
    for (const it of GAME.items) {
      assert.equal((match(it.name, true) || {}).name, it.name);
      for (const a of it.aliases || []) assert.equal((exact(a) || {}).name, it.name, a);
      for (const w of [it.name, ...(it.aliases || [])]) {
        const k = normalize(w);
        assert.ok(!seen.has(k) || seen.get(k) === it.name, `${k}: ${seen.get(k)} and ${it.name}`);
        seen.set(k, it.name);
        if (w.length > 2) assert.doesNotMatch(it.clue, new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"), `${it.name}: ${w}`);
      }
    }
  });
}

test("the facts at the top and bottom of each list", () => {
  const first = g => games[g].items[0].name, last = g => games[g].items[9].name;
  assert.equal(first("tallestmountains"), "Mount Everest"); assert.equal(games.tallestmountains.items[0].value, 8849);
  assert.equal(last("tallestmountains"), "Annapurna");
  assert.equal(first("longestrivers"), "Nile"); assert.equal(last("longestrivers"), "Amur");
  assert.equal(first("largestcountries"), "Russia"); assert.equal(last("largestcountries"), "Algeria");
  assert.equal(first("populatedcountries"), "India"); assert.equal(last("populatedcountries"), "Ethiopia");
  assert.equal(first("fastestanimals"), "Cheetah"); assert.equal(games.fastestanimals.items[0].value, 120.7);
  assert.equal(games.fastestanimals.items[1].name, "Ostrich");
  assert.equal(createMatcher(games.fastestanimals.items).exact("gnu").name, "Wildebeest");
  assert.deepEqual(games.weakestpokemon.items.map(p => [p.name, p.value]).slice(0, 3), [["Caterpie", 195], ["Weedle", 195], ["Magikarp", 200]]);
  assert.equal(last("weakestpokemon"), "Diglett");
  assert.equal(require("../engine/top10.js").rankLabels(games.weakestpokemon.items).slice(0, 5).join(), "1=,1=,3,4=,4=");
  const small = games.smallestpokemon.items;
  assert.deepEqual([small[0].name, small[0].value], ["Diglett", 0.2]);
  assert.equal(small.length, 11); assert.ok(small.slice(1).every(p => p.value === 0.3));
  assert.equal(require("../engine/top10.js").rankLabels(small).slice(0, 3).join(), "1,2=,2=");
  const poison = games.poisonpokemon.items;
  assert.deepEqual(poison.slice(0, 2).map(p => [p.name, p.value]), [["Venusaur", 525], ["Tentacruel", 515]]);
  assert.equal(poison.length, 10); assert.equal(last("poisonpokemon"), "Golbat");
  const fire = games.firepokemon.items;
  assert.deepEqual(fire.slice(0, 2).map(p => [p.name, p.value]), [["Moltres", 580], ["Arcanine", 555]]);
  assert.equal(fire.length, 10); assert.equal(last("firepokemon"), "Growlithe");
  const water = games.waterpokemon.items;
  assert.deepEqual(water.slice(0, 2).map(p => [p.name, p.value]), [["Gyarados", 540], ["Lapras", 535]]);
  assert.deepEqual(water.slice(9).map(p => [p.name, p.value]), [["Omastar", 495], ["Kabutops", 495]]);
  const normal = games.normalpokemon.items;
  assert.deepEqual(normal.slice(0, 3).map(p => [p.name, p.value]), [["Snorlax", 540], ["Kangaskhan", 490], ["Tauros", 490]]);
  assert.equal(normal.length, 10); assert.equal(last("normalpokemon"), "Raticate");
  assert.ok(!normal.some(p => p.name === "Clefable")); // Fairy now
  const flying = games.flyingpokemon.items;
  assert.deepEqual(flying.slice(0, 2).map(p => [p.name, p.value]), [["Dragonite", 600], ["Articuno", 580]]);
  assert.equal(flying.length, 10); assert.equal(last("flyingpokemon"), "Dodrio");
  const electric = games.electricpokemon.items;
  assert.deepEqual(electric.slice(0, 2).map(p => [p.name, p.value]), [["Zapdos", 580], ["Jolteon", 525]]);
  assert.equal(electric.length, 9); assert.equal(electric.at(-1).name, "Pikachu");
  const grass = games.grasspokemon.items;
  assert.deepEqual(grass.slice(0, 2).map(p => [p.name, p.value]), [["Exeggutor", 530], ["Venusaur", 525]]);
  assert.equal(grass.length, 10); assert.equal(last("grasspokemon"), "Exeggcute");
  const big = games.biggestpokemon.items;
  assert.deepEqual(big.slice(0, 3).map(p => [p.name, p.value]), [["Onix", 8.8], ["Gyarados", 6.5], ["Dragonair", 4]]);
  assert.deepEqual(big.filter(p => p.value === 2).map(p => p.name).sort(), ["Ekans", "Exeggutor", "Mewtwo", "Moltres", "Venusaur"]);
  const { exact } = createMatcher(games.largestcountries.items);
  assert.equal(exact("USA").name, "United States");
  assert.equal(createMatcher(games.tallestmountains.items).exact("Everest").name, "Mount Everest");
  assert.equal(createMatcher(games.longestrivers.items).exact("parana").name, "Paraná");
});
