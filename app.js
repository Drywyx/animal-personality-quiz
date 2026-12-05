import {
  dimensions,
  buildAnimalCandidates,
  getAnswerEvidence,
  questions,
  getDimensionProfile,
  getEnvironmentPreferences,
  getJungFunctionProfile,
  getLeadTraits,
  getMatches,
  getPersonalityTitle,
  isBalanced,
} from "./quiz-core.js?v=habitat-classification-fix";

const animals = [
  {
    id: "elephant",
    name: "大象",
    group: "哺乳动物",
    latin: "Elephas maximus",
    traits: ["重视照应", "记得熟悉路线", "在力量与温和间切换"],
    intro: "象群常由雌象与幼象组成，成员会照顾、引导彼此；象鼻能嗅闻、抓握、发声和吸水。遇到受惊、受伤或资源冲突时，也可能转为防御。它们会改变栖息地，也需要连续的迁移空间。",
    dimensions: { bond: 1.4, care: 1.7, observe: 0.7, nature: 0.7, protect: 0.5 },
  },
  {
    id: "wolf",
    name: "狼",
    group: "哺乳动物",
    latin: "Canis lupus",
    traits: ["擅长协作", "先警觉再靠近", "会为资源调整策略"],
    intro: "狼群常由繁殖对与后代组成，通过气味、叫声和姿态保持联系；面对陌生环境通常谨慎。协作并不意味着没有竞争，年轻个体也可能离群扩散。它们的行为会随猎物与季节而改变。",
    dimensions: { bond: 1.3, care: 0.8, observe: 1, protect: 0.9, adapt: 0.6, calm: 0.3 },
  },
  {
    id: "cat",
    name: "猫",
    group: "哺乳动物",
    latin: "Felis catus",
    traits: ["珍惜自主空间", "敏锐观察细节", "按自己的节奏亲近"],
    intro: "猫常偏好可预测的节律、高处和躲藏点，也会主动靠近熟悉的人。它对移动目标敏感，亲近与退开会随情境和个体经历变化；所谓独立，不代表完全不需要社交。",
    dimensions: { space: 1.6, observe: 1.4, calm: 0.8, comfort: 0.6, explore: 0.3 },
  },
  {
    id: "crow",
    name: "乌鸦",
    group: "鸟类",
    latin: "Corvus spp.",
    traits: ["好奇探索", "善于记住线索", "会学习并灵活应对"],
    intro: "乌鸦会观察、储藏食物并在之后找回，部分种类能使用工具、记住人脸。它们既可能协作，也会争夺资源；对危险的反应还可能在群体中传播。高智力并不等于人类式的思考。",
    dimensions: { explore: 1.4, observe: 1.6, adapt: 1.3, bond: 0.4, order: 0.4 },
  },
  {
    id: "penguin",
    name: "帝企鹅",
    group: "鸟类",
    latin: "Aptenodytes forsteri",
    traits: ["群体中互相照应", "适应严苛环境", "懂得保存体力"],
    intro: "帝企鹅在南极海冰繁殖，成鸟下海觅食，回群后以叫声辨认配偶和幼鸟；群体挤靠有助减少热量流失。它们并非永远和睦，繁殖成功也深受海冰与食物条件影响。",
    dimensions: { bond: 1.4, care: 1.1, calm: 0.8, order: 0.5, adapt: 0.5 },
  },
  {
    id: "owl",
    name: "仓鸮",
    group: "鸟类",
    latin: "Tyto alba",
    traits: ["先观察再行动", "偏好安静专注", "在关键时刻保护边界"],
    intro: "仓鸮常在夜间活动，以敏锐听觉定位鼠类，也会利用静音飞行接近目标。平时安静独处，但在巢与幼鸟受到威胁时会积极防御；这是一种随情境切换的行为倾向。",
    dimensions: { observe: 1.6, calm: 1.5, space: 0.7, protect: 0.8, action: 0.3 },
  },
  {
    id: "chameleon",
    name: "变色龙",
    group: "爬行动物",
    latin: "Chamaeleonidae",
    traits: ["感知细微变化", "有耐心地等待", "依情境调整表达"],
    intro: "变色龙会伏在枝头等待机会，也能通过体色、姿态表达状态；变色不只是伪装，也与温度和社交信号有关。双眼可独立转动，看到目标后才会集中视线。",
    dimensions: { observe: 1.5, calm: 1.2, adapt: 1, space: 0.7, explore: 0.3 },
  },
  {
    id: "gecko",
    name: "壁虎",
    group: "爬行动物",
    latin: "Gekkota",
    traits: ["行动轻巧", "谨慎地守住空间", "遇到变化灵活脱身"],
    intro: "许多壁虎在夜间活动，沿着熟悉的区域捕食小型昆虫；遇险时通常先逃离，有些种类会断尾分散注意。断尾要消耗能量，并非毫无代价的魔法。",
    dimensions: { space: 1.1, observe: 1, adapt: 1.1, calm: 0.8, action: 0.5 },
  },
  {
    id: "frog",
    name: "青蛙",
    group: "两栖动物",
    latin: "Anura",
    traits: ["对周围变化敏感", "需要舒适的恢复环境", "关键时刻快速反应"],
    intro: "蛙类皮肤参与呼吸，对湿度和水质很敏感；受惊时常迅速跳入水中，繁殖期的叫声和活动也会改变。观察它们时保持距离很重要，触摸会损害脆弱的皮肤屏障。",
    dimensions: { observe: 1.3, calm: 0.8, adapt: 0.8, comfort: 0.8, action: 0.6, nature: 0.8 },
  },
  {
    id: "salmon",
    name: "三文鱼",
    group: "鱼类",
    latin: "Salmo salar",
    traits: ["目标感与耐力并重", "善于循线找到方向", "能为长远目标坚持"],
    intro: "大西洋鲑的一生往返于河流和海洋之间，成熟后会洄游到出生河流产卵。它可能依靠嗅觉与其他线索归巢，长距离迁移也受到水温、河道和食物供应影响。",
    dimensions: { action: 1.3, order: 0.8, adapt: 0.9, calm: 0.5, observe: 0.4 },
  },
  {
    id: "clownfish",
    name: "小丑鱼",
    group: "鱼类",
    latin: "Amphiprion ocellaris",
    traits: ["在熟悉的关系中安心", "群体里懂得调整角色", "重视安全的落脚点"],
    intro: "小丑鱼与海葵共生，受威胁时会躲回触手间；它们的活动范围常围绕宿主。群体内部也有等级，环境条件变化时，角色与行为会相应调整。",
    dimensions: { comfort: 1.5, bond: 1, care: 0.7, adapt: 0.8, protect: 0.4 },
  },
  {
    id: "octopus",
    name: "章鱼",
    group: "海洋无脊椎动物",
    latin: "Octopus vulgaris",
    traits: ["喜欢亲自探索", "善于应变与尝试", "重视自主和边界"],
    intro: "章鱼会探索洞穴、触探物体，并用变色、改变姿态或躲藏应对环境。个体之间差异明显，有的积极探索，有的更常隐蔽；它们通常独居，也需要适宜的栖身环境。",
    dimensions: { explore: 1.7, adapt: 1.5, space: 0.9, observe: 0.7, action: 0.6 },
  },
  {
    id: "coral",
    name: "珊瑚",
    group: "海洋无脊椎动物",
    latin: "Anthozoa",
    traits: ["在稳定关系中共生", "重视适合自己的环境", "用长期积累创造栖息地"],
    intro: "造礁珊瑚是动物群体，与微小藻类共生；一代代群体分泌骨骼，逐步形成珊瑚礁，为众多生物提供栖息地。海水升温、酸化与污染都会影响这种精细的关系。",
    dimensions: { comfort: 1.4, bond: 0.9, calm: 1, order: 0.6, nature: 1 },
  },
  {
    id: "bee",
    name: "蜜蜂",
    group: "陆生无脊椎动物",
    latin: "Apis mellifera",
    traits: ["擅长协作分工", "愿意为群体出力", "对环境线索很敏锐"],
    intro: "蜜蜂通过舞蹈和气味交流食物方向，蜂群中的个体承担不同工作。它们协作，但在防御巢穴或争夺资源时也会行动；授粉依赖健康的花源和生态环境。",
    dimensions: { bond: 1.5, care: 1.1, order: 0.9, observe: 0.8, action: 0.5 },
  },
  {
    id: "spider",
    name: "蜘蛛",
    group: "陆生无脊椎动物",
    latin: "Araneae",
    traits: ["独立专注", "耐心等待合适时机", "对细微信号敏感"],
    intro: "蜘蛛有结网、游猎和伏击等不同策略；很多会通过蛛网振动判断猎物并修补被破坏的网。多数种类倾向躲避人类，行动方式和风险也因种类而异。",
    dimensions: { space: 1.5, calm: 1.4, observe: 1.3, order: 0.6, action: 0.3 },
  },
  {
    id: "earthworm",
    name: "蚯蚓",
    group: "陆生无脊椎动物",
    latin: "Megascolecidae",
    traits: ["踏实而持续地行动", "在稳定环境中发挥所长", "默默改善周围条件"],
    intro: "蚯蚓通过挖掘、取食有机碎屑和排出团粒，帮助土壤通气与分解。它们对湿度、温度和氧气敏感，缓慢但持续的活动能在长期中改变周围环境。",
    dimensions: { order: 1.1, calm: 1.3, comfort: 0.9, nature: 0.8, action: 0.4 },
  },
];

const landingView = document.querySelector("#landing-view");
const quizView = document.querySelector("#quiz-view");
const resultsView = document.querySelector("#results-view");
const answerList = document.querySelector("#answer-list");
const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");
const answers = new Array(questions.length).fill(null);
let questionIndex = 0;
let currentMatches = [];
let testAnimals = animals;
let animalLoadPromise = null;

function showView(view) {
  [landingView, quizView, resultsView].forEach((section) => {
    section.hidden = section !== view;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[questionIndex];
  const indexLabel = String(questionIndex + 1).padStart(2, "0");
  const dimension = dimensions.find(({ id }) => id === question.dimension);
  const dimensionQuestion = questions
    .slice(0, questionIndex + 1)
    .filter(({ dimension: id }) => id === question.dimension).length;

  document.querySelector("#question-category").textContent =
    `${question.category} · ${dimension.label} ${dimensionQuestion}/2`;
  document.querySelector("#question-current").textContent = indexLabel;
  document.querySelector("#aside-index").textContent = indexLabel;
  document.querySelector("#question-title").textContent = question.prompt;
  document.querySelector("#question-prompt").textContent = `${dimension.label} · 情境选择`;

  const progress = ((questionIndex + (answers[questionIndex] === null ? 0 : 1)) / questions.length) * 100;
  const completedCount = questionIndex + (answers[questionIndex] === null ? 0 : 1);
  document.querySelector(".progress-track").setAttribute("aria-valuenow", String(completedCount));
  document.querySelector("#progress-fill").style.width = `${Math.max(progress, 5)}%`;
  answerList.replaceChildren();

  question.answers.forEach((answer, answerIndex) => {
    const option = document.createElement("button");
    const letter = document.createElement("span");
    const text = document.createElement("span");
    const arrow = document.createElement("span");
    const selected = answers[questionIndex] === answerIndex;

    option.type = "button";
    option.className = `answer-option${selected ? " is-selected" : ""}`;
    option.setAttribute("aria-pressed", String(selected));
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + answerIndex);
    text.className = "answer-text";
    text.textContent = answer.text;
    arrow.className = "answer-arrow";
    arrow.textContent = "↗";
    option.append(letter, text, arrow);
    option.addEventListener("click", () => {
      answers[questionIndex] = answerIndex;
      renderQuestion();
    });
    answerList.append(option);
  });

  backButton.disabled = questionIndex === 0;
  nextButton.disabled = answers[questionIndex] === null;
  nextButton.innerHTML =
    questionIndex === questions.length - 1
      ? '查看我的结果 <span aria-hidden="true">→</span>'
      : '下一题 <span aria-hidden="true">→</span>';
}

const animalPalettes = {
  哺乳动物: ["#657c66", "#dce8d9", "#d58c6e"],
  鸟类: ["#526f61", "#e4e9dc", "#d58c6e"],
  爬行动物: ["#658a72", "#e0e9d8", "#d4a36f"],
  两栖动物: ["#588b70", "#e2ecd9", "#d58c6e"],
  鱼类: ["#64849a", "#e0ebed", "#d58c6e"],
  海洋无脊椎动物: ["#8b718e", "#eee5ed", "#d58c6e"],
  陆生无脊椎动物: ["#9a8055", "#f0e9d8", "#d58c6e"],
};

const animalShapes = {
  elephant: '<ellipse cx="78" cy="88" rx="43" ry="31" fill="var(--animal-primary)"/><circle cx="112" cy="70" r="25" fill="var(--animal-primary)"/><ellipse cx="102" cy="75" rx="17" ry="22" fill="var(--animal-accent)"/><path d="M127 77q17 8 10 29-5 15-15 10-7-4 0-14 8-11-3-18" fill="var(--animal-primary)"/><path d="m122 87 12 5-12 3m-38 17v24m22-22v22m-44-21v21" stroke="var(--animal-primary)" stroke-width="11" stroke-linecap="round"/><circle cx="119" cy="67" r="3" fill="#26362c"/>',
  wolf: '<ellipse cx="77" cy="91" rx="43" ry="27" fill="var(--animal-primary)"/><path d="m97 73 4-28 20 17 17-11 1 32-15 19-30-4z" fill="var(--animal-primary)"/><path d="m106 63 3-11 8 9m15 4 5-8 1 14" fill="var(--animal-accent)"/><path d="m134 79 16 7-16 9-13-6z" fill="var(--animal-accent)"/><path d="M43 103 31 130m30-13-4 15m41-14 6 14m11-25 16 17m-92-29Q17 98 18 82" fill="none" stroke="var(--animal-primary)" stroke-width="9" stroke-linecap="round"/><circle cx="126" cy="75" r="2.8" fill="#26362c"/>',
  cat: '<ellipse cx="78" cy="94" rx="43" ry="27" fill="var(--animal-primary)"/><path d="M95 76 99 42 119 61Q130 61 139 68l-3 31-20 17-24-9z" fill="var(--animal-primary)"/><path d="m102 59 2-10 9 10m18 4 8-7-1 14" fill="var(--animal-accent)"/><path d="M39 96q-26-26-20 2 4 16 23 9" fill="none" stroke="var(--animal-primary)" stroke-width="8" stroke-linecap="round"/><circle cx="118" cy="76" r="2.5" fill="#26362c"/><circle cx="133" cy="76" r="2.5" fill="#26362c"/><path d="m123 84 4 3 4-3m-4 3v5" fill="none" stroke="var(--animal-accent)" stroke-width="2.5" stroke-linecap="round"/>',
  crow: '<ellipse cx="78" cy="87" rx="39" ry="30" fill="var(--animal-primary)"/><circle cx="108" cy="67" r="21" fill="var(--animal-primary)"/><path d="m126 68 27 8-27 8z" fill="var(--animal-accent)"/><path d="M54 85q21-29 44 2-21 22-44-2z" fill="#405848"/><path d="m66 111-5 20m28-20 5 20" fill="none" stroke="var(--animal-accent)" stroke-width="4" stroke-linecap="round"/><circle cx="114" cy="63" r="3" fill="#26362c"/>',
  penguin: '<ellipse cx="81" cy="88" rx="40" ry="54" fill="var(--animal-primary)"/><ellipse cx="81" cy="99" rx="25" ry="37" fill="#f7f6ec"/><path d="m54 60-20 43 23-10m47-33 20 43-23-10" fill="var(--animal-primary)"/><path d="m72 44 9-9 10 9-10 9z" fill="var(--animal-accent)"/><path d="m69 137 12 7 11-7" fill="none" stroke="var(--animal-accent)" stroke-width="6" stroke-linecap="round"/><circle cx="70" cy="60" r="3" fill="#26362c"/><circle cx="92" cy="60" r="3" fill="#26362c"/>',
  owl: '<path d="m41 58-5-27 27 17q17-8 34 0l27-17-5 31q12 19 3 46-9 29-42 29-32 0-42-29-8-27 3-50z" fill="var(--animal-primary)"/><ellipse cx="63" cy="76" rx="18" ry="20" fill="var(--animal-light)"/><ellipse cx="98" cy="76" rx="18" ry="20" fill="var(--animal-light)"/><circle cx="64" cy="77" r="6" fill="var(--animal-accent)"/><circle cx="97" cy="77" r="6" fill="var(--animal-accent)"/><path d="m76 91 8 10 8-10" fill="var(--animal-accent)"/><path d="M54 114q26 18 52 0" fill="none" stroke="#f7f6ec" stroke-width="5"/>',
  chameleon: '<path d="M29 90q13-34 47-24 34 10 24 31-8 17-29 9-17-7 0-17 16-9 30 3" fill="none" stroke="var(--animal-primary)" stroke-width="20" stroke-linecap="round"/><circle cx="113" cy="65" r="24" fill="var(--animal-primary)"/><circle cx="119" cy="58" r="7" fill="var(--animal-light)"/><circle cx="120" cy="58" r="3" fill="#26362c"/><path d="m132 73 18 6-20 5M56 96 42 122m42-20 2 23m18-27 19 20" fill="none" stroke="var(--animal-primary)" stroke-width="7" stroke-linecap="round"/><path d="M26 122h112" stroke="var(--animal-accent)" stroke-width="5" stroke-linecap="round"/>',
  gecko: '<ellipse cx="81" cy="84" rx="35" ry="23" transform="rotate(-20 81 84)" fill="var(--animal-primary)"/><circle cx="112" cy="61" r="22" fill="var(--animal-primary)"/><circle cx="106" cy="56" r="7" fill="var(--animal-light)"/><circle cx="108" cy="56" r="3" fill="#26362c"/><path d="M48 91 28 76 21 84l22 21m38-7-18 25-8-4 8-30m42 3 17 21 8-5-13-27m-33-8-9-26-9 2 2 27m57-8q32 16 7 29-19 10-22-7" fill="none" stroke="var(--animal-primary)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="74" cy="80" r="3" fill="var(--animal-accent)"/><circle cx="89" cy="75" r="3" fill="var(--animal-accent)"/>',
  frog: '<ellipse cx="81" cy="91" rx="43" ry="35" fill="var(--animal-primary)"/><circle cx="57" cy="57" r="17" fill="var(--animal-primary)"/><circle cx="104" cy="57" r="17" fill="var(--animal-primary)"/><circle cx="58" cy="57" r="7" fill="var(--animal-light)"/><circle cx="104" cy="57" r="7" fill="var(--animal-light)"/><circle cx="59" cy="58" r="3" fill="#26362c"/><circle cx="103" cy="58" r="3" fill="#26362c"/><path d="M50 101q31 25 62 0M48 108l-22 18m37-12-17 20m47-17 17 17m-5-25 24 11" fill="none" stroke="var(--animal-accent)" stroke-width="7" stroke-linecap="round"/>',
  salmon: '<path d="M27 81q39-45 92-9 9 6 0 15-53 36-92-6-4-4 0-9z" fill="var(--animal-primary)"/><path d="m117 80 28-23-3 29 3 25-28-20z" fill="var(--animal-accent)"/><path d="m74 66 15-20 11 28m-19 23 18 20 11-25" fill="var(--animal-accent)"/><path d="M85 65q-12 15 0 29" fill="none" stroke="var(--animal-light)" stroke-width="4"/><circle cx="49" cy="77" r="3" fill="#26362c"/>',
  clownfish: '<path d="M26 81q39-45 92-9 9 6 0 15-53 36-92-6-4-4 0-9z" fill="var(--animal-primary)"/><path d="m117 80 28-23-3 29 3 25-28-20z" fill="var(--animal-accent)"/><path d="M54 58q-12 22 1 46m34-43q-12 20 0 39m-47-5-17 15m56-58 5-13" fill="none" stroke="#f7f4e9" stroke-width="8"/><circle cx="46" cy="78" r="3" fill="#26362c"/>',
  octopus: '<path d="M45 79a35 35 0 0 1 70 0v9H45z" fill="var(--animal-primary)"/><path d="M51 85q-23 13-13 42m24-38q-15 21-1 39m18-36q-9 24 5 37m11-38q0 26 17 35m-1-42q11 22 29 19m-12-30q19 15 31 2" fill="none" stroke="var(--animal-primary)" stroke-width="11" stroke-linecap="round"/><circle cx="69" cy="72" r="4" fill="var(--animal-light)"/><circle cx="92" cy="72" r="4" fill="var(--animal-light)"/>',
  coral: '<path d="M79 137V60m0 31L49 66m30 7 28-24M51 67V43m0 24-19-14m48 28 2-47m26 17 18-17M63 137V94m33 43V91" fill="none" stroke="var(--animal-primary)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="38" r="10" fill="var(--animal-accent)"/><circle cx="29" cy="50" r="8" fill="var(--animal-accent)"/><circle cx="112" cy="43" r="10" fill="var(--animal-accent)"/><circle cx="139" cy="30" r="8" fill="var(--animal-accent)"/><circle cx="80" cy="30" r="9" fill="var(--animal-accent)"/>',
  bee: '<ellipse cx="78" cy="88" rx="38" ry="27" fill="var(--animal-accent)"/><ellipse cx="78" cy="88" rx="38" ry="27" fill="none" stroke="var(--animal-primary)" stroke-width="8"/><path d="M67 64q-10 24 0 48m23-47q-10 23 0 46" fill="none" stroke="var(--animal-primary)" stroke-width="8"/><circle cx="119" cy="78" r="18" fill="var(--animal-primary)"/><ellipse cx="68" cy="50" rx="17" ry="10" transform="rotate(-35 68 50)" fill="var(--animal-light)"/><ellipse cx="93" cy="49" rx="17" ry="10" transform="rotate(35 93 49)" fill="var(--animal-light)"/><path d="m114 59 5-13m10 15 13-8" stroke="var(--animal-primary)" stroke-width="3" stroke-linecap="round"/><circle cx="124" cy="75" r="3" fill="#26362c"/>',
  spider: '<ellipse cx="83" cy="85" rx="25" ry="34" fill="var(--animal-primary)"/><circle cx="81" cy="57" r="18" fill="var(--animal-accent)"/><path d="M62 65 34 45 22 54 57 77m-14-2L18 76l-5 13 42 1m10 8-31 16 3 12 38-20m48-40 28-20 12 9-35 22m14-1 25 1 5 13-42 1m-6 10 31 16-3 12-38-20m-11-34 30-22-2-12-38 27" fill="none" stroke="var(--animal-primary)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="73" cy="55" r="2" fill="#f7f4e9"/><circle cx="89" cy="55" r="2" fill="#f7f4e9"/>',
  earthworm: '<path d="M23 104q8-46 32-42 23 4 13 31-7 19 8 19 15 0 12-30-3-34 20-31 23 3 20 26" fill="none" stroke="var(--animal-primary)" stroke-width="20" stroke-linecap="round"/><path d="M38 81q6 3 11 10m7-11q6 3 10 9m-3 19q8-2 12 0m18-28q8-2 13 0m13-20q6 2 10 7" fill="none" stroke="var(--animal-accent)" stroke-width="4" stroke-linecap="round"/>',
};

const paletteByGroup = {
  海绵动物: "海洋无脊椎动物",
  刺胞与栉水母动物: "海洋无脊椎动物",
  扁形动物: "陆生无脊椎动物",
  "线虫、轮虫与缓步动物": "陆生无脊椎动物",
  环节动物: "陆生无脊椎动物",
  软体动物: "海洋无脊椎动物",
  螯肢动物: "陆生无脊椎动物",
  甲壳动物: "海洋无脊椎动物",
  昆虫: "陆生无脊椎动物",
  "多足与叶足动物": "陆生无脊椎动物",
  棘皮动物: "海洋无脊椎动物",
  原索动物: "鱼类",
  "无颌鱼与软骨鱼": "鱼类",
  硬骨鱼: "鱼类",
  两栖动物: "两栖动物",
  爬行动物: "爬行动物",
  鸟类: "鸟类",
  哺乳动物: "哺乳动物",
};

const groupShapes = {
  海绵动物: '<path d="M43 125V77q0-12 10-12t10 12v-8q0-13 11-13t11 13V57q0-12 11-12t11 12v21q0-12 10-12t10 12v47z" fill="var(--animal-primary)"/><circle cx="58" cy="93" r="4" fill="var(--animal-light)"/><circle cx="82" cy="88" r="4" fill="var(--animal-light)"/><circle cx="105" cy="99" r="4" fill="var(--animal-light)"/><path d="M38 127h88" stroke="var(--animal-accent)" stroke-width="6" stroke-linecap="round"/>',
  刺胞与栉水母动物: '<path d="M43 81a37 37 0 0 1 74 0v7H43z" fill="var(--animal-primary)"/><path d="M52 89q-13 22 0 42m15-42q-10 23 1 47m17-47q0 26 0 48m17-48q13 22 0 42m16-42q18 17 7 36" fill="none" stroke="var(--animal-primary)" stroke-width="7" stroke-linecap="round"/><path d="M57 69h46" stroke="var(--animal-accent)" stroke-width="4" stroke-dasharray="3 7"/>',
  扁形动物: '<path d="M27 92q17-42 54-35 22 4 52 35-30 30-58 26-31-4-48-26z" fill="var(--animal-primary)"/><path d="M54 82q25 12 51 0m-48 18q24 10 44 0" fill="none" stroke="var(--animal-accent)" stroke-width="4" stroke-linecap="round"/><circle cx="49" cy="82" r="3" fill="var(--animal-light)"/>',
  "线虫、轮虫与缓步动物": '<path d="M30 100q12-43 31-18t32 0q18-25 37 8" fill="none" stroke="var(--animal-primary)" stroke-width="16" stroke-linecap="round"/><path d="M47 86v12m17-1v12m18-11v12m19-17v12" stroke="var(--animal-accent)" stroke-width="3"/><circle cx="126" cy="88" r="3" fill="#26362c"/>',
  环节动物: animalShapes.earthworm,
  软体动物: animalShapes.octopus,
  螯肢动物: animalShapes.spider,
  甲壳动物: '<path d="M47 74q0-24 34-24t34 24v29q-34 25-68 0z" fill="var(--animal-primary)"/><path d="m49 83-24-16-9 12 28 22m-1 0-28 9 2 13 36-9m63-31 24-16 9 12-28 22m1 0 28 9-2 13-36-9M68 57l-6-15m41 15 6-15" fill="none" stroke="var(--animal-primary)" stroke-width="8" stroke-linecap="round"/><circle cx="69" cy="68" r="3" fill="var(--animal-light)"/><circle cx="94" cy="68" r="3" fill="var(--animal-light)"/>',
  昆虫: animalShapes.bee,
  "多足与叶足动物": '<path d="M33 87q18-27 37 0t37 0q13-17 26-5" fill="none" stroke="var(--animal-primary)" stroke-width="13" stroke-linecap="round"/><path d="m46 89-11 20m20-14-2 21m19-20 8 20m-2-26 15 19m2-25 19 14m-5-21 17 9" fill="none" stroke="var(--animal-accent)" stroke-width="5" stroke-linecap="round"/><circle cx="130" cy="81" r="3" fill="var(--animal-light)"/>',
  棘皮动物: '<path d="m80 34 13 29 31-9-17 27 23 22-32-2-18 29-8-31-31-6 26-18-5-31z" fill="var(--animal-primary)"/><circle cx="80" cy="82" r="12" fill="var(--animal-accent)"/><circle cx="80" cy="82" r="4" fill="var(--animal-light)"/>',
  原索动物: '<path d="M24 83q45-43 104-9 8 5 0 11-59 35-104-1-5-4 0-7z" fill="var(--animal-primary)"/><path d="m124 78 21-19-3 24 3 20-21-19zM52 76q14 11 0 23" fill="var(--animal-accent)"/><path d="M38 103h79" stroke="var(--animal-light)" stroke-width="3"/>',
  "无颌鱼与软骨鱼": animalShapes.salmon,
  硬骨鱼: animalShapes.clownfish,
  两栖动物: animalShapes.frog,
  爬行动物: animalShapes.gecko,
  鸟类: animalShapes.crow,
  哺乳动物: animalShapes.wolf,
};

function createAnimalArt(animal, className) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const [primary, light, accent] =
    animalPalettes[animal.group] || animalPalettes[paletteByGroup[animal.group] || "陆生无脊椎动物"];
  const shape = animalShapes[animal.id] || groupShapes[animal.group] || animalShapes.cat;
  svg.setAttribute("viewBox", "0 0 160 160");
  svg.setAttribute("class", `animal-art ${className}`);
  svg.setAttribute("aria-hidden", "true");
  svg.style.setProperty("--animal-primary", primary);
  svg.style.setProperty("--animal-light", light);
  svg.style.setProperty("--animal-accent", accent);
  svg.innerHTML = `<circle cx="80" cy="80" r="74" fill="var(--animal-light)"/>${shape}`;
  return svg;
}

function renderResults() {
  currentMatches = getMatches(testAnimals, answers);
  const profile = getDimensionProfile(answers);
  const balanced = isBalanced(profile);
  const resultGrid = document.querySelector("#result-grid");
  const resultDetail = document.querySelector("#result-detail");
  resultGrid.replaceChildren();
  const [lead, second, third] = currentMatches;
  const maxAffinity = Math.max(...currentMatches.map(({ affinity }) => affinity), 0);
  const setAnimalScale = (element, match) => {
    const scale = maxAffinity ? match.affinity / maxAffinity : 1;
    element.style.setProperty("--match-scale", String(scale));
  };
  const artStage = document.querySelector("#result-art-stage");
  const mainArt = document.createElement("div");
  const secondArt = document.createElement("div");
  const thirdArt = document.createElement("div");
  const leadTraits = document.querySelector("#lead-traits");

  document.querySelector("#personality-title").textContent = getPersonalityTitle(lead.animal, profile);
  document.querySelector("#match-mode-note").textContent = balanced
    ? "多个行为维度的分数接近；以下从水生、陆生和空中类别中各选出最贴近的一种。"
    : `${lead.animal.name}是三大栖息类别中匹配值最高的代表，子型由你的答案倾向决定。`;
  document.querySelector("#results-intro").textContent = balanced
    ? "你的多个行为维度较为均衡；水生、陆生和空中动物分别呈现与你相似的侧面。"
    : "水生（海洋、淡水）、陆生（陆地、两栖）和空中（树栖、飞禽）各取匹配值最高的动物；不设最低分门槛。";
  document.querySelector("#lead-intro").textContent = lead.animal.intro;
  document.querySelector("#lead-percent").textContent = `${lead.matchValue}%`;
  leadTraits.replaceChildren();
  const leadLabels = [
    ...new Set([lead.animal.signature, ...getLeadTraits(lead.animal, profile).map(({ label }) => label)].filter(Boolean)),
  ];
  leadLabels.slice(0, 3).forEach((label) => {
    const tag = document.createElement("span");
    tag.className = "lead-trait";
    tag.textContent = label;
    leadTraits.append(tag);
  });
  mainArt.className = "lead-animal-art";
  setAnimalScale(mainArt, lead);
  mainArt.append(createAnimalArt(lead.animal, "animal-art-main"));
  secondArt.className = "satellite-animal satellite-two";
  setAnimalScale(secondArt, second);
  secondArt.append(createAnimalArt(second.animal, "animal-art-small"));
  thirdArt.className = "satellite-animal satellite-three";
  setAnimalScale(thirdArt, third);
  thirdArt.append(createAnimalArt(third.animal, "animal-art-small"));
  artStage.replaceChildren(mainArt, secondArt, thirdArt);

  const usedResultTags = new Set();
  currentMatches.forEach((match, index) => {
    const card = document.createElement("button");
    const rank = document.createElement("span");
    const art = createAnimalArt(match.animal, "animal-art-card");
    const identity = document.createElement("span");
    const name = document.createElement("span");
    const group = document.createElement("span");
    const share = document.createElement("span");
    const percentage = document.createElement("strong");
    const shareLabel = document.createElement("small");
    const track = document.createElement("span");
    const fill = document.createElement("span");
    const tags = document.createElement("span");

    card.type = "button";
    card.className = `result-card result-card-${index + 1}${index === 0 ? " is-active" : ""}`;
    card.setAttribute("aria-pressed", String(index === 0));
    card.setAttribute(
      "aria-label",
      `第 ${index + 1} 名：${match.habitat.label}类别，${match.animal.name}，匹配度 ${match.matchValue}%，查看动物介绍`,
    );
    rank.className = "result-rank";
    rank.textContent = `0${index + 1}`;
    identity.className = "result-identity";
    name.className = "result-name";
    name.textContent = match.animal.name;
    group.className = "result-group";
    group.textContent = `${match.habitat.label} · ${match.animal.group}`;
    identity.append(name, group);
    share.className = "result-share";
    percentage.className = "share-number";
    percentage.textContent = `${match.matchValue}%`;
    shareLabel.className = "share-label";
    shareLabel.textContent = "类别匹配度";
    share.append(percentage, shareLabel);
    track.className = "score-track";
    fill.style.width = `${match.matchValue}%`;
    track.append(fill);
    tags.className = "card-traits";
    const availableTags = [
      ...new Set([...(match.animal.signatures || []), ...match.animal.traits].filter(Boolean)),
    ];
    const cardTags = availableTags.filter((trait) => !usedResultTags.has(trait)).slice(0, 2);
    if (cardTags.length < 2) {
      availableTags.forEach((trait) => {
        if (cardTags.length < 2 && !cardTags.includes(trait)) cardTags.push(trait);
      });
    }
    cardTags.forEach((trait) => {
      const tag = document.createElement("span");
      tag.className = "card-trait";
      tag.textContent = trait;
      tags.append(tag);
      usedResultTags.add(trait);
    });
    card.append(rank, art, identity, share, track, tags);
    card.addEventListener("click", () => selectResult(index));
    resultGrid.append(card);
  });

  resultDetail.replaceChildren();
  displayResultDetail(currentMatches[0], profile);
  showView(resultsView);
}

const shadowNotes = {
  bond: "很在意连接时，可能会过度迎合熟悉的人，或把自己被排除在外看得格外重。",
  care: "照拂别人太多时，可能忘了先确认自己的精力，也可能替对方做决定。",
  space: "独处需求过强时，可能把本可沟通的关系也暂时关在门外。",
  observe: "观察线索很敏锐，但想等到完全确定，可能会错过行动时机。",
  action: "行动力过强时，可能先冲出去解决问题，之后才发现漏看了条件。",
  explore: "新鲜感很有吸引力；选择太多时，也可能同时开启太多方向。",
  adapt: "擅长转向，但变化太频繁时，长期计划可能难以落地。",
  calm: "习惯稳住场面，有时会把自己的不舒服也一起压下去。",
  order: "计划带来安全感；规则过密时，临时变化可能显得格外刺耳。",
  comfort: "熟悉环境让人恢复精力，但也可能让新的体验显得不必要。",
  nature: "容易被自然线索吸引时，也可能低估天气、路线和体力的限制。",
  protect: "边界能保护自己；警戒过高时，也可能把试探误读成冒犯。",
};

function createDetailSection(title, className = "detail-analysis-section") {
  const section = document.createElement("section");
  const heading = document.createElement("h3");
  section.className = className;
  heading.className = "detail-section-title";
  heading.textContent = title;
  section.append(heading);
  return section;
}

function displayResultDetail(match, profile) {
  const animal = match.animal;
  const detail = document.querySelector("#result-detail");
  const top = document.createElement("div");
  const art = createAnimalArt(animal, "animal-art-detail");
  const title = document.createElement("h2");
  const latin = document.createElement("span");
  const intro = document.createElement("p");
  const traits = document.createElement("div");
  const facts = createDetailSection("习性、特点与趣味冷知识", "detail-biology");
  const factsGrid = document.createElement("div");
  const evidenceSection = createDetailSection("为什么会匹配到它");
  const evidenceList = document.createElement("div");
  const personalitySection = createDetailSection("你的性格侧写与另一面");
  const jungSection = createDetailSection("荣格八维 · 趣味映射");
  const jungList = document.createElement("div");
  const environmentSection = createDetailSection("更合拍的环境与节奏");
  const environmentList = document.createElement("div");

  top.className = "detail-top";
  title.className = "detail-title";
  title.textContent = `${animal.name} · 相似倾向`;
  latin.className = "detail-latin";
  latin.textContent = animal.latin;
  top.append(art, title, latin);
  intro.className = "detail-intro";
  intro.textContent = animal.intro;
  traits.className = "trait-list";
  [...new Set([...(animal.signatures || []), ...animal.traits].filter(Boolean))].forEach((trait) => {
    const pill = document.createElement("span");
    pill.className = "trait-pill";
    pill.textContent = trait;
    traits.append(pill);
  });
  factsGrid.className = "detail-facts-grid";
  [
    ["生活习性", animal.facts?.habits || animal.intro],
    ["行为特点与反差", animal.facts?.behavior || animal.intro],
    ["特殊本领", animal.facts?.physiology || animal.intro],
    ["生态角色", animal.facts?.environment || animal.intro],
    ["趣味冷知识", animal.facts?.funFact || animal.intro],
  ].forEach(([label, text]) => {
    const item = document.createElement("article");
    const heading = document.createElement("h4");
    const paragraph = document.createElement("p");
    item.className = "detail-fact-item";
    heading.textContent = label;
    paragraph.textContent = text;
    item.append(heading, paragraph);
    factsGrid.append(item);
  });
  facts.append(factsGrid);
  if (animal.facts && animal.facts.name !== animal.name) {
    const source = document.createElement("p");
    source.className = "detail-source-note";
    source.textContent = `相关代表种资料：${animal.facts.name}。物种间存在差异，这些特点不一定适用于整个类群。`;
    facts.append(source);
  }

  const signals = getLeadTraits(animal, profile, 3);
  const evidence = getAnswerEvidence(answers, signals, 3);
  const evidenceNote = document.createElement("p");
  evidenceNote.className = "analysis-method-note";
  evidenceNote.textContent =
    "把你选中的具体反应，与动物档案中归纳出的行为线索并排对照；相似的是行为倾向，不是把动物行为直接套在人身上。";
  evidenceList.className = "answer-evidence-list";
  evidence.forEach((item) => {
    const card = document.createElement("article");
    const label = document.createElement("span");
    const prompt = document.createElement("p");
    const selected = document.createElement("blockquote");
    card.className = "answer-evidence";
    label.className = "evidence-label";
    label.textContent = item.label;
    prompt.className = "evidence-prompt";
    prompt.textContent = item.prompt;
    selected.textContent = item.answer;
    card.append(label, prompt, selected);
    evidenceList.append(card);
  });
  evidenceSection.append(evidenceNote, evidenceList);

  const personality = document.createElement("p");
  const shadow = document.createElement("p");
  const highlightedSignals = signals.map(({ label }) => label);
  personality.className = "detail-analysis-copy";
  personality.textContent = highlightedSignals.length
    ? `这次答案中，${highlightedSignals.join("、")}与你选择的${animal.name}特征较为契合；它描述的是倾向，不是固定性格。`
    : "这次答案呈现多种并行倾向，没有单一特征明显占优。";
  shadow.className = "detail-shadow-note";
  shadow.textContent = signals[0]
    ? `这项优势的另一面：${shadowNotes[signals[0].trait] || "倾向太强时，也可能让你忽略其他选择。"}`
    : "倾向太强时，也可能让人忽略其他选择。";
  personalitySection.append(personality, shadow);

  const jungFunctions = getJungFunctionProfile(profile);
  const strongestFunctionIds = new Set(jungFunctions.slice(0, 2).map(({ id }) => id));
  jungList.className = "analysis-meter-list";
  jungFunctions.forEach((fn) => {
    const row = document.createElement("div");
    const label = document.createElement("div");
    const title = document.createElement("strong");
    const description = document.createElement("span");
    const value = document.createElement("small");
    const track = document.createElement("span");
    const fill = document.createElement("span");
    row.className = `analysis-meter${strongestFunctionIds.has(fn.id) ? " is-highlighted" : ""}`;
    label.className = "analysis-meter-label";
    title.textContent = `${fn.id} · ${fn.name}`;
    description.textContent = fn.description;
    value.textContent = `${Math.round(fn.score * 100)}/100`;
    track.className = "analysis-meter-track";
    fill.className = "analysis-meter-fill";
    fill.style.width = `${Math.round(fn.score * 100)}%`;
    label.append(title, description, value);
    track.append(fill);
    row.append(label, track);
    jungList.append(row);
  });
  const jungNote = document.createElement("p");
  jungNote.className = "analysis-disclaimer";
  jungNote.textContent =
    "把答题维度与荣格功能名称作松散联想，不是标准化测验，也不等同于 MBTI 或心理诊断。条形长度仅表示本次问卷内的相对映射。";
  jungSection.append(jungList, jungNote);

  const preferences = getEnvironmentPreferences(profile);
  const topPreference = preferences[0];
  const environmentAnswers = questions
    .map((question, index) => ({ question, answer: question.answers[answers[index]] }))
    .filter(({ question, answer }) => question.category.startsWith("04 /") && answer)
    .slice(0, 2);
  environmentList.className = "environment-preferences";
  preferences.forEach((preference, index) => {
    const row = document.createElement("div");
    const label = document.createElement("div");
    const name = document.createElement("strong");
    const description = document.createElement("span");
    const track = document.createElement("span");
    const fill = document.createElement("span");
    row.className = `environment-preference${index === 0 ? " is-highlighted" : ""}`;
    label.className = "environment-preference-label";
    name.textContent = preference.label;
    description.textContent = preference.description;
    track.className = "analysis-meter-track";
    fill.className = "analysis-meter-fill";
    fill.style.width = `${Math.round(preference.score * 100)}%`;
    label.append(name, description);
    track.append(fill);
    row.append(label, track);
    environmentList.append(row);
  });
  if (topPreference) {
    const preferenceSummary = document.createElement("p");
    preferenceSummary.className = "detail-analysis-copy";
    preferenceSummary.textContent = `本次相对更偏向「${topPreference.label}」；这是从你的选择推得的环境节奏，不是固定需求。`;
    environmentSection.append(preferenceSummary);
  }
  environmentAnswers.forEach(({ question, answer }) => {
    const choice = document.createElement("p");
    choice.className = "environment-choice";
    choice.textContent = `「${answer.text}」`;
    environmentSection.append(choice);
  });
  environmentSection.append(environmentList);

  detail.replaceChildren(
    top,
    intro,
    traits,
    facts,
    evidenceSection,
    personalitySection,
    jungSection,
    environmentSection,
  );
}

function selectResult(selectedIndex) {
  document.querySelectorAll(".result-card").forEach((card, index) => {
    const selected = index === selectedIndex;
    card.classList.toggle("is-active", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
  displayResultDetail(currentMatches[selectedIndex], getDimensionProfile(answers));
  document.querySelector("#result-detail").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function loadAnimalCandidates() {
  if (testAnimals !== animals) return;
  if (!animalLoadPromise) {
    animalLoadPromise = (async () => {
      const response = await fetch("./animal-library.json");
      if (!response.ok) throw new Error(`Animal data request failed: HTTP ${response.status}`);
      const data = await response.json();
      if (data.animals?.length !== 300 || data.groups?.length !== 18) {
        throw new Error("Animal data has an unexpected number of species or groups.");
      }
      const candidates = buildAnimalCandidates(animals, data.animals);
      const representedSourceIds = new Set(candidates.flatMap(({ sourceIds }) => sourceIds));
      if (representedSourceIds.size !== 300) {
        throw new Error("Not all document species were added to the test candidates.");
      }
      testAnimals = candidates;
    })().catch((error) => {
      animalLoadPromise = null;
      throw error;
    });
  }
  await animalLoadPromise;
}

async function startQuiz() {
  const startButton = document.querySelector("#start-button");
  const status = document.querySelector("#quiz-load-status");
  const originalLabel = startButton.innerHTML;
  startButton.disabled = true;
  startButton.textContent = "正在准备 300 种动物…";
  status.hidden = true;
  try {
    await loadAnimalCandidates();
  } catch (error) {
    status.hidden = false;
    status.textContent = "动物匹配资料暂时无法载入，请检查网络连接后重试。";
    console.error("Unable to load animal test candidates.", error);
    showView(landingView);
    startButton.disabled = false;
    startButton.innerHTML = originalLabel;
    return;
  }
  startButton.disabled = false;
  startButton.innerHTML = originalLabel;
  questionIndex = 0;
  answers.fill(null);
  renderQuestion();
  showView(quizView);
}

document.querySelector("#start-button").addEventListener("click", startQuiz);
document.querySelectorAll("[data-home]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    showView(landingView);
  });
});
backButton.addEventListener("click", () => {
  if (questionIndex > 0) {
    questionIndex -= 1;
    renderQuestion();
  }
});
nextButton.addEventListener("click", () => {
  if (answers[questionIndex] === null) return;
  if (questionIndex === questions.length - 1) {
    renderResults();
    return;
  }
  questionIndex += 1;
  renderQuestion();
});
document.querySelector("#restart-button").addEventListener("click", startQuiz);
