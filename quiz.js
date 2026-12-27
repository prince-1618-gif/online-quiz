document.addEventListener('DOMContentLoaded', () => {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const subject = urlParams.get('subject');
    const timeParam = urlParams.get('time');
    const subjectTitle = document.getElementById('subject-title');
    const questionText = document.getElementById('question-text');
    const optionsList = document.getElementById('options-list');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const markReviewBtn = document.getElementById('mark-review-btn');
    const submitQuizBtn = document.getElementById('submit-quiz-btn');
    const currentQSpan = document.getElementById('current-q');
    const totalQSpan = document.getElementById('total-q');
    const timeDisplay = document.getElementById('time');
    const numericGrid = document.getElementById('questions-numeric-grid');

    // Get current user to create user-specific storage keys
    const currentUser = localStorage.getItem('currentUser');
    const pointsKey = currentUser ? `${currentUser}_userTotalPoints` : null;
    const activitiesKey = currentUser ? `${currentUser}_recentActivities` : null;

    let currentQuestionIndex = 0;
    let questions = [];
    let timerInterval;
    let isSubmitted = false;
    let totalTime = (parseInt(timeParam, 10) || 15) * 60; // Default to 15 min if not set

    function getQuestions(subjectKey) {
        return typeof quizData !== 'undefined' ? quizData[subjectKey] : null;
    }

    // Load Questions based on Subject
    if (!subject) {
        subjectTitle.textContent = "No Subject Selected";
        questionText.textContent = "Please go back to the dashboard and select a subject to start a quiz.";
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        if (markReviewBtn) markReviewBtn.style.display = 'none';
        if (numericGrid) numericGrid.parentElement.style.display = 'none';
    } else {
        const allQuestions = getQuestions(subject);

        if (allQuestions && allQuestions.length > 0) {
            const questionLimit = parseInt(timeParam, 10) || 15;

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

            questions = questions.slice(0, questionLimit).map(q => ({
                ...q,
                isVisited: false,
                isAnswered: false,
                isMarkedForReview: false,
                userAnswer: null
            }));

            subjectTitle.textContent = subject.replace(/-/g, ' ').toUpperCase();
            totalQSpan.textContent = questions.length;

            startTimer();
            createNavigationPalette();
            loadQuestion();
        } else {
            subjectTitle.textContent = "Subject Not Found";
            questionText.textContent = "Could not load questions for this subject. Please try again or select a different one.";
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'none';
            if (markReviewBtn) markReviewBtn.style.display = 'none';
            if (numericGrid) numericGrid.parentElement.style.display = 'none';
        }
    }

    // Generate sidebar palette buttons dynamically
    function createNavigationPalette() {
        if (!numericGrid) return;
        numericGrid.innerHTML = '';
        questions.forEach((_, index) => {
            const btn = document.createElement('button');
            btn.textContent = index + 1;
            btn.classList.add('num-btn', 'not-visited');
            btn.addEventListener('click', () => jumpToQuestion(index));
            numericGrid.appendChild(btn);
        });
    }

    function jumpToQuestion(index) {
        currentQuestionIndex = index;
        loadQuestion();
    }

    function loadQuestion() {
        if (currentQuestionIndex < 0 || currentQuestionIndex >= questions.length) return;

        const currentQuestion = questions[currentQuestionIndex];
        currentQuestion.isVisited = true;

        questionText.textContent = currentQuestion.question;
        optionsList.innerHTML = '';
        currentQSpan.textContent = currentQuestionIndex + 1;

        currentQuestion.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            if (currentQuestion.userAnswer === index) {
                button.classList.add('selected');
            }
            button.addEventListener('click', () => selectOption(index));
            optionsList.appendChild(button);
        });

        if (prevBtn) {
            prevBtn.disabled = currentQuestionIndex === 0;
        }
        if (nextBtn) {
            nextBtn.textContent = currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next';
        }
        if (markReviewBtn) {
            markReviewBtn.textContent = currentQuestion.isMarkedForReview ? 'Unmark Review' : 'Mark for Review';
        }

        updatePalette();
    }

    function updatePalette() {
        if (!numericGrid) return;
        const numButtons = document.querySelectorAll('.num-btn');
        numButtons.forEach((btn, idx) => {
            const qState = questions[idx];
            btn.classList.remove('active', 'answered', 'not-visited', 'visited', 'marked-for-review');

            if (qState.isMarkedForReview) {
                btn.classList.add('marked-for-review');
            } else if (qState.isAnswered) {
                btn.classList.add('answered');
            } else if (qState.isVisited) {
                btn.classList.add('visited');
            } else {
                btn.classList.add('not-visited');
            }

            if (idx === currentQuestionIndex) {
                btn.classList.add('active');
            }
        });

        updatePaletteCounts();
    }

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

        const answeredEl = document.getElementById('answered-count');
        const notAnsweredEl = document.getElementById('not-answered-count');
        const markedEl = document.getElementById('marked-count');
        const notVisitedEl = document.getElementById('not-visited-count');

        if (answeredEl) answeredEl.textContent = answeredCount;
        if (notAnsweredEl) notAnsweredEl.textContent = notAnsweredCount;
        if (markedEl) markedEl.textContent = markedCount;
        if (notVisitedEl) notVisitedEl.textContent = notVisitedCount;
    }

    function selectOption(index) {
        questions[currentQuestionIndex].userAnswer = index;
        questions[currentQuestionIndex].isAnswered = true;

        const options = document.querySelectorAll('.option-btn');
        options.forEach(btn => btn.classList.remove('selected'));
        if (options[index]) {
            options[index].classList.add('selected');
        }

        updatePalette();
    }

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

    function handleNextQuestion() {
        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            loadQuestion();
        } else {
            const unanswered = questions.filter(q => !q.isAnswered).length;
            const msg = unanswered > 0
                ? `You have ${unanswered} unanswered question(s). Submit quiz now?`
                : 'Submit quiz and view your score?';
            if (confirm(msg)) {
                showResults();
            }
        }
    }

    function handlePrevQuestion() {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadQuestion();
        }
    }

    function handleMarkForReview() {
        const currentQuestion = questions[currentQuestionIndex];
        currentQuestion.isMarkedForReview = !currentQuestion.isMarkedForReview;
        if (markReviewBtn) {
            markReviewBtn.textContent = currentQuestion.isMarkedForReview ? 'Unmark Review' : 'Mark for Review';
        }
        updatePalette();
    }

    function updateTimeDisplay() {
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;
        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    if (prevBtn) prevBtn.addEventListener('click', handlePrevQuestion);
    if (nextBtn) nextBtn.addEventListener('click', handleNextQuestion);
    if (markReviewBtn) markReviewBtn.addEventListener('click', handleMarkForReview);
    if (submitQuizBtn) {
        submitQuizBtn.addEventListener('click', () => {
            const unanswered = questions.filter(q => !q.isAnswered).length;
            const msg = unanswered > 0
                ? `You have ${unanswered} unanswered question(s). Are you sure you want to submit?`
                : 'Are you sure you want to submit the quiz?';
            if (confirm(msg)) {
                showResults();
            }
        });
    }

    // Calculate score accurately across all questions and display results
    function showResults() {
        if (isSubmitted) return;
        isSubmitted = true;
        clearInterval(timerInterval);

        let correctCount = 0;
        let wrongCount = 0;
        let unansweredCount = 0;

        questions.forEach(q => {
            if (q.userAnswer === null) {
                unansweredCount++;
            } else if (q.userAnswer === q.answer) {
                correctCount++;
            } else {
                wrongCount++;
            }
        });

        const finalScore = correctCount * 6 - wrongCount * 1.5;
        const maxScore = questions.length * 6;

        if (pointsKey && activitiesKey) {
            const totalPoints = parseInt(localStorage.getItem(pointsKey), 10) || 0;
            localStorage.setItem(pointsKey, totalPoints + correctCount * 6);

            const activity = {
                subject: subject,
                score: finalScore,
                total: maxScore,
                date: new Date().toLocaleDateString()
            };
            const activities = JSON.parse(localStorage.getItem(activitiesKey)) || [];
            activities.unshift(activity);
            if (activities.length > 50) activities.pop();
            localStorage.setItem(activitiesKey, JSON.stringify(activities));
        }

        const layoutWrapper = document.querySelector('.quiz-layout');
        if (layoutWrapper) {
            layoutWrapper.innerHTML = `
                <div class="quiz-container" style="max-width: 600px; margin: 0 auto;">
                    <h2>Quiz Completed!</h2>
                    <p style="font-size: 1.5rem; margin: 20px 0; font-weight: 600;">Your Score: ${finalScore} / ${maxScore}</p>
                    <div style="display: flex; justify-content: center; gap: 20px; margin-bottom: 25px; font-size: 0.95rem; color: #555;">
                        <span style="color: #2e7d32;">Correct: ${correctCount}</span>
                        <span style="color: #c62828;">Wrong: ${wrongCount}</span>
                        <span>Unanswered: ${unansweredCount}</span>
                    </div>
                    <a href="inside.html" style="text-decoration: none; background: #6C63FF; color: white; padding: 12px 24px; border-radius: 8px; display: inline-block; font-weight: 600;">Back to Dashboard</a>
                </div>
            `;
        }
    }
});
