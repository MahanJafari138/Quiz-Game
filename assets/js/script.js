const btnS = document.getElementById("btnS");
let sQuizContainer = document.getElementById("sQuizContainer");
let mQuizContainer = document.getElementById("mQuizContainer");
let lQuizContainer = document.getElementById("lQuizContainer");
let placeQuestion = document.getElementById("placeQuestion");
let placeOption = document.getElementById("placeOption");
let score = 0;
let currentIndex = 0;
let correctPlace = document.getElementById("correctPlace");
let questionNum = document.getElementById("questionNum");
let resualtTotal = document.getElementById("resualtTotal");
let resualtShow = document.getElementById("resualtShow");
let btnRestart = document.getElementById("btnRestart");
const quiz = [
  {
    question: "بنیان‌گذار شاهنشاهی هخامنشی چه کسی بود؟",
    options: [
      { text: "داریوش بزرگ", isCorrect: false },
      { text: "نادرشاه", isCorrect: false },
      { text: "کوروش بزرگ", isCorrect: true },
      { text: "اردشیر بابکان", isCorrect: false },
    ],
  },
  {
    question: "ساخت تخت جمشید در زمان کدام پادشاه آغاز شد؟",
    options: [
      { text: "خشایارشا", isCorrect: false },
      { text: "داریوش اول", isCorrect: true },
      { text: "کوروش بزرگ", isCorrect: false },
      { text: "اردشیر دوم", isCorrect: false },
    ],
  },
  {
    question: "استوانه‌ی کوروش پس از فتح کدام شهر نوشته شد؟",
    options: [
      { text: "بابل", isCorrect: true },
      { text: "ساردیس", isCorrect: false },
      { text: "مصر", isCorrect: false },
      { text: "اکباتان", isCorrect: false },
    ],
  },
  {
    question: "بنیان‌گذار سلسله‌ی ساسانی چه کسی بود؟",
    options: [
      { text: "شاپور اول", isCorrect: false },
      { text: "اردشیر بابکان", isCorrect: true },
      { text: "خسرو انوشیروان", isCorrect: false },
      { text: "بهرام گور", isCorrect: false },
    ],
  },
  {
    question: "تشیع دوازده‌امامی در زمان کدام سلسله مذهب رسمی ایران شد؟",
    options: [
      { text: "افشاریه", isCorrect: false },
      { text: "زندیه", isCorrect: false },
      { text: "قاجار", isCorrect: false },
      { text: "صفویه", isCorrect: true },
    ],
  },
  {
    question: "فردوسی شاهنامه را حدوداً در چه سالی به پایان رساند؟",
    options: [
      { text: "۱۰۱۰ میلادی", isCorrect: true },
      { text: "۹۰۰ میلادی", isCorrect: false },
      { text: "۱۲۰۰ میلادی", isCorrect: false },
      { text: "۷۰۰ میلادی", isCorrect: false },
    ],
  },
  {
    question: "راه شاهی هخامنشیان کدام دو شهر را به هم وصل می‌کرد؟",
    options: [
      { text: "پاسارگاد و تخت جمشید", isCorrect: false },
      { text: "اکباتان و ری", isCorrect: false },
      { text: "ساردیس و شوش", isCorrect: true },
      { text: "بابل و مصر", isCorrect: false },
    ],
  },
  {
    question: "پایتخت مادها کدام شهر بود؟",
    options: [
      { text: "شوش", isCorrect: false },
      { text: "پاسارگاد", isCorrect: false },
      { text: "تیسفون", isCorrect: false },
      { text: "اکباتان (همدان)", isCorrect: true },
    ],
  },
  {
    question: "پایتخت ساسانیان کدام شهر بود؟",
    options: [
      { text: "تیسفون", isCorrect: true },
      { text: "پاسارگاد", isCorrect: false },
      { text: "ری", isCorrect: false },
      { text: "اصفهان", isCorrect: false },
    ],
  },
  {
    question: "میدان نقش جهان اصفهان در زمان کدام پادشاه ساخته شد؟",
    options: [
      { text: "شاه اسماعیل", isCorrect: false },
      { text: "کریم‌خان زند", isCorrect: false },
      { text: "شاه عباس اول", isCorrect: true },
      { text: "نادرشاه", isCorrect: false },
    ],
  },
];

btnS.addEventListener("click", () => {
  mPartQuiz();
});

function mPartQuiz() {
  sQuizContainer.classList.remove("S-quiz-container");
  sQuizContainer.classList.add("S-quiz-container-none");

  mQuizContainer.classList.remove("M-quiz-container");
  mQuizContainer.classList.add("M-quiz-container-active");

  questionQuiz();
}

function questionQuiz() {
  const q = quiz[currentIndex];
  placeQuestion.textContent = q.question;
  questionNum.textContent = currentIndex + 1;
  placeOption.innerHTML = "";

  q.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = option.text;
    btn.classList.add("btn-question");
    btn.addEventListener("click", () => checkAnswer(option, btn));
    placeOption.appendChild(btn);
  });
}

function checkAnswer(option, btn) {
  const q = quiz[currentIndex];
  const allBtn = document.querySelectorAll(".btn-question");
  const correctOption = q.options.find((o) => o.isCorrect);

  if (option.isCorrect) {
    score++;
    correctPlace.textContent = score;
  } else {
    btn.classList.add("wrong");
  }

  allBtn.forEach((b) => {
    b.disabled = true;
    if (b.textContent === correctOption.text) {
      b.classList.add("correct");
    }
  });

  setTimeout(() => {
    goNext();
  }, 1500);
}

function goNext() {
  currentIndex++;
  if (currentIndex < quiz.length) {
    questionQuiz();
  }
  if (currentIndex === quiz.length) {
    lPartQuiz();
  }
}

function lPartQuiz() {
  mQuizContainer.classList.remove("M-quiz-container-active");
  mQuizContainer.classList.add("M-quiz-container");

  lQuizContainer.classList.remove("L-quiz-container");
  lQuizContainer.classList.add("L-quiz-container-active");

  resualtTotal.textContent = score;

  if (score === 10) {
    resualtShow.textContent =
      "شاهنشاه تاریخ! 👑 بی‌نقص بود. تمام سؤال‌ها رو درست جواب دادی و ثابت کردی که تاریخ و تمدن ایران رو عمیق می‌شناسی. کوروش هم به تو افتخار می‌کرد.";
  } else if (score >= 8) {
    resualtShow.textContent =
      "مورخ ماهر! 📜 نتیجه‌ی عالی بود. فقط دو قدم تا کمال فاصله داری. اطلاعاتت درباره‌ی ایران خیلی خوبه و با یه مرور کوچیک می‌تونی به نمره‌ی کامل برسی.";
  } else if (score >= 6) {
    resualtShow.textContent =
      "راه‌شناس خوب! 🏛️ بیشتر سؤال‌ها رو درست جواب دادی. پایه‌ی دانسته‌هات محکمه و با کمی مطالعه‌ی بیشتر درباره‌ی دوره‌های مختلف تاریخ ایران، حتماً بهتر می‌شی.";
  } else if (score >= 4) {
    resualtShow.textContent =
      "مسافر تاریخ! 🗺️ سفرت تازه شروع شده. تاریخ ایران پر از داستان‌های جذابه و تو نصف راه رو رفتی. یه بار دیگه آزمون رو بده و ببین چقدر پیشرفت می‌کنی.";
  } else if (score >= 2) {
    resualtShow.textContent =
      "کاوشگر تازه‌کار! 🔍 اشکالی نداره، همه از یه جایی شروع می‌کنن. حالا با جواب درست سؤال‌ها آشنا شدی. دوباره امتحان کن، مطمئنم نتیجه‌ی خیلی بهتری می‌گیری.";
  } else {
    resualtShow.textContent =
      "فرصت تازه! 🌱 این بار شانس همراهت نبود، ولی تاریخ ایران هزاران سال قدمت داره و برای یادگیری هیچ‌وقت دیر نیست. دکمه‌ی «شروع دوباره» رو بزن و ببین چقدر یاد می‌گیری.";
  }

  btnRestart.addEventListener("click", () => {
    currentIndex = 0;
    score = 0;
    correctPlace.textContent = score;

    lQuizContainer.classList.remove("L-quiz-container-active");
    lQuizContainer.classList.add("L-quiz-container");

    sQuizContainer.classList.remove("S-quiz-container-none");
    sQuizContainer.classList.add("S-quiz-container");
  });
}
