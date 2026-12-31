"""Builds the app pages of Dermaga Harapan from one head, one nav and one page foot."""
import re, html, os, sys
ROOT = sys.argv[1]
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '')
HEAD = open(D + 'head.html').read()
NAV = open(D + 'nav.html').read()
BRIEF = open(D + 'brief.md').read()
A = lambda s: html.escape(s, quote=True)

def nav(current=None, results=False):
    n = NAV.replace('href="#mulai"', 'href="index.html#mulai"')
    for href in ['kampus.html', 'tentang.html', 'ai-labs.html']:
        if href == current:
            n = n.replace(f'<a class="nav__link" href="{href}"', f'<a class="nav__link" href="{href}" aria-current="page"')
    if results:
        n = n.replace('<a class="btn btn--primary" href="index.html#mulai" data-en="Set Sail">Mulai Berlayar</a>',
                      '<a class="btn btn--primary" href="tes.html" data-retake data-en="Retake the test">Ulangi Tes</a>')
    return n

FOOT = open(D + 'foot.html').read().strip()

ANIM_PAGES = {'tes.html', 'hasil.html', 'ai-labs.html', 'tentang.html'}

def page(name, title_id, title_en, desc, body, scripts, current=None, results=False, extra_head=''):
    out = f'''<!doctype html>
<html lang="id" data-type="software" data-radius="round" data-buttons="arrow" data-motion data-app-page>
<head>
{HEAD.replace('<meta charset="utf-8">', '<meta charset="utf-8">', 1)}
<title data-en="{A(title_en)}">{A(title_id)}</title>
<meta name="description" content="{A(desc)}">
<meta property="og:title" content="{A(title_id)}">
<meta property="og:description" content="{A(desc)}">
{extra_head}
</head>
<body>
<script src="assets/app/muat.js?v=159"></script>
{nav(current, results)}
{body}
{FOOT}
<script src="assets/app/config.js?v=159"></script>
{'<script src="assets/data/questions.js"></script>' + chr(10) if name in ('tes.html', 'hasil.html') else ''}<script src="assets/app/core.js?v=159"></script>
{scripts}
<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
</body>
</html>
'''
    if name in ANIM_PAGES:   # the pages that show Dema (the seagull) or the lantern load the animation sheet (assets/css/animasi.css)
        app = '<link rel="stylesheet" href="assets/app/app.css?v=159">'
        assert app in out
        out = out.replace(app, app + '\n<link rel="stylesheet" href="assets/css/animasi.css?v=159">', 1)
    if name == 'kampus.html':   # Info Kampus has its own quieter look (assets/app/kampus.css)
        app = '<link rel="stylesheet" href="assets/app/app.css?v=159">'
        assert app in out
        out = out.replace(app, app + '\n<link rel="stylesheet" href="assets/app/kampus.css?v=159">', 1)
    if name != 'hasil.html':   # only the results page loads three.js (the closing scene)
        out = '\n'.join(l for l in out.split('\n') if 'type="importmap"' not in l)
    if name == 'tes.html':   # inside the test the student has already set sail: no "Set sail" buttons
        for btn in ['<a class="btn btn--primary" href="index.html#mulai" data-en="Set Sail">Mulai Berlayar</a>',
                    '<a class="btn btn--primary btn--sm" href="index.html#mulai" data-en="Set sail">Mulai Berlayar</a>']:
            assert btn in out, btn
            out = out.replace(btn, '')
    open(os.path.join(ROOT, name), 'w').write(out)

# ---------------- tes.html ----------------
page('tes.html', 'Tes Dermaga Harapan: 30 pertanyaan minat, bidang, dan jurusan', 'Dermaga Harapan test: 30 questions on interests, fields and majors',
     'Panduan singkat dan 30 pertanyaan minat dengan 8 pilihan, dalam bahasa Indonesia dan Inggris.',
     '<main class="app" id="top"><div class="wrap" data-app></div></main>',
     '<script src="assets/data/engine.js?v=159"></script>\n<script src="assets/data/option-art.js?v=159"></script>\n<script src="assets/app/bank-loader.js?v=159"></script>\n<script src="assets/app/voyage-map.js?v=159"></script>\n<script src="assets/app/sparks.js?v=159"></script>\n<script src="assets/app/qr.js?v=159"></script>\n<script src="assets/app/quiz.js?v=159"></script>')

# ---------------- hasil.html ----------------
page('hasil.html', 'Hasil Dermaga Harapan: peta potensi, cara belajar, karier dan jurusan', 'Dermaga Harapan results: potential map, how you like to learn, careers and majors',
     'Kilas cerita lima slide dan laporan lengkap: kekuatan, bukti pilihan, ide karier multijalur, jurusan, SWOT, dan kartu diskusi.',
     '<main id="top" data-app></main>',
     '<script src="assets/data/engine.js?v=159"></script>\n<script src="assets/data/option-art.js?v=159"></script>\n<script src="assets/app/bank-loader.js?v=159"></script>\n<script src="assets/app/voyage-map.js?v=159"></script>\n<script src="assets/app/sparks.js?v=159"></script>\n<script src="assets/app/qr.js?v=159"></script>\n<script src="assets/app/finale.js?v=159"></script>\n<script src="assets/data/jalur-kerja.js?v=159"></script>\n<script src="assets/app/report.js?v=159"></script>', results=True)

# ---------------- kampus.html ----------------
page('kampus.html', 'Info Kampus Dermaga Harapan: jadwal seleksi PTN dan beasiswa 2027', 'Dermaga Harapan campus info: 2027 admissions and scholarship timeline',
     'Jadwal SNBP, UTBK-SNBT, seleksi mandiri, KIP Kuliah, dan beasiswa 2027, pencarian tautan resmi, serta daftar situs kampus.',
     '''<main class="app app--campus" id="top">
<section class="hero chero" data-enter data-tone="dark" aria-labelledby="kampus-h">
  <img class="ahero__img chero__img" src="assets/art/canva/kampus-ruang-peta-2.jpg" width="1920" height="1080" alt="" aria-hidden="true">
  <div class="ahero__shade" aria-hidden="true"></div>
  <div class="dhero__bars" aria-hidden="true"><i></i><i></i></div>
  <div class="wrap ahero__wrap">
    <p class="slate" data-rise><span class="slate__n">⚓</span><span data-en="The destination harbours">Pelabuhan Tujuan</span></p>
    <p class="chero__kicker" data-en="A companion guide for students and future undergraduates">Panduan tambahan bagi siswa dan calon mahasiswa</p>
    <h1 id="kampus-h" class="ahero__h" data-en="Campus &amp; Scholarship Timeline 2027">Jadwal Kampus dan Beasiswa 2027</h1>
    <p class="chero__lead" data-en="State university admissions, scholarships and tuition policy in one timeline, each with a link to its official site. It follows the 2027 admissions cycle: the SNPMB dates are official, the scholarship dates are still estimates, so always check the official site.">Temukan jadwal seleksi PTN (perguruan tinggi negeri), peluang beasiswa, dan kebijakan biaya kuliah di satu tempat, lengkap dengan tautan ke situs resminya. Isinya mengikuti seleksi tahun 2027. Tanggal SNPMB sudah resmi, sedangkan tanggal beasiswa masih perkiraan, jadi selalu cek situs resminya.</p>
    <nav class="jumps" aria-label="Isi halaman" data-en-aria-label="On this page">
      <a href="#cari" data-en="Search">Cari</a><a href="#jadwal" data-en="2027 dates">Jadwal 2027</a><a href="#situs" data-en="Official sites">Situs resmi</a><a href="#direktori" data-en="All campuses">Daftar kampus</a>
    </nav>
    <dl class="board-sign chero__board" aria-label="Ringkasan halaman" data-en-aria-label="Page summary">
      <div><dt data-en="Timeline">Jadwal</dt><dd data-en="16 items">16 agenda</dd></div>
      <div><dt data-en="Directory">Daftar kampus</dt><dd data-en="378 campuses">378 kampus</dd></div>
      <div><dt data-en="Cycle">Tahun seleksi</dt><dd>2027</dd></div>
      <div><dt data-en="Search">Pencarian</dt><dd data-en="Official links">Tautan resmi</dd></div>
    </dl>
  </div>
</section>
<div class="ombak ombak--paper" aria-hidden="true"></div>
<div class="wrap" data-app></div></main>''',
     '<script src="assets/app/cinema.js?v=159"></script>\n<script src="assets/data/campus.js?v=159"></script>\n<script src="assets/data/kampus.js?v=159"></script>\n<script src="assets/data/college.js?v=159"></script>\n<script src="assets/app/campus.js?v=159"></script>', current='kampus.html')

# ---------------- ai-labs.html ----------------
page('ai-labs.html', 'AI Labs Dermaga Harapan: Teman Diskusi AI', 'Dermaga Harapan AI Labs: AI discussion partner',
     'Tanya jawab dengan Teman Diskusi AI tentang jurusan, karier, dan cara belajar, dalam bahasa Indonesia atau Inggris.',
     '''<main class="app app--ai" id="top">
<section class="hero chero aihero" data-enter data-tone="dark" aria-labelledby="ai-h">
  <img class="ahero__img chero__img" src="assets/art/canva/ai-radio-room.jpg" width="1600" height="900" alt="" aria-hidden="true">
  <div class="ahero__shade" aria-hidden="true"></div>
  <div class="dhero__bars" aria-hidden="true"><i></i><i></i></div>
  <div class="wrap ahero__wrap">
    <p class="slate" data-rise><span class="slate__n">📡</span><span data-en="The ship's radio room">Ruang Radio Kapal</span></p>
    <p class="chero__kicker" data-en="AI Labs · Dermaga Harapan">AI Labs · Dermaga Harapan</p>
    <h1 id="ai-h" class="ahero__h" data-en="AI discussion partner">Teman Diskusi AI</h1>
    <p class="chero__lead" data-en="Ask about majors, careers or how to study. AI answers can be wrong: use them to start a talk with your counsellor.">Tanya soal jurusan, karier, atau cara belajar. Jawaban AI bisa keliru: pakai sebagai bahan diskusi dengan Guru BK.</p>
    <dl class="board-sign chero__board" aria-label="Ringkasan halaman" data-en-aria-label="Page summary">
      <div><dt data-en="Topics">Topik</dt><dd data-en="Majors · careers · study">Jurusan · karier · belajar</dd></div>
      <div><dt data-en="Language">Bahasa</dt><dd>ID / EN</dd></div>
      <div><dt data-en="Chat">Obrolan</dt><dd data-en="Kept on this device">Tersimpan di perangkat</dd></div>
      <div><dt data-en="Role">Peran</dt><dd data-en="Talk material">Bahan diskusi BK</dd></div>
    </dl>
  </div>
</section>
<div class="ombak ombak--paper" aria-hidden="true"></div>
<div class="wrap" data-app></div></main>''',
     '<script src="assets/app/cinema.js?v=159"></script>\n<script src="assets/app/ailabs.js?v=159"></script>', current='ai-labs.html')

# ---------------- tentang.html (Appendix B, word for word) ----------------
b = BRIEF[BRIEF.find('## Lampiran B'):BRIEF.find('## Lampiran C')]
def two(label):
    m = re.search(re.escape(label) + r'(.+?)\n\s+- \*(.+?)\*\n', b, re.S); return m.group(1).strip(), m.group(2).strip()
def en_attr(s): return A(s)

quote = re.search(r'- Kutipan: "(.+?)"\n\s+- \*"(.+?)"\*', b)
para = re.search(r'- Paragraf: (Dermaga Harapan adalah.+?)\n\s+- \*(.+?)\*', b)
pisa_p = re.search(r'- Paragraf: (Hasil PISA 2025.+?)\n\s+- \*(.+?)\*', b)
note = re.search(r'- Catatan \(📌\): (.+?)\n\s+- \*(.+?)\*', b)
persp = re.search(r'Our Educational Perspective at Dermaga Harapan\*: (.+?)\n\s+- \*(.+?)\*', b)
salah1 = re.search(r'#### B3.2.*?\n- (Dalam sebuah penelitian.+?)\n\s+- \*(.+?)\*', b, re.S)
factors = re.findall(r'^  (\d)\. (.+?)(?: · \*(.+?)\*)?$', b[b.find('Faktor pendorong'):b.find('- Penutup')], re.M)
salah2 = re.search(r'- Penutup: (.+?)\n\s+- \*(.+?)\*', b)
bk1 = re.search(r'#### B3.3.*?\n- (Pendidikan adalah.+?)\n\s+- \*(.+?)\*', b, re.S)
bk2 = re.search(r'- \*\*Mendukung Kerja Guru BK:\*\* (.+?)\n\s+- \*Supporting BK Teachers: (.+?)\*', b)
bk3 = re.search(r'- Penegasan: (.+?) · \*(.+?)\*', b)
worries = re.findall(r'^\| (\d) \| (.+?) \| \*(.+?)\* \|$', b, re.M)
dermaga = re.search(r'- \*\*"Dermaga":\*\* (.+?)\n\s+- \*"Dermaga" \(The Harbor\): (.+?)\*', b)
harapan = re.search(r'- \*\*"Harapan":\*\* (.+?)\n\s+- \*"Harapan" \(Hope\): (.+?)\*', b)
pos = re.findall(r'^\| (Bukan.+?) · \*(.+?)\* \| (.+?) · \*(.+?)\* \|$', b, re.M)
majors = re.findall(r'^\| (Psikologi|Sosiologi|Manajemen|Hukum|Bimbingan dan Konseling) · \*(.+?)\* \| (.+?) · \*(.+?)\* \|$', b, re.M)
foot6 = re.search(r'- Catatan kaki: \*(.+?)\n\s+- \*(.+?)\*', b)
intro6 = re.search(r'- Pengantar: (Kami menepis.+?)\n\s+- \*(.+?)\*', b)
intro4 = re.search(r'- Pengantar: (Pendiri Dermaga.+?)\n\s+- \*(.+?)\*', b)
msgs = re.findall(r'^\| .+? Untuk (Siswa|Orang Tua|Guru BK) · \*For (.+?)\* \| "(.+?)" \| \*"(.+?)"\* \|$', b, re.M)
visi = re.search(r'- Visi: (.+?)\n\s+- \*(.+?)\*', b)
g1 = re.search(r'- Paragraf 1: (.+?)\n\s+- \*(.+?)\*', b)
g2 = re.search(r'- Paragraf 2: (.+?)\n\s+- \*(.+?)\*', b)
data4 = re.findall(r'^  (\d)\. (.+?) · \*(.+?)\*$', b[b.find('Prinsip Perlindungan'):b.find('### B9')], re.M)
cta = re.search(r'- Kalimat: (.+?)\n\s+- \*(.+?)\*', b)
assert all([quote, para, pisa_p, note, persp, salah1, salah2, bk1, bk2, bk3, dermaga, harapan, foot6, intro6, intro4, visi, g1, g2, cta]), 'parse'
assert len(worries) == 8 and len(pos) == 6 and len(majors) == 5 and len(msgs) == 3 and len(data4) == 4 and len(factors) == 4, (len(worries), len(pos), len(majors), len(msgs), len(data4), len(factors))

def p(i, e, cls=''):
    return f'<p{(" class=" + chr(34) + cls + chr(34)) if cls else ""} data-en="{en_attr(e)}">{A(i)}</p>'
def h(tag, i, e, extra=''):
    return f'<{tag}{extra} data-en="{en_attr(e)}">{A(i)}</{tag}>'

factor_en = {'1': 'Social hype and major prestige', '2': 'Parental expectations & peer influence', '3': 'Fear of Missing Out (FOMO)', '4': 'Lack of structured self-discovery before choosing'}
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'about.py')).read())
print('built')
