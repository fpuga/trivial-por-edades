# /// script
# dependencies = [
# ]
# ///

import os
import re
import json

JS_FILE = "examples/aula_primaria/trivial_aula_primaria.js"
OUTPUT_JSON = "examples/aula_primaria/extracted_questions.json"
OUTPUT_SUMMARY = "examples/aula_primaria/questions_summary.json"

def main():
    if not os.path.exists(JS_FILE):
        print(f"Error: {JS_FILE} not found.")
        return

    with open(JS_FILE, "r", encoding="utf-8") as f:
        js_code = f.read()

    # Locate Q = { ... } object in js_code
    # Let's inspect the Q object format
    q_match = re.search(r"const\s+Q\s*=\s*(\{[\s\S]*?\n\};)", js_code)
    if not q_match:
        print("Could not find `const Q = {` directly with simple regex, extracting line range...")
        # Search for `const Q =` to `const ES_TRANSLATIONS` or similar
        start_idx = js_code.find("const Q =")
        end_idx = js_code.find("const ES_TRANSLATIONS", start_idx)
        if start_idx != -1 and end_idx != -1:
            q_code = js_code[start_idx:end_idx].strip()
        else:
            print("Failed to isolate Q declaration.")
            return
    else:
        q_code = q_match.group(1)

    # Let's also inspect TOPICS
    topics_start = js_code.find("const TOPICS =")
    topics_end = js_code.find("const TEAM_COLORS", topics_start)
    topics_code = js_code[topics_start:topics_end].strip() if topics_start != -1 else ""

    print("--- TOPICS JS ---")
    print(topics_code[:500])

    print("\n--- Q JS HEAD (first 1000 chars) ---")
    print(q_code[:1000])
    
    print("\n--- Q JS TAIL (last 500 chars) ---")
    print(q_code[-500:])

    # Let's use Python node/eval or JS parser, or regex to parse JS object into Python dict safely
    # Or write a small node script or JS script using node to dump Q and TOPICS as JSON!
    
if __name__ == "__main__":
    main()
