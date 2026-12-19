
const questions = [
    {
        question: "Which cartoon features a boy who finds a watch called the Omnitrix?",
        options: ["Ben 10", "Danny Phantom", "Adventure Time"],
        correct: 0
    },
    {
        question: "What are the names of the three spies in Totally Spies?",
        options: ["Blossom, Bubbles, Buttercup", "Sam, Clover, Alex", "Wanda, Vicky, Tootie"],
        correct: 1
    },
    {
        question: "Where does SpongeBob SquarePants work?",
        options: ["Chum Bucket", "Krusty Krab", "Pizza Planet"],
        correct: 1
    },
    {
        question: "Which Spacetoon planet was famous for Detective Conan and Hunter x Hunter?",
        options: ["Action", "Zomoroda", "Bon Bon"],
        correct: 0
    },
    {
        question: "In Monsters, Inc., what is the name of the green one-eyed monster?",
        options: ["Sulley", "Randall", "Mike Wazowski"],
        correct: 2
    }
];

let currentQ = 0;
let score = 0;
let timeLeft = 10;
let timerInterval;


const highScoreKey = typeof scopedKey === "function" ? scopedKey("triviaHighScore") : "triviaHighScore";
let highScore = Number(localStorage.getItem(highScoreKey)) || 0;
document.getElementById("high-score-val").textContent = highScore;

const timerEl = document.getElementById("timer-val");
const scoreEl = document.getElementById("score-val");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const questionNumEl = document.getElementById("question-number");
const questionTextEl = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");


function loadQuestion() {
    clearInterval(timerInterval);

    if (currentQ >= questions.length) {
        endGame();
        return;
    }

    const q = questions[currentQ];
    questionNumEl.textContent = `Question ${currentQ + 1} / ${questions.length}`;
    questionTextEl.textContent = q.question;

    
    const percent = Math.round((currentQ / questions.length) * 100);
    progressFill.style.width = percent + "%";
    progressText.textContent = percent + "%";

    
    optionsContainer.innerHTML = "";
    q.options.forEach(function(opt, index) {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });

    
    timeLeft = 10;
    timerEl.textContent = timeLeft;
    timerInterval = setInterval(function() {
        timeLeft--;
        timerEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            currentQ++;
            loadQuestion();
        }
    }, 1000);
}


function checkAnswer(selectedIndex, clickedBtn) {
    clearInterval(timerInterval);
    const correctIndex = questions[currentQ].correct;
    const allBtns = optionsContainer.querySelectorAll(".option-btn");

    
    allBtns.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        clickedBtn.classList.add("correct");
        score += 10;
        scoreEl.textContent = score;
    } else {
        clickedBtn.classList.add("wrong");
        allBtns[correctIndex].classList.add("correct");
    }

    
    setTimeout(function() {
        currentQ++;
        loadQuestion();
    }, 900);
}


function endGame() {
    clearInterval(timerInterval);
    progressFill.style.width = "100%";
    progressText.textContent = "100%";

    if (score > highScore) {
        highScore = score;
        localStorage.setItem(highScoreKey, String(highScore));
        document.getElementById("high-score-val").textContent = highScore;
    }
    
    document.getElementById("quiz-area").classList.add("d-none");
    document.getElementById("result-area").classList.remove("d-none");
    document.getElementById("final-score").textContent = score;
    document.getElementById("final-high-score").textContent = highScore;
}


document.getElementById("next-btn").addEventListener("click", function() {
    currentQ++;
    loadQuestion();
});

document.getElementById("prev-btn").addEventListener("click", function() {
    if (currentQ > 0) {
        currentQ--;
        loadQuestion();
    }
});

document.getElementById("restart-btn").addEventListener("click", function() {
    currentQ = 0;
    score = 0;
    scoreEl.textContent = 0;
    document.getElementById("result-area").classList.add("d-none");
    document.getElementById("quiz-area").classList.remove("d-none");
    loadQuestion();
});


loadQuestion();