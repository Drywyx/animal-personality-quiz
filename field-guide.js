import { deriveAnimalDimensions, traitNames } from "./quiz-core.js";
import { filterAnimals } from "./field-guide-core.js";

const searchInput = document.querySelector("#animal-search");
const groupFilter = document.querySelector("#group-filter");
const resultCount = document.querySelector("#result-count");
const animalGrid = document.querySelector("#animal-grid");
const emptyMessage = document.querySelector("#guide-empty");
const detailDialog = document.querySelector("#animal-dialog");
const detailContent = document.querySelector("#animal-detail-content");
const groupsByName = new Map();
let animals = [];

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function createAnimalCard(animal) {
  const button = document.createElement("button");
  const mark = createTextElement("span", "guide-animal-mark", animal.group.slice(0, 1));
  const identity = document.createElement("span");
  const name = createTextElement("strong", "guide-animal-name", animal.name);
  const latin = createTextElement("span", "guide-animal-latin", animal.latin);
  const group = createTextElement("span", "guide-animal-group", animal.group);
  const summary = createTextElement("span", "guide-animal-summary", animal.habits);
  const link = createTextElement("span", "guide-card-link", "查看完整档案 ↗");

  button.type = "button";
  button.className = `guide-card guide-tone-${groupsByName.get(animal.group) % 7}`;
  button.setAttribute("aria-label", `查看${animal.name}的动物档案`);
  mark.setAttribute("aria-hidden", "true");
  identity.className = "guide-animal-identity";
  identity.append(name, latin);
  button.append(group, mark, identity, summary, link);
  button.addEventListener("click", () => showAnimalDetail(animal));
  return button;
}

function renderAnimals() {
  const results = filterAnimals(animals, {
    query: searchInput.value,
    group: groupFilter.value,
  });
  resultCount.textContent = `找到 ${results.length} 种动物`;
  emptyMessage.hidden = results.length > 0;
  animalGrid.replaceChildren(...results.map(createAnimalCard));
}

function createFactSection(title, content) {
  const section = document.createElement("section");
  section.className = "animal-fact-section";
  section.append(
    createTextElement("h3", "animal-fact-heading", title),
    createTextElement("p", "animal-fact-copy", content),
  );
  return section;
}

function showAnimalDetail(animal) {
  const heading = document.createElement("div");
  const group = createTextElement("span", "detail-group-label", animal.group);
  const name = createTextElement("h2", "animal-detail-name", animal.name);
  const latin = createTextElement("p", "animal-detail-latin", animal.latin);
  const tendencies = document.createElement("div");
  const traitHeading = createTextElement("h3", "animal-fact-heading", "测验倾向参考");
  const traitNote = createTextElement(
    "p",
    "animal-fact-copy",
    "这些标签由档案文字中的行为线索粗略映射，仅供趣味测试使用，不代表动物拥有人类性格。",
  );
  const facts = document.createElement("div");
  const traits = Object.entries(deriveAnimalDimensions(animal))
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3);

  heading.className = "animal-detail-heading";
  name.id = "detail-name";
  heading.append(group, name, latin);
  tendencies.className = "animal-detail-tendencies";
  tendencies.append(traitHeading, traitNote);
  traits.forEach(([trait]) => {
    tendencies.append(createTextElement("span", "trait-pill", traitNames[trait]));
  });
  facts.className = "animal-detail-facts";
  [
    ["生活习性", animal.habits],
    ["性格与反差", animal.behavior],
    ["特殊生理及作用", animal.physiology],
    ["环境影响", animal.environment],
    ["趣味冷知识", animal.funFact],
  ].forEach(([title, content]) => facts.append(createFactSection(title, content)));
  detailContent.replaceChildren(heading, tendencies, facts);
  detailDialog.showModal();
}

function populateGroups(groups) {
  groups.forEach((group, index) => {
    groupsByName.set(group.name, index);
    const option = document.createElement("option");
    option.value = group.name;
    option.textContent = `${group.name} · ${group.count}`;
    groupFilter.append(option);
  });
}

async function loadGuide() {
  try {
    const response = await fetch("./animal-library.json");
    if (!response.ok) throw new Error(`Animal catalog request failed: HTTP ${response.status}`);
    const data = await response.json();
    if (data.animals?.length !== 300 || data.groups?.length !== 18) {
      throw new Error("Animal catalog has an unexpected number of species or groups.");
    }
    animals = data.animals;
    populateGroups(data.groups);
    searchInput.disabled = false;
    groupFilter.disabled = false;
    document.querySelector("#clear-filters").disabled = false;
    renderAnimals();
  } catch (error) {
    resultCount.textContent = "动物档案暂时无法载入，请检查网络连接后刷新页面。";
    console.error("Unable to load the animal field guide.", error);
  }
}

searchInput.addEventListener("input", renderAnimals);
groupFilter.addEventListener("change", renderAnimals);
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  groupFilter.value = "";
  renderAnimals();
  searchInput.focus();
});
document.querySelector("#close-detail").addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});

loadGuide();
