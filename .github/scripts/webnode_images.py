#!/usr/bin/env python3
"""A Webnode CDN-rol toltott kepek letoltese a repoba (img/wn/) es a hivatkozasok atirasa.
Egyszer kell futtatni (GitHub Actions: "Webnode-kepek atvetele").
"""
import os, re, sys, time, urllib.parse, urllib.request

BASE = 'https://17bfc2da0e.clvaw-cdnwnd.com/bf54d7a319c97bef0a56cd4b55a030cd/'
LOCAL = '/img/wn/'
PAT = re.compile(r'2000\d{5}-[0-9a-f]{10}/[^"\'\s)<>,]+')
EXT = ('.html', '.js', '.json', '.xml', '.css')

files = []
for root, dirs, fs in os.walk('.'):
    dirs[:] = [d for d in dirs if d not in ('.git', '.github')]
    for f in fs:
        if f.endswith(EXT):
            files.append(os.path.join(root, f))

paths = set()
for p in files:
    t = open(p, encoding='utf-8', errors='replace').read()
    if 'clvaw-cdnwnd' not in t and 'CDN' not in t:
        continue
    for m in PAT.finditer(t):
        paths.add(m.group(0))

ok, bad = 0, []
for rel in sorted(paths):
    clean = rel.split('?')[0]
    dest = os.path.join('img', 'wn', urllib.parse.unquote(clean))
    if os.path.exists(dest):
        ok += 1
        continue
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    url = BASE + rel
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            if len(data) < 100:
                raise ValueError('tul kicsi valasz')
            open(dest, 'wb').write(data)
            ok += 1
            break
        except Exception as e:
            if attempt == 2:
                bad.append((rel, str(e)))
            time.sleep(2)

print(f'letoltve/megvolt: {ok}, hiba: {len(bad)}')
for b in bad:
    print('HIBA', b)
if bad:
    # ha barmelyik kep hianyzik, nem irunk at semmit, hogy ne legyen torott kep
    sys.exit(1)

changed = 0
for p in files:
    t = open(p, encoding='utf-8', errors='replace').read()
    n = t.replace(BASE, LOCAL)
    if n != t:
        open(p, 'w', encoding='utf-8').write(n)
        changed += 1
print('atirt fajlok:', changed)
