/**
 * Soul Animal Controller Engine
 */

const questions = [
  { id: 1, text: "I prefer to figure things out on my own before asking for help." },
  { id: 2, text: "Compared with being alone, I prefer to interact with others." },
  { id: 3, text: "When I go somewhere new, I like to explore around." },
  { id: 4, text: "The emotions of people around me can easily affect my mood." },
  { id: 5, text: "Emotional moments in movies, music, or stories can stay with me for a long time." },
  { id: 6, text: "When something happens, I will look for the reason behind it before accepting the result." },
  { id: 7, text: "I naturally want to get things done as soon as possible." },
  { id: 8, text: "I like life to be regular and generally predictable." },
  { id: 9, text: "I enjoy expressing what makes me different from others." },
  { id: 10, text: "I often notice when others are struggling and need support." },
  { id: 11, text: "When facing an important choice, I prefer to make the decision myself." },
  { id: 12, text: "In crowded settings, I usually naturally join in." },
  { id: 13, text: "Even if life is very stable, I still want to try new things." },
  { id: 14, text: "I usually notice changes in the emotions of people around me very quickly." },
  { id: 15, text: "Even after an experience is over, I sometimes continue to think about how it made me feel." },
  { id: 16, text: "I often notice small details that others easily overlook." },
  { id: 17, text: "When I get stuck on a problem, I usually try something different rather than wait." },
  { id: 18, text: "I value stability more than excitement or new experiences." },
  { id: 19, text: "I feel uncomfortable when I cannot express what I really think." },
  { id: 20, text: "I naturally step forward when someone needs help or protection." },
  { id: 21, text: "I can plan my time well on my own." },
  { id: 22, text: "With people I don't know, I can usually speak up and interact easily." },
  { id: 23, text: "When facing something I've never tried before, I usually feel excited." },
  { id: 24, text: "Subtle elements in my physical environment, like lighting and background noise can easily affect me." },
  { id: 25, text: "Deep emotional connections between people are very important to me." },
  { id: 26, text: "I really enjoy thinking about complex, abstract, or deep questions." },
  { id: 27, text: "If I really want something, I actively go after it." },
  { id: 28, text: "I prefer to stick with my decisions rather than keep changing my mind." },
  { id: 29, text: "I don't feel the need to blend in with others." },
  { id: 30, text: "I am willing to take care of others." },
  { id: 31, text: "I prefer having guidance when making important decisions." },
  { id: 32, text: "Spending a lot of time with people leaves me feeling drained." },
  { id: 33, text: "I prefer to stay with what feels familiar rather than explore new options." },
  { id: 34, text: "I sometimes have trouble noticing what others are trying to show or say." },
  { id: 35, text: "I don't usually spend much time thinking about my feelings." },
  { id: 36, text: "I don't care why things work; I only care about the result." },
  { id: 37, text: "I often procrastinate when I need to start something." },
  { id: 38, text: "I get bored easily with the same routine." },
  { id: 39, text: "I often hide my true opinions to avoid standing out." },
  { id: 40, text: "I usually focus on my own needs first." }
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
  const container = document.getElementById('questions-container');
  if (!container) return;
  
  container.innerHTML = '';

  questionsForPage.forEach((q) => {
    const currentAnswer = userAnswers[q.id];

    const card = document.createElement('div');
    card.id = `q-card-${q.id}`;
    card.className = 'question-item bg-[#ffffff] border border-borderClr rounded-xl p-6 mb-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.03)]';

    card.innerHTML = `
      <div class="question-header text-xs font-bold text-primary uppercase tracking-wider mb-2 text-center">
        Question ${q.id} of 40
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
                  ? 'border-primary bg-primary text-white text-lg shadow-selected scale-105' 
                  : 'border-[#a0aec0] bg-white text-primary text-base hover:border-primary hover:bg-[#f1f8e9] hover:-translate-y-0.5'
              } font-bold inline-flex items-center justify-center cursor-pointer transition-all duration-200 touch-manipulation"
              onclick="selectOption(${q.id},${value})">
              ${value}
            </button>
          `;
        }).join('')}
      </div>
    `;

    container.appendChild(card);
  });
}

function renderPage(shouldScroll = true) {
  const startIdx = currentPage * pageSize;
  const endIdx = Math.min(startIdx + pageSize, questions.length);
  const pageQuestions = questions.slice(startIdx, endIdx);

  document.getElementById("page-indicator").innerText = `Page ${currentPage + 1} of ${totalPages}`;
 
  const answeredCount = Object.keys(userAnswers).length;
  const percent = Math.round((answeredCount / questions.length) * 100);
  document.getElementById("progress-percent").innerText = `${percent}% Completed`;
  document.getElementById("progress-fill").style.width = `${percent}%`;

  renderQuestions(pageQuestions);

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
      "You tend to appreciate things that feel dependable and lasting. Once you commit yourself to someone or something, you don't give up easily. Your calm presence helps others feel more secure when things are unpredictable.",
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
      "You would rather learn by doing than spend forever planning. You want room to explore, make your own choices, and experience life on your own terms. Too many rules, routines, or restrictions can make you feel like you're losing a part of yourself."
    ],
    strength: "You have the courage to follow your own path.",
    challenge: "Too much freedom without direction can leave you scattered.",
    atYourBest: "At your best, you turn freedom into adventure."
  },
  Penguin: {
    tagline: "The Loyal Heart",
    paragraphs: [
      "You value emotional connection, loyalty, and relationships that feel genuine and lasting. You are often more comfortable with a small circle of people you truly trust than a large network of superficial connections.",
      "You may not give your trust to everyone but when you do, you mean it.",
      "You remember meaningful moments, and the people you care about tend to stay in your heart for a long time. You also appreciate stability and want relationships where you can feel secure enough to be completely yourself."
    ],
    strength: "Your loyalty runs deep.",
    challenge: "You may hold onto people, memories, or emotions longer than you should.",
    atYourBest: "At your best, you show people what it means to truly stay."
  },
  Duck: {
    tagline: "The Playful Expressive",
    paragraphs: [
      "You enjoy expressing yourself, making people laugh, sharing experiences, and keeping things interesting. You may have a playful side that comes naturally, and you aren't afraid to let people see your personality.",
      "You bring personality wherever you go.",
      "You enjoy variety and can become energized by new people, ideas, places, and experiences. Routine can be useful—but too much of it can make life feel predictable. Your expressiveness can make you memorable."
    ],
    strength: "You bring energy and personality into everyday moments.",
    challenge: "You may become restless when life feels too predictable.",
    atYourBest: "At your best, you remind people that life is meant to be experienced."
  },
  Wolf: {
    tagline: "The Intuitive Individualist",
    paragraphs: [
      "You value independence and need space to think, feel, and make your own decisions. At the same time, you have a strong emotional world and can form deep connections with the people you genuinely trust.",
      "You walk your own path, but that doesn't mean you don't care deeply.",
      "You may appear reserved at first, but there is often much more beneath the surface than people realize. You are drawn to authenticity and would rather have a few meaningful relationships than constantly surround yourself with people who don't truly understand you."
    ],
    strength: "You combine independence with emotional depth.",
    challenge: "You may isolate yourself when you feel misunderstood.",
    atYourBest: "At your best, you know how to stand alone without losing your connection to others."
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

// Step 2: Called when clicking "Get My Results" on completion screen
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

  const totalDuration = 3500; // Adjusted for a smoother load time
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
  const mainData = SOUL_ANIMAL_DESCRIPTIONS[result.main];
  const mainCardContainer = document.getElementById("main-animal-card");

  mainCardContainer.className = "bg-[#f8fbf9] border-2 border-primary rounded-2xl p-4 sm:p-8 mb-8 text-left shadow-[0_0_20px_rgba(27,67,50,0.25)]";

  mainCardContainer.innerHTML = `
    <div class="mb-6">
      <div class="text-xs sm:text-sm font-extrabold text-primary uppercase tracking-widest mb-1">Primary Soul Animal</div>
      <h2 class="text-3xl sm:text-4xl font-black text-[#1b4332] mb-1">You are the ${result.main}</h2>
      <div class="text-base sm:text-lg font-bold text-tealAccent">${mainData.tagline}</div>
    </div>
    <div class="space-y-4 text-textMain text-base leading-relaxed">
      ${mainData.paragraphs.map(p => `<p>${p}</p>`).join("")}
      
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        <div class="bg-primary-light border-l-4 border-primary p-4 rounded-r-lg">
          <span class="block text-xs font-bold text-primary uppercase tracking-wider mb-1">Your Strength</span>
          <p class="text-sm font-semibold text-textMain">${mainData.strength}</p>
        </div>
        <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-r-lg">
          <span class="block text-xs font-bold text-orange-600 uppercase tracking-wider mb-1">Your Challenge</span>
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
    <div class="text-xs sm:text-sm font-extrabold text-primary uppercase tracking-wider mb-1">Supporting Soul Animal</div>
    <div class="text-3xl sm:text-3xl font-black text-[#1b4332] mb-1">${result.secondary}</div>
    <div class="text-base font-bold text-tealAccent mb-4">${secData.tagline}</div>
    <div class="space-y-3 text-base text-textMain">
      <p class="leading-relaxed">${secData.paragraphs[0]}</p>
      <div class="bg-primary-light p-3.5 rounded-lg border border-primary/20">
        <strong class="text-primary text-base">Strength:</strong> <span class="text-base">${secData.strength}</span>
      </div>
      <div class="bg-orange-50 p-3.5 rounded-lg border border-orange-200">
        <strong class="text-orange-600 text-base">Challenge:</strong> <span class="text-base">${secData.challenge}</span>
      </div>
    </div>
  `;

  const thirdData = SOUL_ANIMAL_DESCRIPTIONS[result.third];
  const thirdCardContainer = document.getElementById("third-animal-card");
  thirdCardContainer.className = "bg-[#f8fbf9] border-2 border-[#2a9d8f] rounded-xl p-4 sm:p-6 mb-6 text-left shadow-[0_0_12px_rgba(42,157,143,0.18)]"; 
  thirdCardContainer.innerHTML = `
    <div class="text-xs sm:text-sm font-extrabold text-primary uppercase tracking-wider mb-1">Hidden Soul Animal</div>
    <div class="text-3xl sm:text-3xl font-black text-[#1b4332] mb-1">${result.third}</div>
    <div class="text-base font-bold text-tealAccent mb-4">${thirdData.tagline}</div>
    <div class="space-y-3 text-base text-textMain">
      <p class="leading-relaxed">${thirdData.paragraphs[0]}</p>
      <div class="bg-primary-light p-3.5 rounded-lg border border-primary/20">
        <strong class="text-primary text-base">Strength:</strong> <span class="text-base">${thirdData.strength}</span>
      </div>
      <div class="bg-orange-50 p-3.5 rounded-lg border border-orange-200">
        <strong class="text-orange-600 text-base">Challenge:</strong> <span class="text-base">${thirdData.challenge}</span>
      </div>
    </div>
  `;

// Dynamic updates for pendant images, titles, and WhatsApp link
  const mainAnimal = result.main;
  const mainAnimalLower = mainAnimal.toLowerCase();

  const title1 = document.getElementById("pendant-title-1");
  const title2 = document.getElementById("pendant-title-2");
  const title3 = document.getElementById("pendant-title-3");

  if (title1) title1.innerText = `The 925 Silver ${mainAnimal} Pendant`;
  if (title2) title2.innerText = `Crafted Details of the ${mainAnimal} Pendant`;
  if (title3) title3.innerText = `Wear Your ${mainAnimal} Spirit`;

  const img1 = document.getElementById("pendant-img-1");
  const img2 = document.getElementById("pendant-img-2");
  const img3 = document.getElementById("pendant-img-3");

  if (img1) img1.src = `images/pendants/${mainAnimalLower}-1.jpg`;
  if (img2) img2.src = `images/pendants/${mainAnimalLower}-2.jpg`;
  if (img3) img3.src = `images/pendants/${mainAnimalLower}-3.jpg`;

 const whatsappBtn = document.getElementById("whatsapp-link");
  if (whatsappBtn) {
    const shareText = `Hi! I'm interested in the 925 Sterling Silver ${result.main} Pendant, as well as the pendants for my other two Soul Animals, ${result.secondary} and ${result.third}. Could you share more details?`;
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