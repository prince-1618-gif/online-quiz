document.addEventListener('DOMContentLoaded', () => {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const subject = urlParams.get('subject');
    const timeParam = urlParams.get('time');
    const subjectTitle = document.getElementById('subject-title');
    const questionText = document.getElementById('question-text');
    const optionsList = document.getElementById('options-list');
    const nextBtn = document.getElementById('next-btn');
    const markReviewBtn = document.getElementById('mark-review-btn'); // New button
    const currentQSpan = document.getElementById('current-q');
    const totalQSpan = document.getElementById('total-q');
    const timeDisplay = document.getElementById('time');
    const numericGrid = document.getElementById('questions-numeric-grid');

    // Get current user to create user-specific storage keys
    const currentUser = localStorage.getItem('currentUser');
    const pointsKey = `${currentUser}_userTotalPoints`;
    const activitiesKey = `${currentUser}_recentActivities`;

    let currentQuestionIndex = 0;
    let score = 0;
    let questions = [];
    let timerInterval;
    let totalTime = (parseInt(timeParam) || 15) * 60; // Default to 15 min if not set

    // --- This function loads questions from the local quizData object ---
    function getQuestions(subject) {
        console.log(`Loading questions for subject: ${subject}`);
        return quizData[subject];
    }

    // Load Questions based on Subject
    if (!subject) {
        subjectTitle.textContent = "No Subject Selected";
        questionText.textContent = "Please go back to the dashboard and select a subject to start a quiz.";
        if (nextBtn) nextBtn.style.display = 'none';
        if (numericGrid) numericGrid.parentElement.style.display = 'none';
    } else {
        let allQuestions = getQuestions(subject);

        if (allQuestions) {
            const questionLimit = parseInt(timeParam) || 15;

            // Separate real and placeholder questions
            const realQuestions = allQuestions.filter(q => !q.question.includes('(Placeholder)'));
            const placeholderQuestions = allQuestions.filter(q => q.question.includes('(Placeholder)'));

            // Shuffle real questions
            for (let i = realQuestions.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [realQuestions[i], realQuestions[j]] = [realQuestions[j], realQuestions[i]];
            }

            // Take real questions first, then fill with placeholders if needed
            questions = realQuestions;
            if (questions.length < questionLimit) {
                const needed = questionLimit - questions.length;
                questions = questions.concat(placeholderQuestions.slice(0, needed));
            }

            // Final slice and map to add state
            questions = questions.slice(0, questionLimit).map(q => ({
                ...q,
                isVisited: false,
                isAnswered: false,
                isMarkedForReview: false,
                userAnswer: null
            }));

            subjectTitle.textContent = subject.replace('-', ' ').toUpperCase();
            totalQSpan.textContent = questions.length;

            startTimer(); // Start global timer
            createNavigationPalette();
            updatePalette(); // Initial palette state
            loadQuestion();
        } else {
            subjectTitle.textContent = "Subject Not Found";
            questionText.textContent = "Could not load questions for this subject. Please try again or select a different one.";
            if (nextBtn) nextBtn.style.display = "none";
            if (numericGrid) numericGrid.parentElement.style.display = "none";
        }
    }

    // Function to generate sidebar buttons dynamically
    function createNavigationPalette() {
        if (!numericGrid) return;
        numericGrid.innerHTML = '';
        questions.forEach((_, index) => {
            const btn = document.createElement('button');
            btn.textContent = index + 1;
            btn.classList.add('num-btn', 'not-visited'); // Default state
            btn.addEventListener('click', () => jumpToQuestion(index));
            numericGrid.appendChild(btn);
        });
    }

    // Function to handle jumping to a specific question
    function jumpToQuestion(index) {
        currentQuestionIndex = index;
        loadQuestion();
    }

    // Function to load a single question
    function loadQuestion() {
        if (currentQuestionIndex >= questions.length) return;

        const currentQuestion = questions[currentQuestionIndex];
        currentQuestion.isVisited = true; // Mark as visited

        questionText.textContent = currentQuestion.question;
        optionsList.innerHTML = '';
        currentQSpan.textContent = currentQuestionIndex + 1;

        currentQuestion.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            // If an answer was already selected, show it
            if (currentQuestion.userAnswer === index) {
                button.classList.add('selected');
            }
            button.addEventListener('click', () => selectOption(button, index));
            optionsList.appendChild(button);
        });

        // Update Mark for Review button text based on current question's state
        if (markReviewBtn) {
            markReviewBtn.textContent = currentQuestion.isMarkedForReview ? 'Unmark Review' : 'Mark for Review';
        }

        updatePalette();
    }

    // Function to update the question palette styles
    function updatePalette() {
        if (!numericGrid) return;
        const numButtons = document.querySelectorAll('.num-btn');
        numButtons.forEach((btn, idx) => {
            const qState = questions[idx];
            btn.classList.remove('active', 'answered', 'not-visited', 'visited', 'marked-for-review');

            if (qState.isAnswered) {
                btn.classList.add('answered');
            } else if (qState.isVisited) {
                btn.classList.add('visited');
            } else {
                btn.classList.add('not-visited');
            }

            if (qState.isMarkedForReview) {
                btn.classList.add('marked-for-review');
            }

            if (idx === currentQuestionIndex) {
                btn.classList.add('active');
            }
        });
    }

    // Function to update the counts in the palette legend
    function updatePaletteCounts() {
        let answeredCount = 0;
        let notAnsweredCount = 0;
        let markedCount = 0;
        let notVisitedCount = 0;

        questions.forEach(q => {
            if (q.isAnswered) answeredCount++;
            if (q.isVisited && !q.isAnswered) notAnsweredCount++;
            if (q.isMarkedForReview) markedCount++;
            if (!q.isVisited) notVisitedCount++;
        });

        document.getElementById('answered-count').textContent = answeredCount;
        document.getElementById('not-answered-count').textContent = notAnsweredCount;
        document.getElementById('marked-count').textContent = markedCount;
        document.getElementById('not-visited-count').textContent = questions.length - (answeredCount + notAnsweredCount);
    }

    // Function to handle option selection
    function selectOption(selectedButton, index) {
        questions[currentQuestionIndex].userAnswer = index;
        questions[currentQuestionIndex].isAnswered = true;

        const options = document.querySelectorAll('.option-btn');
        options.forEach(btn => {
            btn.classList.remove('selected');
        });
        options[index].classList.add('selected');
    }

    // Function to start the quiz timer
    function startTimer() {
        updateTimeDisplay();

        timerInterval = setInterval(() => {
            totalTime--;
            updateTimeDisplay();

            if (totalTime <= 0) {
                clearInterval(timerInterval);
                alert("Time's up!");
                showResults();
            }
        }, 1000);
    }

    // Function to handle moving to the next question
    function handleNextQuestion(autoMove = false) {
        const currentQuestion = questions[currentQuestionIndex];
        if (!autoMove && currentQuestion.userAnswer === null) {
            alert("Please select an option!");
            return;
        }

        // Score is calculated only when moving to the next question
        if (currentQuestion.userAnswer === currentQuestion.answer) {
            score += 6;
            let totalPoints = parseInt(localStorage.getItem(pointsKey)) || 0;
            localStorage.setItem(pointsKey, totalPoints + 6);
        } else {
            score -= 1.50;
        }

        currentQuestionIndex++;
        selectedOptionIndex = null;

        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            // All questions answered, calculate final score for the last question
            showResults();
        }
    }

    // Function to handle Mark for Review
    function handleMarkForReview() {
        const currentQuestion = questions[currentQuestionIndex];
        currentQuestion.isMarkedForReview = !currentQuestion.isMarkedForReview;
        // Toggle button text
        if (markReviewBtn) {
            markReviewBtn.textContent = currentQuestion.isMarkedForReview ? 'Unmark Review' : 'Mark for Review';
        }
        updatePalette();
    }

    if (markReviewBtn) {
        markReviewBtn.addEventListener('click', handleMarkForReview);
    }

    // Function to update the timer display
    function updateTimeDisplay() {
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;
        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    nextBtn.addEventListener('click', () => handleNextQuestion(false));
    
    // Function to show quiz results
    function showResults() {
        clearInterval(timerInterval); // Stop timer

        // Note: The current scoring logic calculates score on 'Next' click.
        // The last question's score isn't processed if time runs out or it's the last one.
        // This could be improved, but for now, we'll stick to the existing logic.
        // Save Activity to LocalStorage
        const activity = {
            subject: subject,
            score: score,
            total: questions.length * 6,
            date: new Date().toLocaleDateString()
        };
        let activities = JSON.parse(localStorage.getItem(activitiesKey)) || [];
        activities.unshift(activity); // Add to top
        if (activities.length > 50) activities.pop(); // Keep last 50
        localStorage.setItem(activitiesKey, JSON.stringify(activities));

        // Result page layout full block banana taaki sidebar us samay chup jaye
        const layoutWrapper = document.querySelector('.quiz-layout');
        if (layoutWrapper) {
            layoutWrapper.innerHTML = `
                <div class="quiz-container" style="max-width: 600px; margin: 0 auto;">
                    <h2>Quiz Completed!</h2>
                    <p style="font-size: 1.5rem; margin: 20px 0;">Your Score: ${score} / ${questions.length * 6}</p>
                    <a href="inside.html" style="text-decoration: none; background: #6C63FF; color: white; padding: 10px 20px; border-radius: 5px; display: inline-block;">Back to Dashboard</a>
                </div>
            `;
        }
    }
});