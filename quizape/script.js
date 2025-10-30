const quizData = [
  {
    question: "Quelle est la capitale de l'Allemagne ?",
    choices: ["Berlin", "Munich", "Francfort"],
    answer: "Berlin"
  },
  {
    question: "Quel est le plus grand océan du monde ?",
    choices: ["Atlantique", "Arctique", "Pacifique"],
    answer: "Pacifique"
  },
  {
    question: "Qui a peint la Joconde ?",
    choices: ["Van Gogh", "Léonard de Vinci", "Picasso"],
    answer: "Léonard de Vinci"
  },
  {
    question: "Quelle est la capitale du Canada ?",
    choices: ["Toronto", "Ottawa", "Montréal"],
    answer: "Ottawa"
  },
  {
    question: "En quelle année a eu lieu la Révolution française ?",
    choices: ["1789", "1776", "1815"],
    answer: "1789"
  },
  {
    question: "Quel est l'élément chimique représenté par la lettre O ?",
    choices: ["Or", "Oxygène", "Osmium"],
    answer: "Oxygène"
  },
  {
    question: "Combien de continents existe-t-il généralement reconnus ?",
    choices: ["5", "6", "7"],
    answer: "7"
  },
  {
    question: "Quel est le plus grand désert du monde ?",
    choices: ["Sahara", "Antarctique", "Désert d'Arabie"],
    answer: "Antarctique"
  },
  {
    question: "Qui a écrit Les Misérables ?",
    choices: ["Victor Hugo", "Émile Zola", "Honoré de Balzac"],
    answer: "Victor Hugo"
  },
  {
    question: "Quelle planète est surnommée la planète rouge ?",
    choices: ["Mars", "Vénus", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "Quelle langue a le plus de locuteurs natifs ?",
    choices: ["Anglais", "Mandarin", "Espagnol"],
    answer: "Mandarin"
  },
  {
    question: "Quel est le symbole monétaire du Japon ?",
    choices: ["¥", "₩", "$"],
    answer: "¥"
  },
  {
    question: "Quelle est approximativement la vitesse de la lumière (km/s) ?",
    choices: ["300 000", "30 000", "3 000"],
    answer: "300 000"
  },
  {
    question: "Qui a peint le plafond de la chapelle Sixtine ?",
    choices: ["Michel-Ange", "Raphaël", "Donatello"],
    answer: "Michel-Ange"
  },
  {
    question: "Quel est le plus long fleuve du monde ?",
    choices: ["Nil", "Amazone", "Yangtsé"],
    answer: "Amazone"
  },
  {
    question: "Quelle est la capitale de l'Australie ?",
    choices: ["Sydney", "Melbourne", "Canberra"],
    answer: "Canberra"
  },
  {
    question: "Qui a développé la théorie de la relativité ?",
    choices: ["Isaac Newton", "Albert Einstein", "Galilée"],
    answer: "Albert Einstein"
  },
  {
    question: "Combien de côtés a un hexagone ?",
    choices: ["6", "8", "5"],
    answer: "6"
  },
  {
    question: "Quel océan borde principalement l'Inde ?",
    choices: ["Océan Indien", "Océan Pacifique", "Océan Atlantique"],
    answer: "Océan Indien"
  },
  {
    question: "Quelle est la plus petite planète du système solaire ?",
    choices: ["Mercure", "Mars", "Pluton"],
    answer: "Mercure"
  },
  {
    question: "Quelle est la langue officielle du Brésil ?",
    choices: ["Espagnol", "Portugais", "Français"],
    answer: "Portugais"
  },
  {
    question: "Quelle ville est surnommée la Ville Lumière ?",
    choices: ["Rome", "Paris", "Londres"],
    answer: "Paris"
  },
  {
    question: "Quel est le plus haut sommet du monde ?",
    choices: ["K2", "Mont Everest", "Kilimandjaro"],
    answer: "Mont Everest"
  }
];

// Shuffled working copy
let questions = [];

function shuffleInPlace(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const resultsContainer = document.getElementById("results-container");
const finalScoreEl = document.getElementById("final-score");
const reviewEl = document.getElementById("answer-review");
const restartBtn = document.getElementById("restart-btn");
const reviewBtn = document.getElementById("review-btn");
const shareBtn = document.getElementById("share-btn");
const replayBtn = document.getElementById("replay-btn");
const badgeEl = document.getElementById("badge");
const counterEl = document.getElementById("counter");
const progressFillEl = document.getElementById("progress-fill");
const bestScoreEl = document.getElementById("best-score");
const themeToggleBtn = document.getElementById("theme-toggle");
const homeContainer = document.getElementById("home-container");
const startBtn = document.getElementById("start-btn");
const optShuffleQuestions = document.getElementById("opt-shuffle-questions");
const optShuffleAnswers = document.getElementById("opt-shuffle-answers");
const optTimer = document.getElementById("opt-timer");
const optFile = document.getElementById("opt-file");

let enableShuffleQuestions = true;
let enableShuffleAnswers = true;
let perQuestionTimerSec = 0;
let countdownInterval = null;
const timerBar = document.getElementById("timer-bar");
const timerFill = document.getElementById("timer-fill");
let importedData = null;

// Configuration persistence
function saveConfig() {
  try {
    const config = {
      shuffleQuestions: enableShuffleQuestions,
      shuffleAnswers: enableShuffleAnswers,
      timerSec: perQuestionTimerSec,
      importedData: importedData
    };
    localStorage.setItem("quizConfig", JSON.stringify(config));
  } catch (e) {}
}

function loadConfig() {
  try {
    const saved = localStorage.getItem("quizConfig");
    if (saved) {
      const config = JSON.parse(saved);
      enableShuffleQuestions = config.shuffleQuestions !== false;
      enableShuffleAnswers = config.shuffleAnswers !== false;
      perQuestionTimerSec = Number(config.timerSec) || 0;
      importedData = config.importedData || null;
    }
  } catch (e) {}
}

function updateProgress() {
  const total = questions.length || quizData.length;
  const current = Math.min(currentQuestion + 1, total);
  if (counterEl) counterEl.textContent = `Question ${current} / ${total}`;
  const percent = ((currentQuestion) / total) * 100;
  if (progressFillEl) progressFillEl.style.width = `${percent}%`;
}

function loadQuestion() {
  const q = (questions.length ? questions : quizData)[currentQuestion];
  questionEl.textContent = `Q${currentQuestion + 1}. ${q.question}`;
  choicesEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");
  updateProgress();
  const shuffledChoices = enableShuffleAnswers ? shuffleInPlace([...q.choices]) : [...q.choices];
  const labels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  shuffledChoices.forEach((choice, idx) => {
    const btn = document.createElement("button");
    const label = labels[idx] || String(idx + 1);
    btn.textContent = `${label}. ${choice}`;
    btn.dataset.choice = choice;
    btn.onclick = () => handleAnswer(choice, btn);
    btn.setAttribute("aria-label", `Choix ${label}: ${choice}`);
    choicesEl.appendChild(btn);
  });
  // focus first choice for accessibility
  const firstBtn = choicesEl.querySelector("button");
  if (firstBtn) firstBtn.focus();

  // start per-question timer if enabled
  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }
  if (perQuestionTimerSec > 0) {
    let remains = perQuestionTimerSec;
    feedbackEl.style.color = "#576574";
    feedbackEl.textContent = `Temps restant: ${remains}s`;
    if (timerBar) timerBar.classList.remove("hidden");
    if (timerFill) timerFill.style.width = "100%";
    countdownInterval = setInterval(() => {
      remains -= 1;
      if (remains <= 0) {
        clearInterval(countdownInterval);
        countdownInterval = null;
        // Auto-valider sans réponse: révéler la bonne
        handleAnswer("", document.createElement("div"));
      } else {
        feedbackEl.textContent = `Temps restant: ${remains}s`;
      }
      if (timerFill && perQuestionTimerSec > 0) {
        const pct = Math.max(0, Math.round((remains / perQuestionTimerSec) * 100));
        timerFill.style.width = pct + "%";
      }
    }, 1000);
  }
}

function handleAnswer(selected, btn) {
  const correct = (questions.length ? questions : quizData)[currentQuestion].answer;
  const buttons = choicesEl.querySelectorAll("button");

  buttons.forEach(b => {
    b.disabled = true;
    const value = b.dataset.choice || b.textContent;
    if (value === correct) b.classList.add("correct");
    if (value === selected && selected !== correct) {
      b.classList.add("wrong");
    }
  });

  if (selected === correct) {
    feedbackEl.textContent = "Bonne réponse ✅";
    feedbackEl.style.color = "#2ecc71";
    score++;
  } else {
    feedbackEl.textContent = `Mauvaise réponse ❌. La bonne réponse est : ${correct}`;
    feedbackEl.style.color = "#e74c3c";
  }

  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }
  if (timerBar) timerBar.classList.add("hidden");

  userAnswers.push({
    question: (questions.length ? questions : quizData)[currentQuestion].question,
    userAnswer: selected,
    correctAnswer: correct
  });

  nextBtn.classList.remove("hidden");
  // After answer, fill to current answered count
  updateProgress();
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < (questions.length || quizData.length)) {
    loadQuestion();
  } else {
    showResults();
  }
};

function showResults() {
  document.getElementById("quiz-container").classList.add("hidden");
  resultsContainer.classList.remove("hidden");

  const total = questions.length || quizData.length;
  finalScoreEl.textContent = `Score final : ${score} / ${total}`;
  if (badgeEl) {
    const pct = (score / total) * 100;
    let label = "";
    if (pct >= 90) label = "🏆 Expert";
    else if (pct >= 60) label = "🎯 Intermédiaire";
    else label = "📘 Débutant";
    badgeEl.textContent = label;
  }
  // update best score
  try {
    const best = Number(localStorage.getItem("bestScore") || 0);
    if (score > best) {
      localStorage.setItem("bestScore", String(score));
    }
    if (bestScoreEl) {
      const val = Number(localStorage.getItem("bestScore") || score);
      bestScoreEl.textContent = `Meilleur: ${val}`;
    }
  } catch (e) {}

  reviewEl.innerHTML = "";
  userAnswers.forEach((entry, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>Q${index + 1}:</strong> ${entry.question}<br>
                    ➤ Votre réponse : <strong>${entry.userAnswer}</strong><br>
                    ✅ Bonne réponse : <strong>${entry.correctAnswer}</strong>`;
    reviewEl.appendChild(li);
  });

  // Enable/disable review
  const hasErrors = userAnswers.some(u => u.userAnswer !== u.correctAnswer);
  if (reviewBtn) reviewBtn.disabled = !hasErrors;
}

restartBtn.onclick = () => {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];
  resultsContainer.classList.add("hidden");
  // Return to home so options can be changed
  document.getElementById("quiz-container").classList.add("hidden");
  if (homeContainer) {
    homeContainer.classList.remove("hidden");
  }
};

// Démarrage
// theme + shuffle init
try {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeToggleBtn) themeToggleBtn.textContent = "☀️";
  }
  const best = Number(localStorage.getItem("bestScore") || 0);
  if (bestScoreEl) bestScoreEl.textContent = `Meilleur: ${best}`;
} catch (e) {}

// Build shuffled questions list
questions = shuffleInPlace([...quizData]);

// Home start flow
if (startBtn && homeContainer) {
  // Show home on load
  document.getElementById("quiz-container").classList.add("hidden");
  document.getElementById("results-container").classList.add("hidden");
  homeContainer.classList.remove("hidden");

  // Restore last config
  loadConfig();
  if (optShuffleQuestions) optShuffleQuestions.checked = enableShuffleQuestions;
  if (optShuffleAnswers) optShuffleAnswers.checked = enableShuffleAnswers;
  if (optTimer) optTimer.value = perQuestionTimerSec;

  startBtn.addEventListener("click", () => {
    enableShuffleQuestions = optShuffleQuestions ? optShuffleQuestions.checked : true;
    enableShuffleAnswers = optShuffleAnswers ? optShuffleAnswers.checked : true;
    perQuestionTimerSec = Math.max(0, Number(optTimer ? optTimer.value : 0));

    const dataset = Array.isArray(importedData) && importedData.length ? importedData : quizData;
    questions = enableShuffleQuestions ? shuffleInPlace([...dataset]) : [...dataset];

    // Reset state
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    homeContainer.classList.add("hidden");
    document.getElementById("quiz-container").classList.remove("hidden");
    saveConfig();
    loadQuestion();
  });
}

// Import JSON handling
if (optFile) {
  optFile.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      // Accept either {questions:[...]} or [...]
      const arr = Array.isArray(json) ? json : (Array.isArray(json.questions) ? json.questions : []);
      const valid = arr.filter(q => q && typeof q.question === 'string' && Array.isArray(q.choices) && q.choices.length >= 2 && typeof q.answer === 'string');
      if (valid.length === 0) {
        alert("Fichier JSON invalide. Format attendu: [{question, choices[], answer}].");
        importedData = null;
        return;
      }
      importedData = valid.map(q => ({
        question: q.question,
        choices: q.choices.slice(0, 6),
        answer: q.answer
      }));
      alert(`Questions importées: ${importedData.length}`);
      saveConfig();
    } catch (err) {
      console.error(err);
      alert("Impossible de lire ce fichier JSON.");
    }
  });
}

// Review mode: replay only incorrect answers
if (reviewBtn) {
  reviewBtn.addEventListener("click", () => {
    const incorrect = userAnswers.filter(u => u.userAnswer !== u.correctAnswer);
    if (!incorrect.length) return;
    // Build a temporary questions set from incorrect ones
    questions = incorrect.map(u => ({
      question: u.question,
      choices: [u.correctAnswer, u.userAnswer].filter((v, i, a) => a.indexOf(v) === i),
      answer: u.correctAnswer
    }));
    // Optionally add one distractor from original pool to keep 3 choices
    questions = questions.map(q => {
      if (q.choices.length < 3) {
        const base = Array.isArray(importedData) && importedData.length ? importedData : quizData;
        const pool = base.flatMap(x => x.choices).filter(c => c !== q.answer);
        const extra = pool[Math.floor(Math.random() * pool.length)];
        return { ...q, choices: [...q.choices, extra] };
      }
      return q;
    });
    questions = shuffleInPlace(questions);
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    resultsContainer.classList.add("hidden");
    document.getElementById("quiz-container").classList.remove("hidden");
    loadQuestion();
  });
}

// Share score
if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    const total = questions.length || quizData.length;
    const text = `Mon score au Quiz: ${score} / ${total}`;
    try {
      await navigator.clipboard.writeText(text);
      alert("Score copié dans le presse-papiers !");
    } catch {
      alert(text);
    }
  });
}

// Replay full quiz directly
if (replayBtn) {
  replayBtn.addEventListener("click", () => {
    resultsContainer.classList.add("hidden");
    document.getElementById("quiz-container").classList.remove("hidden");
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    questions = enableShuffleQuestions ? shuffleInPlace([...quizData]) : [...quizData];
    loadQuestion();
  });
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) {}
    themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
  });
}

loadQuestion();

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  const buttons = Array.from(choicesEl.querySelectorAll("button"));
  if (buttons.length) {
    // 1/2/3 keys map to buttons
    if (["1","2","3","4","5","6","7","8","9"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (buttons[idx] && !buttons[idx].disabled) {
        buttons[idx].click();
        e.preventDefault();
        return;
      }
    }
    // Arrow navigation
    const currentIndex = buttons.findIndex(b => b === document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      const nextIndex = Math.min(currentIndex + 1, buttons.length - 1);
      if (buttons[nextIndex]) buttons[nextIndex].focus();
      e.preventDefault();
    }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      const prevIndex = Math.max(currentIndex - 1, 0);
      if (buttons[prevIndex]) buttons[prevIndex].focus();
      e.preventDefault();
    }
  }
  // Enter to go next when Next is visible
  if (e.key === "Enter" && !nextBtn.classList.contains("hidden")) {
    nextBtn.click();
    e.preventDefault();
  }
});