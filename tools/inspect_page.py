# /// script
# dependencies = [
#   "requests",
#   "beautifulsoup4",
# ]
# ///

import requests
from bs4 import BeautifulSoup
import re
import json

URL = "https://www.aulaprimaria.es/trivial-primaria/"

def inspect():
    headers = {
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    response = requests.get(URL, headers=headers)
    print(f"Status Code: {response.status_code}")
    
    soup = BeautifulSoup(response.text, "html.parser")
    
    print("\n--- IFRAMES ---")
    iframes = soup.find_all("iframe")
    for idx, iframe in enumerate(iframes):
        print(f"[{idx}] src: {iframe.get('src')} | name: {iframe.get('name')} | id: {iframe.get('id')}")
        
    print("\n--- SCRIPTS ---")
    scripts = soup.find_all("script")
    for idx, script in enumerate(scripts):
        src = script.get("src")
        if src:
            if "trivial" in src.lower() or "game" in src.lower() or "quiz" in src.lower() or "plugin" in src.lower() or "wp-content" in src.lower():
                print(f"[{idx}] External Script: {src}")
        else:
            text = script.string or ""
            if "trivial" in text.lower() or "pregunta" in text.lower() or "quiz" in text.lower() or "opcion" in text.lower():
                print(f"[{idx}] Inline Script matched keyword (len {len(text)})")
                print(text[:300] + "...\n")

if __name__ == "__main__":
    inspect()
