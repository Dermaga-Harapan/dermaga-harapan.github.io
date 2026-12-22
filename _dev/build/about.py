# Tentang Kami: the About page as a sequence of scenes, like the landing page.
# Runs inside build.py (exec), so it uses its parsed Appendix B text (quote, para, pisa_p, ...) and its helpers p(), h(), A(), en_attr().
# Every sentence of Appendix B is kept word for word; the slates, chart titles and figure labels are the only added words.

ICON = {
    'trend': '<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'home': '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    'clock': '<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/>',
    'clip': '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h6"/>',
    'pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'eye': '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    'spark': '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17l.7 1.8 1.8.7-1.8.7L19 22l-.7-1.8-1.8-.7 1.8-.7z"/>',
    'x': '<path d="M18 6 6 18M6 6l12 12"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'lock': '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    'cap': '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    'heart': '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    'compass': '<circle cx="12" cy="12" r="9.5"/><path d="m16.2 7.8-2.1 6.4-6.4 2.1 2.1-6.4z"/>',
    'chart': '<path d="M3 3v18h18"/><path d="M8 17V10M13 17V6M18 17v-4"/>',
    'access': '<circle cx="12" cy="4.5" r="2"/><path d="M5 8.5h14M12 8.5V14M8.5 21l3.5-7 3.5 7"/>',
    'globe': '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.8 6 3.8 9.5s-1.2 6.7-3.8 9.5c-2.6-2.8-3.8-6-3.8-9.5s1.2-6.7 3.8-9.5z"/>',
    'eyeoff': '<path d="m3 3 18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 4.2A10 10 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-3.2 4.2M6.6 6.6C3.9 8.5 2 12 2 12s3.5 8 10 8c1.8 0 3.4-.5 4.8-1.3"/>',
    'school': '<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5"/>',
    'mail': '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 6.5 9 6.5 9-6.5"/>',
    'back': '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    'brain': '<path d="M9.5 3A2.5 2.5 0 0 0 7 5.5v.2A3 3 0 0 0 4.5 9a3 3 0 0 0 .6 1.8A3 3 0 0 0 4 13.5 3 3 0 0 0 6 16.3V17a3 3 0 0 0 5.5 1.7V4.4A2.5 2.5 0 0 0 9.5 3z"/><path d="M14.5 3A2.5 2.5 0 0 1 17 5.5v.2A3 3 0 0 1 19.5 9a3 3 0 0 1-.6 1.8 3 3 0 0 1 1.1 2.7 3 3 0 0 1-2 2.8V17a3 3 0 0 1-5.5 1.7"/>',
    'scale': '<path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2"/><path d="M5 7l-3 6a3.2 3.2 0 0 0 6 0z"/><path d="M19 7l-3 6a3.2 3.2 0 0 0 6 0z"/>',
}
def ic(name, cls='ic'):
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICON[name]}</svg>'

def slate(n, i, e, extra=''):
    return f'<p class="slate"{extra} data-rise><span class="slate__n">{n}</span><span data-en="{en_attr(e)}">{A(i)}</span></p>'

def num(v):  # Indonesian decimal comma
    return str(v).replace('.', ',')

# ---------- chart A: Indonesia 2022 -> 2025, a dumbbell per domain (position encoding, axis 340-400) ----------
C22, C25, MUTED = '#1d5c8f', '#e2742f', '#c4cad4'
def chart_scores():
    rows = [('Sains', 'Science', 383, 389), ('Membaca', 'Reading', 358, 365), ('Matematika', 'Mathematics', 366, 364)]
    lo, hi, x0, x1 = 340, 400, 150, 560
    X = lambda v: x0 + (v - lo) / (hi - lo) * (x1 - x0)
    g = ''.join(f'<line class="ax__grid" x1="{X(t):.1f}" x2="{X(t):.1f}" y1="20" y2="186"/><text class="ax__t" x="{X(t):.1f}" y="206" text-anchor="middle">{t}</text>' for t in range(340, 401, 20))
    body = ''
    for k, (n, ne, a, b) in enumerate(rows):
        y = 48 + k * 60; d = b - a
        sign = ('+' if d > 0 else '−') + str(abs(d))
        body += f'''<g class="db" style="--dx:{X(a) - X(b):.1f}px">
          <text class="ax__l" x="0" y="{y + 5}" data-en="{ne}">{n}</text>
          <line class="db__bar" x1="{X(min(a, b)):.1f}" x2="{X(max(a, b)):.1f}" y1="{y}" y2="{y}"/>
          <circle class="db__a" cx="{X(a):.1f}" cy="{y}" r="8" fill="{C22}"><title>{n} 2022: {a}</title></circle>
          <circle class="db__b" cx="{X(b):.1f}" cy="{y}" r="9" fill="{C25}"><title>{n} 2025: {b}</title></circle>
          <text class="db__v" x="{X(a):.1f}" y="{y + 26}" text-anchor="middle">{a}</text>
          <text class="db__v db__v--b" x="{X(b):.1f}" y="{y - 16}" text-anchor="middle">{b}</text>
          <text class="db__d {'up' if d > 0 else 'down'}" x="600" y="{y + 5}" text-anchor="end">{'▲' if d > 0 else '▼'} {sign}</text>
        </g>'''
    return f'''<figure class="chartcard" data-grow>
      <figcaption><span class="chartcard__k" data-en="Chart 1">Grafik 1</span><b data-en="Indonesia's PISA scores, 2022 and 2025">Skor PISA Indonesia, 2022 dan 2025</b></figcaption>
      <ul class="legend"><li><i style="background:{C22}"></i>PISA 2022</li><li><i style="background:{C25}"></i>PISA 2025</li></ul>
      <svg class="viz viz--db" viewBox="0 0 600 214" role="img" aria-label="Sains 383 ke 389, Membaca 358 ke 365, Matematika 366 ke 364" data-en-aria-label="Science 383 to 389, Reading 358 to 365, Mathematics 366 to 364">{g}{body}</svg>
      <p class="chartcard__note" data-en="The axis starts at 340 to show the change; the dots mark the score.">Sumbu dimulai dari 340 agar perubahan terlihat; titik menandai skornya.</p>
    </figure>'''

# ---------- chart B: Southeast Asia benchmark, bars from zero, Indonesia in the accent ----------
def chart_region():
    data = [('Sains', 'Science', [('Thailand', 432), ('Malaysia', 419), ('Indonesia', 389)]),
            ('Membaca', 'Reading', [('Thailand', 392), ('Malaysia', 393), ('Indonesia', 365)]),
            ('Matematika', 'Mathematics', [('Thailand', 407), ('Malaysia', 397), ('Indonesia', 364)])]
    x0, x1, hi = 110, 540, 500
    W = lambda v: v / hi * (x1 - x0)
    y = 20; out = ''
    for n, ne, rows in data:
        out += f'<text class="ax__h" x="0" y="{y + 12}" data-en="{ne}">{n}</text>'; y += 24
        for c, v in rows:
            idn = c == 'Indonesia'
            out += f'''<g class="rb{' rb--id' if idn else ''}"><text class="ax__l ax__l--s" x="0" y="{y + 12}">{c}</text>
              <rect class="rb__bar" x="{x0}" y="{y}" width="{W(v):.1f}" height="16" rx="4" fill="{C25 if idn else C22}"><title>{c}, {n}: {v}</title></rect>
              <text class="rb__v" x="{x0 + W(v) + 8:.1f}" y="{y + 13}">{v}</text></g>'''
            y += 22
        y += 14
    ticks = ''.join(f'<line class="ax__grid" x1="{x0 + W(t):.1f}" x2="{x0 + W(t):.1f}" y1="14" y2="{y - 10}"/><text class="ax__t" x="{x0 + W(t):.1f}" y="{y + 6}" text-anchor="middle">{t}</text>' for t in range(0, 501, 100))
    return f'''<figure class="chartcard" data-grow>
      <figcaption><span class="chartcard__k" data-en="Chart 2">Grafik 2</span><b data-en="Southeast Asia benchmark: Thailand, Malaysia, Indonesia">Perbandingan Asia Tenggara: Thailand, Malaysia, Indonesia</b></figcaption>
      <ul class="legend"><li><i style="background:{C25}"></i>Indonesia</li><li><i style="background:{C22}"></i><span data-en="Neighbouring countries">Negara tetangga</span></li></ul>
      <svg class="viz viz--rb" viewBox="0 0 600 {y + 12}" role="img" aria-label="Sains: Thailand 432, Malaysia 419, Indonesia 389. Membaca: 392, 393, 365. Matematika: 407, 397, 364." data-en-aria-label="Science: Thailand 432, Malaysia 419, Indonesia 389. Reading: 392, 393, 365. Mathematics: 407, 397, 364.">{ticks}{out}</svg>
    </figure>'''

# ---------- chart C: below Level 2, one square for each percent ----------
def waffle(filled, color, label):
    cells = ''.join(f'<rect x="{(i % 10) * 20}" y="{(i // 10) * 20}" width="17" height="17" rx="4" class="{"on" if i < filled else "off"}" style="--i:{i}"/>' for i in range(100))
    return f'<svg class="waffle" viewBox="0 0 197 197" role="img" aria-label="{A(label)}" style="--c:{color}">{cells}</svg>'

def stat_low():
    return f'''<figure class="statfig" data-grow>
      <figcaption><span class="t-label" data-en="Below Level 2 (Low Achievers)">Di Bawah Level 2 (Kemampuan Rendah)</span></figcaption>
      <div class="statfig__pair">
        <div><p class="statfig__big" style="color:#c25a1c">60,9%</p><p class="statfig__who">Indonesia</p>{waffle(61, C25, '60,9% siswa Indonesia')}</div>
        <div><p class="statfig__big" style="color:{C22}">19,7%</p><p class="statfig__who" data-en="OECD average">Rata-rata OECD</p>{waffle(20, C22, '19,7% rata-rata OECD')}</div>
      </div>
      <p class="statfig__key" data-en="1 square ≈ 1% of students (rounded)">1 kotak ≈ 1% siswa (dibulatkan)</p>
      {p('Sebanyak 60,9 persen siswa Indonesia berada di bawah Level 2 dalam sains, membaca, dan matematika. Sebagian besar masih bergulat pada pemahaman fondasi dasar.', '60.9% of Indonesian students perform below Level 2 across science, reading, and mathematics, compared to the OECD benchmark average of 19.7%.')}
    </figure>'''

def stat_high():
    hi, w = 15, 360
    bar = lambda v, c, who, who_en, y: f'''<text class="ax__l ax__l--s" x="0" y="{y + 15}" data-en="{who_en}">{who}</text>
      <rect class="rb__bar" x="120" y="{y}" width="{max(3, v / hi * w):.1f}" height="22" rx="4" fill="{c}"><title>{who}: {num(v)}%</title></rect>
      <text class="rb__v rb__v--big" x="{120 + max(3, v / hi * w) + 10:.1f}" y="{y + 17}">{num(v)}%</text>'''
    return f'''<figure class="statfig" data-grow>
      <figcaption><span class="t-label" data-en="High Achievers (Top Tier)">Kelompok Berprestasi Tinggi</span></figcaption>
      <div class="statfig__pair statfig__pair--one"><div><p class="statfig__big" style="color:#c25a1c">0,1%</p><p class="statfig__who" data-en="vs OECD average: 11.9%">vs Rata-rata OECD: 11,9%</p></div></div>
      <svg class="viz viz--hi" viewBox="0 0 560 96" role="img" aria-label="Indonesia 0,1 persen, rata-rata OECD 11,9 persen" data-en-aria-label="Indonesia 0.1 percent, OECD average 11.9 percent">
        <line class="ax__grid" x1="120" x2="120" y1="6" y2="86"/>
        {bar(0.1, C25, 'Indonesia', 'Indonesia', 14)}{bar(11.9, C22, 'Rata-rata OECD', 'OECD average', 54)}</svg>
      {p('Sebaliknya, hanya 0,1 persen siswa Indonesia yang termasuk dalam kelompok berprestasi tinggi, berbanding jauh dengan rata-rata OECD sebesar 11,9 persen.', 'Only 0.1% of Indonesian students reach the high-performing threshold, highlighting a major opportunity gap compared to the OECD average of 11.9%.')}
    </figure>'''

# ---------- chart D: nearly 3 in 10 felt they chose the wrong major ----------
PERSON = '<circle cx="12" cy="6" r="4.2"/><path d="M3.5 23c0-5.2 3.8-9 8.5-9s8.5 3.8 8.5 9z"/>'
def people():
    return '<div class="people" data-grow role="img" aria-label="Hampir 3 dari 10 mahasiswa" data-en-aria-label="Nearly 3 in 10 students">' + ''.join(
        f'<svg viewBox="0 0 24 24" class="{"on" if i < 3 else ""}" style="--i:{i}" aria-hidden="true">{PERSON}</svg>' for i in range(10)) + '</div>'

worry_ic = ['trend', 'users', 'home', 'clock', 'clip', 'pin', 'eye', 'spark']
factor_ic = ['trend', 'users', 'eye', 'compass']
msg_ic = {'Siswa': 'cap', 'Orang Tua': 'heart', 'Guru BK': 'compass'}
data_ic = ['lock', 'eyeoff', 'school', 'compass']

# the hub: one field of work, five majors that lead to it. HTML pills, so any label fits in both languages.
HUB_IC = ['brain', 'users', 'chart', 'scale', 'heart']
def hub():
    import math
    lines = ''
    nodes = ''
    for k, (n, e, i2, e2) in enumerate(majors):
        a = math.radians(-90 + k * 72)
        x, y = 50 + 36 * math.cos(a), 50 + 40 * math.sin(a)
        lines += f'<line class="hub2__line" data-k="{k}" x1="50" y1="50" x2="{x:.1f}" y2="{y:.1f}" style="--i:{k}"/>'
        nodes += f'<li class="hub2__node" data-k="{k}" style="--x:{x:.1f}%;--y:{y:.1f}%;--i:{k}"><span class="hub2__ic">{ic(HUB_IC[k])}</span><span data-en="{A(e)}">{A(n)}</span></li>'
    return f'''<div class="hub2" role="img" aria-label="Bidang SDM dapat dimasuki dari Psikologi, Sosiologi, Manajemen, Hukum, dan Bimbingan dan Konseling" data-en-aria-label="Human resources can be entered from Psychology, Sociology, Management, Law, and Guidance and Counseling">
        <svg class="hub2__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{lines}</svg>
        <span class="hub2__orbit" aria-hidden="true"></span>
        <div class="hub2__core" aria-hidden="true"><b data-en="People &amp; HR">Bidang SDM</b><small data-en="one field of work">satu bidang kerja</small></div>
        <ul class="hub2__nodes" aria-hidden="true">{nodes}</ul>
      </div>'''

# the two people behind the project, with what they asked to be shown
TEAM = [
    ('jodi', 'Muhammad Jodi Avansyah', 'Pendiri', 'Founder', '25 Februari 2004', '25 February 2004', 'Sosiologi, Universitas Padjadjaran', 'Sociology, Universitas Padjadjaran', '082112998776', 'Berdiri dengan tangan bersedekap di halaman sekolah', 'Standing with arms crossed in a school yard'),
    ('haykal', 'Muhammad Haykal Ardiaz', 'Salah Satu Pendiri', 'Co-Founder', '1 November 2003', '1 November 2003', 'Psikologi, Universitas Negeri Jakarta', 'Psychology, Universitas Negeri Jakarta', '087752861753', 'Bersandar di dinding atap dengan satu tangan di saku', 'Leaning on a rooftop wall with one hand in a pocket'),
]
def person(t):
    k, n, r, re_, b, be, ed, ede, ph, alt, alte = t
    tel = '+62' + ph[1:]
    return f'''<article class="crew" data-rise>
          <div class="crew__ph"><img src="assets/art/team/{k}.webp" alt="{A(n)}, {A(alt)}" data-en-alt="{en_attr(n + ', ' + alte)}" width="840" height="1050" loading="lazy"></div>
          <div class="crew__body">
            <p class="crew__role" data-en="{en_attr(re_)}">{A(r)}</p>
            <h3 class="crew__name">{A(n)}</h3>
            <dl class="crew__facts">
              <div><dt>{ic('clock')}<span data-en="Date of birth">Tanggal lahir</span></dt><dd data-en="{en_attr(be)}">{A(b)}</dd></div>
              <div><dt>{ic('cap')}<span data-en="Education">Pendidikan</span></dt><dd data-en="{en_attr(ede)}">{A(ed)}</dd></div>
              <div><dt>{ic('pin')}<span data-en="Phone">Nomor telepon</span></dt><dd><a href="tel:{tel}">{ph}</a></dd></div>
            </dl>
          </div>
        </article>'''

CH = [('#nama', '02', 'Makna nama', 'Our name'), ('#visi', '03', 'Visi & posisi', 'Vision & stance'), ('#landasan', '04', 'Mengapa ini penting', 'Why it matters'),
      ('#jurusan', '05', 'Salah jurusan & BK', 'Wrong majors & BK'), ('#akar', '06', 'Akar keresahan', 'Founding roots'), ('#multijalur', '07', 'Multijalur', 'Many pathways'),
      ('#pesan', '08', 'Pesan', 'Messages'), ('#data', '09', 'Inklusi & data', 'Inclusion & data'), ('#tim', '10', 'Tim', 'The team')]

LENTERA = '<svg class="dh-lentera" viewBox="0 0 100 170" aria-hidden="true" focusable="false"><rect x="18" y="20" width="9" height="146" rx="3" fill="#8a5a33"/><path d="M22 30 H66" stroke="#8a5a33" stroke-width="6" stroke-linecap="round"/><g class="dh-hang"><line x1="62" y1="33" x2="62" y2="46" stroke="#1d2b3a" stroke-width="2.5"/><circle class="dh-glow" cx="62" cy="70" r="30" fill="#f2b84b"/><path d="M50 48 H74 L70 54 H54 Z" fill="#1f3b5c"/><rect x="51" y="54" width="22" height="30" rx="4" fill="#1f3b5c"/><rect x="55" y="58" width="14" height="22" rx="3" fill="#ffe2a0"/><path d="M62 62 q-4 7 0 13 q4 -6 0 -13z" fill="#e07a3f"/><rect x="53" y="84" width="18" height="4" rx="2" fill="#15293f"/></g><rect x="6" y="160" width="40" height="8" rx="3" fill="#6f4627"/></svg>'

body = f'''<main id="top" class="about">
  <!-- 01: the harbour of hope, the students at the edge of the dock -->
  <section class="hero ahero" data-enter data-tone="dark" aria-labelledby="ab-h">
    <img class="ahero__img" src="assets/art/canva/tentang-dermaga-senja.jpg" width="1344" height="758" alt="" aria-hidden="true">
    <div class="ahero__shade" aria-hidden="true"></div>
    <div class="dhero__bars" aria-hidden="true"><i></i><i></i></div>
    <div class="wrap ahero__wrap">
      <a class="ahero__back" href="index.html">{ic('back')}<span data-en="Back to Exploration Portal">Kembali ke Halaman Utama</span></a>
      {slate('01', 'Tentang Dermaga Harapan', 'About Dermaga Harapan')}
      {h('h1', 'Sebelum Menentukan Arahmu.', 'Before Choosing Your Direction.', ' id="ab-h" class="ahero__h"')}
      <blockquote class="ahero__q" data-en="{en_attr(chr(8220) + quote.group(2) + chr(8221))}">“{A(quote.group(1))}”</blockquote>
    </div>
  </section>

  <section class="scene scene--paper aintro" aria-label="Pengantar" data-en-aria-label="Introduction">
    <div class="wrap">
      <div class="aintro__grid">
        <p class="aintro__lead" data-rise data-en="{en_attr(para.group(2))}">{A(para.group(1))}</p>
        <nav class="chapters" aria-label="Bab halaman ini" data-en-aria-label="Chapters on this page" data-rise>
          <p class="t-label" data-en="On this page">Di halaman ini</p>
          <ol>{''.join(f'<li><a href="{href}"><span class="chapters__n">{n}</span><span data-en="{A(e)}">{A(i)}</span></a></li>' for href, n, i, e in CH)}</ol>
        </nav>
      </div>
    </div>
  </section>

  <!-- 02: the meaning of the name, given its own screen right after the summary -->
  <section class="scene mname" id="nama" aria-labelledby="nm-h">
    <div class="wrap">
      <div class="ahead mname__head">
        {slate('02', 'Makna Nama', 'Our name')}
        {h('h2', 'Makna Nama "Dermaga Harapan"', 'The Meaning Behind "Dermaga Harapan"', ' id="nm-h" data-rise')}
      </div>
      <div class="mname__eq">
        <article class="mname__part" data-rise>
          <figure class="mname__fig"><img src="assets/app/harbour-pier.jpg" alt="" aria-hidden="true" loading="lazy"><figcaption class="mname__w">Dermaga</figcaption></figure>
          <p class="mname__tag" data-en="The harbour · a place of transition">Ruang transisi</p>
          <p class="mname__p" data-en="{en_attr(dermaga.group(2))}">{A(dermaga.group(1))}</p>
        </article>
        <div class="mname__knot" aria-hidden="true">{LENTERA}</div>
        <article class="mname__part mname__part--hope" data-rise>
          <figure class="mname__fig"><img src="assets/app/harbour-poster-sm.jpg" alt="" aria-hidden="true" loading="lazy"><figcaption class="mname__w">Harapan</figcaption></figure>
          <p class="mname__tag" data-en="Hope · a belief">Keyakinan</p>
          <p class="mname__p" data-en="{en_attr(harapan.group(2))}">{A(harapan.group(1))}</p>
        </article>
      </div>
      <p class="mname__sum" data-rise data-en="You are the passenger; the study path that fits you is your port.">Kamu penumpangnya, jurusan yang cocok adalah pelabuhan tujuannya.</p>
    </div>
  </section>

  <!-- 03: where we are going, and what we are and are not -->
  <section class="scene scene--paper" id="visi" aria-labelledby="b5-h">
    <div class="wrap">
      <div class="ahead">
        {slate('03', 'Visi & Posisi', 'Vision & stance')}
        {h('h2', 'Visi & Posisi Kami', 'Our Vision & Stance', ' id="b5-h" data-rise')}
      </div>
      <p class="vision" data-rise data-en="{en_attr(visi.group(2))}">{A(visi.group(1))}</p>
      {h('h3', 'Batas-batas etika dan komitmen kami', 'Clear boundaries and principled commitments', ' class="t-label visi__sub" data-rise')}
      <div class="swap" role="table" aria-label="Dermaga Harapan bukan dan adalah" data-en-aria-label="What Dermaga Harapan is not and is">
        <div class="swap__head" role="row"><span role="columnheader" class="swap__no">{ic('x')}<span data-en="What Dermaga Harapan IS NOT">Dermaga Harapan BUKAN</span></span><span aria-hidden="true"></span><span role="columnheader" class="swap__yes">{ic('check')}<span data-en="What Dermaga Harapan IS">Dermaga Harapan ADALAH</span></span></div>
        {''.join(f'<div class="swap__row" role="row" data-rise><p role="cell" class="swap__no" data-en="{en_attr(r[1])}">{A(r[0])}</p><span class="swap__arrow" aria-hidden="true">→</span><p role="cell" class="swap__yes" data-en="{en_attr(r[3])}">{A(r[2])}</p></div>' for r in pos)}
      </div>
    </div>
  </section>

  <!-- 04: why it matters: the data, on a night sea -->
  <section class="scene scene--night" id="landasan" aria-labelledby="b3-h">
    <div class="wrap">
      <div class="ahead">
        {slate('04', 'Mengapa Ini Penting', 'Why it matters')}
        {h('h2', 'Landasan Masalah & Data Pendukung', 'The Problem Context & Supporting Data', ' id="b3-h" data-rise')}
        {p('Berpijak pada riset pendidikan, realitas sosial, dan temuan empiris', 'Grounded in educational research, social realities, and empirical findings', 'ahead__sub')}
      </div>
      <div class="pisa" data-rise>
        <div class="pisa__head">
          <div class="quick"><span class="chip chip--glow" data-en="PISA 2025 • Latest Results">PISA 2025 • Data Terbaru</span><span class="chip chip--ghost">OECD Partner Country</span></div>
          {h('h3', 'Tantangan Kualitas Pendidikan di Indonesia (PISA 2025)', 'Educational Quality Challenges in Indonesia (PISA 2025)', ' class="pisa__h"')}
          {p(pisa_p.group(1), pisa_p.group(2), 'pisa__p')}
        </div>
        <div class="charts2">{chart_scores()}{chart_region()}</div>
        <div class="pin-note" data-rise><span aria-hidden="true">📌</span>{p(note.group(1), note.group(2))}</div>
        {h('h3', '3. Distribusi Proporsi Kemampuan Siswa', '3. Student Performance Distribution Breakdown', ' class="pisa__h pisa__h--s"')}
        <div class="charts2">{stat_low()}{stat_high()}</div>
        <div class="persp" data-rise><span class="persp__ic">{ic('compass')}</span><div>{h('h3', 'Perspektif Edukatif Dermaga Harapan', 'Our Educational Perspective at Dermaga Harapan')}{p(persp.group(1), persp.group(2))}</div></div>
        <details class="datatable"><summary data-en="See the data as tables">Lihat data sebagai tabel</summary>
          <div class="cols2">
            <div class="tblwrap"><table class="tbl"><caption data-en="Table 1. Indonesia Score Progression (2025 vs 2022)">Tabel 1. Perkembangan Skor Indonesia (2025 vs 2022)</caption>
              <thead><tr><th data-en="Domain / Subject">Bidang Pembelajaran</th><th class="num">PISA 2025</th><th class="num">PISA 2022</th><th class="num" data-en="Change vs 2022">Perubahan vs 2022</th></tr></thead>
              <tbody><tr><td data-en="Science">Sains</td><td class="num">389</td><td class="num">383</td><td class="num up" data-en="▲ +6 points">▲ +6 poin</td></tr>
              <tr><td data-en="Reading Literacy">Membaca</td><td class="num">365</td><td class="num">358</td><td class="num up" data-en="▲ +7 points">▲ +7 poin</td></tr>
              <tr><td data-en="Mathematics">Matematika</td><td class="num">364</td><td class="num">366</td><td class="num down" data-en="▼ −2 points">▼ −2 poin</td></tr></tbody></table></div>
            <div class="tblwrap"><table class="tbl"><caption data-en="Table 2. Southeast Asia Regional Benchmark">Tabel 2. Perbandingan Kawasan Asia Tenggara</caption>
              <thead><tr><th data-en="Country">Negara</th><th class="num" data-en="Science">Sains</th><th class="num" data-en="Reading">Membaca</th><th class="num" data-en="Mathematics">Matematika</th></tr></thead>
              <tbody><tr><td>Thailand</td><td class="num">432</td><td class="num">392</td><td class="num">407</td></tr>
              <tr><td>Malaysia</td><td class="num">419</td><td class="num">393</td><td class="num">397</td></tr>
              <tr class="is-hl"><td>Indonesia</td><td class="num">389</td><td class="num">365</td><td class="num">364</td></tr></tbody></table></div>
          </div>
        </details>
        {p('Sumber rujukan: OECD, Laporan Hasil PISA 2025 (Dokumen 73451bc5-en.pdf) & Data Asesmen Siswa OECD', 'Source reference: OECD, PISA 2025 Results Report (73451bc5-en.pdf) & OECD Student Assessment Data', 'src')}
      </div>
    </div>
  </section>

  <!-- 05: wrong majors, and the guidance teachers -->
  <section class="scene scene--sand" id="jurusan" aria-labelledby="b32-h">
    <div class="wrap">
      <div class="ahead">{slate('05', 'Di Balik Pilihan Jurusan', 'Behind the choice of a major')}</div>
      <div class="split2">
        <article class="bigfact" data-rise>
          {h('h2', 'Fenomena Merasa Salah Jurusan', 'Mismatched Majors Research', ' id="b32-h"')}
          <p class="bigfact__n"><span data-en="nearly">hampir</span> <b>30%</b></p>
          {people()}
          <p class="bigfact__k" data-en="of 1,283 university students in Indonesia">dari 1.283 mahasiswa di Indonesia</p>
          {p(salah1.group(1), salah1.group(2))}
          {h('h3', 'Faktor pendorong yang kerap muncul', 'Contributing factors often explored', ' class="t-label"')}
          <ol class="factors">{''.join(f'<li><span class="factors__ic">{ic(factor_ic[k])}</span><span data-en="{en_attr(factor_en[n])}">{A(t.strip())}</span></li>' for k, (n, t, e) in enumerate(factors))}</ol>
          {p(salah2.group(1), salah2.group(2), 'bigfact__close')}
        </article>
        <article class="bkcard" data-rise>
          <figure class="bkcard__art bkcard__art--canva"><img src="assets/art/canva/guru-bk-siswa.jpg" width="1600" height="900" alt="" aria-hidden="true" loading="lazy"></figure>
          <div class="bkcard__body">
            {h('h2', 'Akses Bimbingan & Peran Guru BK', 'Equitable Access & BK Teachers')}
            {p(bk1.group(1), bk1.group(2))}
            <p data-en="{en_attr('<b>Supporting BK Teachers:</b> ' + bk2.group(2))}"><b>Mendukung Kerja Guru BK:</b> {A(bk2.group(1))}</p>
            <p class="bkcard__seal" data-en="{en_attr(bk3.group(2))}">{A(bk3.group(1))}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 06: the eight worries -->
  <section class="scene scene--dusk2" id="akar" aria-labelledby="b4-h">
    <div class="wrap">
      <div class="ahead">
        {slate('06', 'Akar Keresahan', 'Founding roots')}
        {h('h2', 'Akar Keresahan Pendiri', 'Founding Roots', ' id="b4-h" data-rise')}
        {p('Lahir dari pengalaman pribadi, studi Sosiologi, dan riset lapangan yang mempertemukan dengan ketimpangan', 'Born from personal journeys, sociological studies, and field social research', 'ahead__sub')}
        {p(intro4.group(1), intro4.group(2), 'ahead__lead')}
      </div>
      <ol class="worries">{''.join(f'<li data-rise><span class="worries__n">0{n}</span><span class="worries__ic">{ic(worry_ic[int(n) - 1])}</span><span class="worries__t" data-en="{en_attr(e)}">{A(i)}</span></li>' for n, i, e in worries)}</ol>
    </div>
  </section>

  <!-- 06: one field of work, many majors -->
  <section class="scene scene--sea2" id="multijalur" aria-labelledby="b6-h">
    <div class="wrap">
      <div class="ahead">
        {slate('07', 'Multijalur', 'Many pathways')}
        {h('h2', 'Hubungan Antara Pekerjaan dan Jurusan', 'Multi-Major Pathways to Professions', ' id="b6-h" data-rise')}
        {p('Satu bidang pekerjaan dapat ditempuh melalui berbagai latar belakang pendidikan', 'One career field can be accessed through multiple academic backgrounds', 'ahead__sub')}
        {p(intro6.group(1), intro6.group(2), 'ahead__lead')}
      </div>
      <div class="hubwrap" data-rise>{hub()}</div>
      <ul class="majors5">{''.join(f'<li data-rise data-k="{k}"><b data-en="{A(e)}">{A(n)}</b><span data-en="{en_attr(e2)}">{A(i2)}</span></li>' for k, (n, e, i2, e2) in enumerate(majors))}</ul>
      {p(foot6.group(1).rstrip('*').strip(), foot6.group(2), 'src src--inv')}
    </div>
  </section>

  <!-- 07: three letters -->
  <section class="scene scene--sand" id="pesan" aria-labelledby="b7-h">
    <div class="wrap">
      <div class="ahead">
        {slate('08', 'Surat dari Dermaga', 'Letters from the harbour')}
        {h('h2', 'Pesan', 'Messages', ' id="b7-h" data-rise')}
      </div>
      <figure class="mapart" data-rise><img src="assets/art/canva/tentang-peta-pesan.jpg" width="1344" height="756" alt="" aria-hidden="true" loading="lazy"></figure>
      <div class="letters">{''.join(f'<figure class="letter" data-rise><span class="letter__stamp">{ic(msg_ic.get(who, "mail"))}</span><figcaption data-en="For {A(who_en)}">Untuk {A(who)}</figcaption><blockquote data-en="{en_attr(chr(8220) + me + chr(8221))}">“{A(mi)}”</blockquote><span class="letter__sign">Dermaga Harapan</span></figure>' for who, who_en, mi, me in msgs)}</div>
    </div>
  </section>

  <!-- 08: the long view, GEDSI, and the data promise -->
  <section class="scene scene--paper" id="data" aria-labelledby="b8-h">
    <div class="wrap">
      <div class="ahead">
        {slate('09', 'Inklusi & Data', 'Inclusion & data')}
        {h('h2', 'Komitmen GEDSI & Etika Perlindungan Data', 'Our GEDSI Commitment & Data Ethics', ' id="b8-h" data-rise')}
      </div>
      <div class="split2 split2--top">
        <article class="gedsi" data-rise>
          <ul class="gedsi__ics" aria-hidden="true"><li>{ic('users')}<span data-en="Gender">Gender</span></li><li>{ic('access')}<span data-en="Disability">Disabilitas</span></li><li>{ic('globe')}<span>3T</span></li></ul>
          {h('h3', 'Komitmen GEDSI sebagai Arah Pengembangan Jangka Panjang', 'Our Long-Term GEDSI Commitment')}{p(g1.group(1), g1.group(2))}{p(g2.group(1), g2.group(2))}
        </article>
        <article class="privacy" data-rise>
          {h('h3', 'Prinsip Perlindungan Data Pribadi', 'Data Protection Principles')}
          <ol>{''.join(f'<li><span class="privacy__ic">{ic(data_ic[k])}</span><span data-en="{en_attr(e)}">{A(i)}</span></li>' for k, (n, i, e) in enumerate(data4))}</ol>
        </article>
      </div>
    </div>
  </section>

  <!-- 09: the people behind it -->
  <section class="scene scene--dusk2" id="tim" aria-labelledby="b9-h">
    <div class="wrap">
      <div class="ahead">
        {slate('10', 'Tim', 'The team')}
        {h('h2', 'Orang di Balik Dermaga Harapan', 'The People Behind Dermaga Harapan', ' id="b9-h" data-rise')}
      </div>
      <div class="people2">{''.join(person(t) for t in TEAM)}</div>
    </div>
  </section>

  <!-- 10: the close, back at the harbour at dusk -->
  <section class="scene aclose" aria-labelledby="b10-h">
    <img class="aclose__img" src="assets/art/canva/dermaga-3d.jpg" width="1600" height="900" alt="" aria-hidden="true" loading="lazy">
    <div class="aclose__shade" aria-hidden="true"></div>
    <div class="wrap aclose__wrap">
      {slate('11', 'Kapal Siap Berangkat', 'The ship is ready')}
      {h('h2', 'Siap Mengenali Kompas Potensi Dirimu?', 'Ready to Uncover Your Compass?', ' id="b10-h" data-rise')}
      {p(cta.group(1).replace('30 pertanyaan', 'sekitar 25 pertanyaan').replace('30-question interactive simulator', 'interactive simulator of about 25 questions'), cta.group(2).replace('30 pertanyaan', 'sekitar 25 pertanyaan').replace('30-question interactive simulator', 'interactive simulator of about 25 questions'), 'aclose__p')}
      <a class="btn btn--primary aclose__btn" href="index.html#mulai" data-rise><span data-en="Start Exploring Now">Mulai Eksplorasi Sekarang</span><svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg></a>
    </div>
  </section>
</main>'''
page('tentang.html', 'Tentang Dermaga Harapan: misi, riset PISA, dan perlindungan data', 'About Dermaga Harapan: mission, PISA research and data protection',
     'Misi Dermaga Harapan, data PISA 2025, akar keresahan pendiri, positioning platform, komitmen GEDSI, dan prinsip perlindungan data.',
     body, '<script src="assets/app/cinema.js?v=120"></script>', current='tentang.html')
