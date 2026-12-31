"""Smaller pictures for phones. For every picture the pages use it writes, next to the original:
     X.avif     the full size, lighter format            X-hp.avif / X-hp.jpg   the phone size (the .jpg is for old phones)
   and wraps the <img> tags of the pages in <picture>. Needs macOS sips. Safe to run again: only missing or older files are made.
   Usage: python3 _dev/build/gambar.py <root>"""
import os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from glob import glob
ROOT = sys.argv[1]; os.chdir(ROOT)
HP = 960                                   # full-width pictures on a phone
SETS = [(glob('assets/art/canva/*.jpg') + glob('assets/art/nara/*.jpg') + ['assets/app/harbour-pier.jpg', 'assets/app/harbour-poster.jpg'], HP, 55, True, True),
        (glob('assets/art/team/*.webp'), 640, 55, False, False),
        (glob('assets/art/people/*.jpg'), 240, 60, True, False),
        (glob('assets/art/q/*.jpg'), 640, 50, False, True)]
def sips(src, out, fmt, q, w=None):
    if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src): return 0
    size = ['--resampleWidth', str(w)] if w else []
    if not w:   # an odd height came out as an empty picture once (1344x757): take one row off
        W, H = (int(x) for x in re.findall(r'pixel(?:Width|Height): (\d+)', subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', src], capture_output=True, text=True).stdout))
        if W % 2 or H % 2: size = ['-c', str(H - H % 2), str(W - W % 2)]
    subprocess.run(['sips', '-s', 'format', fmt, '-s', 'formatOptions', str(q)] + size + [src, '--out', out], check=True, capture_output=True)
    return 1
jobs = []
for files, w, q, jpg, full in SETS:
    for f in files:
        b = os.path.splitext(f)[0]
        if b.endswith('-hp'): continue
        jobs.append((f, b + '-hp.avif', 'avif', q, w))
        if jpg: jobs.append((f, b + '-hp.jpg', 'jpeg', 62, w))
        if full: jobs.append((f, b + '.avif', 'avif', q))
jobs.append(('assets/app/harbour-poster-sm.jpg', 'assets/app/harbour-poster-sm.avif', 'avif', 55))
with ThreadPoolExecutor(6) as ex: n = sum(ex.map(lambda j: sips(*j), jobs))

def wrap(m):
    img = m.group(0); src = re.search(r'src="([^"?]+)"', img).group(1); b = os.path.splitext(src)[0]; s = ''
    if not os.path.exists(b + '-hp.avif'): return img
    full = os.path.exists(b + '.avif'); media = ' media="(max-width: 767px)"'
    s += f'<source{media} type="image/avif" srcset="{b}-hp.avif">'
    if full: s += f'<source type="image/avif" srcset="{b}.avif">'
    if os.path.exists(b + '-hp.jpg'): s += f'<source{media} srcset="{b}-hp.jpg">'
    return f'<picture class="pic">{s}{img}</picture>'
for p in glob('*.html'):
    old = open(p).read()
    t = re.sub(r'<picture class="pic">.*?(<img[^>]*>)</picture>', r'\1', old, flags=re.S)
    t = re.sub(r'<img[^>]*src="assets/(?:art|app)/[^"]+\.(?:jpg|webp)"[^>]*>', wrap, t)
    if t != old: open(p, 'w').write(t)
print('pictures made:', n, 'of', len(jobs))
