const student = {
  name: "",
  degree: 0,
  maxDegree: 100,
};

student.name = prompt("Enter the student's name")?.trim() || "Student";
student.degree = Number(prompt("Enter the score out of 100"));

let grade;
if (student.degree >= 90) {
  grade = "Excellent";
} else if (student.degree >= 75) {
  grade = "Very Good";
} else if (student.degree >= 50) {
  grade = "Pass";
} else {
  grade = "Needs Improvement";
}

const passed = student.degree >= 50;
const progress = Math.min(Math.max(student.degree, 0), student.maxDegree);
const result = document.querySelector("#result");

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

const card = document.createElement("article");
card.className = `result-card${passed ? "" : " result-card--failed"}`;

const header = document.createElement("header");
header.className = "result-card__header";

const headingGroup = document.createElement("div");
headingGroup.append(
  createTextElement("p", "result-card__eyebrow", "STUDENT PERFORMANCE"),
  createTextElement("h1", "result-card__title", `${student.name}'s Result`)
);
header.append(
  headingGroup,
  createTextElement("span", "result-card__mark", "FINAL RESULT")
);

const scorePanel = document.createElement("section");
scorePanel.className = "score-panel";
scorePanel.setAttribute("aria-label", "Score");

const score = document.createElement("p");
score.className = "score-panel__value";
score.append(
  createTextElement("strong", "", String(student.degree)),
  createTextElement("span", "", ` / ${student.maxDegree}`)
);

const progressTrack = document.createElement("div");
progressTrack.className = "progress-track";
progressTrack.setAttribute("role", "progressbar");
progressTrack.setAttribute("aria-label", "Score percentage");
progressTrack.setAttribute("aria-valuemin", "0");
progressTrack.setAttribute("aria-valuemax", String(student.maxDegree));
progressTrack.setAttribute("aria-valuenow", String(progress));

const progressFill = document.createElement("div");
progressFill.className = "progress-track__fill";
progressFill.style.width = `${progress}%`;
progressTrack.append(progressFill);

scorePanel.append(
  createTextElement("p", "score-panel__label", "SCORE"),
  score,
  progressTrack
);

const details = document.createElement("div");
details.className = "result-details";

const gradeCard = document.createElement("section");
gradeCard.className = "detail-card";
gradeCard.append(
  createTextElement("p", "detail-card__label", "GRADE"),
  createTextElement("p", "detail-card__value", grade)
);

const statusCard = document.createElement("section");
statusCard.className = `detail-card detail-card--status${passed ? " is-passed" : " is-failed"}`;
statusCard.append(
  createTextElement("p", "detail-card__label", "STATUS"),
  createTextElement("p", "detail-card__value", passed ? "Passed" : "Failed")
);

details.append(gradeCard, statusCard);
card.append(header, scorePanel, details);
result.append(card);
