/**
 * Soul Animal Algorithm v1.2 & Assessment Controller
 * Configured with 10 Interleaved Dimensions & 50 Questions
 * NUR Questions placed at #10, #20, #30, #40, #50
 */

const questions = [
  // Block 1 (Questions 1–10)
  { id: 1, text: "I like to do things my own way." },
  { id: 2, text: "Compared with being alone, I prefer to interact with others." },
  { id: 3, text: "When I go somewhere new, I like to explore around." },
  { id: 4, text: "The emotions of people around easily influence me." },
  { id: 5, text: "Movies, music, or stories can make me feel strong emotions." },
  { id: 6, text: "When something happens, I will look for the reason behind it before accepting the result." },
  { id: 7, text: "When something needs to be handled, I usually take action as soon as possible." },
  { id: 8, text: "I like life to be regular and generally predictable." },
  { id: 9, text: "I like to show others who I really am." },
  { id: 10, text: "I often notice when others are struggling and need support." },

  // Block 2 (Questions 11–20)
  { id: 11, text: "When facing an important choice, I prefer to make the decision myself." },
  { id: 12, text: "In crowded settings, I usually naturally join in." },
  { id: 13, text: "Even if life is very stable, I still want to try new things." },
  { id: 14, text: "I usually notice changes in the emotions of people around me very quickly." },
  { id: 15, text: "I tend to remember experiences based on how they made me feel." },
  { id: 16, text: "I often notice small details that others easily overlook." },
  { id: 17, text: "When I encounter a problem, I actively look for ways to solve it." },
  { id: 18, text: "Compared with freshness and excitement, I value long-term stability more." },
  { id: 19, text: "I use my style and belongings to show my personality." },
  { id: 20, text: "I naturally step forward when someone needs help or protection." },

  // Block 3 (Questions 21–30)
  { id: 21, text: "I can plan my time well on my own." },
  { id: 22, text: "With people I don't know, I can usually speak up and interact easily." },
  { id: 23, text: "When facing something I've never tried before, I usually feel excited." },
  { id: 24, text: "Subtle elements in my physical environment, like lighting, background noise, or textures, can easily affect me." },
  { id: 25, text: "Deep emotional connections between people are very important to me." },
  { id: 26, text: "I really enjoy thinking about complex, abstract, or deep questions." },
  { id: 27, text: "If I really want something, I actively go after it." },
  { id: 28, text: "Once I make a decision, I tend to follow through rather than constantly changing my mind." },
  { id: 29, text: "I don't feel the need to blend in with others." },
  { id: 30, text: "I am willing to take care of others." },

  // Block 4 (Reverse Scored Items: Questions 31–40)
  { id: 31, text: "I feel uneasy when I have to make an important decision without any guidance." },
  { id: 32, text: "Spending a lot of time with people leaves me feeling drained." },
  { id: 33, text: "I feel uncomfortable when things are unpredictable." },
  { id: 34, text: "I sometimes have trouble noticing what others are trying to show or say." },
  { id: 35, text: "I don't usually spend much time thinking about my feelings." },
  { id: 36, text: "I don't care why things work; I only care about the result." },
  { id: 37, text: "I often procrastinate when I need to start something." },
  { id: 38, text: "I get bored easily with the same routine." },
  { id: 39, text: "I often hide my true opinions to avoid standing out." },
  { id: 40, text: "I usually focus on my own needs first." }
];

// Scrambled Mapping for 10 Interleaved Dimensions (4 items per dimension)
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

// Set of Questions that require reverse scoring calculation (Now IDs 31–40)
const REVERSE_SCORED_IDS = new Set([31, 32, 33, 34, 35, 36, 37, 38, 39, 40]);

// Helper Function: Calculates effective score for any question ID
function getEffectiveScore(questionId, userRating) {
  if (REVERSE_SCORED_IDS.has(questionId)) {
    return 6 - userRating;
  }
  return userRating;
}

// Animals Core Matrix (Updated Dimension Weights)
const ANIMALS = [
  { name: "Dolphin",  core: [["SOC", 1.2], ["NUR", 1.0], ["EMO", 0.8]] },
  { name: "Whale",    core: [["EMO", 1.2], ["INS", 1.0], ["STA", 0.8]] },
  { name: "Fox",      core: [["INS", 1.2], ["EXP", 1.0], ["IND", 0.8]] },
  { name: "Lion",     core: [["ACT", 1.2], ["SLF", 1.0], ["SOC", 0.8]] },
  { name: "Deer",     core: [["SEN", 1.2], ["EMO", 1.0], ["NUR", 0.8]] },
  { name: "Elephant", core: [["STA", 1.2], ["SEN", 1.0], ["NUR", 0.8]] },
  { name: "Owl",      core: [["INS", 1.2], ["IND", 1.0], ["STA", 0.8]] },
  { name: "Panda",    core: [["STA", 1.2], ["NUR", 1.0], ["SOC", 0.8]] },
  { name: "Horse",    core: [["IND", 1.2], ["EXP", 1.0], ["ACT", 0.8]] },
  { name: "Penguin",  core: [["EMO", 1.2], ["STA", 1.0], ["NUR", 0.8]] },
  { name: "Duck",     core: [["SOC", 1.2], ["SLF", 1.0], ["EXP", 0.8]] },
  { name: "Wolf",     core: [["IND", 1.2], ["EMO", 1.0], ["INS", 0.8]] }
];

let selectedGender = "";
let currentPage = 0;
const pageSize = 5;
const totalPages = Math.ceil(questions.length / pageSize); // 8 Pages
const userAnswers = {};

// Function to handle proceeding from Step 1 to Step 2
function goToGuidelines() {
  // 1. Hide Landing Screen (Page 1)
  const landing = document.getElementById("landing-screen");
  if (landing) {
    landing.style.setProperty("display", "none", "important");
  }

  // 2. Show Guidelines Screen (Page 2)
  const guidelines = document.getElementById("guidelines-screen");
  if (guidelines) {
    guidelines.style.setProperty("display", "block", "important");
  }
}

function startAssessment() {
  document.getElementById("guidelines-screen").style.display = "none";
  document.getElementById("progress-header").style.display = "block";
  document.getElementById("quiz-screen").style.display = "block";
  renderPage(false);
}

function renderPage(shouldScroll = true) {
  const container = document.getElementById("questions-container");
  container.innerHTML = "";

  const startIdx = currentPage * pageSize;
  const endIdx = Math.min(startIdx + pageSize, questions.length);
  const pageQuestions = questions.slice(startIdx, endIdx);

  // Update Progress Header
  document.getElementById("page-indicator").innerText = `Page ${currentPage + 1} of ${totalPages}`;
 
  const answeredCount = Object.keys(userAnswers).length;
  const percent = Math.round((answeredCount / questions.length) * 100);
  document.getElementById("progress-percent").innerText = `${percent}% Completed`;
  document.getElementById("progress-fill").style.width = `${percent}%`;

  // Render Questions for current page
  pageQuestions.forEach((q) => {
    const qCard = document.createElement("div");
    qCard.className = "question-item";
    qCard.id = `q-card-${q.id}`;

    const selectedScore = userAnswers[q.id];

    qCard.innerHTML = `
      <div class="question-header">Question ${q.id} of ${questions.length}</div>
      <div class="single-statement">${q.text}</div>
      <div class="scale-container">
        ${[1, 2, 3, 4, 5].map(score => `
          <button
            type="button"
            class="scale-btn ${selectedScore === score ? 'selected' : ''}"
            onclick="selectOption(${q.id},${score})">
            ${score}
          </button>
        `).join('')}
      </div>
    `;
    container.appendChild(qCard);
  });

  // Controls Navigation State
  document.getElementById("prev-btn").disabled = currentPage === 0;
 
  const nextBtn = document.getElementById("next-btn");
  if (currentPage === totalPages - 1) {
    nextBtn.innerText = "Submit & View Result";
  } else {
    nextBtn.innerText = "Next Page";
  }

  if (shouldScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function selectOption(qId, score) {
  userAnswers[qId] = score;

  const qCard = document.getElementById(`q-card-${qId}`);
  if (qCard) {
    const buttons = qCard.querySelectorAll(".scale-btn");
    buttons.forEach((btn, idx) => {
      if (idx + 1 === score) {
        btn.classList.add("selected");
      } else {
        btn.classList.remove("selected");
      }
    });
  }

  // Dynamic progress update
  const answeredCount = Object.keys(userAnswers).length;
  const percent = Math.round((answeredCount / questions.length) * 100);
  document.getElementById("progress-percent").innerText = `${percent}% Completed`;
  document.getElementById("progress-fill").style.width = `${percent}%`;
}

function nextPage() {
  const startIdx = currentPage * pageSize;
  const endIdx = Math.min(startIdx + pageSize, questions.length);
  const pageQuestions = questions.slice(startIdx, endIdx);

  const uncompleted = pageQuestions.filter(q => !userAnswers[q.id]);

  if (uncompleted.length > 0) {
    alert(`Please complete all questions on this page before moving forward.`);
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

// ... [Your existing questions array and SCRAMBLED_DIMENSIONS up here] ...

// ==========================================================================
// 1. SOUL ANIMAL DESCRIPTIONS DATABASE
// ==========================================================================
const SOUL_ANIMAL_DESCRIPTIONS = {
  Dolphin: {
    tagline: "The Social Connector",
    paragraphs: [
      "You naturally bring people together. You enjoy conversation, shared experiences, and the feeling of being connected to the people around you. You are often at your best when you can laugh, communicate, and make others feel comfortable.",
      "You have a warm and caring side that makes people feel seen and welcomed. You don't just want to be around people—you want to create genuine connections with them.",
      "You tend to bring positive energy into a room, and your openness can make it easier for others to open up too."
    ],
    strength: "You make people feel connected.",
    challenge: "You may sometimes give too much of yourself to maintain harmony or seek connection.",
    atYourBest: "At your best, you remind people that life becomes more meaningful when it is shared."
  },
  Whale: {
    tagline: "The Deep Soul",
    paragraphs: [
      "You experience life deeply. Beneath your calm exterior is a rich inner world filled with thoughts, emotions, memories, and meanings that others may not always see.",
      "You tend to reflect on experiences long after they happen. You don't simply ask, 'What happened?' You naturally wonder, 'Why did it affect me this way?'",
      "You value meaningful connections over superficial ones and may take your time before truly opening yourself to someone."
    ],
    strength: "You see beneath the surface.",
    challenge: "You may become lost in your own thoughts and emotions.",
    atYourBest: "At your best, you turn your depth into wisdom."
  },
  Fox: {
    tagline: "The Curious Strategist",
    paragraphs: [
      "You are naturally curious. You like discovering how things work, exploring possibilities, and finding your own way through unfamiliar situations.",
      "Your mind tends to look for patterns, connections, and opportunities that others might overlook. You don't always follow the obvious path—you enjoy finding a smarter, more interesting one.",
      "You are adaptable and independent, with a strong desire to understand the world around you. Once something captures your curiosity, you can become surprisingly focused on figuring it out."
    ],
    strength: "You find possibilities others miss.",
    challenge: "You may overthink, explore too many options, or struggle to settle on one path.",
    atYourBest: "At your best, you turn curiosity into cleverness."
  },
  Lion: {
    tagline: "The Bold Leader",
    paragraphs: [
      "You are someone who prefers to move rather than wait. When you believe something is worth doing, you are willing to step forward and make it happen.",
      "You naturally express yourself with confidence and energy. You may enjoy taking initiative, speaking your mind, and motivating the people around you.",
      "You don't necessarily need to be the loudest person in the room—but you have a strong presence when you choose to step up."
    ],
    strength: "You turn intention into action.",
    challenge: "Your drive can sometimes make patience difficult.",
    atYourBest: "At your best, you give others the courage to move forward."
  },
  Deer: {
    tagline: "The Sensitive Heart",
    paragraphs: [
      "You notice things that others may overlook—the change in someone's tone, the atmosphere in a room, or the emotion behind a few simple words.",
      "You are naturally receptive to the world around you, and experiences can affect you deeply. This sensitivity isn't weakness; it allows you to understand emotions, appreciate subtle beauty, and respond thoughtfully to others.",
      "You may have a gentle nature and prefer sincerity over unnecessary conflict. When you care about someone, you often care deeply."
    ],
    strength: "You notice what others feel but don't always say.",
    challenge: "You may absorb too much of the emotional atmosphere around you.",
    atYourBest: "At your best, your sensitivity becomes empathy."
  },
  Elephant: {
    tagline: "The Steady Caregiver",
    paragraphs: [
      "You tend to appreciate things that feel dependable and lasting. Once you commit yourself to someone or something, you don't give up easily. Your calm and grounded nature can make you a reassuring presence when things become uncertain.",
      "You value stability, loyalty, and taking care of the people who matter to you. You may not always express your care dramatically, but you show it through consistency—being there, remembering, helping, and keeping your word.",
      "You are someone people can lean on."
    ],
    strength: "You create a sense of security for others.",
    challenge: "You may put other people's needs ahead of your own.",
    atYourBest: "At your best, you are the person others know they can count on."
  },
  Owl: {
    tagline: "The Independent Thinker",
    paragraphs: [
      "You don't automatically accept something simply because everyone else believes it. You prefer to observe, understand, and form your own conclusions.",
      "You are comfortable thinking for yourself.",
      "You often enjoy quiet moments where you can think without interruption. Your independence gives you the freedom to explore ideas from your own perspective, while your insight helps you notice patterns beneath the obvious."
    ],
    strength: "You trust your own perspective.",
    challenge: "You may become too detached or spend too much time inside your own head.",
    atYourBest: "At your best, you see clearly when others are distracted by the noise."
  },
  Panda: {
    tagline: "The Gentle Companion",
    paragraphs: [
      "You appreciate life's simple comforts: good company, familiar places, genuine conversations, and moments where you can simply be yourself.",
      "You have a naturally warm and approachable personality. You don't need constant excitement to enjoy life—you understand the value of feeling comfortable, safe, and connected.",
      "People may find you easy to be around because you bring a sense of calm rather than unnecessary pressure. You care about maintaining peaceful relationships and creating an environment where everyone can feel at ease."
    ],
    strength: "You make life feel a little more comfortable.",
    challenge: "You may sometimes choose comfort when growth requires stepping outside it.",
    atYourBest: "At your best, you show that a meaningful life doesn't have to be complicated."
  },
  Horse: {
    tagline: "The Free Spirit",
    paragraphs: [
      "You are naturally drawn toward new experiences and challenges, especially when they give you a sense of movement and possibility.",
      "You value freedom.",
      "You would rather learn by doing than spend forever planning.You want room to explore, make your own choices, and experience life on your own terms. Too many rules, routines, or restrictions can make you feel like you're losing a part of yourself."
    ],
    strength: "You have the courage to follow your own path.",
    challenge: "Too much freedom without direction can leave you scattered.",
    atYourBest: "At your best, you turn freedom into adventure."
  },
  Penguin: {
    tagline: "The Loyal Heart",
    paragraphs: [
      "You may not give your trust to everyone but when you do, you mean it.",
      "You value emotional connection, loyalty, and relationships that feel genuine and lasting. You are often more comfortable with a small circle of people you truly trust than a large network of superficial connections.",
      "You remember meaningful moments, and the people you care about tend to stay in your heart for a long time. You also appreciate stability and want relationships where you can feel secure enough to be completely yourself."
    ],
    strength: "Your loyalty runs deep.",
    challenge: "You may hold onto people, memories, or emotions longer than you should.",
    atYourBest: "At your best, you show people what it means to truly stay."
  },
  Duck: {
    tagline: "The Playful Expressive",
    paragraphs: [
      "You bring personality wherever you go.",
      "You enjoy expressing yourself, making people laugh, sharing experiences, and keeping things interesting. You may have a playful side that comes naturally, and you aren't afraid to let people see your personality.",
      "You enjoy variety and can become energized by new people, ideas, places, and experiences. Routine can be useful—but too much of it can make life feel predictable. Your expressiveness can make you memorable."
    ],
    strength: "You bring energy and personality into everyday moments.",
    challenge: "You may become restless when life feels too predictable.",
    atYourBest: "At your best, you remind people that life is meant to be experienced."
  },
  Wolf: {
    tagline: "The Intuitive Individualist",
    paragraphs: [
      "You walk your own path, but that doesn't mean you don't care deeply.",
      "You value independence and need space to think, feel, and make your own decisions. At the same time, you have a strong emotional world and can form deep connections with the people you genuinely trust.",
      "You may appear reserved at first, but there is often much more beneath the surface than people realize. You are drawn to authenticity and would rather have a few meaningful relationships than constantly surround yourself with people who don't truly understand you."
    ],
    strength: "You combine independence with emotional depth.",
    challenge: "You may isolate yourself when you feel misunderstood.",
    atYourBest: "At your best, you know how to stand alone without losing your connection to others."
  }
};

// ==========================================================================
// 2. UPDATED FINISH QUIZ FUNCTION (WITH 4-SECOND BUFFER)
// ==========================================================================
function finishQuiz() {
  document.getElementById("progress-header").style.display = "none";
  document.getElementById("quiz-screen").style.display = "none";

  const loadingScreen = document.getElementById("loading-screen");
  const bufferFill = document.getElementById("buffer-progress-fill");
  const bufferText = document.getElementById("buffer-percent-text");

  loadingScreen.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });

  bufferFill.style.width = "0%";
  bufferText.innerText = "0%";

  // Calculate scores
  const result = calculateSoulAnimal(userAnswers);

  // 4-Second Buffing Timer
  const totalDuration = 4000;
  const updateInterval = 30;
  let elapsedTime = 0;

  const timer = setInterval(() => {
    elapsedTime += updateInterval;
    const progressPercent = Math.min(Math.round((elapsedTime / totalDuration) * 100), 100);

    bufferFill.style.width = `${progressPercent}%`;
    bufferText.innerText = `${progressPercent}%`;

    if (elapsedTime >= totalDuration) {
      clearInterval(timer);

      // Hide loading screen & display step 4 results
      loadingScreen.style.display = "none";
      document.getElementById("results-screen").style.display = "block";

      // Populate full soul animal descriptions
      renderResultsScreen(result);

      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, updateInterval);
}

// ==========================================================================
// 3. RESULTS RENDERING HELPER FUNCTION
// ==========================================================================
function renderResultsScreen(result) {
  // 1. Badge Type
  document.getElementById("result-type-badge").innerText = result.resultType;

  // 2. Render Dominant Main Animal (~80% Focus)
  const mainData = SOUL_ANIMAL_DESCRIPTIONS[result.main];
  const mainCardContainer = document.getElementById("main-animal-card");

  mainCardContainer.innerHTML = `
    <div class="main-card-header">
      <div class="main-card-subtitle">Primary Soul Animal</div>
      <h2 class="main-card-title">You are the ${result.main}</h2>
      <div class="main-card-tagline">${mainData.tagline}</div>
    </div>
    <div class="main-card-body">
      ${mainData.paragraphs.map(p => `<p>${p}</p>`).join("")}
      
      <div class="strength-challenge-grid">
        <div class="highlight-box strength-box">
          <span class="highlight-title">Your Strength</span>
          ${mainData.strength}
        </div>
        <div class="highlight-box challenge-box">
          <span class="highlight-title">Your Challenge</span>
          ${mainData.challenge}
        </div>
      </div>

      <p class="at-your-best">${mainData.atYourBest}</p>
    </div>
  `;

  // 3. Render Secondary Animal
  const secData = SOUL_ANIMAL_DESCRIPTIONS[result.secondary];
  document.getElementById("secondary-animal-card").innerHTML = `
    <div class="secondary-card-subtitle">Secondary Soul Animal</div>
    <div class="secondary-card-title">${result.secondary}</div>
    <div class="secondary-card-tagline">${secData.tagline}</div>
    <div class="secondary-card-body">
      <p>${secData.paragraphs[0]}</p>
      <div class="secondary-mini-highlight strength-box">
        <strong>Strength:</strong> ${secData.strength}
      </div>
      <div class="secondary-mini-highlight challenge-box">
        <strong>Challenge:</strong> ${secData.challenge}
      </div>
    </div>
  `;

  // 4. Render Third Animal
  const thirdData = SOUL_ANIMAL_DESCRIPTIONS[result.third];
  document.getElementById("third-animal-card").innerHTML = `
    <div class="secondary-card-subtitle">Third Archetype</div>
    <div class="secondary-card-title">${result.third}</div>
    <div class="secondary-card-tagline">${thirdData.tagline}</div>
    <div class="secondary-card-body">
      <p>${thirdData.paragraphs[0]}</p>
      <div class="secondary-mini-highlight strength-box">
        <strong>Strength:</strong> ${thirdData.strength}
      </div>
      <div class="secondary-mini-highlight challenge-box">
        <strong>Challenge:</strong> ${thirdData.challenge}
      </div>
    </div>
  `;

  // 5. Product Recommendation & WhatsApp Link
  document.getElementById("recommended-item").innerText = `${result.recommendedProduct} Pendant`;
  
  const shareText = `I completed the assessment and my Soul Animal is the ${result.main} (${mainData.tagline})!`;
  document.getElementById("whatsapp-link").href = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
}

// ... [Your existing calculateSoulAnimal function below] ...

// Deterministic 10-Dimension Engine (Corrected Reverse Scoring Integration)
function calculateSoulAnimal(answers) {
  const D = {};

  for (const [dim, qIndices] of Object.entries(SCRAMBLED_DIMENSIONS)) {
    const sum = qIndices.reduce((acc, qId) => {
      const rawRating = answers[qId] || 3;
      return acc + getEffectiveScore(qId, rawRating);
    }, 0);
    D[dim] = sum / qIndices.length;
  }

  // Mean profile baseline across all 10 dimensions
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
    resultType = "Balanced Type";
  } else if (d12 >= 0.25) {
    resultType = "Clear Main Type";
  } else if (d12 >= 0.10) {
    resultType = "Main Type + Secondary Type";
  } else {
    resultType = "Mixed Type";
  }

  if (d13 < 0.15) {
    resultType += " / Top Three Are Very Close";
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