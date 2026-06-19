import re

def main():
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    # 1. Remove Study Guide Tab
    html = re.sub(r'<button id="tab-guide">Study Guide 📚</button>', '', html)

    # 2. Remove Study Guide View
    # We will just remove the entire div with id="view-guide"
    pattern = re.compile(r'<!-- Guide View -->.*?<div class="view" id="view-guide">.*?</div>\s*</div>', re.DOTALL)
    # The regex above might be too greedy or too loose. Let's use string manipulation instead.
    
    start_guide = html.find('<!-- Guide View -->')
    if start_guide != -1:
        end_guide = html.find('<!-- Flashcards View -->', start_guide)
        if end_guide != -1:
            html = html[:start_guide] + html[end_guide:]
            
    # 3. Remove switchTab event listener for guide
    html = html.replace("document.getElementById('tab-guide').addEventListener('click', (e) => switchTab('guide', e.target));", '')

    # 4. Remove classList operations for guide
    html = html.replace("document.getElementById('tab-guide').classList.remove('active');", '')
    html = html.replace("document.getElementById('view-guide').classList.remove('active');", '')

    # 5. Update Flashcard logic to Fill-in-the-blank
    # We will replace the renderFlashcard function
    
    old_render = """        function renderFlashcard() {
            if (filteredQuestions.length === 0) return;
            const q = filteredQuestions[currentCardIndex];
            
            document.getElementById('fc-subject').textContent = capitalize(q.subject);
            document.getElementById('fc-subject').style.color = getSubjectColor(q.subject);
            document.getElementById('fc-question').textContent = q.q;
            document.getElementById('fc-answer').textContent = q.a;
            document.getElementById('fc-progress').textContent = `${currentCardIndex + 1} / ${filteredQuestions.length}`;
        }"""
        
    new_render = """        function renderFlashcard() {
            if (filteredQuestions.length === 0) return;
            const q = filteredQuestions[currentCardIndex];
            
            document.getElementById('fc-subject').textContent = capitalize(q.subject);
            document.getElementById('fc-subject').style.color = getSubjectColor(q.subject);
            
            // Format as Fill-in-the-blank
            let questionText = q.q;
            let answerText = q.a;
            
            // If the question is an MCQ prompt like "Which of the following...",
            // it's hard to make it a perfect fill-in-the-blank without AI.
            // A simple heuristic: Add '_______' at the end or replace key phrases.
            let formattedQ = questionText;
            if (formattedQ.toLowerCase().includes("which of the following")) {
                formattedQ = formattedQ.replace(/which of the following/ig, "_______");
            } else if (!formattedQ.endsWith('?') && !formattedQ.endsWith('.')) {
                formattedQ += " _______";
            } else {
                formattedQ += "\\n\\nAnswer: _______";
            }
            
            document.getElementById('fc-question').textContent = formattedQ;
            document.getElementById('fc-answer').textContent = answerText;
            document.getElementById('fc-progress').textContent = `${currentCardIndex + 1} / ${filteredQuestions.length}`;
        }"""

    html = html.replace(old_render, new_render)

    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(html)

    print("UI updated successfully.")

if __name__ == '__main__':
    main()
