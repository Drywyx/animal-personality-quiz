import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { filterAnimals } from "../field-guide-core.js";
import {
  buildAnimalCandidates,
  deriveAnimalDimensions,
  dimensions,
  getDimensionProfile,
  getLeadTraits,
  getMatches,
  getPersonalityTitle,
  getSubtype,
  getTraitTotals,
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

test("animal ranking uses normalized weighted tendencies and top-three shares sum to 100", () => {
  const response = Array(questions.length).fill(null);
  response[0] = 0;
  response[5] = 0;
  const animals = [
    { name: "社群型", dimensions: { bond: 1, care: 0.5 } },
    { name: "探索型", dimensions: { explore: 1, adapt: 0.5 } },
    { name: "观察型", dimensions: { observe: 1, calm: 0.5 } },
    { name: "安静型", dimensions: { space: 1, comfort: 0.5 } },
  ];
  const matches = getMatches(animals, response);
  assert.equal(matches.length, 3);
  assert.equal(matches[0].animal.name, "社群型");
  assert.equal(matches.reduce((sum, match) => sum + match.percentage, 0), 100);
  assert.ok(matches[0].affinity >= matches[1].affinity);
  assert.ok(getLeadTraits(matches[0].animal, getDimensionProfile(response)).length > 0);
});

test("equal animal affinities have a deterministic order and valid shares", () => {
  const animals = ["Zebra", "Antelope", "Badger"].map((name) => ({
    name,
    dimensions: { bond: 1 },
  }));
  const matches = getMatches(animals, Array(questions.length).fill(null));
  assert.deepEqual(matches.map(({ animal }) => animal.name), ["Antelope", "Badger", "Zebra"]);
  assert.deepEqual(matches.map(({ percentage }) => percentage), [34, 33, 33]);
});

test("invalid answer indexes fail clearly instead of producing fallback scores", () => {
  const response = Array(questions.length).fill(null);
  response[0] = 99;
  assert.throws(() => getTraitTotals(response), RangeError);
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
    assert.ok(Object.keys(profile).length >= 3, `${record.name} has too few matched tendencies`);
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
