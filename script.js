const questions = [
  "Do you want to play with me?",
  "Do you really want to play with me?",
  "Are you sure?"
];

let currentQuestion = 0;

const questionEl = document.getElementById("question");
const subtitleEl = document.getElementById("subtitle");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const jumpscare = document.getElementById("jumpscare");
const scareVideo = document.getElementById("scareVideo");

// cat video elements
const catVideoContainer = document.getElementById("catVideoContainer");
const catVideo = document.getElementById("catVideo");

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    catVideoContainer.style.display = "block";
    catVideo.muted = true; // cat sound OFF
  }

  if (currentQuestion < questions.length) {
    questionEl.textContent = questions[currentQuestion];
    subtitleEl.textContent = "It’ll be fun… I promise";
  } else {
    catVideoContainer.style.display = "none";
    catVideo.pause();

    jumpscare.style.display = "flex";
    scareVideo.currentTime = 0;
    scareVideo.muted = true;

    scareVideo.play().then(() => {
      scareVideo.muted = false;
    });
  }
}

yesBtn.addEventListener("click", nextQuestion);

noBtn.addEventListener("click", () => {
  if (currentQuestion === questions.length - 1) {
    catVideoContainer.style.display = "none";
    catVideo.pause();

    jumpscare.style.display = "flex";
    scareVideo.currentTime = 0;
    scareVideo.muted = true;

    scareVideo.play().then(() => {
      scareVideo.muted = false;
    });
  } else {
    nextQuestion();
  }
});

scareVideo.addEventListener("ended", () => {
  jumpscare.style.display = "none";
});
