# /// script
# dependencies = [
#   "requests",
# ]
# ///

import os
import requests
import json

OUTPUT_DIR = "examples/external_sources"

URLS = [
    {
        "name": "trivial2b_geografia",
        "url": "https://raw.githubusercontent.com/dam2a-2018/Trivial2b/master/Trivial2B/app/src/main/assets/PreguntasGeografia.json"
    },
    {
        "name": "preguntados_sample",
        "url": "https://raw.githubusercontent.com/danb0219/preguntados/master/questions.json"
    }
]

def fetch_sources():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    for src in URLS:
        print(f"Fetching {src['name']} from {src['url']}...")
        try:
            r = requests.get(src['url'], timeout=10)
            if r.status_code == 200:
                file_path = os.path.join(OUTPUT_DIR, f"{src['name']}.json")
                with open(file_path, "w", encoding="utf-8") as f:
                    f.write(r.text)
                print(f"Successfully saved {file_path}")
            else:
                print(f"Failed with status code {r.status_code}")
        except Exception as e:
            print(f"Error fetching {src['name']}: {e}")

if __name__ == "__main__":
    fetch_sources()
