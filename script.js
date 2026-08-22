const questions = [
  {
    q:"Which language is used to structure a web page?",
    o:["CSS","HTML","JavaScript","Python"],
    a:1
  },
  {
    q:"Which language is mainly used for web page styling?",
    o:["HTML","CSS","Java","C++"],
    a:1
  },
  {
    q:"Which language adds interactivity to websites?",
    o:["HTML","CSS","JavaScript","SQL"],
    a:2
  },
  {
    q:"What does CPU stand for?",
    o:[
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing Unit"
    ],
    a:0
  },
  {
    q:"Which one is a JavaScript framework/library?",
    o:["React","MySQL","HTML","Photoshop"],
    a:0
  },
  {
    q:"Which symbol is used for an ID selector in CSS?",
    o:[".","#","@","*"],
    a:1
  },
  {
    q:"Which method converts JSON into a JavaScript object?",
    o:[
      "JSON.parse()",
      "JSON.object()",
      "JSON.convert()",
      "JSON.toObject()"
    ],
    a:0
  },
  {
    q:"Which HTML tag is used to create a hyperlink?",
    o:["<link>","<a>","<href>","<url>"],
    a:1
  },
  {
    q:"Which database is commonly used with MERN stack?",
    o:["MongoDB","Oracle","SQLite","Firebase"],
    a:0
  },
  {
    q:"What does DOM stand for?",
    o:[
      "Document Object Model",
      "Data Object Method",
      "Document Oriented Module",
      "Digital Object Model"
    ],
    a:0
  }
];

let current = 0;
let answers = Array(questions.length).fill(null);
let time = 60;
let timer;

const $ = id => document.getElementById(id);

function startExam(){
  const name = $("studentName").value.trim();

  if(!name){
    alert("Please enter your name.");
    return;
  }

  $("startScreen").classList.add("hidden");
  $("examScreen").classList.remove("hidden");
  $("welcome").textContent = "Student: " + name;

  createNavigation();
  showQuestion();
  startTimer();
}

function startTimer(){
  timer = setInterval(()=>{
    time--;
    $("timer").textContent = time;

    if(time <= 10)
      $("timer").parentElement.style.background = "#ffe1e1";

    if(time <= 0){
      clearInterval(timer);
      finishExam();
    }
  },1000);
}

function showQuestion(){
  const q = questions[current];

  $("questionNo").textContent =
    `Question ${current + 1} of ${questions.length}`;

  $("question").textContent = q.q;

  $("options").innerHTML = q.o.map((option,i)=>`
    <label class="option ${answers[current] === i ? "selected":""}">
      <input type="radio" name="answer"
        ${answers[current] === i ? "checked":""}
        onchange="selectAnswer(${i})">
      ${option}
    </label>
  `).join("");

  $("prevBtn").disabled = current === 0;
  $("nextBtn").textContent =
    current === questions.length - 1 ? "Finish →" : "Next →";

  $("progressBar").style.width =
    ((current + 1) / questions.length) * 100 + "%";

  updateNavigation();
  updateAnswered();
}

function selectAnswer(index){
  answers[current] = index;
  showQuestion();
}

function nextQuestion(){
  if(current === questions.length - 1){
    confirmSubmit();
    return;
  }

  current++;
  showQuestion();
}

function previousQuestion(){
  if(current > 0){
    current--;
    showQuestion();
  }
}

function createNavigation(){
  $("questionNav").innerHTML = questions.map((_,i)=>`
    <button class="nav-btn" onclick="goToQuestion(${i})">
      ${i + 1}
    </button>
  `).join("");
}

function goToQuestion(index){
  current = index;
  showQuestion();
}

function updateNavigation(){
  document.querySelectorAll(".nav-btn").forEach((btn,i)=>{
    btn.classList.toggle("active",i === current);
    btn.classList.toggle("answered",answers[i] !== null);
  });
}

function updateAnswered(){
  const answered = answers.filter(a => a !== null).length;
  $("answeredText").textContent =
    `${answered} / ${questions.length} Answered`;
}

function confirmSubmit(){
  const unanswered = answers.filter(a => a === null).length;

  if(confirm(
    unanswered
      ? `You have ${unanswered} unanswered question(s). Submit anyway?`
      : "Are you sure you want to submit the exam?"
  )){
    finishExam();
  }
}

function finishExam(){
  clearInterval(timer);

  let correct = 0;

  answers.forEach((answer,i)=>{
    if(answer === questions[i].a) correct++;
  });

  const wrong = answers.filter(
    (answer,i)=>answer !== null && answer !== questions[i].a
  ).length;

  const unattempted = answers.filter(a => a === null).length;
  const percentage = Math.round((correct / questions.length) * 100);
  const passed = percentage >= 40;

  $("examScreen").classList.add("hidden");
  $("resultScreen").classList.remove("hidden");

  $("score").textContent = correct;
  $("correct").textContent = correct;
  $("wrong").textContent = wrong;
  $("unattempted").textContent = unattempted;
  $("percentage").textContent = percentage + "%";

  $("resultIcon").textContent = passed ? "🏆" : "📚";

  $("resultMessage").textContent = passed
    ? "Congratulations! You have passed the examination."
    : "Keep practicing and try the examination again.";
}

function restartExam(){
  current = 0;
  answers = Array(questions.length).fill(null);
  time = 60;

  $("resultScreen").classList.add("hidden");
  $("startScreen").classList.remove("hidden");
  $("studentName").value = "";

  $("timer").textContent = time;
  $("timer").parentElement.style.background = "#fff0f0";
}