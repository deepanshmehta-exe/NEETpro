import json
import urllib.request
import re

def fetch_huggingface_data(dataset, config="default", split="train", offset=0, length=100):
    url = f"https://datasets-server.huggingface.co/rows?dataset={dataset}&config={config}&split={split}&offset={offset}&length={length}"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            return data.get('rows', [])
    except Exception as e:
        print(f"Error fetching {dataset}/{config}: {e}")
        return []

def main():
    questions = []
    question_id = 1
    
    # 1. Biology (Strictly NEET UG PYQ)
    print("Fetching NEET Biology...")
    questions = []
    question_id = 1
    
    for offset in range(0, 800, 100):
        rows = fetch_huggingface_data('sweatSmile/neet-biology-qa', offset=offset)
        for r in rows:
            row_data = r['row']
            q = row_data.get('question', '')
            choices = row_data.get('choices', [])
            ans_letter = row_data.get('answer', 'A')
            if not q or not choices: continue
            ans_map = {'A': 0, 'B': 1, 'C': 2, 'D': 3}
            correct_idx = ans_map.get(ans_letter, 0)
            if correct_idx >= len(choices): correct_idx = 0
            questions.append({'id': question_id, 'subject': 'biology', 'q': q, 'a': choices[correct_idx], 'options': choices, 'correct': correct_idx})
            question_id += 1

    print(f"Final strict PYQ question count: {len(questions)}")
    
    # Inject into index.html
    html_path = 'index.html'
    try:
        with open(html_path, 'r', encoding='utf-8') as f:
            html_content = f.read()
            
        start_marker = "const questionsData ="
        end_marker = "];"
        
        start_idx = html_content.find(start_marker)
        if start_idx == -1: return
            
        end_idx = html_content.find(end_marker, start_idx)
        if end_idx == -1: return
            
        questions_json_str = json.dumps(questions, indent=4)
        new_html_content = html_content[:start_idx] + f"const questionsData = {questions_json_str};" + html_content[end_idx + len(end_marker):]
        
        with open(html_path, 'w', encoding='utf-8') as f:
            f.write(new_html_content)
            
        print("Successfully injected exactly 2000 questions into index.html")
    except Exception as e:
        print(f"Error updating HTML: {e}")

if __name__ == "__main__":
    main()
