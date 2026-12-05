import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { filterAnimals } from "../field-guide-core.js";
import {
  buildAnimalCandidates,
  deriveAnimalDimensions,
  deriveAnimalSignatures,
  dimensions,
  getAnswerEvidence,
  getDimensionProfile,
  getEnvironmentPreferences,
  getHabitatCategory,
  getJungFunctionProfile,
  getLeadTraits,
  getMatches,
  getPersonalityTitle,
  getSubtype,
  getTraitTotals,
  habitatCategories,
  isBalanced,
  questions,
  traitNames,
} from "../quiz-core.js";

const sourceData = JSON.parse(
  await readFile(new URL("../animal-library.json", import.meta.url), "utf8"),
);

test("the test has 20 scenario questions and exactly two primary questions per dimension", () => {
  assert.equal(questions.length, 20);
  const counts = Object.fromEntries(dimensions.map(({ id }) => [id, 0]));
  questions.forEach((question) => {
    assert.ok(counts[question.dimension] !== undefined, `unknown dimension: ${question.dimension}`);
    counts[question.dimension] += 1;
    assert.ok(question.prompt.includes("？"), `question is not a scenario: ${question.prompt}`);
    assert.ok(question.weight > 0, `invalid weight: ${question.prompt}`);
    assert.equal(question.answers.length, 4);
    question.answers.forEach((answer) => {
      assert.ok(answer.text.length > 10, "options should describe an observable response");
      assert.ok(Object.hasOwn(answer.scores, question.dimension), "each option scores its primary dimension");
      Object.entries(answer.scores).forEach(([trait, score]) => {
        assert.ok(Object.hasOwn(traitNames, trait), `unknown score dimension: ${trait}`);
        assert.ok(Number.isFinite(score) && score >= 0 && score <= 3);
      });
    });
  });
  assert.deepEqual(Object.values(counts), Array(10).fill(2));
  assert.ok(
    questions.some((question) =>
      question.answers.some((answer) => Object.keys(answer.scores).length > 1),
    ),
    "at least some answers should score multiple dimensions",
  );
  assert.ok(questions.some((question) => question.answers.some((answer) => /反击|移出信任圈/u.test(answer.text))));
});

test("question weights multiply scores and cross-dimension scores are retained", () => {
  const response = Array(questions.length).fill(null);
  response[0] = 0;
  const totals = getTraitTotals(response);
  assert.equal(totals.get("bond"), 3 * questions[0].weight);
  assert.equal(totals.get("explore"), 1 * questions[0].weight);
  assert.ok(getDimensionProfile(response).bond > 0);
});

test("balanced, companionship, observation and exploration profiles are classified distinctly", () => {
  const balanced = Object.fromEntries(dimensions.map(({ id }) => [id, 0.62]));
  const uneven = { ...balanced, bond: 1 };
  assert.equal(isBalanced(balanced), true);
  assert.equal(isBalanced(uneven), false);

  const animal = {
    name: "测试动物",
    dimensions: Object.fromEntries(Object.keys(traitNames).map((trait) => [trait, 1])),
  };
  const profile = Object.fromEntries(Object.keys(traitNames).map((trait) => [trait, 0]));
  profile.bond = 1;
  profile.care = 1;
  profile.protect = 1;
  assert.equal(getSubtype(animal, profile).id, "companion");
  assert.match(getPersonalityTitle(animal, profile), /测试动物系·共生守护型人格/);

  profile.bond = 0;
  profile.care = 0;
  profile.protect = 0;
  profile.observe = 1;
  profile.space = 1;
  profile.calm = 1;
  assert.equal(getSubtype(animal, profile).id, "observer");

  profile.observe = 0;
  profile.space = 0;
  profile.calm = 0;
  profile.explore = 1;
  profile.adapt = 1;
  profile.action = 1;
  assert.equal(getSubtype(animal, profile).id, "explorer");
  assert.equal(getPersonalityTitle(animal, balanced), "平衡型·多面适应者人格");
});

test("animal ranking returns one weighted match from each habitat category", () => {
  const response = Array(questions.length).fill(null);
  response[0] = 0;
  response[5] = 0;
  const animals = [
    { name: "社群型", group: "硬骨鱼", dimensions: { bond: 1, care: 0.5 } },
    { name: "探索型", group: "鸟类", dimensions: { explore: 1, adapt: 0.5 } },
    { name: "观察型", group: "爬行动物", dimensions: { observe: 1, calm: 0.5 } },
    { name: "安静型", group: "哺乳动物", dimensions: { space: 1, comfort: 0.5 } },
  ];
  const matches = getMatches(animals, response);
  assert.equal(matches.length, 3);
  assert.equal(matches[0].animal.name, "社群型");
  assert.deepEqual(new Set(matches.map(({ habitat }) => habitat.id)), new Set(["water", "land", "air"]));
  assert.ok(matches.every(({ matchValue, affinity }) => matchValue === Math.round(affinity * 1000) / 10));
  assert.ok(matches[0].affinity >= matches[1].affinity);
  assert.ok(getLeadTraits(matches[0].animal, getDimensionProfile(response)).length > 0);
});

test("results select each habitat's strongest animal with no minimum match threshold", () => {
  const response = Array(questions.length).fill(null);
  response[0] = 0;
  const animals = [
    { id: "water-low", name: "水生弱匹配", group: "硬骨鱼", dimensions: { bond: 1, space: 1 } },
    { id: "water-best", name: "水生最佳", group: "海绵动物", dimensions: { bond: 1 } },
    { id: "air", name: "飞禽代表", group: "鸟类", dimensions: { bond: 1, space: 1 } },
    { id: "land-best", name: "陆生代表", group: "哺乳动物", dimensions: { bond: 1, space: 1, nature: 1 } },
    { id: "land-low", name: "陆生弱匹配", group: "爬行动物", dimensions: { bond: 1, space: 1, nature: 1, comfort: 1 } },
  ];
  const matches = getMatches(animals, response);

  assert.deepEqual(matches.map(({ animal }) => animal.name), ["水生最佳", "飞禽代表", "陆生代表"]);
  assert.deepEqual(matches.map(({ habitat }) => habitat.id), ["water", "air", "land"]);
  assert.ok(matches[0].affinity > matches[1].affinity);
  assert.ok(matches[1].affinity > matches[2].affinity);
  assert.ok(matches.every(({ matchValue }) => matchValue >= 0 && matchValue <= 100));
  assert.notEqual(matches.reduce((sum, match) => sum + match.matchValue, 0), 100);
});

test("personalized interpretation returns eight bounded Jung-style links and answer evidence", () => {
  const profile = Object.fromEntries(Object.keys(traitNames).map((trait) => [trait, 0]));
  profile.bond = 0.9;
  profile.care = 0.8;
  profile.explore = 0.5;
  profile.nature = 0.7;
  const functions = getJungFunctionProfile(profile);
  assert.equal(functions.length, 8);
  assert.equal(new Set(functions.map(({ id }) => id)).size, 8);
  assert.equal(functions[0].id, "Fe");
  assert.ok(functions.every(({ score }) => score >= 0 && score <= 1));
  assert.equal(getEnvironmentPreferences(profile).length, 4);

  const response = Array(questions.length).fill(null);
  response[0] = 0;
  const evidence = getAnswerEvidence(response, [{ trait: "bond", label: traitNames.bond }]);
  assert.equal(evidence.length, 1);
  assert.equal(evidence[0].prompt, questions[0].prompt);
  assert.equal(evidence[0].answer, questions[0].answers[0].text);
});

test("equal animal affinities have a deterministic order and equal independent values", () => {
  const animals = [
    { name: "Zebra", group: "鸟类", dimensions: { bond: 1 } },
    { name: "Antelope", group: "哺乳动物", dimensions: { bond: 1 } },
    { name: "Badger", group: "硬骨鱼", dimensions: { bond: 1 } },
  ];
  const matches = getMatches(animals, Array(questions.length).fill(null));
  assert.deepEqual(matches.map(({ animal }) => animal.name), ["Antelope", "Badger", "Zebra"]);
  assert.deepEqual(matches.map(({ matchValue }) => matchValue), [0, 0, 0]);
});

test("invalid answer indexes fail clearly instead of producing fallback scores", () => {
  const response = Array(questions.length).fill(null);
  response[0] = 99;
  assert.throws(() => getTraitTotals(response), RangeError);
});

test("habitat classification uses habitat text, not metaphors or incidental behavior", () => {
  assert.deepEqual(habitatCategories.map(({ id }) => id), ["water", "land", "air"]);
  assert.equal(getHabitatCategory({ group: "哺乳动物", habits: "常在树枝和树冠间活动。" }), "air");
  assert.equal(getHabitatCategory({ group: "鸟类", habits: "在海边浅水觅食。" }), "air");
  assert.equal(getHabitatCategory({ group: "哺乳动物", habits: "飞行时依靠回声定位。" }), "air");
  assert.equal(getHabitatCategory({ group: "两栖动物", habits: "在池塘和湿地活动。" }), "land");
  assert.equal(getHabitatCategory({ group: "软体动物", habits: "生活在淡水河流中。" }), "water");
  assert.equal(getHabitatCategory({ group: "哺乳动物", habits: "在森林和湿地中活动。" }), "land");
  assert.equal(getHabitatCategory({ group: "刺胞与栉水母动物", habits: "生活在浅海。", behavior: "外表像静止树枝。" }), "water");
  assert.equal(getHabitatCategory({ group: "甲壳动物", habits: "生活在热带岛屿。", behavior: "能攀树并夹击。" }), "land");

  const coral = sourceData.animals.find(({ name }) => name === "鹿角珊瑚");
  const coconutCrab = sourceData.animals.find(({ name }) => name === "椰子蟹");
  const treeFrog = sourceData.animals.find(({ name }) => name === "红眼树蛙");
  const ballPython = sourceData.animals.find(({ name }) => name === "球蟒");
  const netPython = sourceData.animals.find(({ name }) => name === "网纹蟒");
  const raccoon = sourceData.animals.find(({ name }) => name === "浣熊");
  const tiger = sourceData.animals.find(({ name }) => name === "老虎");
  const antlion = sourceData.animals.find(({ name }) => name === "蚁狮");
  assert.equal(getHabitatCategory(coral), "water");
  assert.equal(getHabitatCategory(coconutCrab), "land");
  assert.equal(getHabitatCategory(treeFrog), "land");
  assert.equal(getHabitatCategory(ballPython), "land");
  assert.equal(getHabitatCategory(netPython), "land");
  assert.equal(getHabitatCategory(raccoon), "land");
  assert.equal(getHabitatCategory(tiger), "land");
  assert.equal(getHabitatCategory(antlion), "land");

  const aquaticGroups = ["海绵动物", "刺胞与栉水母动物", "棘皮动物", "原索动物", "无颌鱼与软骨鱼", "硬骨鱼"];
  sourceData.animals
    .filter(({ group }) => aquaticGroups.includes(group))
    .forEach((animal) => assert.equal(getHabitatCategory(animal), "water", animal.name));
  sourceData.animals
    .filter(({ group }) => group === "鸟类")
    .forEach((animal) => assert.equal(getHabitatCategory(animal), "air", animal.name));
  sourceData.animals
    .filter(({ group }) => group === "两栖动物")
    .forEach((animal) => assert.equal(getHabitatCategory(animal), "land", animal.name));
  assert.deepEqual(
    [...new Set(sourceData.animals.map(getHabitatCategory))].sort(),
    ["air", "land", "water"],
  );
});

test("all 300 document species are valid candidates with dimensional evidence", () => {
  assert.equal(sourceData.animals.length, 300);
  assert.equal(sourceData.groups.length, 18);
  const counts = new Map();
  sourceData.animals.forEach((record) => {
    counts.set(record.group, (counts.get(record.group) || 0) + 1);
    ["id", "name", "latin", "habits", "behavior", "physiology", "environment", "funFact"].forEach((field) => {
      assert.ok(record[field], `${record.id} is missing ${field}`);
    });
    const profile = deriveAnimalDimensions(record);
    const signatures = deriveAnimalSignatures(record);
    assert.ok(Object.keys(profile).length >= 3, `${record.name} has too few matched tendencies`);
    assert.ok(signatures.length > 0, `${record.name} needs a distinctive fact-based tag`);
    Object.entries(profile).forEach(([trait, score]) => {
      assert.ok(Object.hasOwn(traitNames, trait), `unknown tendency: ${trait}`);
      assert.ok(score >= 1 && score <= 3, `invalid tendency score for ${record.name}`);
    });
  });
  sourceData.groups.forEach((group) => assert.equal(counts.get(group.name), group.count, group.name));

  const candidates = buildAnimalCandidates([], sourceData.animals);
  const representedSourceIds = candidates.flatMap(({ sourceIds }) => sourceIds);
  assert.equal(new Set(representedSourceIds).size, 300);
  assert.deepEqual(representedSourceIds.sort(), sourceData.animals.map(({ id }) => id).sort());
  assert.ok(new Set(sourceData.animals.map((record) => deriveAnimalSignatures(record)[0])).size >= 25);
  candidates.forEach((animal) => {
    const tags = [...(animal.signatures || []), ...animal.traits];
    assert.equal(new Set(tags).size, tags.length, `${animal.name} has duplicate primary tags`);
  });
});

test("curated species keep their richer profiles while document facts are attached without duplicates", () => {
  const firstRecord = sourceData.animals[0];
  const curated = {
    id: "curated-sponge",
    name: "精选海绵",
    latin: firstRecord.latin,
    group: firstRecord.group,
    traits: ["精选资料标签"],
    intro: "精选介绍",
    dimensions: { calm: 1.4 },
  };
  const candidates = buildAnimalCandidates([curated], sourceData.animals);
  const representedSourceIds = candidates.flatMap(({ sourceIds }) => sourceIds);
  const retained = candidates.find(({ id }) => id === curated.id);
  assert.equal(candidates.length, 300);
  assert.deepEqual(retained.sourceIds, [firstRecord.id]);
  assert.equal(retained.facts, firstRecord);
  assert.equal(retained.intro, curated.intro);
  assert.equal(new Set(representedSourceIds).size, 300);
});

test("broad curated results receive facts from a named representative species", () => {
  const curated = [
    { id: "elephant", latin: "Elephas maximus" },
    { id: "wolf", latin: "Canis lupus" },
    { id: "cat", latin: "Felis catus" },
    { id: "crow", latin: "Corvus spp." },
    { id: "penguin", latin: "Aptenodytes forsteri" },
    { id: "owl", latin: "Tyto alba" },
    { id: "chameleon", latin: "Chamaeleonidae" },
    { id: "gecko", latin: "Gekkota" },
    { id: "frog", latin: "Anura" },
    { id: "salmon", latin: "Salmo salar" },
    { id: "clownfish", latin: "Amphiprion ocellaris" },
    { id: "octopus", latin: "Octopus vulgaris" },
    { id: "coral", latin: "Anthozoa" },
    { id: "bee", latin: "Apis mellifera" },
    { id: "spider", latin: "Araneae" },
    { id: "earthworm", latin: "Megascolecidae" },
  ].map((animal) => ({
    ...animal,
    name: animal.id,
    group: "测试类群",
    traits: [],
    intro: "测试介绍",
    dimensions: { observe: 1 },
  }));
  const candidates = buildAnimalCandidates(curated, sourceData.animals);
  curated.forEach(({ id }) => {
    const candidate = candidates.find((animal) => animal.id === id);
    assert.ok(candidate.facts?.funFact, `${id} is missing representative facts`);
    assert.ok(candidate.signature, `${id} is missing a distinctive tag`);
  });
});

test("different complete answer patterns produce unique top-three species", () => {
  const candidates = buildAnimalCandidates([], sourceData.animals);
  const mostAligned = questions.map((question) =>
    question.answers.reduce(
      (bestIndex, answer, index, options) =>
        answer.scores[question.dimension] > options[bestIndex].scores[question.dimension] ? index : bestIndex,
      0,
    ),
  );
  const leastAligned = questions.map((question) =>
    question.answers.reduce(
      (bestIndex, answer, index, options) =>
        answer.scores[question.dimension] < options[bestIndex].scores[question.dimension] ? index : bestIndex,
      0,
    ),
  );
  const firstResults = getMatches(candidates, mostAligned);
  const secondResults = getMatches(candidates, leastAligned);
  assert.equal(new Set(firstResults.map(({ animal }) => animal.id)).size, 3);
  assert.equal(new Set(secondResults.map(({ animal }) => animal.id)).size, 3);
  assert.deepEqual(new Set(firstResults.map(({ habitat }) => habitat.id)), new Set(["water", "land", "air"]));
  assert.deepEqual(new Set(secondResults.map(({ habitat }) => habitat.id)), new Set(["water", "land", "air"]));
  assert.notDeepEqual(
    firstResults.map(({ animal }) => animal.id),
    secondResults.map(({ animal }) => animal.id),
  );
});

test("the independent field guide searches names and facts, with group filtering", () => {
  assert.deepEqual(filterAnimals(sourceData.animals, { query: "Spongia officinalis" }).map(({ id }) => id), ["001"]);
  assert.deepEqual(filterAnimals(sourceData.animals, { query: "过滤水中细菌" }).map(({ id }) => id), ["001"]);
  const marine = filterAnimals(sourceData.animals, { group: "海绵动物" });
  assert.equal(marine.length, sourceData.groups.find(({ name }) => name === "海绵动物").count);
  assert.ok(marine.every(({ group }) => group === "海绵动物"));
  assert.equal(filterAnimals(sourceData.animals, { query: "no-such-species" }).length, 0);
});
