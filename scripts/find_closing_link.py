import re

with open('index.html', 'r', encoding='utf-8') as f:
    txt = f.read()

matches = list(re.finditer(r'</\s*link\s*>', txt, re.IGNORECASE))
print('Found', len(matches), 'matches')
for m in matches:
    start = txt.rfind('\n', 0, m.start()) + 1
    end = txt.find('\n', m.end())
    print('---')
    print('Snippet:', txt[start:end].strip())
    print('Position:', m.start(), m.end())
