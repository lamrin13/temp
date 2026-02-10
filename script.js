const questions = [
    {
        question: "When did we first meet?",
        options: ["In school", "In college", "In office", "On a festival"],
        correct: 3 // Index of the correct answer (Customize this!)
    },
    {
        question: "What is my favorite food that you cook?",
        options: ["Khichadi", "Pizza", "Dal", "Pani Puri"],
        correct: 0 // Index of the correct answer (Customize this!)
    },
    {
        question: "What is our song?",
        options: ["Kuch Kuch Hota Hai - Amit Trivedi", "All of Me - John Legend", "Madhubala - Amit Trivedi", "I love you - Bodyguard"],
        correct: 2 // Index of the correct answer (Customize this!)
    },
    {
        question: "Will you be my Valentine?",
        options: ["Yes", "No"],
        correct: 0,
        isFinal: true
    }
];

let currentQuestionIndex = 0;
const quizContainer = document.getElementById('quiz-container');
const resultMessage = document.getElementById('result-message');
const celebrationContainer = document.getElementById('celebration-container');
const mainContainer = document.querySelector('.container');

function initQuiz() {
    createBackgroundHearts();
    showQuestion();
}

function createBackgroundHearts() {
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 4 + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(heart);
    }
}

function showQuestion() {
    const question = questions[currentQuestionIndex];
    quizContainer.innerHTML = `
        <h2>Question ${currentQuestionIndex + 1}</h2>
        <p class="question-text">${question.question}</p>
        <div class="options">
            ${question.options.map((option, index) => `
                <button onclick="checkAnswer(${index})">${option}</button>
            `).join('')}
        </div>
    `;
    resultMessage.classList.add('hidden');
    resultMessage.textContent = '';
    resultMessage.className = ''; // Reset classes
}

window.checkAnswer = function (selectedIndex) {
    const question = questions[currentQuestionIndex];

    if (question.isFinal) {
        if (question.options[selectedIndex] === "Yes") {
            celebrate();
        } else {
            showResult("Wrong answer! Try again.", false);
        }
        return;
    }

    if (selectedIndex === question.correct) {
        showResult("Correct! ❤️", true);
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                showQuestion();
            } else {
                // Should not reach here with isFinal logic, but safe fallback
                celebrate();
            }
        }, 1000);
    } else {
        showResult("Wrong answer! Try again.", false);
    }
}

function showResult(message, isCorrect) {
    resultMessage.textContent = message;
    resultMessage.classList.remove('hidden');
    resultMessage.className = isCorrect ? 'success' : 'error';

    // Re-trigger animation for error
    if (!isCorrect) {
        // Force reflow
        void resultMessage.offsetWidth;
        resultMessage.classList.add('error');
    }
}

function celebrate() {
    mainContainer.classList.add('hidden');
    celebrationContainer.classList.remove('hidden');

    // Fire confetti
    const duration = 5000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Start the quiz
initQuiz();
