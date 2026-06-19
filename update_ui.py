import re

def main():
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    # Extract questionsData
    start_marker = "const questionsData ="
    end_marker = "];"
    start_idx = html.find(start_marker)
    end_idx = html.find(end_marker, start_idx) + len(end_marker)
    
    questions_data_str = html[start_idx:end_idx]

    new_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NEET Prep Pro | Flashcards & MCQs</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        :root {{
            --primary: #6366f1;
            --primary-hover: #4f46e5;
            --secondary: #ec4899;
            --bg-dark: #0f172a;
            --glass-bg: rgba(30, 41, 59, 0.7);
            --glass-border: rgba(255, 255, 255, 0.1);
            --text-main: #f8fafc;
            --text-muted: #94a3b8;
            --success: #10b981;
            --error: #ef4444;
        }}

        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Outfit', sans-serif;
        }}

        body {{
            background-color: var(--bg-dark);
            color: var(--text-main);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            overflow-x: hidden;
            position: relative;
        }}

        /* Animated Background */
        .bg-blobs {{
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            overflow: hidden;
            background: radial-gradient(circle at center, #1e293b 0%, #0f172a 100%);
        }}

        .blob {{
            position: absolute;
            filter: blur(80px);
            opacity: 0.5;
            animation: float 20s infinite ease-in-out alternate;
        }}

        .blob-1 {{
            top: -10%; left: -10%;
            width: 500px; height: 500px;
            background: var(--primary);
            animation-delay: 0s;
        }}

        .blob-2 {{
            bottom: -10%; right: -10%;
            width: 600px; height: 600px;
            background: var(--secondary);
            animation-delay: -5s;
        }}

        @keyframes float {{
            0% {{ transform: translate(0, 0) scale(1); }}
            50% {{ transform: translate(50px, 50px) scale(1.1); }}
            100% {{ transform: translate(-50px, -50px) scale(0.9); }}
        }}

        /* Common Styles */
        .container {{
            max-width: 1000px;
            margin: 0 auto;
            padding: 2rem;
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 2rem;
        }}

        h1 {{
            font-size: 3rem;
            font-weight: 700;
            background: linear-gradient(135deg, #a5b4fc, #fbcfe8);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 0.5rem;
            text-align: center;
        }}

        .subtitle {{
            color: var(--text-muted);
            font-size: 1.1rem;
            text-align: center;
        }}

        button {{
            background: transparent;
            border: 1px solid var(--glass-border);
            color: var(--text-main);
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            cursor: pointer;
            font-weight: 500;
            font-size: 1rem;
            transition: all 0.3s ease;
        }}

        button:hover {{ background: rgba(255, 255, 255, 0.1); }}
        button.active, button.primary-btn {{
            background: var(--primary);
            border-color: var(--primary);
            box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
        }}

        /* Auth Screen */
        #auth-screen {{
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 1;
        }}

        .auth-box {{
            background: var(--glass-bg);
            border: 1px solid var(--glass-border);
            padding: 3rem;
            border-radius: 1.5rem;
            backdrop-filter: blur(10px);
            width: 100%;
            max-width: 400px;
            text-align: center;
        }}

        .auth-box input {{
            width: 100%;
            padding: 1rem;
            margin: 1rem 0;
            border-radius: 0.5rem;
            border: 1px solid var(--glass-border);
            background: rgba(0,0,0,0.2);
            color: white;
            font-size: 1rem;
        }}

        .auth-box input:focus {{
            outline: none;
            border-color: var(--primary);
        }}

        /* Paywall Modal */
        #paywall-modal {{
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.8);
            backdrop-filter: blur(5px);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 100;
        }}

        .paywall-content {{
            background: var(--glass-bg);
            border: 1px solid var(--glass-border);
            padding: 3rem;
            border-radius: 1.5rem;
            text-align: center;
            max-width: 500px;
            width: 90%;
        }}

        .qr-placeholder {{
            width: 250px;
            height: 250px;
            background: white;
            margin: 2rem auto;
            border-radius: 1rem;
            display: flex;
            justify-content: center;
            align-items: center;
            color: black;
            font-weight: bold;
            font-size: 1.2rem;
            border: 5px solid var(--primary);
        }}

        /* Main App Controls */
        #app-screen {{ display: none; }}
        
        .controls {{
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1.5rem;
            background: var(--glass-bg);
            padding: 1.5rem;
            border-radius: 1rem;
            border: 1px solid var(--glass-border);
            backdrop-filter: blur(10px);
        }}

        .tabs, .subjects {{ display: flex; gap: 0.5rem; }}

        /* Views */
        .view-container {{
            position: relative;
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
        }}

        .view {{ display: none; width: 100%; max-width: 800px; animation: fadeIn 0.5s ease; }}
        .view.active {{ display: block; }}

        @keyframes fadeIn {{
            from {{ opacity: 0; transform: translateY(10px); }}
            to {{ opacity: 1; transform: translateY(0); }}
        }}

        /* Flashcards */
        .flashcard-wrapper {{ perspective: 1000px; height: 400px; width: 100%; cursor: pointer; }}
        .flashcard {{
            width: 100%; height: 100%; position: relative;
            transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            transform-style: preserve-3d;
        }}
        .flashcard.flipped {{ transform: rotateY(180deg); }}
        .card-side {{
            position: absolute; width: 100%; height: 100%; backface-visibility: hidden;
            background: var(--glass-bg); border: 1px solid var(--glass-border);
            border-radius: 1.5rem; backdrop-filter: blur(10px);
            display: flex; flex-direction: column; justify-content: center; align-items: center;
            padding: 3rem; text-align: center; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }}
        .card-front {{ z-index: 2; }}
        .card-back {{ transform: rotateY(180deg); background: rgba(99, 102, 241, 0.1); border-color: rgba(99, 102, 241, 0.3); }}
        .tag {{
            position: absolute; top: 1.5rem; left: 1.5rem;
            background: rgba(255, 255, 255, 0.1); padding: 0.25rem 0.75rem;
            border-radius: 1rem; font-size: 0.85rem; color: var(--text-muted);
            letter-spacing: 1px; text-transform: uppercase;
        }}
        .hint {{ position: absolute; bottom: 1.5rem; font-size: 0.9rem; color: var(--text-muted); opacity: 0.7; }}
        .card-content {{ font-size: 1.8rem; font-weight: 500; line-height: 1.4; }}
        .card-answer {{ font-size: 1.8rem; font-weight: 600; color: #a5b4fc; }}
        .card-nav {{ display: flex; justify-content: center; align-items: center; gap: 2rem; margin-top: 2rem; }}
        .nav-btn {{
            background: rgba(255, 255, 255, 0.05); border: 1px solid var(--glass-border);
            width: 50px; height: 50px; border-radius: 50%; display: flex; justify-content: center;
            align-items: center; font-size: 1.5rem;
        }}
        .nav-btn:hover {{ background: var(--primary); transform: scale(1.1); }}
        .progress {{ font-size: 1.1rem; color: var(--text-muted); font-weight: 500; }}

        /* MCQs */
        .mcq-container {{
            background: var(--glass-bg); border: 1px solid var(--glass-border);
            border-radius: 1.5rem; padding: 3rem; backdrop-filter: blur(10px);
        }}
        .mcq-header {{ display: flex; justify-content: space-between; margin-bottom: 2rem; color: var(--text-muted); font-weight: 500; }}
        .mcq-question {{ font-size: 1.5rem; font-weight: 600; margin-bottom: 2rem; line-height: 1.4; }}
        .options-grid {{ display: flex; flex-direction: column; gap: 1rem; }}
        .option {{
            background: rgba(255, 255, 255, 0.03); border: 1px solid var(--glass-border);
            padding: 1.2rem 1.5rem; border-radius: 0.75rem; cursor: pointer; font-size: 1.1rem;
            display: flex; align-items: center; transition: all 0.2s ease;
        }}
        .option:hover:not(.selected):not(.disabled) {{ background: rgba(255, 255, 255, 0.08); transform: translateX(5px); }}
        .option-label {{
            background: rgba(255, 255, 255, 0.1); width: 30px; height: 30px;
            display: flex; justify-content: center; align-items: center; border-radius: 50%;
            margin-right: 1rem; font-weight: 600;
        }}
        .option.selected {{ background: rgba(99, 102, 241, 0.2); border-color: var(--primary); }}
        .option.correct {{ background: rgba(16, 185, 129, 0.2); border-color: var(--success); color: #34d399; }}
        .option.wrong {{ background: rgba(239, 68, 68, 0.2); border-color: var(--error); color: #f87171; }}
        .option.disabled {{ cursor: not-allowed; }}
        .mcq-footer {{ margin-top: 2rem; display: flex; justify-content: flex-end; align-items: center; }}
        .next-btn {{ background: var(--primary); opacity: 0; pointer-events: none; transform: translateY(10px); }}
        .next-btn.visible {{ opacity: 1; pointer-events: all; transform: translateY(0); }}

        /* Results Screen */
        .results-screen {{ text-align: center; padding: 4rem 2rem; }}
        .score-circle {{
            width: 150px; height: 150px; border-radius: 50%;
            background: conic-gradient(var(--primary) 0%, var(--primary) var(--percentage), transparent var(--percentage), transparent 100%);
            display: flex; justify-content: center; align-items: center; margin: 0 auto 2rem; position: relative;
        }}
        .score-circle::before {{
            content: ''; position: absolute; width: 130px; height: 130px; background: var(--bg-dark); border-radius: 50%;
        }}
        .score-text {{ position: relative; z-index: 1; font-size: 2.5rem; font-weight: 700; }}
        .results-msg {{ font-size: 1.5rem; margin-bottom: 2rem; color: var(--text-muted); }}

        /* Footer & Mobile Responsive */
        .footer {{
            text-align: center; margin-top: 2rem; color: var(--text-muted);
            font-size: 0.95rem; letter-spacing: 0.5px;
        }}

        @media (max-width: 768px) {{
            h1 {{ font-size: 2.2rem; }}
            .controls {{ flex-direction: column; align-items: stretch; gap: 1rem; }}
            .tabs, .subjects {{ flex-wrap: wrap; justify-content: center; }}
            .tabs button, .subjects button {{ flex: 1 1 calc(50% - 0.5rem); text-align: center; padding: 0.6rem 1rem; }}
            .card-side {{ padding: 1.5rem; }}
            .card-content {{ font-size: 1.4rem; }}
            .card-answer {{ font-size: 1.4rem; }}
            .mcq-container {{ padding: 1.5rem; }}
            .mcq-question {{ font-size: 1.2rem; }}
        }}
    </style>
</head>
<body>

    <div class="bg-blobs">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
    </div>

    <!-- Auth Screen -->
    <div id="auth-screen">
        <div class="auth-box">
            <h1>NEET Prep Pro</h1>
            <p class="subtitle">Log in to continue</p>
            <input type="text" id="username" placeholder="Enter Username">
            <input type="password" id="password" placeholder="Enter Password">
            <button class="primary-btn" style="width: 100%; margin-top: 1rem;" onclick="handleLogin()">Sign In / Sign Up</button>
        </div>
    </div>

    <!-- Paywall Modal -->
    <div id="paywall-modal">
        <div class="paywall-content">
            <h1 style="font-size: 2rem;">Premium Access</h1>
            <p class="subtitle">Get access to 3,000+ handpicked NEET questions.</p>
            <p style="margin-top:1rem;">Scan the QR code to pay <strong>₹2000</strong></p>
            
            <div class="qr-placeholder">
                [ Insert QR Code Here ]
            </div>
            
            <button class="primary-btn" onclick="handlePayment()">I have paid ₹2000</button>
            <button onclick="logout()" style="margin-top: 1rem; width: 100%;">Cancel & Logout</button>
        </div>
    </div>

    <!-- Main Application -->
    <div class="container" id="app-screen">
        <header>
            <h1>NEET Prep Pro</h1>
            <p class="subtitle">Master Biology, Physics, and Chemistry</p>
        </header>

        <div class="controls">
            <div class="tabs">
                <button class="active" id="tab-flashcards">Flashcards</button>
                <button id="tab-mcqs">Practice MCQs (Rounds)</button>
            </div>
            <div class="subjects">
                <button class="active" data-subject="all">All Subjects</button>
                <button data-subject="biology">Biology</button>
                <button data-subject="physics">Physics</button>
                <button data-subject="chemistry">Chemistry</button>
            </div>
        </div>

        <div class="view-container">
            <!-- Flashcards View -->
            <div class="view active" id="view-flashcards">
                <div class="flashcard-wrapper" onclick="flipCard()">
                    <div class="flashcard" id="flashcard">
                        <div class="card-side card-front">
                            <span class="tag" id="fc-subject">Biology</span>
                            <div class="card-content" id="fc-question">Loading...</div>
                            <div class="hint">Click to reveal answer</div>
                        </div>
                        <div class="card-side card-back">
                            <span class="tag">Answer</span>
                            <div class="card-answer" id="fc-answer">Loading...</div>
                            <div class="hint">Click to see question</div>
                        </div>
                    </div>
                </div>
                <div class="card-nav">
                    <button class="nav-btn" onclick="prevCard()">&#8592;</button>
                    <div class="progress" id="fc-progress">1 / 10</div>
                    <button class="nav-btn" onclick="nextCard()">&#8594;</button>
                </div>
            </div>

            <!-- MCQs View -->
            <div class="view" id="view-mcqs">
                <div class="mcq-container" id="mcq-active">
                    <div class="mcq-header">
                        <span id="mcq-subject" class="tag" style="position: static; display: inline-block;">Biology</span>
                        <span id="mcq-progress">Round 1 | Q 1/20</span>
                    </div>
                    <div class="mcq-question" id="mcq-q-text">Loading...</div>
                    <div class="options-grid" id="mcq-options"></div>
                    <div class="mcq-footer">
                        <button class="next-btn" id="mcq-next-btn" onclick="nextMCQ()">Next Question &#8594;</button>
                    </div>
                </div>

                <div class="mcq-container results-screen" id="mcq-results" style="display: none;">
                    <h2 id="round-title">Round 1 Completed!</h2>
                    <div class="score-circle" id="score-chart" style="--percentage: 0%;">
                        <div class="score-text" id="final-score">0/20</div>
                    </div>
                    <p class="results-msg" id="results-msg">Great job!</p>
                    <button class="primary-btn" onclick="nextRound()">Start Next Round</button>
                    <button style="margin-top:1rem; width:100%;" onclick="resetQuiz()">Restart Subject</button>
                </div>
            </div>
        </div>
        <footer class="footer">made with 🫀 by Deepansh Mehta</footer>
    </div>

    <script>
        // Authentication & Paywall Logic
        function setCookie(name, value, days) {{
            let expires = "";
            if (days) {{
                let date = new Date();
                date.setTime(date.getTime() + (days*24*60*60*1000));
                expires = "; expires=" + date.toUTCString();
            }}
            document.cookie = name + "=" + (value || "")  + expires + "; path=/";
        }}

        function getCookie(name) {{
            let nameEQ = name + "=";
            let ca = document.cookie.split(';');
            for(let i=0;i < ca.length;i++) {{
                let c = ca[i];
                while (c.charAt(0)==' ') c = c.substring(1,c.length);
                if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
            }}
            return null;
        }}

        function eraseCookie(name) {{
            document.cookie = name+'=; Max-Age=-99999999;';
        }}

        function checkAuthState() {{
            const isLoggedIn = getCookie("isLoggedIn");
            const hasSubscribed = getCookie("hasSubscribed");
            
            document.getElementById('auth-screen').style.display = 'none';
            document.getElementById('paywall-modal').style.display = 'none';
            document.getElementById('app-screen').style.display = 'none';

            if (!isLoggedIn) {{
                document.getElementById('auth-screen').style.display = 'flex';
            }} else if (!hasSubscribed) {{
                document.getElementById('paywall-modal').style.display = 'flex';
            }} else {{
                document.getElementById('app-screen').style.display = 'flex';
                initApp();
            }}
        }}

        function handleLogin() {{
            const user = document.getElementById('username').value;
            if(user.length > 2) {{
                setCookie("isLoggedIn", "true", 30);
                checkAuthState();
            }} else {{
                alert("Please enter a valid username.");
            }}
        }}

        function handlePayment() {{
            alert("Payment recorded successfully. Unlocking app...");
            setCookie("hasSubscribed", "true", 30);
            checkAuthState();
        }}

        function logout() {{
            eraseCookie("isLoggedIn");
            eraseCookie("hasSubscribed");
            checkAuthState();
        }}

        // Data Structure for Questions (INJECTED DYNAMICALLY)
        {questions_data_str}

        // App State Management
        let currentMode = 'flashcards'; // 'flashcards' or 'mcqs'
        let currentSubject = 'all';
        let filteredQuestions = [];
        
        // Flashcard State
        let currentCardIndex = 0;
        let isCardFlipped = false;

        // MCQ Round State
        const questionsPerRound = 20;
        let currentRound = 1;
        let roundQuestions = [];
        let currentMcqIndex = 0;
        let score = 0;
        let mcqAnswered = false;

        // Initialize App
        function initApp() {{
            filterQuestions();
            setupEventListeners();
            renderFlashcard();
            prepareRound();
        }}

        document.addEventListener('DOMContentLoaded', checkAuthState);

        function setupEventListeners() {{
            document.getElementById('tab-flashcards').addEventListener('click', (e) => switchTab('flashcards', e.target));
            document.getElementById('tab-mcqs').addEventListener('click', (e) => switchTab('mcqs', e.target));

            const subjectBtns = document.querySelectorAll('.subjects button');
            subjectBtns.forEach(btn => {{
                btn.addEventListener('click', (e) => {{
                    subjectBtns.forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    currentSubject = e.target.dataset.subject;
                    filterQuestions();
                    
                    // Reset states
                    currentCardIndex = 0;
                    if(isCardFlipped) flipCard();
                    renderFlashcard();
                    
                    resetQuiz();
                }});
            }});
        }}

        function switchTab(mode, element) {{
            currentMode = mode;
            document.getElementById('tab-flashcards').classList.remove('active');
            document.getElementById('tab-mcqs').classList.remove('active');
            element.classList.add('active');

            document.getElementById('view-flashcards').classList.remove('active');
            document.getElementById('view-mcqs').classList.remove('active');
            document.getElementById(`view-${{mode}}`).classList.add('active');
        }}

        function filterQuestions() {{
            if (currentSubject === 'all') {{
                filteredQuestions = [...questionsData].sort(() => Math.random() - 0.5);
            }} else {{
                filteredQuestions = questionsData.filter(q => q.subject === currentSubject).sort(() => Math.random() - 0.5);
            }}
        }}

        // --- FLASHCARD LOGIC ---
        function renderFlashcard() {{
            if (filteredQuestions.length === 0) return;
            const q = filteredQuestions[currentCardIndex];
            
            document.getElementById('fc-subject').textContent = capitalize(q.subject);
            document.getElementById('fc-subject').style.color = getSubjectColor(q.subject);
            document.getElementById('fc-question').textContent = q.q;
            document.getElementById('fc-answer').textContent = q.a;
            document.getElementById('fc-progress').textContent = `${{currentCardIndex + 1}} / ${{filteredQuestions.length}}`;
        }}

        function flipCard() {{
            const card = document.getElementById('flashcard');
            isCardFlipped = !isCardFlipped;
            if (isCardFlipped) card.classList.add('flipped');
            else card.classList.remove('flipped');
        }}

        function nextCard() {{
            if (isCardFlipped) flipCard();
            setTimeout(() => {{
                currentCardIndex = (currentCardIndex + 1) % filteredQuestions.length;
                renderFlashcard();
            }}, isCardFlipped ? 300 : 0);
        }}

        function prevCard() {{
            if (isCardFlipped) flipCard();
            setTimeout(() => {{
                currentCardIndex = (currentCardIndex - 1 + filteredQuestions.length) % filteredQuestions.length;
                renderFlashcard();
            }}, isCardFlipped ? 300 : 0);
        }}

        // --- MCQ ROUND LOGIC ---
        function prepareRound() {{
            const startIndex = (currentRound - 1) * questionsPerRound;
            const endIndex = startIndex + questionsPerRound;
            roundQuestions = filteredQuestions.slice(startIndex, endIndex);
            
            if(roundQuestions.length === 0) {{
                alert("You have completed all questions for this subject!");
                resetQuiz();
                return;
            }}
            
            currentMcqIndex = 0;
            score = 0;
            document.getElementById('mcq-active').style.display = 'block';
            document.getElementById('mcq-results').style.display = 'none';
            renderMCQ();
        }}

        function renderMCQ() {{
            if (roundQuestions.length === 0) return;
            
            const q = roundQuestions[currentMcqIndex];
            mcqAnswered = false;
            
            document.getElementById('mcq-subject').textContent = capitalize(q.subject);
            document.getElementById('mcq-subject').style.color = getSubjectColor(q.subject);
            document.getElementById('mcq-progress').textContent = `Round ${{currentRound}} | Q ${{currentMcqIndex + 1}} of ${{roundQuestions.length}}`;
            document.getElementById('mcq-q-text').textContent = q.q;
            
            const optionsContainer = document.getElementById('mcq-options');
            optionsContainer.innerHTML = '';
            
            const labels = ['A', 'B', 'C', 'D'];
            
            q.options.forEach((opt, index) => {{
                const optDiv = document.createElement('div');
                optDiv.className = 'option';
                optDiv.onclick = () => selectOption(index, q.correct, optDiv);
                
                optDiv.innerHTML = `
                    <div class="option-label">${{labels[index]}}</div>
                    <div class="option-text">${{opt}}</div>
                `;
                optionsContainer.appendChild(optDiv);
            }});

            document.getElementById('mcq-next-btn').classList.remove('visible');
        }}

        function selectOption(selectedIndex, correctIndex, element) {{
            if (mcqAnswered) return;
            mcqAnswered = true;

            const options = document.querySelectorAll('.option');
            options.forEach(opt => opt.classList.add('disabled'));

            if (selectedIndex === correctIndex) {{
                element.classList.add('correct');
                score++;
            }} else {{
                element.classList.add('wrong');
                options[correctIndex].classList.add('correct');
            }}

            document.getElementById('mcq-next-btn').classList.add('visible');
        }}

        function nextMCQ() {{
            if (currentMcqIndex < roundQuestions.length - 1) {{
                currentMcqIndex++;
                renderMCQ();
            }} else {{
                showResults();
            }}
        }}

        function showResults() {{
            document.getElementById('mcq-active').style.display = 'none';
            document.getElementById('mcq-results').style.display = 'block';
            
            document.getElementById('round-title').textContent = `Round ${{currentRound}} Completed!`;
            
            const percentage = Math.round((score / roundQuestions.length) * 100);
            const scoreChart = document.getElementById('score-chart');
            scoreChart.style.setProperty('--percentage', `${{percentage}}%`);
            
            if(percentage < 50) {{
                 scoreChart.style.background = `conic-gradient(var(--error) 0%, var(--error) ${{percentage}}%, transparent ${{percentage}}%, transparent 100%)`;
            }} else if (percentage >= 80) {{
                 scoreChart.style.background = `conic-gradient(var(--success) 0%, var(--success) ${{percentage}}%, transparent ${{percentage}}%, transparent 100%)`;
            }} else {{
                 scoreChart.style.background = `conic-gradient(var(--primary) 0%, var(--primary) ${{percentage}}%, transparent ${{percentage}}%, transparent 100%)`;
            }}

            document.getElementById('final-score').textContent = `${{score}}/${{roundQuestions.length}}`;
            
            const msgEl = document.getElementById('results-msg');
            if (percentage >= 90) msgEl.textContent = "Outstanding! Doctor in the making! 🩺";
            else if (percentage >= 70) msgEl.textContent = "Great job! Keep revising. 📚";
            else if (percentage >= 50) msgEl.textContent = "Good effort, but room for improvement. 📝";
            else msgEl.textContent = "Time to hit the books harder! 💪";
        }}

        function nextRound() {{
            currentRound++;
            prepareRound();
        }}

        function resetQuiz() {{
            currentRound = 1;
            prepareRound();
        }}

        // Utils
        function capitalize(str) {{
            return str.charAt(0).toUpperCase() + str.slice(1);
        }}

        function getSubjectColor(subject) {{
            switch(subject) {{
                case 'biology': return '#34d399';
                case 'physics': return '#60a5fa';
                case 'chemistry': return '#f472b6';
                default: return '#a5b4fc';
            }}
        }}
    </script>
</body>
</html>"""

    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_html)
        
    print("UI rewrite successful.")

if __name__ == '__main__':
    main()
