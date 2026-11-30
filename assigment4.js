// Quiz questions array
const quizQuestions = [
    { question: "Is Hemanth sir a goated teacher?", answer: "yes" },
    { question: "Which planet is known as the Red Planet?", answer: "Mars" },
    { question: "What is 5 + 7?", answer: "12" },
    { question: "Who is the President of Russia?", answer: "Vladimir Putin" },
    { question: "Which language is used for web development?", answer: "JavaScript" },
    { question: "What is the largest ocean in the world?", answer: "Pacific Ocean" }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // Initialize score

    for (let i = 0; i < quizQuestions.length; i++) {
        // Take user input
        const userAnswer = prompt(quizQuestions[i].question);

        // Check answer (case-insensitive and trimmed)
        if (userAnswer && userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()) {
            alert("Correct!");
            score++;
        } else {
            alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
        }
    }

    // Show final score
    alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

// Run the quiz
runQuiz();