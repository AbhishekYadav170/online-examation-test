const questions = [
  {
    q:"Which language is used to structure a web page?",
    options:["CSS","HTML","JavaScript","Python"],
    answer:1
  },
  {
    q:"Which language is used for web page styling?",
    options:["HTML","CSS","Java","C++"],
    answer:1
  },
  {
    q:"Which language is used to add interactivity to a website?",
    options:["HTML","CSS","JavaScript","SQL"],
    answer:2
  },
  {
    q:"What does CPU stand for?",
    options:[
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing Unit"
    ],
    answer:0
  },
  {
    q:"Which one is a JavaScript library?",
    options:["React","MySQL","HTML","Photoshop"],
    answer:0
  },
  {
    q:"Which symbol is used for an ID selector in CSS?",
    options:[".","#","@","*"],
    answer:1
  },
  {
    q:"Which method converts JSON into a JavaScript object?",
    options:[
      "JSON.parse()",
      "JSON.object()",
      "JSON.convert()",
      "JSON.toObject()"
    ],
    answer:0
  },
  {
    q:"Which HTML tag creates a hyperlink?",
    options:["<link>","<a>","<href>","<url>"],
    answer:1
  },
  {
    q:"Which database is commonly used with the MERN stack?",
    options:["MongoDB","Oracle","SQLite","Firebase"],
    answer:0
  },
  {
    q:"What does DOM stand for?",
    options:[
      "Document Object Model",
      "Data Object Method",
      "Document Oriented Module",
      "Digital Object Model"
    ],
    answer:0
  }
];

let current = 0;
let selected = Array(questions.length).fill(null);
let time = 60;
let timer;
let studentName = "";

const $ = id => document.getElementById(id);

function startExam(){

  studentName = $("name").value.trim();

  if(!studentName){
    alert("Please enter your name.");
    return;
  }

  $("startPage").classList.add("hidden");
  $("examPage").classList.remove("hidden");

  $("student").textContent = "Student: " + studentName;

  current = 0;
  selected = Array(questions.length).fill(null);
  time = 60;

  showQuestion();
  startTimer();
}

function startTimer(){

  clearInterval(timer);

  $("time").textContent = time;

  timer = setInterval(() => {

    time--;
    $("time").textContent = time;

    if(time <= 10){
      $("time").parentElement.style.background = "#ffe0e0";
    }

    if(time <= 0){
      clearInterval(timer);
      finishExam();
    }

  },1000);
}

function showQuestion(){

  const q = questions[current];

  $("qNumber").textContent =
    `Question ${current + 1} of ${questions.length}`;

  $("question").textContent = q.q;

  $("options").innerHTML = q.options.map((option,index) => `
    <label class="option ${selected[current] === index ? "selected" : ""}">
      <input
        type="radio"
        name="answer"
        ${selected[current] === index ? "checked" : ""}
        onchange="selectAnswer(${index})"
      >
      <span>${option}</span>
    </label>
  `).join("");

  $("answered").textContent =
    `${selected.filter(x => x !== null).length} / ${questions.length} Answered`;

  $("progress").style.width =
    ((current + 1) / questions.length) * 100 + "%";

  $("prev").disabled = current === 0;

  $("next").textContent =
    current === questions.length - 1
      ? "Finish →"
      : "Next →";
}

function selectAnswer(index){

  selected[current] = index;
  showQuestion();
}

function nextQuestion(){

  if(current === questions.length - 1){
    submitConfirm();
    return;
  }

  current++;
  showQuestion();
}

function prevQuestion(){

  if(current > 0){
    current--;
    showQuestion();
  }
}

function submitConfirm(){

  const unanswered =
    selected.filter(x => x === null).length;

  let message = "Are you sure you want to submit the exam?";

  if(unanswered > 0){
    message =
      `You have ${unanswered} unanswered question(s).\n\nSubmit exam anyway?`;
  }

  if(confirm(message)){
    finishExam();
  }
}

function finishExam(){

  clearInterval(timer);

  let correct = 0;
  let wrong = 0;
  let skip = 0;

  selected.forEach((answer,index) => {

    if(answer === null){
      skip++;
    }
    else if(answer === questions[index].answer){
      correct++;
    }
    else{
      wrong++;
    }

  });

  const percentage =
    Math.round((correct / questions.length) * 100);

  $("examPage").classList.add("hidden");
  $("resultPage").classList.remove("hidden");

  $("resultName").textContent =
    `Well done, ${studentName}!`;

  $("score").textContent = correct;
  $("percentage").textContent = percentage + "%";
  $("correct").textContent = correct;
  $("wrong").textContent = wrong;
  $("skip").textContent = skip;

  showReview();
}

function showReview(){

  $("review").innerHTML = questions.map((q,index) => {

    const userAnswer = selected[index];
    const correctAnswer = q.answer;

    let status;
    let statusClass;

    if(userAnswer === null){
      status = "NOT ATTEMPTED";
      statusClass = "skip";
    }
    else if(userAnswer === correctAnswer){
      status = "CORRECT";
      statusClass = "correct";
    }
    else{
      status = "WRONG";
      statusClass = "wrong";
    }

    const yourText =
      userAnswer === null
        ? "Not Attempted"
        : q.options[userAnswer];

    return `
      <div class="review">

        <h3>Q${index + 1}. ${q.q}</h3>

        <div class="answer your">
          <b>Your Answer:</b> ${yourText}
        </div>

        <div class="answer right">
          <b>Correct Answer:</b> ${q.options[correctAnswer]}
        </div>

        <span class="status ${statusClass}">
          ${status}
        </span>

      </div>
    `;

  }).join("");
}

function restart(){

  clearInterval(timer);

  current = 0;
  selected = Array(questions.length).fill(null);
  time = 60;

  $("resultPage").classList.add("hidden");
  $("startPage").classList.remove("hidden");

  $("name").value = "";

  $("time").textContent = "60";
  $("time").parentElement.style.background = "#fff0f0";
}