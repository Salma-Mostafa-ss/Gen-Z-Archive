window.addEventListener("DOMContentLoaded", function () {
  const CHARACTER_INFO = {
    Finn: {
      label: "Finn the Human (Adventure Time)",
      desc: "Brave, loyal, and always ready for the next quest—you tackle obstacles head-on and bring big energy to your team."
    },
    BMO: {
      label: "BMO (Adventure Time)",
      desc: "Creative, charming, and full of heart—you turn everyday moments into something memorable and fun."
    },
    Dexter: {
      label: "Dexter (Dexter's Laboratory)",
      desc: "Curious, analytical, and determined—you love understanding how things work and building clever solutions."
    }
  };

  const quizForm = document.getElementById("quizForm");
  const resultBox = document.getElementById("resultBox");
  const resultTitle = document.getElementById("resultTitle");
  const resultDesc = document.getElementById("resultDesc");
  const savedNote = document.getElementById("savedNote");

  quizForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const scores = { Finn: 0, BMO: 0, Dexter: 0 };
    const answers = new FormData(quizForm);

    for (const [, val] of answers.entries()) {
      if (scores[val] !== undefined) {
        scores[val] += 1;
      }
    }

    let winner = "Finn";
    let maxScore = -1;
    for (const [charName, score] of Object.entries(scores)) {
      if (score > maxScore) {
        maxScore = score;
        winner = charName;
      }
    }

    const info = CHARACTER_INFO[winner];

    const quizKey = typeof scopedKey === "function" ? scopedKey("personalityQuizResult") : "personalityQuizResult";
    localStorage.setItem(quizKey, info.label);

    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
      if (currentUser && typeof currentUser === "object") {
        currentUser.personalityQuizResult = info.label;
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
      }
    } catch (err) {}

    resultTitle.textContent = "Your Match: " + info.label;
    resultDesc.textContent = info.desc;
    savedNote.textContent = "Saved to your profile! Click 'Back to Profile' to view it.";
    resultBox.style.display = "block";
  });
});