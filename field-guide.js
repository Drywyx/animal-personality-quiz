import { deriveAnimalDimensions, traitNames } from "./quiz-core.js";
import { filterAnimals } from "./field-guide-core.js";

const searchInput = document.querySelector("#animal-search");
const groupFilter = document.querySelector("#group-filter");
const resultCount = document.querySelector("#result-count");
const animalGrid = document.querySelector("#animal-grid");
const emptyMessage = document.querySelector("#guide-empty");
const detailDialog = document.querySelector("#animal-dialog");
const detailContent = document.querySelector("#animal-detail-content");
let animals = [];

const guidePalettes = {
  海绵动物: 5,
  刺胞与栉水母动物: 5,
  扁形动物: 6,
  "线虫、轮虫与缓步动物": 6,
  环节动物: 6,
  软体动物: 5,
  螯肢动物: 6,
  甲壳动物: 5,
  昆虫: 6,
  "多足与叶足动物": 6,
  棘皮动物: 5,
  原索动物: 4,
  "无颌鱼与软骨鱼": 4,
  硬骨鱼: 4,
  两栖动物: 3,
  爬行动物: 2,
  鸟类: 1,
  哺乳动物: 0,
};

const groupArt = {
  海绵动物: '<path d="M37 78V46q0-9 9-9t9 9v-8q0-10 9-10t9 10V30q0-9 9-9t9 9v21q0-9 9-9t9 9v35q0 12-13 12H51Q37 98 37 78Z" fill="var(--guide-primary)"/><circle cx="53" cy="70" r="5" fill="var(--guide-light)"/><circle cx="78" cy="61" r="5" fill="var(--guide-accent)"/><circle cx="97" cy="77" r="5" fill="var(--guide-light)"/><path d="M27 100h76" stroke="var(--guide-primary)" stroke-width="7" stroke-linecap="round"/>',
  刺胞与栉水母动物: '<path d="M28 53a36 36 0 0 1 72 0v9H28z" fill="var(--guide-primary)"/><path d="M36 62q-12 17 1 31m13-31q-9 18 2 36m17-36q-5 20 2 39m16-39q8 17 0 34m14-34q14 15 5 27" fill="none" stroke="var(--guide-primary)" stroke-width="7" stroke-linecap="round"/><circle cx="52" cy="49" r="4" fill="var(--guide-accent)"/><circle cx="76" cy="48" r="4" fill="var(--guide-light)"/>',
  扁形动物: '<path d="M18 62q19-39 49-18 17 12 35-2 17-11 27 3-10 38-42 38-43 0-69-21Z" fill="var(--guide-primary)"/><path d="M34 59q26 16 54 1M44 69q21 11 41 2" fill="none" stroke="var(--guide-light)" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="54" r="4" fill="var(--guide-accent)"/>',
  "线虫、轮虫与缓步动物": '<path d="M21 71q13-34 28-12t26 1q17-28 34-2t-1 24q-13 11-22-9-9-21-19-2-13 24-27 4-10-14-19 9" fill="none" stroke="var(--guide-primary)" stroke-width="13" stroke-linecap="round"/><circle cx="27" cy="82" r="4" fill="var(--guide-accent)"/><circle cx="104" cy="66" r="4" fill="var(--guide-light)"/>',
  环节动物: '<path d="M19 75q8-30 27-21 17 8 6 24-8 12 6 15 16 3 19-17 4-28 24-25 16 3 14 21" fill="none" stroke="var(--guide-primary)" stroke-width="17" stroke-linecap="round"/><path d="M34 60q5 3 7 9m15 19q5-2 9 2m18-22q6-2 10 0m14-15q5 2 7 7" fill="none" stroke="var(--guide-accent)" stroke-width="3" stroke-linecap="round"/>',
  软体动物: '<path d="M25 79q2-27 29-31 34-4 43 26 5 18-12 24H36Q24 96 25 79Z" fill="var(--guide-primary)"/><path d="M38 69a21 21 0 1 1 31 19 13 13 0 1 0-17-19 6 6 0 1 0 9 7" fill="none" stroke="var(--guide-accent)" stroke-width="7" stroke-linecap="round"/><path d="m88 52 4-15m10 17 8-11" stroke="var(--guide-primary)" stroke-width="4" stroke-linecap="round"/><circle cx="93" cy="34" r="4" fill="var(--guide-accent)"/><circle cx="111" cy="40" r="4" fill="var(--guide-accent)"/>',
  螯肢动物: '<circle cx="71" cy="65" r="21" fill="var(--guide-primary)"/><circle cx="71" cy="39" r="13" fill="var(--guide-accent)"/><path d="m55 54-22-18-11 8 26 23m-23-1-18 5 1 11 30-4m17 18-21 15 5 9 25-16m14-50 22-18 11 8-26 23m23-1 18 5-1 11-30-4m-17 19 21 15-5 9-25-16m9-39 13-27 10 5-16 31" fill="none" stroke="var(--guide-primary)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="65" cy="36" r="3" fill="var(--guide-light)"/><circle cx="77" cy="36" r="3" fill="var(--guide-light)"/>',
  甲壳动物: '<path d="M39 54q0-17 32-17t32 17v29q-32 21-64 0z" fill="var(--guide-primary)"/><path d="m42 62-22-19-8 9 26 23m-21 0-14 3 2 10 24-3m67-23 22-19 8 9-26 23m21 0 14 3-2 10-24-3M54 43 44 29m42 14 10-14" fill="none" stroke="var(--guide-primary)" stroke-width="7" stroke-linecap="round"/><path d="M55 60q16 13 32 0" fill="none" stroke="var(--guide-accent)" stroke-width="5"/><circle cx="58" cy="52" r="3" fill="var(--guide-light)"/><circle cx="84" cy="52" r="3" fill="var(--guide-light)"/>',
  昆虫: '<ellipse cx="70" cy="69" rx="26" ry="31" fill="var(--guide-primary)"/><path d="M70 42v54M52 56q18 11 36 0M47 74q23 10 46 0" fill="none" stroke="var(--guide-accent)" stroke-width="6"/><path d="M55 48Q38 22 25 43q-8 15 17 31m55-26q17-26 30-5 8 15-17 31" fill="var(--guide-light)" stroke="var(--guide-primary)" stroke-width="4"/><path d="m60 42-9-15m29 15 9-15" stroke="var(--guide-primary)" stroke-width="4" stroke-linecap="round"/><circle cx="62" cy="39" r="3" fill="var(--guide-accent)"/><circle cx="78" cy="39" r="3" fill="var(--guide-accent)"/>',
  "多足与叶足动物": '<path d="M21 62q17-24 34 0t34 0q18-24 32 0" fill="none" stroke="var(--guide-primary)" stroke-width="12" stroke-linecap="round"/><path d="m29 67-8 18m19-12-2 21m18-20 7 20m9-24 10 20m9-25 13 17m3-26 17 12" fill="none" stroke="var(--guide-accent)" stroke-width="4" stroke-linecap="round"/><circle cx="116" cy="52" r="3" fill="var(--guide-light)"/>',
  棘皮动物: '<path d="m70 20 12 28 31-8-18 25 20 23-31-3-15 29-8-30-31-8 26-16-5-31z" fill="var(--guide-primary)"/><circle cx="70" cy="68" r="13" fill="var(--guide-accent)"/><circle cx="70" cy="68" r="4" fill="var(--guide-light)"/>',
  原索动物: '<path d="M18 65q37-38 76-8l-1 20q-39 30-75-5z" fill="var(--guide-primary)"/><path d="m91 61 24-22-4 27 4 25-24-20z" fill="var(--guide-accent)"/><path d="M31 70q12 11 0 20m15-29v34m14-33v31" fill="none" stroke="var(--guide-light)" stroke-width="4"/>',
  "无颌鱼与软骨鱼": '<path d="M17 67q37-39 77-8l-1 20q-40 31-76-5z" fill="var(--guide-primary)"/><path d="m92 60 24-22-3 27 4 26-25-19zM56 59l7-21 17 22m-27 17 17 19 13-21" fill="var(--guide-accent)"/><circle cx="37" cy="64" r="4" fill="var(--guide-light)"/><path d="M27 76q10 6 19 0" fill="none" stroke="var(--guide-light)" stroke-width="3"/>',
  硬骨鱼: '<path d="M18 66q39-40 78-8l-1 20q-39 30-77-5z" fill="var(--guide-primary)"/><path d="m94 59 23-21-3 27 4 26-25-19zM57 57l10-17 14 21m-27 15 19 17 13-21" fill="var(--guide-accent)"/><path d="M43 52q-9 17 0 34" fill="none" stroke="var(--guide-light)" stroke-width="6"/><circle cx="36" cy="64" r="3" fill="var(--guide-light)"/>',
  两栖动物: '<ellipse cx="69" cy="70" rx="39" ry="29" fill="var(--guide-primary)"/><circle cx="47" cy="46" r="15" fill="var(--guide-primary)"/><circle cx="91" cy="46" r="15" fill="var(--guide-primary)"/><circle cx="48" cy="46" r="7" fill="var(--guide-accent)"/><circle cx="90" cy="46" r="7" fill="var(--guide-accent)"/><circle cx="48" cy="46" r="3" fill="var(--guide-light)"/><circle cx="90" cy="46" r="3" fill="var(--guide-light)"/><path d="M47 76q22 15 44 0m-48 12-20 14m69-14 20 14" fill="none" stroke="var(--guide-light)" stroke-width="5" stroke-linecap="round"/>',
  爬行动物: '<path d="M20 70q10-29 37-19 20 8 9 23-8 12 7 13 16 1 12-20-4-25 15-25 17 0 17 20" fill="none" stroke="var(--guide-primary)" stroke-width="13" stroke-linecap="round"/><circle cx="108" cy="48" r="17" fill="var(--guide-primary)"/><circle cx="113" cy="44" r="5" fill="var(--guide-accent)"/><circle cx="114" cy="44" r="2" fill="var(--guide-light)"/><path d="m122 52 14 5-15 4M46 81 31 99m37-15 5 20m22-27 18 15" fill="none" stroke="var(--guide-primary)" stroke-width="5" stroke-linecap="round"/>',
  鸟类: '<path d="M29 70q5-38 39-35 28 2 35 27l20 8-18 8q-8 26-39 25-31-1-37-33z" fill="var(--guide-primary)"/><path d="M54 65q24-28 43 2-17 20-43-2z" fill="var(--guide-accent)"/><path d="m119 64 18 7-18 7z" fill="var(--guide-accent)"/><circle cx="101" cy="54" r="3" fill="var(--guide-light)"/><path d="m57 98-3 12m25-10 2 10" stroke="var(--guide-primary)" stroke-width="4" stroke-linecap="round"/>',
  哺乳动物: '<path d="M35 55 31 20l28 22q11-5 22 0l28-22-4 39q12 20 4 40-9 17-37 17T39 99q-9-22-4-44z" fill="var(--guide-primary)"/><path d="m42 45-3-15 17 14m41 1 17-15-3 19" fill="var(--guide-accent)"/><path d="M50 72q20 13 40 0v20q-20 20-40 0z" fill="var(--guide-light)"/><circle cx="56" cy="63" r="3" fill="var(--guide-light)"/><circle cx="85" cy="63" r="3" fill="var(--guide-light)"/><path d="m65 80 5-4 5 4-5 5z" fill="var(--guide-accent)"/>',
};

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function createGuideArt(animal, detail = false) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 140 140");
  svg.setAttribute("class", `guide-animal-art${detail ? " animal-detail-art" : ""}`);
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = `<circle cx="70" cy="70" r="66" fill="var(--guide-light)"/>${groupArt[animal.group] || groupArt["哺乳动物"]}`;
  return svg;
}

function createAnimalCard(animal) {
  const button = document.createElement("button");
  const art = createGuideArt(animal);
  const identity = document.createElement("span");
  const name = createTextElement("strong", "guide-animal-name", animal.name);
  const latin = createTextElement("span", "guide-animal-latin", animal.latin);
  const group = createTextElement("span", "guide-animal-group", animal.group);
  const summary = createTextElement("span", "guide-animal-summary", animal.habits);
  const link = createTextElement("span", "guide-card-link", "查看完整档案 ↗");

  button.type = "button";
  const tone = Object.hasOwn(guidePalettes, animal.group) ? guidePalettes[animal.group] : 6;
  button.className = `guide-card guide-tone-${tone}`;
  button.setAttribute("aria-label", `查看${animal.name}的动物档案`);
  identity.className = "guide-animal-identity";
  identity.append(name, latin);
  button.append(group, art, identity, summary, link);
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
  const art = createGuideArt(animal, true);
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

  const tone = Object.hasOwn(guidePalettes, animal.group) ? guidePalettes[animal.group] : 6;
  heading.className = `animal-detail-heading guide-tone-${tone}`;
  name.id = "detail-name";
  heading.append(art, group, name, latin);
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
  groups.forEach((group) => {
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
