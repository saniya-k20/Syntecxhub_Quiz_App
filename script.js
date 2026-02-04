const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const startBtn = document.getElementById("startBtn");

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const optionText = document.querySelectorAll(".option span");
const answers = document.getElementsByName("answer");
const nextBtn = document.getElementById("nextBtn");
const progress = document.getElementById("progress");
const progressText = document.getElementById("progress-text");
const timeEl = document.getElementById("time");
const quizBox = document.querySelector(".quiz-container");

const darkToggle = document.getElementById("darkToggle");
const darkToggleQuiz = document.getElementById("darkToggleQuiz"); // quiz toggle

/* ---------------- THEME FUNCTION ---------------- */
function applyTheme(isDark){
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("theme", isDark?"dark":"light");
  if(darkToggle) darkToggle.checked = isDark;
  if(darkToggleQuiz) darkToggleQuiz.checked = isDark;
}

[darkToggle, darkToggleQuiz].forEach(t => t?.addEventListener("change", ()=>applyTheme(t.checked)));
applyTheme(localStorage.getItem("theme")==="dark");

/* ---------------- QUIZ DATA ---------------- */
const quizData = [
  { question: "Which language runs in the browser?", options: ["Java","C","Python","JavaScript"], answer: 3 },
  { question: "What does CSS stand for?", options: ["Color Style Sheets","Cascading Style Sheets","Creative Style Sheets","Computer Style Sheets"], answer: 1 },
  { question: "Which HTML tag is used for JavaScript?", options: ["<js>","<script>","<javascript>","<code>"], answer: 1 },
  { question: "Which company developed JavaScript?", options: ["Google","Netscape","Microsoft","Apple"], answer: 1 },
  { question: "Which of these is NOT a frontend framework?", options: ["React","Vue","Angular","Node.js"], answer: 3 },
  { question: "Which symbol is used for comments in JavaScript?", options: ["<!-- -->","#","//","**"], answer: 2 },
  { question: "Which method converts JSON into a JavaScript object?", options: ["JSON.parse()","JSON.stringify()","JSON.convert()","JSON.object()"], answer: 0 }
];

quizData.sort(()=>Math.random()-0.5);

let currentIndex=0, score=0, timeLeft=10, timer;

/* ---------------- START BUTTON ---------------- */
startBtn.addEventListener("click", ()=>{
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
  startTimer();
});

/* ---------------- QUIZ FUNCTIONS ---------------- */
function loadQuestion(){
  resetState();
  const current = quizData[currentIndex];
  questionEl.textContent = current.question;
  optionText.forEach((opt,i)=>opt.textContent=current.options[i]);
  progressText.textContent=`Question ${currentIndex+1} / ${quizData.length}`;
  progress.style.width=`${((currentIndex+1)/quizData.length)*100}%`;
  nextBtn.textContent=currentIndex===quizData.length-1?"Submit":"Next";
}

function resetState(){
  answers.forEach(a=>a.checked=false);
  options.forEach(o=>o.classList.remove("correct","wrong"));
  timeLeft=10;
  timeEl.textContent=timeLeft;
}

function startTimer(){
  clearInterval(timer);
  timer=setInterval(()=>{
    timeLeft--;
    timeEl.textContent=timeLeft;
    if(timeLeft===0) nextQuestion();
  },1000);
}

function getSelected(){
  let selected=null;
  answers.forEach(a=>{ if(a.checked) selected=parseInt(a.value); });
  return selected;
}

nextBtn.addEventListener("click", nextQuestion);

function nextQuestion(){
  clearInterval(timer);
  const selected=getSelected();
  if(selected!==null){
    if(selected===quizData[currentIndex].answer){
      score++; options[selected].classList.add("correct");
    } else {
      options[selected].classList.add("wrong");
      options[quizData[currentIndex].answer].classList.add("correct");
    }
  } else {
    options[quizData[currentIndex].answer].classList.add("correct");
  }

  setTimeout(()=>{
    currentIndex++;
    if(currentIndex<quizData.length){
      loadQuestion();
      startTimer();
    } else {
      showResult();
    }
  },800);
}

function showResult(){
  const bestScore=Math.max(score, localStorage.getItem("quizBestScore")||0);
  localStorage.setItem("quizBestScore", bestScore);

  quizBox.innerHTML=`
    <div class="card-header">
      <div class="card-toggle">
        <label class="theme-switch">
          <input type="checkbox" id="darkToggleQuiz">
          <span class="slider">
            <span class="knob">
              <span class="knob-icon sun-icon"></span>
              <span class="knob-icon moon-icon"></span>
            </span>
          </span>
        </label>
      </div>
    </div>
    <h2>🎉 Quiz Completed!</h2>
    <p>Your Score: <strong>${score}</strong> / ${quizData.length}</p>
    <p>Best Score: <strong>${bestScore}</strong></p>
    <button id="restartBtn">Restart Quiz</button>
  `;

  const newToggle = document.getElementById("darkToggleQuiz");
  newToggle.checked = document.body.classList.contains("dark");
  newToggle.addEventListener("change", ()=>applyTheme(newToggle.checked));

  document.getElementById("restartBtn").addEventListener("click", ()=>location.reload());
}
