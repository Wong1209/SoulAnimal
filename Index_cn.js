/**
 * Soul Animal Controller Engine (Chinese Version)
 */

const questions = [
  { id: 1, text: "在寻求帮助之前，我更喜欢先自己把事情想清楚。" },
  { id: 2, text: "相比独处，我更喜欢与他人互动交流。" },
  { id: 3, text: "来到新地方时，我喜欢四处探索。" },
  { id: 4, text: "身边人的情绪很容易影响我的心情。" },
  { id: 5, text: "电影、音乐或故事中的动人时刻会在我心里停留很久。" },
  { id: 6, text: "事情发生时，我习惯先弄清背后的原因，再接受结果。" },
  { id: 7, text: "我自然而然地想尽快把事情做完。" },
  { id: 8, text: "我喜欢有规律、大致可预期的生活。" },
  { id: 9, text: "我乐于展现自己与众不同的地方。" },
  { id: 10, text: "我经常能察觉到别人正处于困境、需要支持。" },
  { id: 11, text: "面对重要选择时，我更倾向于自己做决定。" },
  { id: 12, text: "在人多的场合，我通常能自然地融入其中。" },
  { id: 13, text: "即使生活非常稳定，我还是想尝试新事物。" },
  { id: 14, text: "我通常能很快察觉身边人情绪的变化。" },
  { id: 15, text: "即便一段经历已经结束，我有时仍会回味它带给我的感受。" },
  { id: 16, text: "我常注意到别人容易忽略的小细节。" },
  { id: 17, text: "遇到卡点时，我通常会换一种方法尝试，而不是干等。" },
  { id: 18, text: "相比刺激或新鲜体验，我更看重稳定。" },
  { id: 19, text: "无法表达真实想法时，我会感到不自在。" },
  { id: 20, text: "当有人需要帮助或保护时，我会自然地站出来。" },
  { id: 21, text: "我能够自己把时间安排得很好。" },
  { id: 22, text: "面对不认识的人，我通常也能自在地开口交流。" },
  { id: 23, text: "面对从未尝试过的事物时，我通常会感到兴奋。" },
  { id: 24, text: "物理环境中的细微元素（如光线和背景噪音）很容易影响我。" },
  { id: 25, text: "人与人之间深层的情感联结对我非常重要。" },
  { id: 26, text: "我很喜欢思考复杂、抽象或深奥的问题。" },
  { id: 27, text: "如果真心想要某样东西，我会主动去争取。" },
  { id: 28, text: "做决定后，我更倾向于坚持下去，而不是反复改变主意。" },
  { id: 29, text: "我觉得没必要刻意迎合他人、随大流。" },
  { id: 30, text: "我愿意照顾别人。" },
  { id: 31, text: "做重要决定时，我更希望有人给予指引。" },
  { id: 32, text: "和人待太久会让我觉得精力被耗尽。" },
  { id: 33, text: "相比探索新选择，我更愿意留在熟悉的环境里。" },
  { id: 34, text: "我有时不太容易察觉别人想表达或流露的意思。" },
  { id: 35, text: "我通常不会花太多时间去琢磨自己的感受。" },
  { id: 36, text: "我不在乎事情为什么能运作，只在乎结果。" },
  { id: 37, text: "需要开始做某件事时，我经常拖延。" },
  { id: 38, text: "同样的日常作息很容易让我觉得无聊。" },
  { id: 39, text: "为了避免显得突兀，我常把真实想法藏起来。" },
  { id: 40, text: "我通常会先关注自己的需求。" }
];

const SCRAMBLED_DIMENSIONS = {
  IND: [1, 11, 21, 31],
  SOC: [2, 12, 22, 32],
  EXP: [3, 13, 23, 33],
  SEN: [4, 14, 24, 34],
  EMO: [5, 15, 25, 35],
  INS: [6, 16, 26, 36],
  ACT: [7, 17, 27, 37],
  STA: [8, 18, 28, 38],
  SLF: [9, 19, 29, 39],
  NUR: [10, 20, 30, 40]
};

const REVERSE_SCORED_IDS = new Set([31, 32, 33, 34, 35, 36, 37, 38, 39, 40]);

function getEffectiveScore(questionId, userRating) {
  if (REVERSE_SCORED_IDS.has(questionId)) {
    return 6 - userRating;
  }
  return userRating;
}

const ANIMAL_CN_NAMES = {
  Dolphin: "海豚",
  Whale: "鲸鱼",
  Fox: "狐狸",
  Lion: "狮子",
  Deer: "小鹿",
  Elephant: "大象",
  Owl: "猫头鹰",
  Panda: "熊猫",
  Horse: "骏马",
  Penguin: "企鹅",
  Duck: "野鸭",
  Wolf: "孤狼"
};

const ANIMALS = [
  { name: "Dolphin", core: [["SOC", 1.2], ["NUR", 1.0], ["EMO", 0.8]] },
  { name: "Whale", core: [["EMO", 1.2], ["INS", 1.0], ["STA", 0.8]] },
  { name: "Fox", core: [["INS", 1.2], ["EXP", 1.0], ["IND", 0.8]] },
  { name: "Lion", core: [["ACT", 1.2], ["SLF", 1.0], ["SOC", 0.8]] },
  { name: "Deer", core: [["SEN", 1.2], ["EMO", 1.0], ["NUR", 0.8]] },
  { name: "Elephant", core: [["STA", 1.2], ["SEN", 1.0], ["NUR", 0.8]] },
  { name: "Owl", core: [["INS", 1.2], ["IND", 1.0], ["STA", 0.8]] },
  { name: "Panda", core: [["STA", 1.2], ["NUR", 1.0], ["SOC", 0.8]] },
  { name: "Horse", core: [["IND", 1.2], ["EXP", 1.0], ["ACT", 0.8]] },
  { name: "Penguin", core: [["EMO", 1.2], ["STA", 1.0], ["NUR", 0.8]] },
  { name: "Duck", core: [["SOC", 1.2], ["SLF", 1.0], ["EXP", 0.8]] },
  { name: "Wolf", core: [["IND", 1.2], ["EMO", 1.0], ["INS", 0.8]] }
];

let currentPage = 0;
const pageSize = 5;
const totalPages = Math.ceil(questions.length / pageSize);
const userAnswers = {};

function goToGuidelines() {
  const landing = document.getElementById("landing-screen");
  if (landing) landing.style.setProperty("display", "none", "important");

  const guidelines = document.getElementById("guidelines-screen");
  if (guidelines) guidelines.style.setProperty("display", "block", "important");
}

function startAssessment() {
  document.getElementById("guidelines-screen").style.display = "none";
  document.getElementById("progress-header").style.display = "block";
  document.getElementById("quiz-screen").style.display = "block";
  renderPage(false);
}

function renderQuestions(questionsForPage) {
  const container = document.getElementById("questions-container");
  if (!container) return;

  container.innerHTML = "";

  questionsForPage.forEach((q) => {
    const currentAnswer = userAnswers[q.id];

    const card = document.createElement("div");
    card.id = `q-card-${q.id}`;
    card.className = "question-item bg-[#ffffff] border border-borderClr rounded-xl p-6 mb-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.03)]";

    card.innerHTML = `
      <div class="question-header text-xs font-bold text-primary uppercase tracking-wider mb-2 text-center">
        第 ${q.id} 题 / 共 40 题
      </div>
      <p class="single-statement text-base font-semibold text-textMain text-center leading-relaxed my-4 max-w-[600px] mx-auto">
        ${q.text}
      </p>
      <div class="scale-container flex justify-center items-center gap-3 sm:gap-4 max-w-[520px] mx-auto mt-5">
        ${[1, 2, 3, 4, 5].map(value => {
          const isSelected = currentAnswer === value;
          return `
            <button 
              type="button" 
              class="scale-btn w-10 sm:w-11 h-10 sm:h-11 flex-none rounded-full border-2 ${
                isSelected
                  ? "border-primary bg-primary text-white text-lg shadow-selected scale-105"
                  : "border-[#a0aec0] bg-white text-primary text-base hover:border-primary hover:bg-[#f1f8e9] hover:-translate-y-0.5"
              } font-bold inline-flex items-center justify-center cursor-pointer transition-all duration-200 touch-manipulation"
              onclick="selectOption(${q.id},${value})">
              ${value}
            </button>
          `;
        }).join("")}
      </div>
    `;

    container.appendChild(card);
  });
}

function renderPage(shouldScroll = true) {
  const startIdx = currentPage * pageSize;
  const endIdx = Math.min(startIdx + pageSize, questions.length);
  const pageQuestions = questions.slice(startIdx, endIdx);

  document.getElementById("page-indicator").innerText = `第 ${currentPage + 1} 页 / 共 ${totalPages} 页`;

  const answeredCount = Object.keys(userAnswers).length;
  const percent = Math.round((answeredCount / questions.length) * 100);
  document.getElementById("progress-percent").innerText = `已完成 ${percent}%`;
  document.getElementById("progress-fill").style.width = `${percent}%`;

  renderQuestions(pageQuestions);

  document.getElementById("prev-btn").disabled = currentPage === 0;

  const nextBtn = document.getElementById("next-btn");
  if (currentPage === totalPages - 1) {
    nextBtn.innerText = "提交并查看结果";
  } else {
    nextBtn.innerText = "下一页";
  }

  if (shouldScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function selectOption(qId, score) {
  userAnswers[qId] = score;

  const qCard = document.getElementById(`q-card-${qId}`);
  if (qCard) {
    const buttons = qCard.querySelectorAll(".scale-btn");
    buttons.forEach((btn, idx) => {
      const val = idx + 1;
      if (val === score) {
        btn.className = "scale-btn w-10 sm:w-11 h-10 sm:h-11 flex-none rounded-full border-2 border-primary bg-primary text-white text-lg shadow-selected scale-105 font-bold inline-flex items-center justify-center cursor-pointer transition-all duration-200 touch-manipulation";
      } else {
        btn.className = "scale-btn w-10 sm:w-11 h-10 sm:h-11 flex-none rounded-full border-2 border-[#a0aec0] bg-white text-primary text-base hover:border-primary hover:bg-[#f1f8e9] hover:-translate-y-0.5 font-bold inline-flex items-center justify-center cursor-pointer transition-all duration-200 touch-manipulation";
      }
    });
  }

  const answeredCount = Object.keys(userAnswers).length;
  const percent = Math.round((answeredCount / questions.length) * 100);
  document.getElementById("progress-percent").innerText = `已完成 ${percent}%`;
  document.getElementById("progress-fill").style.width = `${percent}%`;
}

function nextPage() {
  const startIdx = currentPage * pageSize;
  const endIdx = Math.min(startIdx + pageSize, questions.length);
  const pageQuestions = questions.slice(startIdx, endIdx);

  const uncompleted = pageQuestions.filter(q => !userAnswers[q.id]);

  if (uncompleted.length > 0) {
    alert("请先完成本页的所有题目，再继续下一页。");
    return;
  }

  if (currentPage < totalPages - 1) {
    currentPage++;
    renderPage(true);
  } else {
    finishQuiz();
  }
}

function prevPage() {
  if (currentPage > 0) {
    currentPage--;
    renderPage(true);
  }
}

const SOUL_ANIMAL_DESCRIPTIONS = {
  Dolphin: {
    tagline: "社交联结者",
    paragraphs: [
      "你天生擅长把人聚在一起。你喜欢对话、共同经历，以及与身边人建立联结的感觉。当你能够欢笑、沟通并让他人感到自在时，往往最能发挥光彩。",
      "你拥有温暖而体贴的一面，能让人感到被看见、被接纳。你不仅想待在人群中，更渴望与他们建立真诚的关系。",
      "你往往能为空间带来积极的能量，而你的坦诚也更容易让他人卸下防备。"
    ],
    strength: "你能让人感受到彼此的联结。",
    challenge: "为了维持和谐或寻求联结，你有时可能会付出过多。",
    atYourBest: "在最佳状态时，你提醒人们：生活唯有分享才更有意义。"
  },
  Whale: {
    tagline: "深邃灵魂",
    paragraphs: [
      "你对生活的体验极为深刻。在平静的外表之下，藏着丰沛的内心世界——那里有他人未必看得到的念头、情绪、记忆与意义。",
      "事情过去很久之后，你仍会反复回味。你不会只问“发生了什么”，更会自然地追问“它为什么会这样触动我”。",
      "相比泛泛之交，你更看重有分量的关系，也往往需要时间才会向一个人真正敞开心扉。"
    ],
    strength: "你能看透表象之下。",
    challenge: "你有时会沉溺在自己的思绪与情绪中。",
    atYourBest: "在最佳状态时，你将深沉化为智慧。"
  },
  Fox: {
    tagline: "敏锐策士",
    paragraphs: [
      "你天生充满好奇心。你喜欢拆解事物如何运作、探索各种可能，并在陌生的处境中走出自己的路。",
      "你的头脑习惯寻找规律、线索与旁人容易错过的机会。你不一定走最显眼的路，更乐于找到更聪明、更有趣的那一条。",
      "你适应力强、独立自主，对理解周围世界有着强烈渴望。一旦某件事勾起你的好奇，你就能展现出惊人的专注。"
    ],
    strength: "你能发现他人错过的可能性。",
    challenge: "你可能会过度思考、探索太多选项，或在抉择时难以定下单一方向。",
    atYourBest: "在最佳状态时，你将好奇转化为机智。"
  },
  Lion: {
    tagline: "果敢领航者",
    paragraphs: [
      "你更倾向于行动而不是等待。当你认定某件事值得做，你愿意站出来把它变成现实。",
      "你自然地流露出自信与能量。你可能喜欢主动开局、坦率表达想法，并带动身边的人一起向前。",
      "你未必需要成为全场音量最大的人，但一旦选择站出来，就会拥有强烈的存在感。"
    ],
    strength: "你能把想法转化为行动。",
    challenge: "强烈的驱动力有时会让你难以保持耐心。",
    atYourBest: "在最佳状态时，你赋予他人前行的勇气。"
  },
  Deer: {
    tagline: "细腻之心",
    paragraphs: [
      "你能捕捉到旁人容易忽略的讯息——语气的微妙变化、空间的氛围，或几句简短话语背后的情绪。",
      "你对周围世界有着天然的接收度，经历往往会在你心里留下很深的印记。这种敏感不是软弱，而是让你能理解情绪、欣赏细微之美，并以体贴回应他人。",
      "你性情温和，比起不必要的冲突更看重真诚。一旦在乎某个人，往往会投入很深。"
    ],
    strength: "你能察觉他人嘴上没说出口的感受。",
    challenge: "你可能会吸收过多周围环境的情绪氛围。",
    atYourBest: "在最佳状态时，你的敏感会升华为共情。"
  },
  Elephant: {
    tagline: "稳重守护者",
    paragraphs: [
      "你倾向于欣赏可靠、长久的事物。一旦对某人或某事许下承诺，你不会轻易放弃。你的沉稳能在变数之中给人带来安心感。",
      "你珍视稳定、忠诚与照顾重要之人。你的关心未必张扬，却体现在持续的陪伴、记得细节、伸出援手与信守承诺之中。",
      "你是别人可以依靠的人。"
    ],
    strength: "你能为他人营造安全感。",
    challenge: "你有时会把别人的需求排在自己之前。",
    atYourBest: "在最佳状态时，你是众人知道随时可以托付的人。"
  },
  Owl: {
    tagline: "独立思辨者",
    paragraphs: [
      "你不会因为大家都这么说，就自动全盘接受。你更喜欢观察、理解，再形成自己的判断。",
      "你很自在地为自己思考。",
      "你常享受不被打扰的安静时刻。独立让你能从自己的视角审视观念，而洞察力则帮你看清喧嚣之下的脉络。"
    ],
    strength: "你信任自己的视角。",
    challenge: "你有时会过于抽离，或把太多时间留在脑海里。",
    atYourBest: "在最佳状态时，当他人被杂音干扰，你依然看得清清楚楚。"
  },
  Panda: {
    tagline: "温柔伴侣",
    paragraphs: [
      "你懂得欣赏生活里质朴的舒适：投契的陪伴、熟悉的地方、真诚的谈话，以及可以纯粹做自己的片刻。",
      "你自带亲和与温度。你不需要时刻追求刺激才能享受生活，你明白自在、安全与联结的价值。",
      "人们往往觉得和你相处很轻松，因为你带来的是平静的安稳而非多余的压力。你在意维持和谐关系，营造人人都能松一口气的氛围。"
    ],
    strength: "你能让生活变得更舒心一点。",
    challenge: "当成长需要走出舒适圈时，你有时会更偏爱安稳。",
    atYourBest: "在最佳状态时，你证明有意义的人生不必复杂。"
  },
  Horse: {
    tagline: "自由行者",
    paragraphs: [
      "你天生会被新体验与挑战吸引，尤其是那些能带来流动感与可能性的事物。",
      "你珍视自由。",
      "比起无休止地规划，你更愿意在行动中学习。你需要留白去探索、做自己的决定，按自己的节奏体验生活。过多的规则、固定流程或限制，会让你觉得失去了部分的自己。"
    ],
    strength: "你有勇气走自己的路。",
    challenge: "缺乏方向感的过度自由，可能让你显得分散。",
    atYourBest: "在最佳状态时，你将自由化为冒险。"
  },
  Penguin: {
    tagline: "忠贞之心",
    paragraphs: [
      "你重视情感联结、忠诚，以及真诚而长久的关系。相比庞大的泛泛之交，你往往更自在于真正信任的小圈子。",
      "你不会轻易把信任交给所有人，但一旦交付，便是认真的。",
      "你会记住有意义的时刻，在乎的人也往往会在心里停留很久。你也看重稳定，渴望能在关系中安心做完整的自己。"
    ],
    strength: "你的忠诚深沉而持久。",
    challenge: "你有时会对人、回忆或情绪抓得太久。",
    atYourBest: "在最佳状态时，你向世人展现什么是真正的留下。"
  },
  Duck: {
    tagline: "灵动表达者",
    paragraphs: [
      "你享受表达自我、逗人发笑、分享经历，让事情保持鲜活。你的俏皮往往浑然天成，也不怕让人看见你的个性。",
      "无论走到哪里，你都会带着鲜明的个人色彩。",
      "你喜欢变化，新的人、想法、地方与体验都能为你充电。规律自有其用处，但过度可预期会让生活显得沉闷。你的表达力让人很难忘记你。"
    ],
    strength: "你能为日常瞬间注入能量与个性。",
    challenge: "当生活过于可预期时，你可能会感到坐立不安。",
    atYourBest: "在最佳状态时，你提醒人们生活本该去亲身体验。"
  },
  Wolf: {
    tagline: "直觉独行者",
    paragraphs: [
      "你珍视独立，需要空间去思考、感受与做决定；与此同时，你拥有强烈的内心世界，也能与真正信任的人建立深层联结。",
      "你走自己的路，但这并不代表你不在乎。",
      "初见时你可能显得克制，但表象之下往往远比旁人想的丰富。你被真实所吸引，宁愿拥有少数深刻的关系，也不愿长期围在并不真正懂你的人身边。"
    ],
    strength: "你将独立性与情感深度融为一体。",
    challenge: "感到不被理解时，你可能会选择自我隔绝。",
    atYourBest: "在最佳状态时，你懂得独自站立而不失去与他人的联结。"
  }
};

function editAnswers() {
  const completionScreen = document.getElementById("completion-screen");
  if (completionScreen) {
    completionScreen.style.display = "none";
  }

  document.getElementById("progress-header").style.display = "block";
  document.getElementById("quiz-screen").style.display = "block";

  renderPage(true);
}

// Step 1: Called when completing page 8 (Shows completion screen)
function finishQuiz() {
  document.getElementById("progress-header").style.display = "none";
  document.getElementById("quiz-screen").style.display = "none";

  const completionScreen = document.getElementById("completion-screen");
  if (completionScreen) {
    completionScreen.style.display = "block";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Step 2: Called when clicking "查看我的结果" on completion screen
function submitAssessment() {
  const completionScreen = document.getElementById("completion-screen");
  if (completionScreen) {
    completionScreen.style.display = "none";
  }

  const loadingScreen = document.getElementById("loading-screen");
  const bufferFill = document.getElementById("buffer-progress-fill");
  const bufferText = document.getElementById("buffer-percent-text");

  loadingScreen.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });

  bufferFill.style.width = "0%";
  bufferText.innerText = "0%";

  const result = calculateSoulAnimal(userAnswers);
 
  const totalDuration = 3500;
  const updateInterval = 30;
  let elapsedTime = 0;

  const timer = setInterval(() => {
    elapsedTime += updateInterval;
    const progressPercent = Math.min(Math.round((elapsedTime / totalDuration) * 100), 100);

    bufferFill.style.width = `${progressPercent}%`;
    bufferText.innerText = `${progressPercent}%`;

    if (elapsedTime >= totalDuration) {
      clearInterval(timer);

      loadingScreen.style.display = "none";
      renderResultsScreen(result);
      document.getElementById("results-screen").style.display = "block";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, updateInterval);
}

function renderResultsScreen(result) {
  const mainAnimal = result.main;
  const mainAnimalCn = ANIMAL_CN_NAMES[mainAnimal] || mainAnimal;
  const secondaryCn = ANIMAL_CN_NAMES[result.secondary] || result.secondary;
  const thirdCn = ANIMAL_CN_NAMES[result.third] || result.third;

  const mainData = SOUL_ANIMAL_DESCRIPTIONS[mainAnimal];
  const mainCardContainer = document.getElementById("main-animal-card");

  mainCardContainer.className = "bg-[#f8fbf9] border-2 border-primary rounded-2xl p-4 sm:p-8 mb-8 text-left shadow-[0_0_20px_rgba(27,67,50,0.25)]";

  mainCardContainer.innerHTML = `
    <div class="mb-6">
      <div class="text-xs sm:text-sm font-extrabold text-primary uppercase tracking-widest mb-1">主灵魂动物</div>
      <h2 class="text-3xl sm:text-4xl font-black text-[#1b4332] mb-1">你的灵魂动物是${mainAnimalCn}</h2>
      <div class="text-base sm:text-lg font-bold text-tealAccent">${mainData.tagline}</div>
    </div>
    <div class="space-y-4 text-textMain text-base leading-relaxed">
      ${mainData.paragraphs.map(p => `<p>${p}</p>`).join("")}
      
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        <div class="bg-primary-light border-l-4 border-primary p-4 rounded-r-lg">
          <span class="block text-xs font-bold text-primary uppercase tracking-wider mb-1">你的优势</span>
          <p class="text-sm font-semibold text-textMain">${mainData.strength}</p>
        </div>
        <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-r-lg">
          <span class="block text-xs font-bold text-orange-600 uppercase tracking-wider mb-1">潜在课题</span>
          <p class="text-sm font-semibold text-textMain">${mainData.challenge}</p>
        </div>
      </div>

      <p class="text-base font-bold italic text-[#1b4332] pt-2 border-t border-borderClr">${mainData.atYourBest}</p>
    </div>
  `;

  const secData = SOUL_ANIMAL_DESCRIPTIONS[result.secondary];
  const secCardContainer = document.getElementById("secondary-animal-card");
  secCardContainer.className = "bg-[#f8fbf9] border-2 border-[#2a9d8f] rounded-xl p-4 sm:p-6 mb-6 text-left shadow-[0_0_12px_rgba(42,157,143,0.18)]";
  secCardContainer.innerHTML = `
    <div class="text-xs sm:text-sm font-extrabold text-primary uppercase tracking-wider mb-1">副灵魂动物</div>
    <div class="text-3xl sm:text-3xl font-black text-[#1b4332] mb-1">${secondaryCn}</div>
    <div class="text-base font-bold text-tealAccent mb-4">${secData.tagline}</div>
    <div class="space-y-3 text-base text-textMain">
      <p class="leading-relaxed">${secData.paragraphs[0]}</p>
      <div class="bg-primary-light p-3.5 rounded-lg border border-primary/20">
        <strong class="text-primary text-base">优势：</strong> <span class="text-base">${secData.strength}</span>
      </div>
      <div class="bg-orange-50 p-3.5 rounded-lg border border-orange-200">
        <strong class="text-orange-600 text-base">课题：</strong> <span class="text-base">${secData.challenge}</span>
      </div>
    </div>
  `;

  const thirdData = SOUL_ANIMAL_DESCRIPTIONS[result.third];
  const thirdCardContainer = document.getElementById("third-animal-card");
  thirdCardContainer.className = "bg-[#f8fbf9] border-2 border-[#2a9d8f] rounded-xl p-4 sm:p-6 mb-6 text-left shadow-[0_0_12px_rgba(42,157,143,0.18)]";
  thirdCardContainer.innerHTML = `
    <div class="text-xs sm:text-sm font-extrabold text-primary uppercase tracking-wider mb-1">隐秘灵魂动物</div>
    <div class="text-3xl sm:text-3xl font-black text-[#1b4332] mb-1">${thirdCn}</div>
    <div class="text-base font-bold text-tealAccent mb-4">${thirdData.tagline}</div>
    <div class="space-y-3 text-base text-textMain">
      <p class="leading-relaxed">${thirdData.paragraphs[0]}</p>
      <div class="bg-primary-light p-3.5 rounded-lg border border-primary/20">
        <strong class="text-primary text-base">优势：</strong> <span class="text-base">${thirdData.strength}</span>
      </div>
      <div class="bg-orange-50 p-3.5 rounded-lg border border-orange-200">
        <strong class="text-orange-600 text-base">课题：</strong> <span class="text-base">${thirdData.challenge}</span>
      </div>
    </div>
  `;

  // Dynamic updates for pendant images, titles, and WhatsApp link
  const mainAnimalLower = mainAnimal.toLowerCase();

  const title1 = document.getElementById("pendant-title-1");
  const title2 = document.getElementById("pendant-title-2");
  const title3 = document.getElementById("pendant-title-3");

  if (title1) title1.innerText = `925 纯银${mainAnimalCn}吊坠`;
  if (title2) title2.innerText = `${mainAnimalCn}吊坠匠心细节`;
  if (title3) title3.innerText = `佩戴你的${mainAnimalCn}灵气`;

  const img1 = document.getElementById("pendant-img-1");
  const img2 = document.getElementById("pendant-img-2");
  const img3 = document.getElementById("pendant-img-3");

  if (img1) img1.src = `images/pendants/${mainAnimalLower}-1.jpg`;
  if (img2) img2.src = `images/pendants/${mainAnimalLower}-2.jpg`;
  if (img3) img3.src = `images/pendants/${mainAnimalLower}-3.jpg`;

  const whatsappBtn = document.getElementById("whatsapp-link");
  if (whatsappBtn) {
    const shareText = `你好！我对 925 纯银${mainAnimalCn}吊坠很感兴趣，也想了解另外两只灵魂动物（${secondaryCn}和${thirdCn}）的吊坠，可以发我更多详情吗？`;
    whatsappBtn.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
  }
}

function calculateSoulAnimal(answers) {
  const D = {};

  for (const [dim, qIndices] of Object.entries(SCRAMBLED_DIMENSIONS)) {
    const sum = qIndices.reduce((acc, qId) => {
      const rawRating = answers[qId] || 3;
      return acc + getEffectiveScore(qId, rawRating);
    }, 0);
    D[dim] = sum / qIndices.length;
  }

  const M = Object.values(D).reduce((acc, v) => acc + v, 0) / 10.0;

  const x = {};
  for (const dim in D) {
    x[dim] = D[dim] - M;
  }

  const scores = ANIMALS.map(animal => {
    const coreKeys = animal.core.map(c => c[0]);
    const coreWeighted = animal.core.reduce((acc, [dim, w]) => acc + (w * x[dim]), 0) / 3.0;

    const nonCoreKeys = Object.keys(x).filter(dim => !coreKeys.includes(dim));
    const nonCoreAvg = nonCoreKeys.reduce((acc, dim) => acc + x[dim], 0) / nonCoreKeys.length;

    const S = coreWeighted - (0.5 * nonCoreAvg);
    return { animal: animal.name, S };
  });

  scores.sort((a, b) => b.S - a.S);

  const top1 = scores[0];
  const top2 = scores[1];
  const top3 = scores[2];

  const d12 = top1.S - top2.S;
  const d13 = top1.S - top3.S;

  let resultType = "";
  if (scores.every(s => Math.abs(s.S) < 0.10)) {
    resultType = "均衡型";
  } else if (d12 >= 0.25) {
    resultType = "主导型明确";
  } else if (d12 >= 0.10) {
    resultType = "主导型 + 次要型";
  } else {
    resultType = "混合型";
  }

  if (d13 < 0.15) {
    resultType += " / 前三名非常接近";
  }

  return {
    main: top1.animal,
    secondary: top2.animal,
    third: top3.animal,
    scores,
    d12,
    d13,
    resultType,
    recommendedProduct: top1.animal
  };
}
