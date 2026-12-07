"""Find user-visible Cyrillic text units in the lab's JS files.

A unit is a run of text inside a string/template literal, outside HTML tags,
or an attribute value inside a tag, that contains Cyrillic. Comments are skipped.
Returns list of (start, end, raw_text, quote_char) with offsets into the file.
"""
import re, sys, json

CYR = re.compile(r'[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]')
FILES = ['lab.js', 'fx.js', 'express.js', 'karyotype.js', 'pcr.js', 'pedigree.js', 'fish.js', 'biochem.js']


def chunks(src):
    """Yield (start, end, quote) for literal text chunks (template text between ${})."""
    i, n = 0, len(src)
    stack = []  # brace depth stack for template interpolations
    depth = 0
    prev = ''  # previous significant code char
    out = []

    def scan_template(i):
        # i points after opening backtick or after closing } of interpolation
        start = i
        while i < n:
            c = src[i]
            if c == '\\':
                i += 2; continue
            if c == '`':
                out.append((start, i, '`')); return i + 1, False
            if c == '$' and i + 1 < n and src[i + 1] == '{':
                out.append((start, i, '`')); return i + 2, True
            i += 1
        raise ValueError('unterminated template')

    while i < n:
        c = src[i]
        if c == '/' and src[i + 1:i + 2] == '/':
            j = src.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and src[i + 1:i + 2] == '*':
            i = src.find('*/', i) + 2; continue
        if c == '/' and prev in '(,=:[!&|?{};':
            # regex literal
            j = i + 1; cls = False
            while True:
                d = src[j]
                if d == '\\': j += 2; continue
                if d == '[': cls = True
                elif d == ']': cls = False
                elif d == '/' and not cls: break
                j += 1
            out.append((i + 1, j, '/'))
            i = j + 1
            while i < n and src[i].isalpha(): i += 1
            prev = ')'; continue
        if c in '\'"':
            j = i + 1
            while src[j] != c:
                j += 2 if src[j] == '\\' else 1
            out.append((i + 1, j, c)); i = j + 1; prev = ')'; continue
        if c == '`':
            i, interp = scan_template(i + 1)
            if interp: stack.append(depth); depth = 0; prev = '{'
            else: prev = ')'
            continue
        if c == '{':
            depth += 1
        elif c == '}':
            if stack and depth == 0:
                depth = stack.pop()
                i, interp = scan_template(i + 1)
                if interp: stack.append(depth); depth = 0; prev = '{'
                else: prev = ')'
                continue
            depth -= 1
        if not c.isspace():
            prev = c
        i += 1
    return out


TAG = re.compile(r'<[^<>]*>')
ATTR = re.compile(r'="([^"]*)"')


def units(src):
    res = []
    for s, e, q in chunks(src):
        text = src[s:e]
        if not CYR.search(text):
            continue
        if q == '/':
            res.append((s, e, text, q)); continue
        pos = 0
        parts = []
        for m in TAG.finditer(text):
            parts.append(('t', pos, m.start()))
            for a in ATTR.finditer(m.group()):
                parts.append(('a', m.start() + a.start(1), m.start() + a.end(1)))
            pos = m.end()
        parts.append(('t', pos, len(text)))
        for kind, a, b in parts:
            seg = text[a:b]
            if not CYR.search(seg):
                continue
            # trim whitespace (keep it outside the unit)
            l = len(seg) - len(seg.lstrip()); r = len(seg.rstrip())
            res.append((s + a + l, s + a + r, seg[l:r], q))
    return res


if __name__ == '__main__':
    root = sys.argv[1]
    allu = {}
    order = []
    for f in FILES:
        src = open(f'{root}/{f}', encoding='utf-8').read()
        for s, e, t, q in units(src):
            if t not in allu:
                allu[t] = f; order.append(t)
    print(len(order), sum(len(t) for t in order))
    json.dump([[allu[t], t] for t in order], open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
