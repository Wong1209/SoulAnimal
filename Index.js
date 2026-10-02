/**
 * Soul Animal Algorithm v1.2 & Assessment Controller
 * Configured with 10 Interleaved Dimensions & 40 Questions
 * NUR Questions placed at #10, #20, #30, #40
 */

const questions = [
  // Block 1 (Questions 1–10)
  { id: 1, text: "I prefer to decide for myself how things should be arranged." },
  { id: 2, text: "Compared with being alone, I prefer to interact with others." },
  { id: 3, text: "When I arrive at an unfamiliar place, I really want to explore the surroundings." },
  { id: 4, text: "The emotions of people around me easily influence how I feel." },
  { id: 5, text: "Movies, music, or stories sometimes stir up very deep emotions in me." },
  { id: 6, text: "When something happens, I will look for the reason behind it before accepting the result." },
  { id: 7, text: "When something needs to be handled, I usually take action as soon as possible." },
  { id: 8, text: "I like life to be regular and generally predictable." },
  { id: 9, text: "Even if others have different views, I want to live in my own way." },
  { id: 10, text: "I usually take the initiative to care for or protect others." },

  // Block 2 (Questions 11–20)
  { id: 11, text: "When facing an important choice, I prefer to make the decision myself." },
  { id: 12, text: "In crowded settings, I usually naturally join in." },
  { id: 13, text: "Even if life is very stable, I still want to try new things." },
  { id: 14, text: "I usually notice changes in the emotions of people around me very quickly." },
  { id: 15, text: "I tend to remember experiences based on how they made me feel." },
  { id: 16, text: "I often notice small details that others easily overlook." },
  { id: 17, text: "When I encounter a problem, I actively look for ways to solve it." },
  { id: 18, text: "Compared with freshness and excitement, I value long-term stability more." },
  { id: 19, text: "I use my personal style, clothing, or belongings as a way to clearly express my unique taste." },
  { id: 20, text: "When I see someone having difficulties, I usually want to help." },

  // Block 3 (Questions 21–30)
  { id: 21, text: "When encountering difficulties, I prefer to troubleshoot and solve them on my own first, without any help from others." },
  { id: 22, text: "With people I don't know, I can usually speak up and interact easily." },
  { id: 23, text: "When facing something I've never tried before, I usually feel excited." },
  { id: 24, text: "Subtle elements in my physical environment, like lighting, background noise, or textures, can easily affect me." },
  { id: 25, text: "Deep emotional connections between people are very important to me." },
  { id: 26, text: "I really enjoy thinking about complex, abstract, or deep questions." },
  { id: 27, text: "If I really want something, I actively go after it." },
  { id: 28, text: "Once I make a decision, I tend to follow through rather than constantly changing my mind." },
  { id: 29, text: "I don't feel the need to blend in with others." },
  { id: 30, text: "I am willing to take responsibility for caring for others." },

  // Block 4 (Questions 31–40)
  { id: 31, text: "Even without others involved, I can organize my time well." },
  { id: 32, text: "For many things, I find experiencing them with others more interesting." },
  { id: 33, text: "I continuously seek out new hobbies, topics, or foods to gain new experiences." },
  { id: 34, text: "Tense or emotional situations tend to linger with me long after they are over." },
  { id: 35, text: "I feel emotions deeply and tend to reflect on what they mean to me." },
  { id: 36, text: "I naturally look for patterns and connections between seemingly unrelated events." },
  { id: 37, text: "Even when facing roadblocks, I maintain a steady pace to press forward." },
  { id: 38, text: "I feel most comfortable when my day-to-day responsibilities follow a consistent structure." },
  { id: 39, text: "In discussions, I feel comfortable openly sharing my unique viewpoints." },
  { id: 40, text: "I usually pay attention to the needs of others and am willing to provide support." },

  // Block 5 (Reverse Scored Items: Questions 41–50)
  { id: 41, text: "I feel uneasy when I have to make an important decision without any guidance." },
  { id: 42, text: "Spending a lot of time with people leaves me feeling drained." },
  { id: 43, text: "I feel uncomfortable when things are unpredictable." },
  { id: 44, text: "I often miss subtle social cues that others pick up on." },
  { id: 45, text: "I prefer to keep my emotional life private and unexamined." },
  { id: 46, text: "I prefer practical answers over exploring deeper meanings." },
  { id: 47, text: "I often procrastinate when I need to start something." },
  { id: 48, text: "I get bored easily with the same routine." },
  { id: 49, text: "I often hide my true opinions to avoid standing out." },
  { id: 50, text: "I find it hard to prioritize others' needs over my own." }
];

// Scrambled Mapping for 10 Interleaved Dimensions (4 Direct + 1 Reverse each)
const SCRAMBLED_DIMENSIONS = {
  IND: [1, 11, 21, 31, 41],
  SOC: [2, 12, 22, 32, 42],
  EXP: [3, 13, 23, 33, 43],
  SEN: [4, 14, 24, 34, 44],
  EMO: [5, 15, 25, 35, 45],
  INS: [6, 16, 26, 36, 46],
  ACT: [7, 17, 27, 37, 47],
  STA: [8, 18, 28, 38, 48],
  SLF: [9, 19, 29, 39, 49],
  NUR: [10, 20, 30, 40, 50]
};

// Set of Questions that require reverse scoring calculation
const REVERSE_SCORED_IDS = new Set([41, 42, 43, 44, 45, 46, 47, 48, 49, 50]);

// Helper Function: Calculates effective score for any question ID
function getEffectiveScore(questionId, userRating) {
  // Converts 1 -> 5, 2 -> 4, 3 -> 3, 4 -> 2, 5 -> 1 for reverse items
  if (REVERSE_SCORED_IDS.has(questionId)) {
    return 6 - userRating;
  }
  return userRating;
}

// Function to calculate final dimension totals
function calculateDimensionScores(userAnswers) {
  const scores = {};

  for (const [dim, questionIds] of Object.entries(SCRAMBLED_DIMENSIONS)) {
    scores[dim] = questionIds.reduce((sum, qId) => {
      const rawRating = userAnswers[qId] || 3; // default neutral if unselected
      return sum + getEffectiveScore(qId, rawRating);
    }, 0);
  }

  return scores;
}

// Animals Core Matrix (Updated Dimension Weights)
const ANIMALS = [
  { name: "Dolphin",  core: [["SOC", 1.2], ["NUR", 1.0], ["EMO", 0.8]] },
  { name: "Whale",    core: [["EMO", 1.2], ["INS", 1.0], ["STA", 0.8]] },
  { name: "Fox",      core: [["INS", 1.2], ["EXP", 1.0], ["IND", 0.8]] },
  { name: "Lion",     core: [["ACT", 1.2], ["SLF", 1.0], ["SOC", 0.8]] },
  { name: "Deer",     core: [["SEN", 1.2], ["EMO", 1.0], ["NUR", 0.8]] },
  { name: "Elephant", core: [["STA", 1.2], ["NUR", 1.0], ["SEN", 0.8]] },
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
const totalPages = Math.ceil(questions.length / pageSize); // 10 Pages
const userAnswers = {};

function selectGender(gender) {
  selectedGender = gender;
  
  // 1. Force hide Step 1 (overriding any CSS !important rule)
  const landing = document.getElementById("landing-screen");
  if (landing) {
    landing.style.setProperty("display", "none", "important");
  }

  // 2. Force show Step 2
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

 // Render 5 Questions for current page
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

  // In-place selection highlight without jumping or re-scrolling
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

function finishQuiz() {
  document.getElementById("progress-header").style.display = "none";
  document.getElementById("quiz-screen").style.display = "none";
  document.getElementById("results-screen").style.display = "block";

  const result = calculateSoulAnimal(userAnswers);

  document.getElementById("result-type-badge").innerText = result.resultType;
  document.getElementById("main-animal-title").innerText = `Your Soul Animal is the ${result.main}`;
  document.getElementById("secondary-text").innerText = `Secondary archetypes: ${result.secondary} and ${result.third}`;
  document.getElementById("recommended-item").innerText = `${result.recommendedProduct} Pendant`;
  document.getElementById("whatsapp-link").href = `https://wa.me/?text=${encodeURIComponent('I took the assessment and my Soul Animal is the ' + result.main + '! Recommended product: ' + result.recommendedProduct + ' Pendant')}`;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Deterministic 10-Dimension Engine
function calculateSoulAnimal(answers) {
  const D = {};
  for (const [dim, qIndices] of Object.entries(SCRAMBLED_DIMENSIONS)) {
    const sum = qIndices.reduce((acc, q) => acc + answers[q], 0);
    D[dim] = sum / qIndices.length;
  }

  // Mean profile baseline (10 dimensions)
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