# /// script
# dependencies = [
#   "requests",
# ]
# ///

import requests
import json

def fetch_hf_dataset_sample():
    print("--- Searching Hugging Face Datasets API for Spanish MCQs ---")
    # Query HF Datasets Server API for mmlu_es (Spanish MMLU)
    url = "https://datasets-server.huggingface.co/rows?dataset=alexandrainst%2Fmmlu-es&config=elementary_mathematics&split=test&offset=0&limit=5"
    try:
        r = requests.get(url, timeout=5)
        if r.status_code == 200:
            data = r.json()
            rows = data.get("rows", [])
            print(f"Fetched {len(rows)} sample questions from mmlu-es (elementary_mathematics):")
            for idx, item in enumerate(rows):
                row = item.get("row", {})
                print(f"\n[{idx+1}] {row.get('question')}")
                print(f"Options: {row.get('choices')}")
                print(f"Answer: {row.get('answer')}")
        else:
            print(f"HTTP Status: {r.status_code}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    fetch_hf_dataset_sample()
