document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let currentSubject = null;
    let currentChapterId = null;
    let flashcardIndex = 0;
    let flashcards = [];
    let completedChapters = JSON.parse(localStorage.getItem('completedChapters')) || [];
    let starredFlashcards = JSON.parse(localStorage.getItem('starredFlashcards')) || [];
    
    // Quiz State
    let quizIndex = 0;
    let quizScore = 0;
    let quizQuestions = [];

    let pomodoroInterval;
    let pomodoroTimeLeft = 25 * 60; // 25 minutes in seconds
    let isPomodoroRunning = false;
    let isPomodoroBreak = false;

    // Daily Goals State
    let chaptersCompletedToday = parseInt(localStorage.getItem('chaptersCompletedToday')) || 0;
    let lastGoalDate = localStorage.getItem('lastGoalDate') || new Date().toDateString();

    // SRS State (Maps flashcard Question text to its SRS data {nextReview: Date, interval: days})
    let srsData = JSON.parse(localStorage.getItem('srsData')) || {};

    // Mock Test State
    let mockQuestions = [];
    let mockIndex = 0;
    let mockScore = 0;
    let mockTimerInterval;
    let mockTimeLeft = 60 * 60; // 60 minutes
    
    // Whiteboard State
    let wbActive = false;
    let isDrawing = false;
    let wbColor = 'white';
    let wbMode = 'draw';

    // --- DOM Elements ---
    const sidebarNav = document.getElementById('sidebarNav');
    const searchInput = document.getElementById('searchInput');
    const welcomeScreen = document.querySelector('.welcome-screen');
    const chapterView = document.getElementById('chapterView');
    const chapterTitle = document.getElementById('chapterTitle');
    const breadcrumb = document.getElementById('breadcrumb');
    
    const notesContent = document.getElementById('notesContent');
    const pointsList = document.getElementById('pointsList');
    
    // Flashcard DOM
    const flashcardEl = document.getElementById('flashcard');
    const flashcardQ = document.getElementById('flashcardQ');
    const flashcardA = document.getElementById('flashcardA');
    const prevCardBtn = document.getElementById('prevCard');
    const nextCardBtn = document.getElementById('nextCard');
    const cardCounter = document.getElementById('cardCounter');
    const flashcardStar = document.getElementById('flashcardStar');
    const starredNavBtn = document.getElementById('starredNavBtn');

    // Progress & Theme DOM
    const markCompleteBtn = document.getElementById('markCompleteBtn');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    
    // Header Widgets
    const pomodoroBtn = document.getElementById('pomodoroBtn');
    const pomodoroTimeEl = document.getElementById('pomodoroTime');
    const streakDaysEl = document.getElementById('streakDays');
    const dailyGoalWidget = document.getElementById('dailyGoalWidget');
    const dailyGoalText = document.getElementById('dailyGoalText');
    const wbToggleBtn = document.getElementById('wbToggleBtn');
    
    // Quiz DOM
    const quizSetupScreen = document.getElementById('quizSetupScreen');
    const quizActiveScreen = document.getElementById('quizActiveScreen');
    const quizScoreScreen = document.getElementById('quizScoreScreen');
    const startQuizBtn = document.getElementById('startQuizBtn');
    const nextQuizBtn = document.getElementById('nextQuizBtn');
    const restartQuizBtn = document.getElementById('restartQuizBtn');
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizProgress = document.getElementById('quizProgress');
    const quizScoreDisplay = document.getElementById('quizScoreDisplay');
    const finalScoreCircle = document.getElementById('finalScoreCircle');
    const finalScoreText = document.getElementById('finalScoreText');

    // SRS DOM
    const srsControls = document.getElementById('srsControls');
    const srsBtns = document.querySelectorAll('.srs-btn');

    // Grand Mock Test DOM
    const startGrandMockBtn = document.getElementById('startGrandMockBtn');
    const grandMockScreen = document.getElementById('grandMockScreen');
    const mockActiveView = document.getElementById('mockActiveView');
    const mockResultView = document.getElementById('mockResultView');
    const mockTimer = document.getElementById('mockTimer');
    const mockProgress = document.getElementById('mockProgress');
    const mockQuestion = document.getElementById('mockQuestion');
    const mockOptions = document.getElementById('mockOptions');
    const mockNextBtn = document.getElementById('mockNextBtn');
    const endMockBtn = document.getElementById('endMockBtn');
    const mockFinalScore = document.getElementById('mockFinalScore');
    const closeMockBtn = document.getElementById('closeMockBtn');

    // Whiteboard DOM
    const whiteboardCanvas = document.getElementById('whiteboardCanvas');
    const wbCtx = whiteboardCanvas ? whiteboardCanvas.getContext('2d') : null;
    const whiteboardTools = document.getElementById('whiteboardTools');
    const wbColorBtns = document.querySelectorAll('.wb-btn:not(#wbEraser):not(#wbClear):not(#wbClose)');
    const wbEraser = document.getElementById('wbEraser');
    const wbClear = document.getElementById('wbClear');
    const wbClose = document.getElementById('wbClose');

    // Home Button DOM
    const homeBtn = document.getElementById('homeBtn');

    // Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.querySelector('.sidebar');

    // --- Initialization ---
    let currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    if(themeToggleBtn) {
        themeToggleBtn.innerHTML = currentTheme === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }

    // Reset daily goals if a new day
    if (lastGoalDate !== new Date().toDateString()) {
        chaptersCompletedToday = 0;
        localStorage.setItem('chaptersCompletedToday', 0);
        localStorage.setItem('lastGoalDate', new Date().toDateString());
    }

    renderSidebar();
    updateOverallProgress();
    checkAndUpdateStreak();
    updateDailyGoalUI();
    
    // Init Canvas size
    if (whiteboardCanvas) {
        whiteboardCanvas.width = window.innerWidth;
        whiteboardCanvas.height = window.innerHeight;
    }

    // --- Event Listeners ---

    // Home Button
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            welcomeScreen.classList.remove('hidden');
            chapterView.classList.add('hidden');
            breadcrumb.innerHTML = '<span>Welcome</span>';
            document.querySelectorAll('.chapter-item').forEach(el => el.classList.remove('active'));
            currentChapterId = null;
            updateOverallProgress();
        });
    }
    
    // Theme Toggle
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('theme', currentTheme);
            themeToggleBtn.innerHTML = currentTheme === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        });
    }

    // Mark Complete
    if (markCompleteBtn) {
        markCompleteBtn.addEventListener('click', () => {
            if (!currentChapterId) return;
            if (!completedChapters.includes(currentChapterId)) {
                completedChapters.push(currentChapterId);
                localStorage.setItem('completedChapters', JSON.stringify(completedChapters));
                
                // Advance daily goal
                chaptersCompletedToday++;
                localStorage.setItem('chaptersCompletedToday', chaptersCompletedToday);
                updateDailyGoalUI();

                updateCompletionUI();
                updateOverallProgress();
            }
        });
    }

    // Mobile Sidebar Toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Search Functionality (Deep Search)
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        // Reset sidebar active state
        document.querySelectorAll('.chapter-item:not(#starredNavBtn)').forEach(item => {
            item.classList.remove('active');
            item.style.display = 'none';
        });
        document.querySelectorAll('.subject-group').forEach(sg => sg.style.display = 'none');

        if(query.length === 0) {
            // Restore everything
            document.querySelectorAll('.chapter-item').forEach(item => item.style.display = 'flex');
            document.querySelectorAll('.subject-group').forEach(sg => sg.style.display = 'block');
            return;
        }

        // Search through syllabus titles AND chapterContent notes/points
        for (const [subjKey, subjData] of Object.entries(syllabusData)) {
            let subjectHasMatch = false;
            
            const checkChapter = (ch) => {
                let match = ch.title.toLowerCase().includes(query);
                if(!match && ch.hasContent && chapterContent[ch.id]) {
                    const data = chapterContent[ch.id];
                    if (data.notes.toLowerCase().includes(query) || data.points.some(p => p.toLowerCase().includes(query))) {
                        match = true;
                    }
                }
                
                if(match) {
                    subjectHasMatch = true;
                    // find DOM element
                    const items = document.querySelectorAll('.chapter-item:not(#starredNavBtn)');
                    items.forEach(item => {
                        if(item.textContent.trim() === ch.title) {
                            item.style.display = 'flex';
                            let parent = item.closest('.subject-group');
                            if(parent) parent.style.display = 'block';
                        }
                    });
                }
            };
            
            subjData.class11.forEach(checkChapter);
            subjData.class12.forEach(checkChapter);
        }
    });

    // Tab Switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.add('hidden'));
            
            // Add active to clicked
            btn.classList.add('active');
            const targetTab = document.getElementById(btn.dataset.tab);
            targetTab.classList.remove('hidden');

            // Reset flashcard if flashcard tab opened
            if (btn.dataset.tab === 'flashcardsTab') {
                flashcardEl.classList.remove('flipped');
            }
        });
    });

    // Flashcard Interactions
    flashcardEl.addEventListener('click', (e) => {
        if (e.target.classList.contains('flashcard-star')) return; // ignore star click
        if (flashcards.length > 0) {
            flashcardEl.classList.toggle('flipped');
        }
    });

    prevCardBtn.addEventListener('click', () => {
        if (flashcardIndex > 0) {
            flashcardIndex--;
            flashcardEl.classList.remove('flipped');
            setTimeout(updateFlashcardView, 150); // wait for flip animation to start reversing
        }
    });

    nextCardBtn.addEventListener('click', () => {
        if (flashcardIndex < flashcards.length - 1) {
            flashcardIndex++;
            flashcardEl.classList.remove('flipped');
            setTimeout(updateFlashcardView, 150);
        }
    });

    // Quiz Interactions
    if (startQuizBtn) startQuizBtn.addEventListener('click', startQuiz);
    if (nextQuizBtn) nextQuizBtn.addEventListener('click', loadNextQuizQuestion);
    if (restartQuizBtn) restartQuizBtn.addEventListener('click', startQuiz);

    // Pomodoro Interactions
    if (pomodoroBtn) {
        pomodoroBtn.addEventListener('click', togglePomodoro);
        pomodoroBtn.addEventListener('dblclick', resetPomodoro);
    }

    // Flashcard Star Interaction
    if (flashcardStar) {
        flashcardStar.addEventListener('click', (e) => {
            e.stopPropagation();
            if(!flashcards || flashcards.length === 0) return;
            const currentCard = flashcards[flashcardIndex];
            
            // Check if already starred
            const existingIndex = starredFlashcards.findIndex(c => c.q === currentCard.q);
            if (existingIndex > -1) {
                starredFlashcards.splice(existingIndex, 1);
                flashcardStar.classList.remove('starred');
            } else {
                starredFlashcards.push(currentCard);
                flashcardStar.classList.add('starred');
            }
            localStorage.setItem('starredFlashcards', JSON.stringify(starredFlashcards));
        });
    }

    // Starred Nav Btn
    if (starredNavBtn) {
        starredNavBtn.addEventListener('click', () => {
            if(starredFlashcards.length === 0) {
                alert("You have no starred flashcards yet!");
                return;
            }
            
            document.querySelectorAll('.chapter-item').forEach(el => el.classList.remove('active'));
            starredNavBtn.classList.add('active');
            if (window.innerWidth <= 768) sidebar.classList.remove('active');

            currentChapterId = null;
            welcomeScreen.classList.add('hidden');
            chapterView.classList.remove('hidden');
            breadcrumb.innerHTML = `<span>My Bookmarks</span> <i class="fa-solid fa-chevron-right" style="font-size:10px;margin:0 8px"></i> <span style="color:var(--text-primary)">Starred Flashcards</span>`;
            chapterTitle.textContent = "Starred Flashcards";
            
            tabBtns[2].click(); // open flashcard tab
            notesContent.innerHTML = "<p>No notes for starred deck.</p>";
            pointsList.innerHTML = "";
            flashcards = starredFlashcards;
            flashcardIndex = 0;
            flashcardEl.classList.remove('flipped');
            updateFlashcardView();
            updateCompletionUI();
        });
    }

    // --- Whiteboard Events ---
    function closeWhiteboard() {
        wbActive = false;
        wbToggleBtn.classList.remove('active');
        whiteboardCanvas.classList.remove('active');
        whiteboardTools.classList.remove('active');
    }

    if (wbToggleBtn && whiteboardCanvas) {
        wbToggleBtn.addEventListener('click', () => {
            wbActive = !wbActive;
            if (wbActive) {
                wbToggleBtn.classList.add('active');
                whiteboardCanvas.classList.add('active');
                whiteboardTools.classList.add('active');
            } else {
                closeWhiteboard();
            }
        });

        // Close button inside the toolbar
        if (wbClose) {
            wbClose.addEventListener('click', closeWhiteboard);
        }

        whiteboardCanvas.addEventListener('mousedown', (e) => {
            if (!wbActive) return;
            isDrawing = true;
            wbCtx.beginPath();
            wbCtx.moveTo(e.clientX, e.clientY);
        });

        whiteboardCanvas.addEventListener('mousemove', (e) => {
            if (!wbActive || !isDrawing) return;
            wbCtx.lineTo(e.clientX, e.clientY);
            wbCtx.strokeStyle = wbMode === 'erase' ? (currentTheme==='light'?'#f1f5f9':'#0f172a') : wbColor;
            wbCtx.lineWidth = wbMode === 'erase' ? 20 : 3;
            wbCtx.lineCap = 'round';
            wbCtx.stroke();
        });

        whiteboardCanvas.addEventListener('mouseup', () => { isDrawing = false; });
        whiteboardCanvas.addEventListener('mouseout', () => { isDrawing = false; });

        // Tool buttons
        wbColorBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                wbMode = 'draw';
                wbColorBtns.forEach(b => b.classList.remove('active'));
                wbEraser.classList.remove('active');
                btn.classList.add('active');
                
                if(btn.id === 'wbColorRed') wbColor = '#ef4444';
                if(btn.id === 'wbColorBlue') wbColor = '#3b82f6';
                if(btn.id === 'wbColorGreen') wbColor = '#22c55e';
                if(btn.id === 'wbColorWhite') wbColor = currentTheme==='light'?'#0f172a':'white';
            });
        });

        wbEraser.addEventListener('click', () => {
            wbMode = 'erase';
            wbColorBtns.forEach(b => b.classList.remove('active'));
            wbEraser.classList.add('active');
        });

        wbClear.addEventListener('click', () => {
            wbCtx.clearRect(0, 0, whiteboardCanvas.width, whiteboardCanvas.height);
        });
        
        window.addEventListener('resize', () => {
            // Keep drawing on resize is hard without saving image data, we'll just resize
            const imageData = wbCtx.getImageData(0,0,whiteboardCanvas.width, whiteboardCanvas.height);
            whiteboardCanvas.width = window.innerWidth;
            whiteboardCanvas.height = window.innerHeight;
            wbCtx.putImageData(imageData, 0, 0);
        });
    }

    // --- SRS Events ---
    srsBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if(!flashcards || flashcards.length === 0) return;
            const currentCard = flashcards[flashcardIndex];
            const rating = btn.dataset.rating;
            
            let days = 1;
            if(rating === 'good') days = 3;
            if(rating === 'easy') days = 7;
            
            let nextDate = new Date();
            nextDate.setDate(nextDate.getDate() + days);
            
            srsData[currentCard.q] = {
                nextReview: nextDate.toDateString(),
                interval: days
            };
            localStorage.setItem('srsData', JSON.stringify(srsData));
            
            // Move to next card automatically after grading
            if (flashcardIndex < flashcards.length - 1) {
                nextCardBtn.click();
            } else {
                alert("You've reviewed all cards in this deck!");
                flashcardEl.classList.remove('flipped');
            }
        });
    });

    // --- Grand Mock Test Events ---
    if (startGrandMockBtn) startGrandMockBtn.addEventListener('click', startGrandMock);
    if (mockNextBtn) mockNextBtn.addEventListener('click', loadNextMockQuestion);
    if (endMockBtn) endMockBtn.addEventListener('click', showMockResults);
    if (closeMockBtn) closeMockBtn.addEventListener('click', () => {
        grandMockScreen.classList.add('hidden');
    });


    // --- Functions ---

    function renderSidebar() {
        sidebarNav.innerHTML = '';

        for (const [subjKey, subjData] of Object.entries(syllabusData)) {
            const group = document.createElement('div');
            group.className = 'subject-group';
            
            // Subject Title
            const title = document.createElement('h3');
            title.className = 'subject-title';
            title.textContent = subjData.title;
            group.appendChild(title);

            // Class 11
            const c11Title = document.createElement('h4');
            c11Title.className = 'class-title';
            c11Title.textContent = 'Class 11';
            group.appendChild(c11Title);
            
            const c11List = document.createElement('ul');
            c11List.className = 'chapter-list';
            subjData.class11.forEach(ch => {
                c11List.appendChild(createChapterItem(ch, subjKey, 'Class 11'));
            });
            group.appendChild(c11List);

            // Class 12
            const c12Title = document.createElement('h4');
            c12Title.className = 'class-title';
            c12Title.textContent = 'Class 12';
            group.appendChild(c12Title);

            const c12List = document.createElement('ul');
            c12List.className = 'chapter-list';
            subjData.class12.forEach(ch => {
                c12List.appendChild(createChapterItem(ch, subjKey, 'Class 12'));
            });
            group.appendChild(c12List);

            sidebarNav.appendChild(group);
        }
    }

    function createChapterItem(chapter, subjectKey, className) {
        const li = document.createElement('li');
        li.className = 'chapter-item';
        if (!chapter.hasContent) li.classList.add('no-content');
        
        let checkmark = completedChapters.includes(chapter.id) ? '<i class="fa-solid fa-check completed-check"></i>' : '';
        li.innerHTML = `<span>${chapter.title}</span> ${checkmark}`;
        
        li.addEventListener('click', () => {
            if (!chapter.hasContent) return; // Ignore clicks on chapters without content
            
            // Update active state in sidebar
            document.querySelectorAll('.chapter-item').forEach(el => el.classList.remove('active'));
            li.classList.add('active');

            // On mobile, close sidebar after selection
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }

            loadChapterContent(chapter.id, subjectKey, chapter.title, className);
        });

        return li;
    }

    window.openSubject = function(subjectKey) {
        // Find first chapter with content in that subject to open
        let targetChapter = syllabusData[subjectKey].class11.find(c => c.hasContent) || 
                            syllabusData[subjectKey].class12.find(c => c.hasContent);
                            
        if (targetChapter) {
            // Find the DOM element and trigger click
            const items = document.querySelectorAll('.chapter-item');
            for(let item of items) {
                if(item.textContent.includes(targetChapter.title)) {
                    item.click();
                    break;
                }
            }
        }
    };

    function loadChapterContent(id, subjectKey, title, className) {
        const data = chapterContent[id];
        if (!data) return;

        currentChapterId = id;

        // Hide welcome, show content
        welcomeScreen.classList.add('hidden');
        chapterView.classList.remove('hidden');

        // Update Breadcrumb and Title
        breadcrumb.innerHTML = `<span>${syllabusData[subjectKey].title}</span> <i class="fa-solid fa-chevron-right" style="font-size:10px;margin:0 8px"></i> <span>${className}</span> <i class="fa-solid fa-chevron-right" style="font-size:10px;margin:0 8px"></i> <span style="color:var(--text-primary)">${title}</span>`;
        chapterTitle.textContent = title;

        // Reset Tabs to Notes
        tabBtns[0].click();

        // Populate Notes
        notesContent.innerHTML = data.notes;

        // Populate Points
        pointsList.innerHTML = '';
        data.points.forEach(pt => {
            const li = document.createElement('li');
            li.textContent = pt;
            pointsList.appendChild(li);
        });

        // Setup Flashcards
        flashcards = data.flashcards;
        flashcardIndex = 0;
        flashcardEl.classList.remove('flipped');
        updateFlashcardView();
        
        // Setup Progress and Quiz
        updateCompletionUI();
        if(quizSetupScreen) quizSetupScreen.classList.remove('hidden');
        if(quizActiveScreen) quizActiveScreen.classList.add('hidden');
        if(quizScoreScreen) quizScoreScreen.classList.add('hidden');
    }

    function updateFlashcardView() {
        if (!flashcards || flashcards.length === 0) return;
        
        const card = flashcards[flashcardIndex];
        flashcardQ.textContent = card.q;
        flashcardA.textContent = card.a;
        
        // Update Star UI
        if(flashcardStar) {
            if(starredFlashcards.some(c => c.q === card.q)) {
                flashcardStar.classList.add('starred');
            } else {
                flashcardStar.classList.remove('starred');
            }
        }
        
        cardCounter.textContent = `${flashcardIndex + 1} / ${flashcards.length}`;
        
        prevCardBtn.disabled = flashcardIndex === 0;
        nextCardBtn.disabled = flashcardIndex === flashcards.length - 1;
    }

    function updateCompletionUI() {
        if (!currentChapterId) return;
        if (completedChapters.includes(currentChapterId)) {
            markCompleteBtn.classList.add('completed');
            markCompleteBtn.innerHTML = '<i class="fa-solid fa-check-double"></i> Completed';
        } else {
            markCompleteBtn.classList.remove('completed');
            markCompleteBtn.innerHTML = '<i class="fa-solid fa-check"></i> Mark as Complete';
        }
        renderSidebar(); // refresh checkmarks
    }

    function updateOverallProgress() {
        const overallProgress = document.getElementById('overallProgress');
        if (!overallProgress) return;
        overallProgress.innerHTML = '';
        
        for (const [subjKey, subjData] of Object.entries(syllabusData)) {
            const totalChapters = subjData.class11.length + subjData.class12.length;
            const completed = subjData.class11.filter(c => completedChapters.includes(c.id)).length + 
                              subjData.class12.filter(c => completedChapters.includes(c.id)).length;
            const percent = totalChapters === 0 ? 0 : Math.round((completed / totalChapters) * 100);
            
            let color = 'var(--accent-primary)';
            if(subjKey === 'biology') color = 'var(--accent-bio)';
            if(subjKey === 'physics') color = 'var(--accent-phy)';
            if(subjKey === 'chemistry') color = 'var(--accent-che)';

            overallProgress.innerHTML += `
                <div>
                    <div style="display:flex; justify-content:space-between; font-size:14px; margin-bottom:4px; color:var(--text-primary);">
                        <span>${subjData.title}</span>
                        <span>${completed}/${totalChapters} (${percent}%)</span>
                    </div>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width: ${percent}%; background: ${color};"></div>
                    </div>
                </div>
            `;
        }
    }

    // --- Quiz Logic ---
    function startQuiz() {
        if (!flashcards || flashcards.length < 4) {
            alert("Not enough flashcards to generate a quiz! Need at least 4.");
            return;
        }
        quizSetupScreen.classList.add('hidden');
        quizScoreScreen.classList.add('hidden');
        quizActiveScreen.classList.remove('hidden');
        
        quizIndex = 0;
        quizScore = 0;
        quizScoreDisplay.textContent = `Score: 0`;
        
        // Generate Quiz Questions (shuffle flashcards)
        quizQuestions = [...flashcards].sort(() => 0.5 - Math.random()).map(card => {
            // Find 3 incorrect answers
            let others = flashcards.filter(c => c !== card).map(c => c.a);
            others = others.sort(() => 0.5 - Math.random()).slice(0, 3);
            let options = [...others, card.a].sort(() => 0.5 - Math.random());
            return {
                q: card.q,
                correct: card.a,
                options: options
            };
        });
        
        loadNextQuizQuestion();
    }

    function loadNextQuizQuestion() {
        if (quizIndex >= quizQuestions.length) {
            showQuizResults();
            return;
        }
        nextQuizBtn.classList.add('hidden');
        quizProgress.textContent = `Question ${quizIndex + 1} of ${quizQuestions.length}`;
        
        const currentQ = quizQuestions[quizIndex];
        quizQuestion.textContent = currentQ.q;
        quizOptions.innerHTML = '';
        
        let answered = false;
        
        currentQ.options.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = 'quiz-option';
            btn.textContent = opt;
            btn.addEventListener('click', () => {
                if(answered) return;
                answered = true;
                if(opt === currentQ.correct) {
                    btn.classList.add('correct');
                    quizScore++;
                    quizScoreDisplay.textContent = `Score: ${quizScore}`;
                } else {
                    btn.classList.add('wrong');
                    // Find correct and highlight it
                    Array.from(quizOptions.children).forEach(child => {
                        if(child.textContent === currentQ.correct) {
                            child.classList.add('correct');
                        }
                    });
                }
                nextQuizBtn.classList.remove('hidden');
            });
            quizOptions.appendChild(btn);
        });
        quizIndex++;
    }

    function showQuizResults() {
        quizActiveScreen.classList.add('hidden');
        quizScoreScreen.classList.remove('hidden');
        finalScoreCircle.textContent = `${quizScore}/${quizQuestions.length}`;
        let percent = quizScore / quizQuestions.length;
        if(percent >= 0.8) {
            finalScoreText.textContent = "Excellent work! You've mastered this chapter.";
        } else if(percent >= 0.5) {
            finalScoreText.textContent = "Good job! A little more review and you'll have it down.";
        } else {
            finalScoreText.textContent = "Keep studying! Review the notes and flashcards, then try again.";
        }
    }

    // --- Streak Logic ---
    function checkAndUpdateStreak() {
        const today = new Date().toDateString();
        let lastLogin = localStorage.getItem('lastLogin');
        let streak = parseInt(localStorage.getItem('streakDays')) || 0;

        if (lastLogin !== today) {
            // Check if they logged in yesterday
            let yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            if (lastLogin === yesterday.toDateString()) {
                streak++;
            } else {
                streak = 1; // Reset streak if missed a day
            }
            localStorage.setItem('lastLogin', today);
            localStorage.setItem('streakDays', streak);
        }
        
        if(streakDaysEl) streakDaysEl.textContent = streak;
    }

    // --- Pomodoro Logic ---
    function togglePomodoro() {
        if (isPomodoroRunning) {
            clearInterval(pomodoroInterval);
            isPomodoroRunning = false;
        } else {
            isPomodoroRunning = true;
            pomodoroInterval = setInterval(() => {
                pomodoroTimeLeft--;
                if (pomodoroTimeLeft <= 0) {
                    clearInterval(pomodoroInterval);
                    isPomodoroRunning = false;
                    // Swap modes
                    if (isPomodoroBreak) {
                        isPomodoroBreak = false;
                        pomodoroTimeLeft = 25 * 60;
                        pomodoroBtn.classList.remove('break');
                        alert("Break over! Time to focus.");
                    } else {
                        isPomodoroBreak = true;
                        pomodoroTimeLeft = 5 * 60;
                        pomodoroBtn.classList.add('break');
                        alert("Pomodoro complete! Take a 5-minute break.");
                    }
                }
                updatePomodoroUI();
            }, 1000);
        }
    }

    function resetPomodoro() {
        clearInterval(pomodoroInterval);
        isPomodoroRunning = false;
        isPomodoroBreak = false;
        pomodoroTimeLeft = 25 * 60;
        pomodoroBtn.classList.remove('break');
        updatePomodoroUI();
    }

    function updatePomodoroUI() {
        let m = Math.floor(pomodoroTimeLeft / 60);
        let s = pomodoroTimeLeft % 60;
        if(pomodoroTimeEl) pomodoroTimeEl.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    function updateDailyGoalUI() {
        if (!dailyGoalWidget) return;
        const goal = 2; // Fixed goal of 2 chapters per day
        dailyGoalText.textContent = `${chaptersCompletedToday}/${goal} Chapters`;
        if (chaptersCompletedToday >= goal) {
            dailyGoalWidget.classList.add('completed');
            dailyGoalText.textContent = `Target Reached! (${chaptersCompletedToday})`;
        } else {
            dailyGoalWidget.classList.remove('completed');
        }
    }

    // --- Grand Mock Logic ---
    function startGrandMock() {
        // Collect all flashcards from completed chapters
        let pool = [];
        for (const [subjKey, subjData] of Object.entries(syllabusData)) {
            const addCards = (ch) => {
                if (completedChapters.includes(ch.id) && chapterContent[ch.id]) {
                    pool = pool.concat(chapterContent[ch.id].flashcards);
                }
            };
            subjData.class11.forEach(addCards);
            subjData.class12.forEach(addCards);
        }

        if (pool.length < 4) {
            alert("You need to complete at least one chapter to generate a Grand Mock Test!");
            return;
        }

        // Shuffle and pick 50
        pool = pool.sort(() => 0.5 - Math.random());
        let questionCount = Math.min(50, pool.length);
        pool = pool.slice(0, questionCount);

        // Generate questions
        mockQuestions = pool.map(card => {
            // Find 3 incorrect answers from the ENTIRE pool to make it harder
            let others = pool.filter(c => c !== card).map(c => c.a);
            others = others.sort(() => 0.5 - Math.random()).slice(0, 3);
            let options = [...others, card.a].sort(() => 0.5 - Math.random());
            return {
                q: card.q,
                correct: card.a,
                options: options
            };
        });

        // Setup UI
        grandMockScreen.classList.remove('hidden');
        mockActiveView.classList.remove('hidden');
        mockResultView.classList.add('hidden');
        mockIndex = 0;
        mockScore = 0;
        mockTimeLeft = 60 * 60; // 60 minutes
        
        loadNextMockQuestion();

        // Timer
        clearInterval(mockTimerInterval);
        mockTimerInterval = setInterval(() => {
            mockTimeLeft--;
            let m = Math.floor(mockTimeLeft / 60);
            let s = mockTimeLeft % 60;
            mockTimer.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
            if (mockTimeLeft <= 0) {
                showMockResults();
            }
        }, 1000);
    }

    function loadNextMockQuestion() {
        if (mockIndex >= mockQuestions.length) {
            showMockResults();
            return;
        }
        mockNextBtn.classList.add('hidden');
        mockProgress.textContent = `Question ${mockIndex + 1} of ${mockQuestions.length}`;
        
        const currentQ = mockQuestions[mockIndex];
        mockQuestion.textContent = currentQ.q;
        mockOptions.innerHTML = '';
        
        let answered = false;
        
        currentQ.options.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = 'quiz-option';
            btn.textContent = opt;
            btn.addEventListener('click', () => {
                if(answered) return;
                answered = true;
                if(opt === currentQ.correct) {
                    btn.classList.add('correct');
                    mockScore++;
                } else {
                    btn.classList.add('wrong');
                    Array.from(mockOptions.children).forEach(child => {
                        if(child.textContent === currentQ.correct) {
                            child.classList.add('correct');
                        }
                    });
                }
                mockNextBtn.classList.remove('hidden');
            });
            mockOptions.appendChild(btn);
        });
        mockIndex++;
    }

    function showMockResults() {
        clearInterval(mockTimerInterval);
        mockActiveView.classList.add('hidden');
        mockResultView.classList.remove('hidden');
        mockFinalScore.textContent = `${mockScore}/${mockQuestions.length}`;
        mockTimer.textContent = "00:00";
    }
});
