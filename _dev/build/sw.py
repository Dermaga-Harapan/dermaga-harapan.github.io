"""Writes sw.js: every file of the site with its fingerprint and size, the small core, and what the test needs to finish offline."""
import gzip, hashlib, json, os, posixpath, re, sys
ROOT = sys.argv[1]
SKIP_DIRS = {'_dev', '.claude', '.taste-skill', 'shots', 'node_modules', 'research_notes', 'reports', 'docs', 'presentasi'}
SKIP_EXT = {'.md', '.mjs', '.py', '.sh', '.json'}
SKIP = {'sw.js', 'share.jpg'}
IMG = re.compile(r'(-hp)?\.(avif|jpg|webp|png)$')
read = lambda f: open(os.path.join(ROOT, f), 'rb').read()
files = []
for d, dirs, fs in os.walk(ROOT):
    dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS and not x.startswith('.') and x != '_demo')
    for f in sorted(fs):
        if f.startswith('.') or f in SKIP or os.path.splitext(f)[1] in SKIP_EXT: continue
        if f.endswith('.html') and d != ROOT: continue
        files.append(os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, '/'))
text = {f: read(f).decode('utf8', 'replace') for f in files if f.endswith(('.html', '.js', '.css', '.webmanifest'))}
corpus = '\n'.join(text.values())
def used(f):   # pictures that no page, script or question names stay on the server
    if not IMG.search(f) or f.startswith('assets/app/tex') or f.startswith('assets/app/finale-shots'): return True
    b = IMG.sub('', f).split('/')[-1]
    return f'"{b}"' in corpus if f.startswith('assets/art/q/') else b in corpus
files = [f for f in files if used(f)]
def kb(f):
    b = read(f); n = len(b) if IMG.search(f) else len(gzip.compress(b, 6, mtime=0)); return max(1, round(n / 1024))
isi = {f: f'{hashlib.sha1(read(f)).hexdigest()[:8]} {kb(f)}' for f in files}

REF = re.compile(r'(?:src|href)="([^"#:?]+)(?:\?v=\d+)?"')
IMP = re.compile(r'''(?:\bfrom|\bimport)\s*\(?\s*['"](\.{1,2}/[^'"]+)['"]''')
def need(pages, extra=()):   # the pages, their styles and scripts, and the modules those import (no pictures)
    todo, got = [*pages, *extra], []
    while todo:
        f = todo.pop(0)
        if f in got or f not in isi or (IMG.search(f) and not f.startswith('assets/pwa')): continue
        got.append(f)
        if f.endswith('.html'): todo += [r for r in REF.findall(text[f]) if not r.endswith('.html')]
        if f.endswith('.js'): todo += [posixpath.normpath(posixpath.join(posixpath.dirname(f), r)) for r in IMP.findall(text[f])]
    return got
inti = [f for f in need(['index.html', 'offline.html']) if not f.endswith(('harbour-scene.js',))]
tes = need(['tes.html', 'hasil.html'], ['assets/data/questions-v2.js', 'assets/app/corong.js'] + [f for f in files if f.startswith('assets/app/finale') and f.endswith('.js')])
ver = re.search(r'core\.js\?v=(\d+)', text['index.html']).group(1)
tpl = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sw.template.js')).read()
h = hashlib.sha1((json.dumps(isi) + tpl).encode()).hexdigest()[:10]
j = lambda x: json.dumps(x, indent=0, separators=(',', ':'))
out = tpl.replace('__VERSION__', h).replace('__VER__', ver).replace('__ISI__', j(isi)).replace('__INTI__', j(inti)).replace('__TES__', j(tes))
open(os.path.join(ROOT, 'sw.js'), 'w').write(out)
s = lambda l: sum(int(isi[f].split()[1]) for f in l)
print('sw.js:', len(files), 'files, version', h, '| inti', len(inti), s(inti), 'KB | tes', len(tes), s(tes), 'KB')
