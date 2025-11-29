// 🌟 Lab 4 – JavaScript Console Quiz Game (Alternative Code)
// 📌 Different Logic + Random Questions + Score Feedback

// 1️⃣ Quiz Questions Array
const quizQuestions = [
  { question: "2 + 2 = ?", answer: "4" },
  { question: "What is the capital of France?", answer: "paris" },
  { question: "What does CSS stand for?", answer: "cascading style sheets" },
  { question: "Which keyword stops a loop?", answer: "break" },
  { question: "What is the output of 5 * 3?", answer: "15" }
];

// Function to shuffle questions (Different feature than previous version)
function shuffleQuestions(array) {
  return array.sort(() => Math.random() - 0.5);
}

// 2️⃣ Function to Ask Question and Get Answer
function askQuestion(item) {
  let reply = prompt(item.question);
  if (reply === null) return null;     // User cancelled the quiz
  return reply.toLowerCase().trim();   // Cleaning input
}

// 3️⃣ Main function to run the quiz
function runQuiz() {
  let score = 0;
  const questions = shuffleQuestions(quizQuestions); // Randomize order
  alert("🎮 Welcome to the Quiz Game!\nAnswer all questions carefully.");

  for (let i = 0; i < questions.length; i++) {
    let userResponse = askQuestion(questions[i]);
    if (userResponse === null) {
      alert("⛔ Quiz aborted. Try again later!");
      return;
    }

    // Check user answer
    if (userResponse === questions[i].answer) {
      score++;
      alert("🎉 Correct answer!");
    } else {
      
    }
  }

  // Final score display
  let feedback = getFeedback(score, questions.length);

}

// 4️⃣ Function for score-based message
function getFeedback(score, total) {
  let percentage = (score / total) * 100;
  if (percentage === 100) return "💯 Perfect score! Amazing 🏆";
  if (percentage >= 60) return "👍 Good job! Keep improving.";
  return "📚 Keep practicing! You can do better.";
}

// 🔥 Start Quiz
runQuiz();