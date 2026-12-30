"""Writes sw.js: the list of files to keep on the device, and a cache name that changes with them."""
import os, sys, hashlib
ROOT = sys.argv[1]
SKIP_DIRS = {'_dev', '.claude', '.taste-skill', 'shots', 'node_modules', 'research_notes', 'reports', 'docs', 'presentasi', 'tex', 'tex-low', 'finale-shots'}
SKIP_EXT = {'.md', '.mjs', '.py', '.sh', '.json'}
files = []
for d, dirs, fs in os.walk(ROOT):
    dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS and not x.startswith('.') and x != '_demo')
    for f in sorted(fs):
        if f.startswith('.') or f in ('sw.js',) or os.path.splitext(f)[1] in SKIP_EXT: continue
        if f.endswith('.html') and d != ROOT: continue
        files.append(os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, '/'))
# the pages ask for versioned files (core.js?v=23): keep those exact addresses too
import re
for f in [x for x in files if x.endswith('.html')]:
    for ref in re.findall(r'(?:src|href)="([^"#:]+\?v=\d+)"', open(os.path.join(ROOT, f)).read()):
        if ref not in files: files.append(ref)
h = hashlib.sha1()
for f in files: h.update(f.encode()); h.update(open(os.path.join(ROOT, f.split('?')[0]), 'rb').read())
tpl = open(os.path.join(os.path.dirname(__file__), 'sw.template.js')).read()
out = tpl.replace('__VERSION__', h.hexdigest()[:10]).replace('__FILES__', ',\n  '.join(repr(f) for f in files))
open(os.path.join(ROOT, 'sw.js'), 'w').write(out)
print('sw.js:', len(files), 'files, version', h.hexdigest()[:10])
