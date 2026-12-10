#!/usr/bin/env python3
"""Statikus oldal minden olyan blogcikkhez, amely csak az Apps Scriptben letezik.
A Netlify ezt a /l/* -> /l/_cikk/ atirassal oldotta meg; a GitHub Pages ezt nem tudja,
ezert a _cikk sablont masoljuk a cikk cimere, a cimmel, leirassal es canonical-lal kitoltve.
A cikk torzset tovabbra is a sablon JS-e tolti be. Naponta fut (GitHub Actions).
"""
import html, json, os, re, urllib.parse, urllib.request

API = 'https://script.google.com/macros/s/AKfycbwQNnW1ONUPZkB6spL5CF-x4Gve3JAKf_u77R5g5Vf3FLrQbZ1pRbSwfE6ZpbBBxADu/exec'
MARK = '<!-- generalt-blogoldal -->'
TPL = open('l/_cikk/index.html', encoding='utf-8').read()


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'teslautad-build'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode('utf-8'))


def set_tag(doc, pattern, new):
    if re.search(pattern, doc, flags=re.S):
        return re.sub(pattern, lambda m: new, doc, count=1, flags=re.S)
    return doc.replace('</head>', new + '\n</head>', 1)


posts = get(API + '?action=blog').get('posts') or []
made = 0
for p in posts:
    slug = str(p.get('slug') or '').strip()
    if not slug or slug == '_cikk' or not re.fullmatch(r'[a-z0-9-]+', slug):
        continue
    out = os.path.join('l', slug, 'index.html')
    if os.path.exists(out) and MARK not in open(out, encoding='utf-8').read():
        continue  # kezzel keszult statikus cikk, nem nyulunk hozza
    try:
        j = get(API + '?action=blogPost&slug=' + urllib.parse.quote(slug))
    except Exception as e:
        print('hiba', slug, e)
        continue
    if not j or not j.get('ok'):
        continue
    post = j['post']
    title = post.get('seo') or post.get('title') or 'Teslautad.hu'
    desc = post.get('meta') or post.get('lead') or ''
    url = 'https://teslautad.hu/l/' + slug + '/'
    E = lambda s: html.escape(str(s), quote=True)
    d = TPL
    d = set_tag(d, r'<title>.*?</title>', '<title>' + E(title) + '</title>')
    d = set_tag(d, r'<meta name="description"[^>]*>', '<meta name="description" content="' + E(desc) + '">')
    d = set_tag(d, r'<link rel="canonical"[^>]*>', '<link rel="canonical" href="' + E(url) + '">')
    d = set_tag(d, r'<meta name="robots"[^>]*>', '<meta name="robots" content="index,follow">')
    d = set_tag(d, r'<meta property="og:title"[^>]*>', '<meta property="og:title" content="' + E(title) + '">')
    d = set_tag(d, r'<meta property="og:description"[^>]*>', '<meta property="og:description" content="' + E(desc) + '">')
    d = set_tag(d, r'<meta property="og:url"[^>]*>', '<meta property="og:url" content="' + E(url) + '">')
    if post.get('image'):
        d = set_tag(d, r'<meta property="og:image"[^>]*>', '<meta property="og:image" content="' + E(post['image']) + '">')
    d = d.replace('<head>', '<head>\n' + MARK, 1)
    old = open(out, encoding='utf-8').read() if os.path.exists(out) else None
    if old != d:
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, 'w', encoding='utf-8').write(d)
        made += 1
print('uj/frissitett blogoldal:', made, '/', len(posts))
