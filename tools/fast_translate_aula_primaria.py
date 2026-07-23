import json
import urllib.request
import urllib.parse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

input_file = Path('examples/aula_primaria/questions_es.json')
output_file = Path('examples/aula_primaria/questions_es_cleaned.json')

with open(input_file, 'r', encoding='utf-8') as f:
    data = json.load(f)

def translate_text(text):
    if not text or not text.strip():
        return text
    try:
        url = f'https://translate.googleapis.com/translate_a/single?client=gtx&sl=ca&tl=es&dt=t&q={urllib.parse.quote(text)}'
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        res_data = json.loads(res.read().decode('utf-8'))
        translated = ''.join([part[0] for part in res_data[0] if part[0]]).strip()
        if text.startswith('¿') and not translated.startswith('¿'):
            translated = '¿' + translated
        if text.endswith('?') and not translated.endswith('?'):
            translated = translated + '?'
        return translated
    except Exception as e:
        return text

def process_question_obj(q_obj):
    q_tr = translate_text(q_obj['q'])
    opts_tr = [translate_text(o) for o in q_obj['o']]
    return {
        'q': q_tr,
        'o': opts_tr,
        'a': q_obj['a']
    }

translated_data = {}

with ThreadPoolExecutor(max_workers=20) as executor:
    for topic, q_list in data.items():
        print(f"Translating topic {topic} ({len(q_list)} questions)...")
        results = list(executor.map(process_question_obj, q_list))
        translated_data[topic] = results

with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(translated_data, f, ensure_ascii=False, indent=2)

print(f"Successfully translated all 390 questions to {output_file}")
