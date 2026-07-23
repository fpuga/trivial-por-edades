# /// script
# dependencies = [
#   "requests",
# ]
# ///

import requests
import json

def test_opentdb():
    print("--- Testing OpenTDB API ---")
    url = "https://opentdb.com/api.php?amount=5&type=multiple"
    try:
        r = requests.get(url, timeout=5)
        data = r.json()
        print(f"Status code: {r.status_code}, Response code: {data.get('response_code')}")
        results = data.get("results", [])
        if results:
            print(f"Sample question from OpenTDB:")
            print(f"Category: {results[0].get('category')}")
            print(f"Difficulty: {results[0].get('difficulty')}")
            print(f"Question: {results[0].get('question')}")
    except Exception as e:
        print(f"OpenTDB error: {e}")

def test_thetrivia_api():
    print("\n--- Testing TheTriviaAPI ---")
    url = "https://the-trivia-api.com/v2/questions?limit=5"
    try:
        r = requests.get(url, timeout=5)
        if r.status_code == 200:
            questions = r.json()
            print(f"Fetched {len(questions)} questions from TheTriviaAPI")
            if questions:
                print(f"Category: {questions[0].get('category')}")
                print(f"Difficulty: {questions[0].get('difficulty')}")
                print(f"Question: {questions[0].get('question', {}).get('text')}")
    except Exception as e:
        print(f"TheTriviaAPI error: {e}")

if __name__ == "__main__":
    test_opentdb()
    test_thetrivia_api()
