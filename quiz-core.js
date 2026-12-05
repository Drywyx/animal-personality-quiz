export const dimensions = [
  { id: "bond", label: "社交电量" },
  { id: "space", label: "独处充电" },
  { id: "care", label: "照拂同伴" },
  { id: "protect", label: "边界感" },
  { id: "observe", label: "观察优先" },
  { id: "calm", label: "先稳住节奏" },
  { id: "action", label: "行动开拓" },
  { id: "adapt", label: "灵活转向" },
  { id: "order", label: "计划控" },
  { id: "explore", label: "好奇探索" },
];

export const habitatCategories = [
  { id: "water", label: "水生", examples: "海洋 · 淡水" },
  { id: "land", label: "陆生", examples: "陆地 · 两栖" },
  { id: "air", label: "空中", examples: "树栖 · 飞禽" },
];

export const traitNames = {
  bond: "社交电量",
  care: "温柔照拂",
  space: "独处充电",
  observe: "观察优先",
  action: "行动开拓",
  explore: "好奇探索",
  adapt: "灵活转向",
  calm: "从容蓄能",
  order: "计划控",
  comfort: "安稳栖居",
  nature: "自然漫游",
  protect: "边界清晰",
};

const behaviorCues = {
  bond: ["群居", "群体", "群内", "群中", "群落", "社群", "群聚", "成群", "群游", "协作", "合作", "配偶", "成对", "伴侣", "共生", "家族", "蜂群", "集体", "群繁殖"],
  space: ["独居", "单独", "独自", "独立", "隐蔽", "躲藏", "躲避", "洞穴", "钻洞", "领地", "藏身", "穴居", "离群", "分散", "避开人类", "回到洞", "藏于"],
  care: ["育幼", "育婴", "育儿", "哺幼", "哺乳", "照料", "照顾", "护幼", "护卵", "孵卵", "守卵", "养育", "亲代", "带幼", "父亲", "哺育", "育雏"],
  protect: ["防御", "防卫", "防护", "威吓", "攻击", "受威胁", "毒刺", "毒液", "护卫", "守卫", "自卫", "逃逸", "逃跑", "驱赶", "戒备", "警戒", "侵扰"],
  observe: ["谨慎", "警觉", "敏锐", "敏感", "感知", "探测", "伪装", "拟态", "伏击", "潜伏", "等待", "嗅觉", "听觉", "视觉", "夜视", "辨认", "识别", "察觉", "定位", "观察", "感应"],
  calm: ["缓慢", "安静", "温和", "耐心", "休眠", "静止", "休息", "减少活动", "慢慢", "固着", "温顺", "低活动", "沉静", "静息", "活动迟缓"],
  action: ["迅速", "快速", "活跃", "追逐", "奔跑", "跳跃", "捕猎", "捕食", "主动", "冲刺", "飞行", "游动", "迁徙", "扑击", "奔袭", "逃逸", "挖掘", "捕捉", "游泳"],
  adapt: ["适应", "调整", "变化", "变色", "季节", "迁徙", "切换", "改变", "随环境", "转换", "生活史", "水陆", "洄游", "耐受", "因环境", "调节", "迁移"],
  order: ["规律", "固定", "周期", "路线", "筑巢", "建造", "巢穴", "结构", "维护", "分工", "储存", "储藏", "定期", "路径", "持续", "长期", "稳定", "繁殖期", "轮流", "循环"],
  explore: ["探索", "好奇", "学习", "工具", "尝试", "寻找", "发现", "多样", "食性广", "觅食", "探查", "记忆", "记住", "使用工具", "搜寻", "新环境", "观察并学习", "好奇心"],
};

const groupFallbackTraits = {
  海绵动物: ["calm", "adapt", "observe"],
  刺胞与栉水母动物: ["observe", "protect", "adapt"],
  扁形动物: ["space", "adapt", "observe"],
  "线虫、轮虫与缓步动物": ["observe", "adapt", "space"],
  环节动物: ["space", "calm", "action"],
  软体动物: ["space", "explore", "adapt"],
  螯肢动物: ["observe", "space", "protect"],
  甲壳动物: ["adapt", "protect", "action"],
  昆虫: ["observe", "adapt", "action"],
  "多足与叶足动物": ["space", "protect", "calm"],
  棘皮动物: ["observe", "adapt", "action"],
  原索动物: ["calm", "adapt", "observe"],
  "无颌鱼与软骨鱼": ["observe", "action", "explore"],
  硬骨鱼: ["explore", "adapt", "action"],
  两栖动物: ["observe", "adapt", "calm"],
  爬行动物: ["observe", "calm", "action"],
  鸟类: ["observe", "adapt", "action"],
  哺乳动物: ["observe", "adapt", "action"],
};

const animalSignatureCues = [
  { cues: ["过滤", "滤食"], label: "过滤式取食" },
  { cues: ["共生"], label: "共生搭档" },
  { cues: ["迁徙"], label: "长距迁徙" },
  { cues: ["洄游"], label: "洄游导航" },
  { cues: ["伪装"], label: "伪装藏身" },
  { cues: ["拟态"], label: "拟态策略" },
  { cues: ["变色"], label: "变色沟通" },
  { cues: ["工具"], label: "工具运用" },
  { cues: ["储藏", "储存"], label: "食物储藏" },
  { cues: ["育幼", "育雏", "哺育"], label: "亲代照料" },
  { cues: ["护卵", "孵卵", "守卵"], label: "守卵护巢" },
  { cues: ["夜间", "夜行"], label: "夜行策略" },
  { cues: ["洞穴", "挖洞", "穴居"], label: "洞穴生活" },
  { cues: ["毒液", "毒刺"], label: "毒性防御" },
  { cues: ["断尾", "再生"], label: "再生脱身" },
  { cues: ["发声", "鸣叫", "叫声"], label: "声音信号" },
  { cues: ["深潜", "潜水"], label: "潜水觅食" },
  { cues: ["滑翔"], label: "滑翔移动" },
  { cues: ["吸盘"], label: "吸附行动" },
  { cues: ["喷水"], label: "喷水防御" },
  { cues: ["群居", "群体"], label: "群体协作" },
  { cues: ["独居", "独自生活"], label: "独行策略" },
  { cues: ["发光"], label: "生物发光" },
  { cues: ["寄生"], label: "寄生策略" },
  { cues: ["警戒", "威吓"], label: "警戒反差" },
  { cues: ["盲肠发酵", "反刍"], label: "特殊消化" },
];

const curatedRepresentativeRecords = {
  crow: "灰乌鸦",
  chameleon: "高冠变色龙",
  gecko: "豹纹守宫",
  frog: "黑斑蛙",
  coral: "鹿角珊瑚",
  spider: "园蛛",
  earthworm: "蚯蚓",
};

const aquaticGroups = new Set([
  "海绵动物",
  "刺胞与栉水母动物",
  "海洋无脊椎动物",
  "棘皮动物",
  "原索动物",
  "无颌鱼与软骨鱼",
  "硬骨鱼",
  "鱼类",
]);
const treeHabitatCues = /树栖|树上|树冠|林冠|枝头|枝叶间|树洞|树梢|树枝间|树干上/;
const aquaticHabitatCues =
  /海洋|海水|海域|海中|海底|海面|海岸|海滩|海湾|浅海|深海|珊瑚礁|潮间带|潮池|河流|溪流|淡水|河口|池塘|湖泊|水底|水中|水域|水生|水面|水田/;
const aerialHabitatCues = /飞行|飞翔|滑翔|振翅|飞越|空中|飞到/;
const terrestrialLarvaCues = /幼虫.{0,24}(?:沙土|土壤|地面|地下)/;
const terrestrialPrimaryCues = /^地栖(?:或半树栖)?/;

export function getHabitatCategory(animal) {
  const facts = animal.facts || animal;
  const group = facts.group || animal.group;
  const habitatText = facts.habits || animal.habits || "";

  if (group === "鸟类") return "air";
  if (group === "两栖动物") return "land";
  if (aquaticGroups.has(group)) return "water";
  if (terrestrialPrimaryCues.test(habitatText)) return "land";
  if (treeHabitatCues.test(habitatText)) return "air";
  if (aquaticHabitatCues.test(habitatText)) return "water";
  if (terrestrialLarvaCues.test(habitatText)) return "land";
  if (aerialHabitatCues.test(habitatText)) return "air";
  return "land";
}

export function deriveAnimalDimensions(record) {
  const source = [record.habits, record.behavior, record.physiology, record.environment]
    .filter(Boolean)
    .join(" ");
  const result = {};
  Object.entries(behaviorCues).forEach(([trait, cues]) => {
    const matches = cues.filter((cue) => source.includes(cue)).length;
    if (matches) result[trait] = Math.min(3, matches);
  });

  for (const trait of groupFallbackTraits[record.group] || []) {
    if (Object.keys(result).length >= 3) break;
    if (!result[trait]) result[trait] = 1;
  }
  if (!Object.keys(result).length) result.observe = 1;
  return result;
}

export function deriveAnimalSignatures(record) {
  const source = [record.habits, record.behavior, record.physiology, record.environment, record.funFact]
    .filter(Boolean)
    .join(" ");
  const signatures = animalSignatureCues
    .filter(({ cues }) => cues.some((cue) => source.includes(cue)))
    .map(({ label }) => label)
    .slice(0, 2);
  if (signatures.length) return signatures;

  const distinctivePhrase = (record.funFact || record.behavior || record.habits || "")
    .split(/[，。；！？]/u)[0]
    .trim();
  return [distinctivePhrase ? `${distinctivePhrase.slice(0, 9)}…` : "独特生态策略"];
}

function normalizeScientificName(value) {
  return (value || "").toLocaleLowerCase().replace(/[^a-z0-9]/g, "");
}

export function buildAnimalCandidates(curatedAnimals, records) {
  const candidates = curatedAnimals.map((animal) => ({ ...animal, sourceIds: [] }));
  records.forEach((record) => {
    const latin = normalizeScientificName(record.latin);
    const existing = candidates.find(
      (animal) =>
        (latin && normalizeScientificName(animal.latin) === latin) ||
        curatedRepresentativeRecords[animal.id] === record.name,
    );
    if (existing) {
      existing.sourceIds.push(record.id);
      existing.facts = record;
      existing.signatures = deriveAnimalSignatures(record);
      existing.signature = existing.signatures[0];
      return;
    }

    const dimensions = deriveAnimalDimensions(record);
    const tendencyTraits = Object.entries(dimensions)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([trait]) => traitNames[trait]);
    const signatures = deriveAnimalSignatures(record);
    candidates.push({
      id: `document-${record.id}`,
      name: record.name,
      latin: record.latin,
      group: record.group,
      traits: tendencyTraits,
      signatures,
      signature: signatures[0],
      intro: record.behavior || record.habits,
      dimensions,
      facts: record,
      sourceIds: [record.id],
    });
  });
  return candidates;
}

const answers = (dimension, choices) =>
  choices.map(([text, primary, secondary]) => ({
    text,
    scores: { [dimension]: primary, ...secondary },
  }));

export const questions = [
  {
    category: "02 / 朋友与社交",
    dimension: "bond",
    weight: 1.2,
    prompt: "周末朋友临时取消了聚会，你原本已经空出下午。你会怎么安排？",
    answers: answers("bond", [
      ["社交电量充足：问问其他朋友，换个地方继续见面。", 3, { explore: 1, adapt: 1 }],
      ["小圈连接：约一位熟悉的人散步或喝咖啡。", 2, { care: 1, comfort: 1 }],
      ["看当日状态：先做自己的事，晚些再决定要不要联系谁。", 1, { adapt: 1, space: 1 }],
      ["独处充电：把这段空档留给自己，享受计划外的清静。", 0, { space: 2, calm: 1 }],
    ]),
  },
  {
    category: "01 / 家庭与居家",
    dimension: "space",
    weight: 1,
    prompt: "合住的家人临时带朋友回家，客厅变得热闹，你通常会？",
    answers: answers("space", [
      ["边界感松弛：加入聊天，认识新朋友也挺有趣。", 0, { bond: 2, explore: 1 }],
      ["短暂参与：打个招呼、聊一会儿，再回自己的安排。", 1, { bond: 1, protect: 1 }],
      ["独处充电：回房间做自己的事，等热闹过去再出来。", 2, { calm: 1, comfort: 1 }],
      ["清楚表达边界：先确认大致结束时间，再安排自己的空间。", 3, { protect: 2, order: 1 }],
    ]),
  },
  {
    category: "01 / 家庭与居家",
    dimension: "care",
    weight: 1.15,
    prompt: "家人身体不舒服，但只说“没事”。你最可能怎么做？",
    answers: answers("care", [
      ["照拂同伴：先陪在身边，留意对方真正需要什么。", 3, { bond: 1, observe: 1 }],
      ["具体帮忙：送水、准备吃的，把眼前的小事安排好。", 2, { action: 1, order: 1 }],
      ["尊重节奏：问清楚需要后给空间，约好稍后再来看。", 1, { space: 1, protect: 1 }],
      ["相信对方能处理：保持联系，但不主动介入太多。", 0, { space: 2, calm: 1 }],
    ]),
  },
  {
    category: "01 / 家庭与居家",
    dimension: "protect",
    weight: 1,
    prompt: "家人未经商量借用了你很重要的东西，直到你发现才告诉你。你会？",
    answers: answers("protect", [
      ["边界感清晰：当下说明这件事让我不舒服，并讲清规则。", 3, { action: 1, bond: 1 }],
      ["先问缘由：了解发生了什么，再提出以后先打招呼。", 2, { observe: 1, adapt: 1 }],
      ["等情绪平稳：之后找合适时机私下说清楚。", 1, { calm: 2, care: 1 }],
      ["表面说没关系：之后把重要物品都藏起来，不再相信对方会先问。", 0, { space: 1, comfort: 1 }],
    ]),
  },
  {
    category: "01 / 家庭与居家",
    dimension: "observe",
    weight: 0.9,
    prompt: "家里突然多了一件陌生设备，没人记得是谁买的。你会先？",
    answers: answers("observe", [
      ["观察优先：查看标签、说明和周围线索，再决定怎么处理。", 3, { order: 1, calm: 1 }],
      ["轻轻试探：问家人有没有印象，同时自己检查一遍。", 2, { bond: 1, adapt: 1 }],
      ["动手看看：先试试它能做什么，再从反馈判断。", 1, { action: 2, explore: 1 }],
      ["先放一边：暂时不影响生活，就等有人想起来再说。", 0, { space: 1, calm: 1 }],
    ]),
  },
  {
    category: "02 / 朋友与社交",
    dimension: "bond",
    weight: 1,
    prompt: "朋友群约了你不太熟悉的活动，到了现场又来了不少新面孔。你会？",
    answers: answers("bond", [
      ["社交电量高：主动加入聊天，看看能不能认识新朋友。", 3, { explore: 1, action: 1 }],
      ["先连熟人：和朋友待在一起，再由熟人带入话题。", 2, { comfort: 1, care: 1 }],
      ["观察后加入：听一会儿大家在聊什么，再找合适时机开口。", 1, { observe: 2, calm: 1 }],
      ["保留社交电量：待一阵后找安静角落，或提前回家休息。", 0, { space: 2, calm: 1 }],
    ]),
  },
  {
    category: "02 / 朋友与社交",
    dimension: "care",
    weight: 1,
    prompt: "朋友赶项目忙到很晚，发消息说“快撑不住了”，但没有开口求助。你会？",
    answers: answers("care", [
      ["照拂同伴：先回应并问对方现在最需要哪一种支持。", 3, { bond: 1, observe: 1 }],
      ["马上搭把手：提出接手一项具体任务或送点吃的。", 2, { action: 1, care: 1 }],
      ["给选择不施压：告诉对方我在，想聊或需要帮忙都可以找我。", 1, { protect: 1, space: 1 }],
      ["不打扰：相信朋友会主动开口，需要时再回应。", 0, { space: 1, calm: 1 }],
    ]),
  },
  {
    category: "02 / 朋友与社交",
    dimension: "space",
    weight: 1.1,
    prompt: "连续参加了两场聚会，朋友又临时邀请你去第三场。你会？",
    answers: answers("space", [
      ["还有社交电量：换个场子继续玩，看看会遇到谁。", 0, { bond: 2, explore: 1 }],
      ["短暂露面：去坐一会儿，按自己的状态决定何时离开。", 1, { adapt: 1, protect: 1 }],
      ["独处充电：婉拒邀约，回家安静休息。", 2, { calm: 1, comfort: 1 }],
      ["提前设边界：说明今天需要休息，另约一个更合适的时间。", 3, { protect: 2, order: 1 }],
    ]),
  },
  {
    category: "02 / 朋友与社交",
    dimension: "protect",
    weight: 1.2,
    prompt: "朋友在多人聊天时开了让你不舒服的玩笑，其他人也笑了。你会？",
    answers: answers("protect", [
      ["边界感清晰：当场指出玩笑越界，请对方停下。", 3, { action: 1, calm: 1 }],
      ["直接但留余地：告诉朋友我不喜欢这个说法，之后再私下解释。", 2, { bond: 1, care: 1 }],
      ["先观察：看看是不是偶发，再找机会单独沟通。", 1, { observe: 1, calm: 1 }],
      ["表面跟着笑：回头把这位朋友移出信任圈，不再分享真心话。", 0, { space: 1, adapt: 1 }],
    ]),
  },
  {
    category: "02 / 朋友与社交",
    dimension: "calm",
    weight: 1,
    prompt: "朋友突然指出你做错了一件事，语气比平时严厉。你的第一反应是？",
    answers: answers("calm", [
      ["先稳住节奏：停几秒听完，再确认自己理解得对不对。", 3, { observe: 1, bond: 1 }],
      ["把事情说开：马上问清具体问题，一起找修正办法。", 2, { action: 1, care: 1 }],
      ["缓一缓再谈：先离开现场整理情绪，稍后再回应。", 1, { space: 1, protect: 1 }],
      ["快速反击：翻出对方之前的错，先确保自己不落下风。", 0, { protect: 2, action: 1 }],
    ]),
  },
  {
    category: "03 / 压力与未知",
    dimension: "observe",
    weight: 1.15,
    prompt: "临时接到一项陌生任务，要求不太清楚，负责人也在开会。你会？",
    answers: answers("observe", [
      ["观察优先：先读资料、找先例，列出还不确定的地方。", 3, { order: 1, calm: 1 }],
      ["边做边问：先完成明确部分，把问题整理好再请教。", 2, { action: 1, adapt: 1 }],
      ["找人对齐：问同事有没有经验，先确认共同理解。", 1, { bond: 1, care: 1 }],
      ["先等指示：不想基于猜测行动，等负责人回复再开始。", 0, { calm: 1, protect: 1 }],
    ]),
  },
  {
    category: "03 / 压力与未知",
    dimension: "calm",
    weight: 1.2,
    prompt: "出门前发现重要安排可能赶不上了，手机里同时跳出几条催促消息。你会先？",
    answers: answers("calm", [
      ["先稳住节奏：停下来深呼吸，确认最重要的下一步。", 3, { observe: 1, order: 1 }],
      ["联系相关的人：说明现状，重新协调时间和分工。", 2, { bond: 1, adapt: 1 }],
      ["马上行动：先处理最容易解决的一件事，把进度拉回来。", 1, { action: 2, order: 1 }],
      ["暂时抽离：关掉提醒几分钟，等情绪降下来再看。", 0, { space: 1, protect: 1 }],
    ]),
  },
  {
    category: "03 / 压力与未知",
    dimension: "action",
    weight: 1.1,
    prompt: "小组展示前，投影设备突然无法连接，大家都看向你。你会？",
    answers: answers("action", [
      ["行动开拓：先换线或重启，边试边确认问题出在哪。", 3, { adapt: 1, explore: 1 }],
      ["迅速分工：一人排查设备，我准备备用讲解方式。", 2, { bond: 1, order: 1 }],
      ["先查线索：看提示信息和设置，弄清原因后再动手。", 1, { observe: 2, calm: 1 }],
      ["暂停协调：请组织者决定是否延后，不擅自改动设备。", 0, { protect: 1, calm: 1 }],
    ]),
  },
  {
    category: "03 / 压力与未知",
    dimension: "action",
    weight: 1,
    prompt: "你发现自己答应的事项快到期限了，却还没有开始。你会？",
    answers: answers("action", [
      ["行动开拓：立刻做出第一版，先让事情动起来。", 3, { adapt: 1, calm: 1 }],
      ["先定关键一步：挑最重要的部分集中完成。", 2, { order: 1, explore: 1 }],
      ["重新排计划：拆分任务、设提醒，按顺序推进。", 1, { order: 2, calm: 1 }],
      ["尽早沟通：说明进度并协商范围或延期，避免仓促交付。", 0, { protect: 1, bond: 1 }],
    ]),
  },
  {
    category: "03 / 压力与未知",
    dimension: "adapt",
    weight: 1.2,
    prompt: "出发去旅行时，主要交通线路突然停运，原计划无法照常进行。你会？",
    answers: answers("adapt", [
      ["灵活转向：马上查替代路线，愿意顺势改目的地。", 3, { explore: 1, action: 1 }],
      ["保留核心计划：换交通方式，尽量按原安排到达。", 2, { order: 1, calm: 1 }],
      ["先收集选择：比较费用和时间，再决定哪条路合适。", 1, { observe: 1, order: 1 }],
      ["暂停行程：先找地方安顿，等情况明确后再行动。", 0, { calm: 2, comfort: 1 }],
    ]),
  },
  {
    category: "03 / 压力与未知",
    dimension: "adapt",
    weight: 1,
    prompt: "小组计划已经定好，临出发时有人提出完全不同的新方案。你会？",
    answers: answers("adapt", [
      ["灵活转向：听听新方案，觉得更好就一起改。", 3, { explore: 1, bond: 1 }],
      ["找折中方案：保留原计划的一部分，再吸收新点子。", 2, { care: 1, order: 1 }],
      ["先按原计划：这次照常进行，下次再试新想法。", 1, { calm: 1, comfort: 1 }],
      ["要求说清变化：确认影响和责任后，再决定是否调整。", 0, { observe: 1, protect: 1 }],
    ]),
  },
  {
    category: "04 / 环境与节奏",
    dimension: "order",
    weight: 1.2,
    prompt: "周五下班后才发现，下周有三件重要事项撞在同一天。你会？",
    answers: answers("order", [
      ["计划控上线：列出事项、耗时和优先级，马上排好顺序。", 3, { observe: 1, calm: 1 }],
      ["先锁定关键项：把最重要的时间确认下来，其余再协调。", 2, { action: 1, protect: 1 }],
      ["边走边调：先做眼前最急的一件，后续根据进度调整。", 1, { adapt: 1, action: 1 }],
      ["寻求协商：问相关的人能否分担或改期，不独自硬扛。", 0, { bond: 1, care: 1 }],
    ]),
  },
  {
    category: "04 / 环境与节奏",
    dimension: "order",
    weight: 1,
    prompt: "你有一个完整的空闲周末，想去附近城市走走。出发前你会？",
    answers: answers("order", [
      ["计划控：先订交通和住处，排出每天大致路线。", 3, { comfort: 1, observe: 1 }],
      ["定几个锚点：订好往返和一两个想去的地方，留白给偶遇。", 2, { explore: 1, adapt: 1 }],
      ["到时再看：只带必需品，抵达后按心情决定去哪里。", 1, { action: 1, explore: 1 }],
      ["随兴出发：不做安排，遇到什么就体验什么。", 0, { adapt: 1, nature: 1 }],
    ]),
  },
  {
    category: "04 / 环境与节奏",
    dimension: "explore",
    weight: 1,
    prompt: "社区新开了一家你从没接触过的手作工作坊，朋友临时邀你参加。你会？",
    answers: answers("explore", [
      ["好奇探索：直接报名，现场再学怎么做。", 3, { action: 1, adapt: 1 }],
      ["先看介绍：查查内容和评价，觉得合适就报名。", 2, { observe: 1, order: 1 }],
      ["找熟人同行：有人一起体验，会更容易放松投入。", 1, { bond: 1, comfort: 1 }],
      ["保留熟悉节奏：这次先不参加，选自己已知喜欢的活动。", 0, { calm: 1, comfort: 1 }],
    ]),
  },
  {
    category: "04 / 环境与节奏",
    dimension: "explore",
    weight: 1.15,
    prompt: "散步时你走到一条没去过的小路，路边有树荫，远处传来水声。你会？",
    answers: answers("explore", [
      ["好奇探索：沿小路走一段，看看水声从哪里来。", 3, { nature: 1, action: 1 }],
      ["先观察环境：确认路线和返程方向，再决定要不要继续。", 2, { observe: 1, calm: 1 }],
      ["邀请同伴一起：分享发现，结伴去看看。", 1, { bond: 1, care: 1 }],
      ["留在熟悉路线：远远看看就好，按原路回去。", 0, { comfort: 1, protect: 1 }],
    ]),
  },
];

export function getTraitTotals(answers) {
  const totals = new Map();
  questions.forEach((question, questionIndex) => {
    const answerIndex = answers[questionIndex];
    if (answerIndex === null || answerIndex === undefined) return;
    const selected = question.answers[answerIndex];
    if (!selected) throw new RangeError(`Invalid answer index for question ${questionIndex + 1}`);
    Object.entries(selected.scores).forEach(([trait, score]) => {
      totals.set(trait, (totals.get(trait) || 0) + score * question.weight);
    });
  });
  return totals;
}

export function getDimensionProfile(answers) {
  const totals = getTraitTotals(answers);
  const maxima = new Map();
  questions.forEach((question) => {
    const questionMaxima = new Map();
    question.answers.forEach((answer) => {
      Object.entries(answer.scores).forEach(([trait, score]) => {
        questionMaxima.set(trait, Math.max(questionMaxima.get(trait) || 0, score));
      });
    });
    questionMaxima.forEach((score, trait) => {
      maxima.set(trait, (maxima.get(trait) || 0) + score * question.weight);
    });
  });

  return Object.fromEntries(
    Object.keys(traitNames).map((trait) => [
      trait,
      maxima.get(trait) ? (totals.get(trait) || 0) / maxima.get(trait) : 0,
    ]),
  );
}

export function isBalanced(profile, { maxSpread = 0.22 } = {}) {
  const values = dimensions.map(({ id }) => profile[id] || 0);
  return Math.max(...values) - Math.min(...values) <= maxSpread;
}

const subtypeProfiles = [
  { id: "companion", label: "共生守护", traits: ["bond", "care", "protect"] },
  { id: "observer", label: "静观蓄能", traits: ["space", "observe", "calm", "comfort", "order"] },
  { id: "explorer", label: "探索应变", traits: ["explore", "adapt", "action", "nature"] },
];

export function getSubtype(animal, profile) {
  return subtypeProfiles
    .map((subtype) => ({
      ...subtype,
      score: subtype.traits.reduce(
        (sum, trait) => sum + (profile[trait] || 0) * (animal.dimensions[trait] || 0.25),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score)[0];
}

export function getPersonalityTitle(animal, profile) {
  if (isBalanced(profile)) return "平衡型·多面适应者人格";
  return `${animal.name}系·${getSubtype(animal, profile).label}型人格`;
}

export function getMatches(animals, answers) {
  const profile = getDimensionProfile(answers);
  const ranked = animals
    .map((animal) => {
      const dimensions = Object.entries(animal.dimensions);
      const totalWeight = dimensions.reduce((sum, [, weight]) => sum + weight, 0);
      const affinity = totalWeight
        ? dimensions.reduce((sum, [trait, weight]) => sum + (profile[trait] || 0) * weight, 0) / totalWeight
        : 0;
      const habitat = habitatCategories.find(({ id }) => id === getHabitatCategory(animal));
      return { animal, affinity, habitat };
    })
    .sort((a, b) => b.affinity - a.affinity || a.animal.name.localeCompare(b.animal.name, "zh-CN"));
  const bestByHabitat = new Map();
  ranked.forEach((match) => {
    if (!bestByHabitat.has(match.habitat.id)) bestByHabitat.set(match.habitat.id, match);
  });

  return [...bestByHabitat.values()]
    .sort((a, b) => b.affinity - a.affinity || a.animal.name.localeCompare(b.animal.name, "zh-CN"))
    .map((match) => ({ ...match, matchValue: Math.round(match.affinity * 1000) / 10 }));
}

export function getLeadTraits(animal, profile, count = 3) {
  return Object.entries(animal.dimensions)
    .map(([trait, weight]) => ({
      trait,
      label: traitNames[trait],
      score: (profile[trait] || 0) * weight,
    }))
    .filter(({ label }) => label)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ trait, label }) => ({ trait, label }));
}

const jungFunctionDimensions = [
  { id: "Fe", name: "外倾情感", description: "关系连接、照拂同伴与群体氛围", traits: ["bond", "care"] },
  { id: "Fi", name: "内倾情感", description: "个人边界、自主空间与真实需求", traits: ["protect", "space"] },
  { id: "Ti", name: "内倾思维", description: "观察线索、核对细节后再判断", traits: ["observe"] },
  { id: "Te", name: "外倾思维", description: "安排步骤、协调资源并推动行动", traits: ["action", "order"] },
  { id: "Ni", name: "内倾直觉", description: "沉淀信息、等待方向逐渐清晰", traits: ["calm", "adapt"] },
  { id: "Ne", name: "外倾直觉", description: "探索可能、在变化中联想新方案", traits: ["explore", "adapt"] },
  { id: "Si", name: "内倾感觉", description: "熟悉节奏、稳定环境与经验参照", traits: ["comfort", "order"] },
  { id: "Se", name: "外倾感觉", description: "关注现场线索、自然环境与即时行动", traits: ["nature", "action"] },
];

export function getJungFunctionProfile(profile) {
  return jungFunctionDimensions
    .map((fn) => ({
      ...fn,
      score: fn.traits.reduce((sum, trait) => sum + (profile[trait] || 0), 0) / fn.traits.length,
    }))
    .sort((left, right) => right.score - left.score || left.id.localeCompare(right.id));
}

const environmentPreferenceDimensions = [
  {
    id: "open",
    label: "自然与探索",
    description: "对户外、新路线和留白空间的兴趣",
    traits: ["nature", "explore", "adapt"],
  },
  {
    id: "stable",
    label: "熟悉与稳定",
    description: "对可预期节奏、熟悉路线和舒适落脚点的偏好",
    traits: ["comfort", "order", "calm"],
  },
  {
    id: "quiet",
    label: "独处与低刺激",
    description: "对个人空间、安静环境和清晰边界的需要",
    traits: ["space", "protect", "calm"],
  },
  {
    id: "social",
    label: "热闹与连接",
    description: "从同伴互动、共享体验中获得的动力",
    traits: ["bond", "care"],
  },
];

export function getEnvironmentPreferences(profile) {
  return environmentPreferenceDimensions
    .map((preference) => ({
      ...preference,
      score: preference.traits.reduce((sum, trait) => sum + (profile[trait] || 0), 0) / preference.traits.length,
    }))
    .sort((left, right) => right.score - left.score || left.id.localeCompare(right.id));
}

export function getAnswerEvidence(answers, signals, count = 3) {
  if (count <= 0) return [];
  const candidates = [];
  signals.forEach(({ trait, label }) => {
    questions.forEach((question, questionIndex) => {
      const answerIndex = answers[questionIndex];
      if (answerIndex === null || answerIndex === undefined) return;
      const answer = question.answers[answerIndex];
      if (!answer) throw new RangeError(`Invalid answer index for question ${questionIndex + 1}`);
      const contribution = (answer.scores[trait] || 0) * question.weight;
      if (contribution) {
        candidates.push({
          trait,
          label,
          questionIndex,
          prompt: question.prompt,
          answer: answer.text,
          contribution,
        });
      }
    });
  });

  candidates.sort(
    (left, right) =>
      right.contribution - left.contribution ||
      left.questionIndex - right.questionIndex ||
      left.trait.localeCompare(right.trait),
  );
  const selected = [];
  const usedQuestions = new Set();
  const usedTraits = new Set();
  for (const candidate of candidates) {
    if (usedQuestions.has(candidate.questionIndex) || usedTraits.has(candidate.trait)) continue;
    selected.push(candidate);
    usedQuestions.add(candidate.questionIndex);
    usedTraits.add(candidate.trait);
    if (selected.length >= count) break;
  }
  return selected;
}
