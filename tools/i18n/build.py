"""Generate ru/ and en/ copies of the lab's scripts from the Kazakh source.

Usage: python3 build.py <repo>
Translations live in translations.json as {kk, ru, en}; the Kazakh text in
the source is the key. After changing Kazakh text, run the build: it lists
every unit that has no translation yet, add those to translations.json.
"""
import sys, os, re, glob, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extract import units, FILES, CYR

root = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
KEEP = {'ҚАЗ', 'РУС'}  # language names in the switcher stay as they are

# translations keyed by the Kazakh text
import json
tr = {d['kk']: (d['ru'], d['en']) for d in json.load(open(f'{here}/translations.json', encoding='utf-8'))}

missing = set()
PATCH = {
    'ru': [
        ('fish.js', "map(c=>`${p[c]} ${CN[c]}`)", "map(c=>`${CN[c]}: ${p[c]}`)"),
    ],
    'en': [
        ('pcr.js', "`${c+1}-cycle · ", "`Cycle ${c+1} · "),
        ('pcr.js', "toLocaleString('ru-RU'", "toLocaleString('en-US'"),
        ('biochem.js', 'aria-label="${i+1}-tube', 'aria-label="Tube ${i+1}'),
        ('karyotype.js', 'aria-label="${n}: slot"', 'aria-label="Slot ${n}"'),
    ],
}


def esc(t, q):
    if q == "'":
        return t.replace('\\', '\\\\').replace("'", "\\'")
    if q == '"':
        return t.replace('\\', '\\\\').replace('"', '\\"')
    if q == '`':
        return t.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
    return t  # regex literal: written as-is


for li, lang in enumerate(['ru', 'en']):
    os.makedirs(f'{root}/{lang}', exist_ok=True)
    for f in FILES:
        src = open(f'{root}/{f}', encoding='utf-8').read()
        out = src
        for s, e, t, q in sorted(units(src), key=lambda u: -u[0]):
            if t in KEEP:
                continue
            if t not in tr:
                missing.add(t); continue
            out = out[:s] + esc(tr[t][li], q) + out[e:]
        for pf, a, b in PATCH[lang]:
            if pf == f:
                assert a in out, (lang, f, a)
                out = out.replace(a, b)
        # comments stay Kazakh; header note for maintainers
        out = f'/* {lang}: generated from ../{f} by tools/i18n/build.py; edit the Kazakh source and tools/i18n/translations.json, then rebuild */\n' + out
        open(f'{root}/{lang}/{f}', 'w', encoding='utf-8').write(out)
        r = subprocess.run(['node', '--check', f'{root}/{lang}/{f}'], capture_output=True, text=True)
        if r.returncode:
            print('SYNTAX', lang, f, r.stderr[:500])

if missing:
    print('MISSING', len(missing))
    for t in missing:
        print('  ', t[:100])
else:
    print('ok, all units translated')
