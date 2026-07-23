# /// script
# dependencies = [
#   "requests",
#   "beautifulsoup4",
# ]
# ///

import os
import re
import json
import requests
from bs4 import BeautifulSoup

URL = "https://www.aulaprimaria.es/trivial-primaria/"
OUTPUT_DIR = "examples/aula_primaria"

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    headers = {
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    print(f"Fetching {URL}...")
    response = requests.get(URL, headers=headers)
    
    # Save full HTML for reference
    with open(os.path.join(OUTPUT_DIR, "page.html"), "w", encoding="utf-8") as f:
        f.write(response.text)
    print(f"Saved full page HTML to {OUTPUT_DIR}/page.html")

    soup = BeautifulSoup(response.text, "html.parser")
    scripts = soup.find_all("script")
    
    target_script = None
    for idx, script in enumerate(scripts):
        text = script.string or ""
        if "UI STRINGS" in text or "CONST BANCO_PREGUNTAS" in text.upper() or "PREGUNTAS" in text.upper():
            target_script = text
            print(f"Found game script at index {idx} (Length: {len(text)} chars)")
            break
            
    if not target_script:
        # Search all scripts for large inline code
        for idx, script in enumerate(scripts):
            text = script.string or ""
            if len(text) > 10000:
                target_script = text
                print(f"Found large script at index {idx} (Length: {len(text)} chars)")
                break

    if target_script:
        js_filepath = os.path.join(OUTPUT_DIR, "trivial_aula_primaria.js")
        with open(js_filepath, "w", encoding="utf-8") as f:
            f.write(target_script)
        print(f"Saved game JS script to {js_filepath}")
        
        # Analyze variables inside the JS file
        analyze_js(target_script)

def analyze_js(js_content):
    print("\n================ ANALYZING JS CONTENT ================")
    
    # Find constant definitions or question arrays
    matches = re.findall(r"const\s+([A-Za-z0-9_]+)\s*=", js_content)
    print(f"Declared const variables: {matches[:30]}")
    
    # Find arrays or objects defined in JS
    # Search for question structures like { pregunta: ..., opciones: ..., respuesta: ... }
    # Or JSON data
    print("\nLooking for question patterns...")
    
    # Let's extract any array of objects or data variables
    var_matches = re.findall(r"(const|let|var)\s+([A-Za-z0-9_]+)\s*=\s*(\[|\{)", js_content)
    for kind, name, char in var_matches:
        print(f"Variable found: {name} (starts with {char})")

if __name__ == "__main__":
    main()
