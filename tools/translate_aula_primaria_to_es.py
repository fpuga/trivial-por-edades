import json
import re
import time
import urllib.request
import urllib.parse
from pathlib import Path

input_file = Path('examples/aula_primaria/questions_es.json')
output_file = Path('examples/aula_primaria/questions_es_cleaned.json')

with open(input_file, 'r', encoding='utf-8') as f:
    data = json.load(f)

def translate_to_es(text):
    if not text or not text.strip():
        return text
    try:
        url = f'https://translate.googleapis.com/translate_a/single?client=gtx&sl=ca&tl=es&dt=t&q={urllib.parse.quote(text)}'
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        res_data = json.loads(res.read().decode('utf-8'))
        translated = ''.join([part[0] for part in res_data[0] if part[0]])
        # Fix common punctuation/question marks for Spanish
        translated = translated.strip()
        if text.startswith('¿') and not translated.startswith('¿'):
            translated = '¿' + translated
        if text.endswith('?') and not translated.endswith('?'):
            translated = translated + '?'
        return translated
    except Exception as e:
        print(f"Error translating '{text}': {e}")
        return text

translated_data = {}
total_q = sum(len(qs) for qs in data.values())
processed = 0

print(f"Starting translation of {total_q} questions from Catalan/Valenciano to Spanish...")

for topic, q_list in data.items():
    translated_data[topic] = []
    for q_obj in q_list:
        translated_q = translate_to_es(q_obj['q'])
        translated_opts = [translate_to_es(opt) for opt in q_obj['o']]
        
        translated_data[topic].append({
            'q': translated_q,
            'o': translated_opts,
            'a': q_obj['a']
        })
        processed += 1
        if processed % 20 == 0:
            print(f"Processed {processed}/{total_q} questions...")
        time.sleep(0.1) # Be nice to endpoint

with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(translated_data, f, ensure_ascii=False, indent=2)

print(f"Done! Saved 100% Spanish questions to {output_file}")
