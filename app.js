const questions = [
  {
    category: "01 / 家庭与居家",
    prompt: "忙完一天回到家，你最想先做什么？",
    answers: [
      { text: "和熟悉的人说说话，恢复一点连接感。", weights: { bond: 3, comfort: 2 } },
      { text: "先安静待一会儿，让自己的节奏回来。", weights: { space: 3, calm: 2 } },
      { text: "找点东西动手做，整理环境或准备吃的。", weights: { care: 2, order: 2, action: 1 } },
      { text: "随手探索新鲜事，看看有没有意外惊喜。", weights: { explore: 3, adapt: 1 } },
    ],
  },
  {
    category: "01 / 家庭与居家",
    prompt: "在家里，什么最容易让你觉得安心？",
    answers: [
      { text: "彼此熟悉、随时能互相照应的感觉。", weights: { bond: 3, care: 1 } },
      { text: "属于自己的角落和不被打扰的时间。", weights: { space: 3, calm: 1 } },
      { text: "东西各有位置，日常安排有规律。", weights: { order: 3, comfort: 1 } },
      { text: "有能伸展、走动、接触自然的空间。", weights: { nature: 3, action: 1 } },
    ],
  },
  {
    category: "01 / 家庭与居家",
    prompt: "家人临时有事需要帮忙，你通常会？",
    answers: [
      { text: "先陪在身边，看看对方此刻需要什么。", weights: { care: 3, bond: 2 } },
      { text: "问清楚问题，再想一个稳妥的办法。", weights: { order: 2, observe: 2, adapt: 1 } },
      { text: "马上动起来，边处理边调整。", weights: { action: 3, adapt: 1 } },
      { text: "给对方空间，同时让他知道我随时在。", weights: { space: 2, care: 2, calm: 1 } },
    ],
  },
  {
    category: "01 / 家庭与居家",
    prompt: "和亲近的人一起生活时，你最看重？",
    answers: [
      { text: "固定的陪伴和共同的小习惯。", weights: { bond: 3, comfort: 2 } },
      { text: "亲密但不黏在一起，彼此都有余地。", weights: { space: 2, bond: 1, calm: 1 } },
      { text: "遇到事情愿意分工，一起把它做好。", weights: { care: 2, action: 2, order: 1 } },
      { text: "保留新鲜感，一起尝试不同的生活方式。", weights: { explore: 2, adapt: 2, bond: 1 } },
    ],
  },
  {
    category: "01 / 家庭与居家",
    prompt: "面对新的家居布置或日常变化，你会？",
    answers: [
      { text: "先观察一阵，确认舒适后再慢慢适应。", weights: { observe: 2, comfort: 2, calm: 1 } },
      { text: "挺期待的，变化会带来新的可能。", weights: { explore: 3, adapt: 2 } },
      { text: "想保留熟悉的部分，只调整必要之处。", weights: { order: 2, comfort: 2, calm: 1 } },
      { text: "先试试再说，发现问题时再改。", weights: { adapt: 3, action: 1, explore: 1 } },
    ],
  },
  {
    category: "02 / 朋友与社交",
    prompt: "到了一个不太熟悉的聚会，你通常会？",
    answers: [
      { text: "先找到一两个人聊起来，再慢慢认识大家。", weights: { bond: 2, explore: 1, adapt: 1 } },
      { text: "找个舒服的位置，观察气氛再决定。", weights: { observe: 3, space: 1, calm: 1 } },
      { text: "主动加入话题，把气氛带热一点。", weights: { action: 2, bond: 2 } },
      { text: "更想和熟人待在一起，不急着扩展社交。", weights: { bond: 2, comfort: 2, space: 1 } },
    ],
  },
  {
    category: "02 / 朋友与社交",
    prompt: "朋友心情低落、没有说太多，你更可能？",
    answers: [
      { text: "安静陪着，让对方知道不用独自面对。", weights: { care: 3, bond: 2, calm: 1 } },
      { text: "轻轻问问是否想聊，尊重对方的节奏。", weights: { observe: 2, care: 2, space: 1 } },
      { text: "帮忙想些可以马上做的小办法。", weights: { action: 2, care: 2, order: 1 } },
      { text: "带对方换个环境，散步或做点轻松的事。", weights: { nature: 2, action: 1, care: 1 } },
    ],
  },
  {
    category: "02 / 朋友与社交",
    prompt: "在团队合作里，你最自然的角色是？",
    answers: [
      { text: "连接大家，让信息和关系流动起来。", weights: { bond: 3, adapt: 1 } },
      { text: "盯住细节，记得容易被忽略的地方。", weights: { observe: 3, order: 1 } },
      { text: "认领一块任务，集中精力把它完成。", weights: { space: 1, order: 2, action: 1 } },
      { text: "需要时站出来协调、保护或推进。", weights: { care: 2, action: 2, bond: 1 } },
    ],
  },
  {
    category: "02 / 朋友与社交",
    prompt: "你和朋友意见不同，接下来会？",
    answers: [
      { text: "把各自的理由讲清楚，再找交集。", weights: { observe: 2, bond: 1, adapt: 1 } },
      { text: "先不争论，给彼此时间消化一下。", weights: { calm: 2, space: 2 } },
      { text: "直接说出真实想法，问题摊开更好处理。", weights: { action: 2, protect: 1 } },
      { text: "试着理解对方的处境，再调整我的看法。", weights: { care: 2, adapt: 2 } },
    ],
  },
  {
    category: "02 / 朋友与社交",
    prompt: "你最喜欢哪种朋友相处方式？",
    answers: [
      { text: "常常见面，有很多共同的日常。", weights: { bond: 3, comfort: 1 } },
      { text: "平时各忙各的，见面仍然自在亲近。", weights: { space: 2, bond: 1, calm: 1 } },
      { text: "一起探索新地方，分享新发现。", weights: { explore: 3, bond: 1 } },
      { text: "在彼此需要的时候，可靠地出现。", weights: { care: 3, bond: 1 } },
    ],
  },
  {
    category: "03 / 压力与未知",
    prompt: "计划突然被打乱，你的第一反应是？",
    answers: [
      { text: "先停一下，弄清楚现在发生了什么。", weights: { calm: 2, observe: 2 } },
      { text: "立刻找替代方案，保持事情往前走。", weights: { adapt: 2, action: 2 } },
      { text: "联系可靠的人，一起重新安排。", weights: { bond: 2, care: 1, order: 1 } },
      { text: "换个角度想，说不定能借机尝试新路线。", weights: { explore: 2, adapt: 2 } },
    ],
  },
  {
    category: "03 / 压力与未知",
    prompt: "遇到难题时，你更相信哪一种力量？",
    answers: [
      { text: "多观察、多收集线索，等合适时机。", weights: { observe: 3, calm: 1 } },
      { text: "先做一个小行动，从反馈里找到方向。", weights: { action: 2, adapt: 2 } },
      { text: "和他人合作，彼此补上不同的长处。", weights: { bond: 2, care: 2 } },
      { text: "安静坚持自己的节奏，不被催促牵着走。", weights: { space: 2, calm: 2 } },
    ],
  },
  {
    category: "03 / 压力与未知",
    prompt: "临近截止时间，一项重要任务还没完成，你会？",
    answers: [
      { text: "拆分步骤，按轻重缓急一项项推进。", weights: { order: 3, action: 1 } },
      { text: "集中精力冲刺，先完成最关键的部分。", weights: { action: 3, calm: 1 } },
      { text: "看看能否分工求助，一起赶上进度。", weights: { bond: 2, adapt: 1, care: 1 } },
      { text: "先确定真正的目标，必要时重新协商安排。", weights: { observe: 2, adapt: 2 } },
    ],
  },
  {
    category: "03 / 压力与未知",
    prompt: "来到陌生的地方，你最常用什么熟悉它？",
    answers: [
      { text: "走一走、看看路，记住周围的线索。", weights: { explore: 2, observe: 2 } },
      { text: "找当地人聊聊，问问他们的经验。", weights: { bond: 2, observe: 1, adapt: 1 } },
      { text: "先找到能休息的地方，再慢慢扩大范围。", weights: { comfort: 2, calm: 1, observe: 1 } },
      { text: "不设太多路线，让偶遇带我发现新事物。", weights: { explore: 3, adapt: 1 } },
    ],
  },
  {
    category: "03 / 压力与未知",
    prompt: "做选择时，最能帮你定下来的是什么？",
    answers: [
      { text: "想清楚长期会带来什么影响。", weights: { observe: 2, calm: 1, order: 1 } },
      { text: "相信自己的感觉，先迈出一步。", weights: { action: 2, adapt: 1, explore: 1 } },
      { text: "听听在乎的人的看法，再综合判断。", weights: { bond: 2, care: 1, observe: 1 } },
      { text: "选择能保留弹性、不把自己困住的路。", weights: { space: 2, adapt: 2 } },
    ],
  },
  {
    category: "04 / 环境与节奏",
    prompt: "给自己选一个最想待上一下午的地方？",
    answers: [
      { text: "有树、有风、可以随意走走的绿地。", weights: { nature: 3, explore: 1 } },
      { text: "光线柔和、安静隐蔽的小房间。", weights: { space: 2, calm: 2, comfort: 1 } },
      { text: "热闹的咖啡馆或能遇见人的公共空间。", weights: { bond: 2, explore: 1, adapt: 1 } },
      { text: "有水、有岸边，能看着环境慢慢变化。", weights: { nature: 2, calm: 1, observe: 1 } },
    ],
  },
  {
    category: "04 / 环境与节奏",
    prompt: "哪一种日常节奏最适合你？",
    answers: [
      { text: "规律熟悉，知道接下来大致会发生什么。", weights: { order: 3, comfort: 2 } },
      { text: "有自己的安静时段，也有自在的弹性。", weights: { space: 2, calm: 2, adapt: 1 } },
      { text: "安排得充实，常常有值得期待的新事。", weights: { action: 2, explore: 2 } },
      { text: "跟随身边的人和环境，随时调整状态。", weights: { bond: 1, adapt: 2, observe: 1 } },
    ],
  },
  {
    category: "04 / 环境与节奏",
    prompt: "你更喜欢怎样接触自然？",
    answers: [
      { text: "仔细观察植物、动物或小小的变化。", weights: { observe: 3, nature: 2 } },
      { text: "走进户外活动身体，感受风和空间。", weights: { action: 2, nature: 2, explore: 1 } },
      { text: "和朋友一起去，边走边分享新发现。", weights: { bond: 2, nature: 2, explore: 1 } },
      { text: "找一个安静角落，享受不被打扰的时间。", weights: { space: 2, calm: 2, nature: 1 } },
    ],
  },
  {
    category: "04 / 环境与节奏",
    prompt: "周围太吵、事情太多时，你更需要？",
    answers: [
      { text: "找安静处独处一会儿，恢复清晰感。", weights: { space: 2, calm: 3 } },
      { text: "找信任的人聊聊，把心情理顺。", weights: { bond: 2, care: 1, calm: 1 } },
      { text: "出去走动、活动一下，让身体换个节奏。", weights: { nature: 1, action: 2, adapt: 1 } },
      { text: "先理出优先次序，一件一件解决。", weights: { order: 2, observe: 1, action: 1 } },
    ],
  },
  {
    category: "04 / 环境与节奏",
    prompt: "看到一个没见过、但看起来有趣的东西，你会？",
    answers: [
      { text: "走近看看，想知道它是什么、怎么运作。", weights: { explore: 3, observe: 1 } },
      { text: "先保持一点距离，观察后再决定。", weights: { observe: 2, calm: 2 } },
      { text: "找人一起看看，交换彼此的猜想。", weights: { bond: 2, explore: 1, observe: 1 } },
      { text: "看当下的情况，有需要就接触，没必要就经过。", weights: { adapt: 2, space: 1, calm: 1 } },
    ],
  },
];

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

function showView(view) {
  [landingView, quizView, resultsView].forEach((section) => {
    section.hidden = section !== view;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[questionIndex];
  const indexLabel = String(questionIndex + 1).padStart(2, "0");

  document.querySelector("#question-category").textContent = question.category;
  document.querySelector("#question-current").textContent = indexLabel;
  document.querySelector("#aside-index").textContent = indexLabel;
  document.querySelector("#question-title").textContent = question.prompt;
  document.querySelector("#question-prompt").textContent =
    questionIndex < 5
      ? "想象一下你的日常"
      : questionIndex < 10
        ? "想象一下与他人的相处"
        : questionIndex < 15
          ? "想象一下这个不确定的时刻"
          : "想象一下适合你的环境";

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

function getMatches() {
  const traitTotals = getTraitTotals();

  const scoredAnimals = animals
    .map((animal) => {
      const affinity = Object.entries(animal.dimensions).reduce(
        (sum, [trait, weight]) => sum + (traitTotals.get(trait) || 0) * weight,
        0,
      );
      return { animal, affinity };
    })
    .sort((a, b) => b.affinity - a.affinity || a.animal.name.localeCompare(b.animal.name, "zh-CN"))
    .slice(0, 3);
  const totalAffinity = scoredAnimals.reduce((sum, match) => sum + match.affinity, 0);
  let remaining = 100;

  return scoredAnimals.map((match, index) => {
    const percentage =
      index === scoredAnimals.length - 1
        ? remaining
        : totalAffinity
          ? Math.round((match.affinity / totalAffinity) * 100)
          : Math.floor(100 / scoredAnimals.length);
    remaining -= percentage;
    return { ...match, percentage };
  });
}

function getTraitTotals() {
  const traits = new Map();
  answers.forEach((answerIndex, index) => {
    if (answerIndex === null) return;
    const selected = questions[index].answers[answerIndex];
    Object.entries(selected.weights).forEach(([trait, weight]) => {
      traits.set(trait, (traits.get(trait) || 0) + weight);
    });
  });
  return traits;
}

const traitNames = {
  bond: "共生守护",
  care: "温柔照拂",
  space: "独立观照",
  observe: "静默观察",
  action: "行动开拓",
  explore: "好奇探索",
  adapt: "灵活应变",
  calm: "从容蓄能",
  order: "稳序规划",
  comfort: "安稳栖居",
  nature: "自然漫游",
  protect: "边界守护",
};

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

function createAnimalArt(animal, className) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const [primary, light, accent] = animalPalettes[animal.group];
  svg.setAttribute("viewBox", "0 0 160 160");
  svg.setAttribute("class", `animal-art ${className}`);
  svg.setAttribute("aria-hidden", "true");
  svg.style.setProperty("--animal-primary", primary);
  svg.style.setProperty("--animal-light", light);
  svg.style.setProperty("--animal-accent", accent);
  svg.innerHTML = `<circle cx="80" cy="80" r="74" fill="var(--animal-light)"/>${animalShapes[animal.id]}`;
  return svg;
}

function getPersonalityTitle(animal) {
  const totals = getTraitTotals();
  const topTrait = Object.entries(animal.dimensions)
    .map(([trait, weight]) => [trait, weight * (totals.get(trait) || 0)])
    .sort((a, b) => b[1] - a[1])[0]?.[0];
  return `${animal.name}系·${traitNames[topTrait] || "灵活应变"}型人格`;
}

function renderResults() {
  currentMatches = getMatches();
  const resultGrid = document.querySelector("#result-grid");
  const resultDetail = document.querySelector("#result-detail");
  resultGrid.replaceChildren();
  const [lead, second, third] = currentMatches;
  const artStage = document.querySelector("#result-art-stage");
  const mainArt = document.createElement("div");
  const secondArt = document.createElement("div");
  const thirdArt = document.createElement("div");
  const leadTraits = document.querySelector("#lead-traits");

  document.querySelector("#personality-title").textContent = getPersonalityTitle(lead.animal);
  document.querySelector("#lead-intro").textContent = lead.animal.intro;
  document.querySelector("#lead-percent").textContent = `${lead.percentage}%`;
  leadTraits.replaceChildren();
  lead.animal.traits.forEach((trait) => {
    const tag = document.createElement("span");
    tag.className = "lead-trait";
    tag.textContent = trait;
    leadTraits.append(tag);
  });
  mainArt.className = "lead-animal-art";
  mainArt.append(createAnimalArt(lead.animal, "animal-art-main"));
  secondArt.className = "satellite-animal satellite-two";
  secondArt.append(createAnimalArt(second.animal, "animal-art-small"));
  thirdArt.className = "satellite-animal satellite-three";
  thirdArt.append(createAnimalArt(third.animal, "animal-art-small"));
  artStage.replaceChildren(mainArt, secondArt, thirdArt);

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
    card.setAttribute("aria-label", `第 ${index + 1} 名：${match.animal.name}，倾向占比 ${match.percentage}%，查看动物介绍`);
    rank.className = "result-rank";
    rank.textContent = `0${index + 1}`;
    identity.className = "result-identity";
    name.className = "result-name";
    name.textContent = match.animal.name;
    group.className = "result-group";
    group.textContent = match.animal.group;
    identity.append(name, group);
    share.className = "result-share";
    percentage.className = "share-number";
    percentage.textContent = `${match.percentage}%`;
    shareLabel.className = "share-label";
    shareLabel.textContent = "前三名占比";
    share.append(percentage, shareLabel);
    track.className = "score-track";
    fill.style.width = `${match.percentage}%`;
    track.append(fill);
    tags.className = "card-traits";
    match.animal.traits.slice(0, 2).forEach((trait) => {
      const tag = document.createElement("span");
      tag.className = "card-trait";
      tag.textContent = trait;
      tags.append(tag);
    });
    card.append(rank, art, identity, share, track, tags);
    card.addEventListener("click", () => selectResult(index));
    resultGrid.append(card);
  });

  resultDetail.replaceChildren();
  displayResultDetail(currentMatches[0].animal);
  showView(resultsView);
}

function displayResultDetail(animal) {
  const detail = document.querySelector("#result-detail");
  const top = document.createElement("div");
  const art = createAnimalArt(animal, "animal-art-detail");
  const title = document.createElement("h2");
  const latin = document.createElement("span");
  const intro = document.createElement("p");
  const traits = document.createElement("div");

  top.className = "detail-top";
  title.className = "detail-title";
  title.textContent = `${animal.name}的小小档案`;
  latin.className = "detail-latin";
  latin.textContent = animal.latin;
  top.append(art, title, latin);
  intro.className = "detail-intro";
  intro.textContent = animal.intro;
  traits.className = "trait-list";
  animal.traits.forEach((trait) => {
    const pill = document.createElement("span");
    pill.className = "trait-pill";
    pill.textContent = trait;
    traits.append(pill);
  });
  detail.replaceChildren(top, intro, traits);
}

function selectResult(selectedIndex) {
  document.querySelectorAll(".result-card").forEach((card, index) => {
    const selected = index === selectedIndex;
    card.classList.toggle("is-active", selected);
    card.setAttribute("aria-pressed", String(selected));
  });
  displayResultDetail(currentMatches[selectedIndex].animal);
}

function startQuiz() {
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
