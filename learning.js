// Learning Activities and Quiz Management

// Learning Activities Data
const learningActivities = {
    math: {
        title: "Math Challenge",
        icon: "fas fa-calculator",
        questions: [
            { question: "What is 15 + 27?", options: ["40", "42", "45", "47"], correct: 1 },
            { question: "What is 8 × 7?", options: ["54", "56", "58", "64"], correct: 1 },
            { question: "What is 144 ÷ 12?", options: ["11", "12", "13", "14"], correct: 1 },
            { question: "What is 25% of 80?", options: ["15", "20", "25", "30"], correct: 1 },
            { question: "What comes next: 2, 4, 8, 16, ?", options: ["24", "28", "32", "36"], correct: 2 }
        ]
    },
    science: {
        title: "Science Explorer",
        icon: "fas fa-flask",
        questions: [
            { question: "What gas do plants take in during photosynthesis?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 1 },
            { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], correct: 1 },
            { question: "What is the closest star to Earth?", options: ["Mars", "Venus", "The Sun", "Jupiter"], correct: 2 },
            { question: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Silver"], correct: 2 },
            { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 }
        ]
    },
    english: {
        title: "Word Wizard",
        icon: "fas fa-book",
        questions: [
            { question: "What is the plural of 'child'?", options: ["childs", "children", "childes", "child"], correct: 1 },
            { question: "Which word is a synonym for 'happy'?", options: ["sad", "angry", "joyful", "tired"], correct: 2 },
            { question: "What type of word is 'quickly'?", options: ["noun", "verb", "adjective", "adverb"], correct: 3 },
            { question: "Which sentence is correct?", options: ["I are going", "I is going", "I am going", "I be going"], correct: 2 },
            { question: "What is the opposite of 'brave'?", options: ["coward", "strong", "smart", "kind"], correct: 0 }
        ]
    },
    geography: {
        title: "World Explorer",
        icon: "fas fa-globe",
        questions: [
            { question: "What is the capital of India?", options: ["Mumbai", "Delhi", "New Delhi", "Kolkata"], correct: 2 },
            { question: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
            { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "Which river is the longest in the world?", options: ["Amazon", "Nile", "Ganges", "Mississippi"], correct: 1 },
            { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Malta"], correct: 1 }
        ]
    },
    puzzle: {
        title: "Logic Puzzles",
        icon: "fas fa-puzzle-piece",
        questions: [
            { question: "If today is Monday, what day will it be in 10 days?", options: ["Wednesday", "Thursday", "Friday", "Saturday"], correct: 1 },
            { question: "A farmer has 17 sheep, all but 9 die. How many are left?", options: ["8", "9", "10", "0"], correct: 1 },
            { question: "What comes next: A, C, E, G, ?", options: ["H", "I", "J", "K"], correct: 1 },
            { question: "If you're in a race and pass the person in 2nd place, what place are you in?", options: ["1st", "2nd", "3rd", "4th"], correct: 1 },
            { question: "How many months have 28 days?", options: ["1", "2", "11", "12"], correct: 3 }
        ]
    },
    general: {
        title: "General Knowledge",
        icon: "fas fa-lightbulb",
        questions: [
            { question: "Who wrote 'Harry Potter'?", options: ["J.R.R. Tolkien", "J.K. Rowling", "Roald Dahl", "C.S. Lewis"], correct: 1 },
            { question: "How many colors are in a rainbow?", options: ["5", "6", "7", "8"], correct: 2 },
            { question: "What is the fastest land animal?", options: ["Lion", "Cheetah", "Horse", "Deer"], correct: 1 },
            { question: "Which instrument has 88 keys?", options: ["Guitar", "Violin", "Piano", "Flute"], correct: 2 },
            { question: "What do you call a baby cat?", options: ["Puppy", "Kitten", "Cub", "Calf"], correct: 1 }
        ]
    }
};

// Quiz state
let currentActivity = null;
let currentQuestionIndex = 0;
let score = 0;
let quizAnswers = [];

// Start learning activity
function startLearningActivity(activityType) {
    currentActivity = learningActivities[activityType];
    currentQuestionIndex = 0;
    score = 0;
    quizAnswers = [];
    
    if (!currentActivity) {
        showNotification('Activity not found!', 'error');
        return;
    }
    
    // Hide all sections and show quiz
    document.querySelectorAll('.kids-section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById('learning-quiz').classList.add('active');
    
    // Update quiz header
    document.querySelector('#learning-quiz h2').innerHTML = 
        `<i class="${currentActivity.icon}"></i> ${currentActivity.title}`;
    
    showQuestion();
}

function showQuestion() {
    const question = currentActivity.questions[currentQuestionIndex];
    const quizContainer = document.getElementById('quiz-container');
    
    quizContainer.innerHTML = `
        <div class="question-header">
            <span class="question-number">Question ${currentQuestionIndex + 1} of ${currentActivity.questions.length}</span>
            <span class="score">Score: ${score}/${currentQuestionIndex}</span>
        </div>
        
        <div class="question-card">
            <div class="question-text">${question.question}</div>
            
            <div class="options-container">
                ${question.options.map((option, index) => `
                    <button class="option-btn" onclick="selectAnswer(${index})">
                        <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                        <span class="option-text">${option}</span>
                    </button>
                `).join('')}
            </div>
        </div>
        
        <div class="quiz-progress">
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${((currentQuestionIndex + 1) / currentActivity.questions.length) * 100}%"></div>
            </div>
        </div>
    `;
}

function selectAnswer(selectedIndex) {
    const question = currentActivity.questions[currentQuestionIndex];
    const isCorrect = selectedIndex === question.correct;
    
    // Store answer
    quizAnswers.push({
        questionIndex: currentQuestionIndex,
        selectedAnswer: selectedIndex,
        correctAnswer: question.correct,
        isCorrect: isCorrect
    });
    
    // Update score
    if (isCorrect) {
        score++;
        earnLearningPoint(currentActivity.title);
    }
    
    // Show result for this question
    showQuestionResult(selectedIndex, question.correct, isCorrect);
    
    // Move to next question after delay
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentActivity.questions.length) {
            showQuestion();
        } else {
            showQuizResults();
        }
    }, 2000);
}

function showQuestionResult(selectedIndex, correctIndex, isCorrect) {
    const options = document.querySelectorAll('.option-btn');
    
    // Disable all options
    options.forEach(option => option.disabled = true);
    
    // Highlight correct and selected answers
    options[correctIndex].classList.add('correct');
    if (!isCorrect) {
        options[selectedIndex].classList.add('incorrect');
    }
    
    // Show feedback
    const feedback = document.createElement('div');
    feedback.className = `question-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedback.innerHTML = isCorrect ? 
        '<i class="fas fa-check-circle"></i> Correct! +1 Learning Point' :
        '<i class="fas fa-times-circle"></i> Incorrect. Better luck next time!';
    
    document.querySelector('.question-card').appendChild(feedback);
}

function showQuizResults() {
    const percentage = Math.round((score / currentActivity.questions.length) * 100);
    let performanceMessage = '';
    let performanceClass = '';
    
    if (percentage >= 80) {
        performanceMessage = 'Excellent work! 🌟';
        performanceClass = 'excellent';
    } else if (percentage >= 60) {
        performanceMessage = 'Good job! 👍';
        performanceClass = 'good';
    } else {
        performanceMessage = 'Keep practicing! 💪';
        performanceClass = 'needs-practice';
    }
    
    document.getElementById('quiz-container').innerHTML = `
        <div class="quiz-results ${performanceClass}">
            <div class="results-header">
                <i class="${currentActivity.icon}"></i>
                <h3>${currentActivity.title} Complete!</h3>
            </div>
            
            <div class="score-display">
                <div class="score-circle">
                    <span class="score-text">${score}/${currentActivity.questions.length}</span>
                    <span class="percentage">${percentage}%</span>
                </div>
            </div>
            
            <div class="performance-message">${performanceMessage}</div>
            
            <div class="points-earned">
                <i class="fas fa-star"></i>
                You earned ${score} Learning Point${score !== 1 ? 's' : ''}!
            </div>
            
            <div class="results-actions">
                <button class="btn-primary" onclick="retryQuiz()">
                    <i class="fas fa-redo"></i> Try Again
                </button>
                <button class="btn-secondary" onclick="backToLearning()">
                    <i class="fas fa-arrow-left"></i> Back to Activities
                </button>
            </div>
        </div>
    `;
}

function retryQuiz() {
    if (currentActivity) {
        currentQuestionIndex = 0;
        score = 0;
        quizAnswers = [];
        showQuestion();
    }
}

function backToLearning() {
    currentActivity = null;
    document.getElementById('learning-quiz').classList.remove('active');
    document.getElementById('kids-learning-section').classList.add('active');
    
    // Reactivate learning tab
    document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelector('[onclick="showKidsSection(\'learning\')"]').closest('.nav-tab').classList.add('active');
}

// Fun fact generator
function generateFunFact() {
    const funFacts = [
        "🐙 An octopus has three hearts!",
        "🦋 Butterflies taste with their feet!",
        "🐘 Elephants can't jump!",
        "🌟 A group of stars is called a constellation!",
        "🐧 Penguins can't fly but they're excellent swimmers!",
        "🍯 Honey never spoils - it can last forever!",
        "🦒 A giraffe's tongue is about 20 inches long!",
        "🌈 You can't see a rainbow from space!",
        "🦈 Sharks have been around longer than trees!",
        "🐨 Koalas sleep up to 22 hours a day!"
    ];
    
    const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
    document.getElementById('fun-fact-display').textContent = randomFact;
    
    // Just show the fun fact without earning points
    showNotification('Here\'s an amazing fun fact! 🌟');
}

// Daily challenge
function startDailyChallenge() {
    // Pick a random activity for daily challenge
    const activities = Object.keys(learningActivities);
    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    
    showNotification(`Today's challenge: ${learningActivities[randomActivity].title}! 🎯`);
    startLearningActivity(randomActivity);
}

// Add learning notification for rewards section
function addLearningNotification(activityName) {
    const notification = {
        id: Date.now(),
        type: 'learning_point',
        title: 'Learning Point Earned! 🌟',
        description: `Great job in ${activityName}! Keep up the excellent work!`,
        timestamp: new Date().toISOString(),
        seen: false,
        icon: 'fas fa-star',
        color: '#f39c12'
    };
    
    rewardNotifications.unshift(notification);
    
    // Keep only last 20 notifications
    if (rewardNotifications.length > 20) {
        rewardNotifications = rewardNotifications.slice(0, 20);
    }
    
    // Update rewards section if it's currently visible
    if (document.getElementById('kids-rewards-section').classList.contains('active')) {
        loadRewardNotifications();
    }
}
