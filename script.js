// Questions structured with various types
const questions = [
    {
        type: 'single',
        question: "What is the capital of Japan?",
        options: ["Berlin", "Tokyo", "Seoul", "Beijing"],
        answer: "Tokyo"
    },
    {
        type: 'multi',
        question: "Which of the following are programming languages? (Select all that apply)",
        options: ["HTML", "Python", "Cucumber", "JavaScript"],
        answer: ["Python", "JavaScript"]
    },
    {
        type: 'text',
        question: "Fill in the Blank: A group of lions is called a ______.",
        answer: "pride"
    },
    {
        type: 'single',
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        answer: "Mars"
    },
    {
        type: 'multi',
        question: "Which of these animals are mammals? (Select all that apply)",
        options: ["Shark", "Whale", "Dolphin", "Crocodile"],
        answer: ["Whale", "Dolphin"]
    }
];

// State variables
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionProgress = document.getElementById('question-progress');
const scoreDisplay = document.getElementById('score-display');
const questionText = document.getElementById('question-text');
const instructionText = document.getElementById('instruction-text');
const optionsContainer = document.getElementById('options-container');

// Start Quiz
startBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
});

// Restart Quiz
restartBtn.addEventListener('click', () => {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});

// Load the current question
function loadQuestion() {
    const q = questions[currentQuestionIndex];
    questionText.textContent = q.question;
    questionProgress.textContent = `Question ${currentQuestionIndex + 1} / ${questions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Render inputs based on question type
    if (q.type === 'single') {
        instructionText.textContent = "Select exactly one answer.";
        q.options.forEach((opt, index) => {
            const label = document.createElement('label');
            label.className = 'option-label';
            label.innerHTML = `<input type="radio" name="answer" value="${opt}"> ${opt}`;
            optionsContainer.appendChild(label);
        });
    } else if (q.type === 'multi') {
        instructionText.textContent = "Select all applicable answers.";
        q.options.forEach((opt, index) => {
            const label = document.createElement('label');
            label.className = 'option-label';
            label.innerHTML = `<input type="checkbox" name="answer" value="${opt}"> ${opt}`;
            optionsContainer.appendChild(label);
        });
    } else if (q.type === 'text') {
        instructionText.textContent = "Type your answer in the box below.";
        const input = document.createElement('input');
        input.type = 'text';
        input.id = 'text-answer';
        input.className = 'text-input';
        input.placeholder = 'Your answer here...';
        optionsContainer.appendChild(input);
    }
}

// Next Button Click logic
nextBtn.addEventListener('click', () => {
    if (validateAndScoreAnswer()) {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }
});

// Check if answer is right, update score, handle errors
function validateAndScoreAnswer() {
    const q = questions[currentQuestionIndex];
    let isCorrect = false;
    let answered = false;

    if (q.type === 'single') {
        const selected = document.querySelector('input[name="answer"]:checked');
        if (!selected) {
            alert("Please select an answer.");
            return false;
        }
        answered = true;
        if (selected.value === q.answer) isCorrect = true;
    } 
    else if (q.type === 'multi') {
        const selectedElements = document.querySelectorAll('input[name="answer"]:checked');
        if (selectedElements.length === 0) {
            alert("Please select at least one answer.");
            return false;
        }
        answered = true;
        const selectedValues = Array.from(selectedElements).map(el => el.value);
        
        // Check if arrays match perfectly
        if (selectedValues.length === q.answer.length) {
            const sortedSelected = [...selectedValues].sort();
            const sortedAnswer = [...q.answer].sort();
            isCorrect = sortedSelected.every((val, index) => val === sortedAnswer[index]);
        }
    } 
    else if (q.type === 'text') {
        const ans = document.getElementById('text-answer').value.trim();
        if (ans === "") {
            alert("Please type an answer.");
            return false;
        }
        answered = true;
        if (ans.toLowerCase() === q.answer.toLowerCase()) isCorrect = true;
    }

    if (answered && isCorrect) {
        score++;
    }
    
    return true; // We processed the answer successfully, move to next
}

// Display final results
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    const finalScoreEl = document.getElementById('final-score');
    finalScoreEl.textContent = `${score} / ${questions.length}`;
    
    const feedback = document.getElementById('feedback-message');
    const percentage = score / questions.length;
    
    if (percentage === 1) {
        feedback.textContent = "Perfect! You're a genius!";
        feedback.style.color = "#28a745";
    } else if (percentage >= 0.6) {
        feedback.textContent = "Great job! Very impressive.";
        feedback.style.color = "#007bff";
    } else {
        feedback.textContent = "Good try! Time to study up a bit.";
        feedback.style.color = "#dc3545";
    }
}