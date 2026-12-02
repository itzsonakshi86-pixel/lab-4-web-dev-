/* =========================================================
   Lab 4 - JavaScript Console Quiz Game
   Paste this whole file into the browser console and press Enter.
   ========================================================= */

// 1. Quiz questions array: each item is an object with a question, answer and hint
const quizQuestions = [
  { question: "What does HTML stand for?",
    answer: "hypertext markup language",
    hint: "It is the standard markup language for web pages." },
  { question: "Which keyword declares a block-scoped variable that can be reassigned?",
    answer: "let",
    hint: "It is the modern replacement for var." },
  { question: "Which array method adds an element to the END of an array?",
    answer: "push",
    hint: "Its opposite is pop." },
  { question: "What is the result of typeof 42 ?",
    answer: "number",
    hint: "It is a primitive type, not a string." },
  { question: "Which loop is commonly used when you know how many times to repeat?",
    answer: "for",
    hint: "It has three parts: initialization, condition, update." },
  { question: "Which string method removes extra spaces from both ends?",
    answer: "trim",
    hint: "It is used in this very quiz!" }
];

// 2. Function that runs the whole quiz
function runQuiz() {
  let score = 0;                       // 3. score starts at zero
  const total = quizQuestions.length;

  // 4. Loop through every question
  for (let i = 0; i < total; i++) {
    const current = quizQuestions[i];

    // 5. Ask the question and store the response
    let response = prompt(`Question ${i + 1} of ${total}:\n${current.question}`);

    // Handle Cancel (prompt returns null)
    if (response === null) {
      alert("Quiz cancelled.");
      return;
    }

    // 6. Normalize input: lowercase + remove extra spaces
    const userAnswer = response.toLowerCase().trim();

    // 7 & 8. Check the answer and give immediate feedback
    if (userAnswer === current.answer) {
      score++;
      alert("✅ Correct!");
    } else {
      alert(`❌ Wrong!\nThe correct answer is: ${current.answer}\nHint: ${current.hint}`);
    }
  }

  // 9. Display the final score with a score-based message
  alert(`Quiz finished!\nYour score: ${score} out of ${total}\n${getMessage(score, total)}`);

  // Improvement: save high score in local storage
  saveHighScore(score, total);

  // Improvement: restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

// Score-based message
function getMessage(score, total) {
  const percent = (score / total) * 100;
  if (percent === 100) return "🏆 Perfect score!";
  if (percent >= 60)   return "👍 Good job!";
  return "📚 Keep practicing!";
}

// High score stored in the browser (localStorage)
function saveHighScore(score, total) {
  const best = Number(localStorage.getItem("quizHighScore")) || 0;
  if (score > best) {
    localStorage.setItem("quizHighScore", score);
    console.log(`New high score: ${score}/${total}`);
  } else {
    console.log(`High score: ${best}/${total}`);
  }
}

// 10. Start the quiz
runQuiz();
