# Two pages. tentang.html (short, for students): what this is, why it exists, what it is not, who made it, your data.
# riset.html (full, for teachers, parents and schools): the PISA data, wrong majors, the eight worries, the letters, GEDSI and data principles.
# Runs inside build.py (exec), so it uses its parsed Appendix B text (quote, para, pisa_p, ...) and its helpers p(), h(), A(), en_attr().
# riset.html keeps the sentences of Appendix B word for word, except data principle 1, which follows the privacy note of the form; tentang.html is a short retelling.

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

# ---------- chart E: the shortage of guidance counsellors (PB ABKIN to Komisi X DPR RI, 8 Nov 2023) ----------
def bk_gap():
    bar = lambda v, c, i, e, w: f'''<div class="bkgap__row"><p class="bkgap__who" data-en="{e}">{i}</p><p class="bkgap__v">1 : {v}</p><span class="bkgap__bar" aria-hidden="true"><i style="width:{w:.1f}%;background:{c}"></i></span></div>'''
    link = lambda u, t: f'<a href="{u}" target="_blank" rel="noopener">{t}</a>'
    tempo = link('https://www.tempo.co/politik/indonesia-kekurangan-242-ribu-guru-bk-rasio-saat-ini-1-570-123096', 'Tempo')
    antara = link('https://www.antaranews.com/berita/3813627/di-dpr-pb-abkin-paparkan-ri-kekurangan-242-ribu-guru-bk', 'ANTARA')
    src_i = f'Sumber: PB ABKIN (Asosiasi Bimbingan dan Konseling Indonesia) dalam rapat dengan Komisi X DPR RI, 8 November 2023, diberitakan {tempo} dan {antara}. Kebutuhan 300 ribu dihitung dari 45 juta siswa SD sampai SMA/SMK. Rasio 1 : 570 memakai hitungan lain, yaitu 33 ribu guru BK untuk 18,8 juta siswa, jadi kedua angka tidak bisa digabung.'
    src_e = f'Source: PB ABKIN (the Indonesian Guidance and Counselling Association) in a hearing with Commission X of the House of Representatives, 8 November 2023, reported by {tempo} and {antara}. The need for 300 thousand is worked out from 45 million students from primary to senior secondary. The 1 : 570 ratio uses another count, 33 thousand counsellors for 18.8 million students, so the two figures cannot be combined.'
    return f'''<article class="bigfact bkgap" id="guru-bk" data-rise>
        {h('h2', 'Indonesia kekurangan 242 ribu guru BK', 'Indonesia is short of 242 thousand school counsellors')}
        <div class="bkgap__grid">
          <figure class="bkgap__fig" data-grow>
            <figcaption class="t-label" data-en="Counsellors needed: 300 thousand">Guru BK yang dibutuhkan: 300 ribu</figcaption>
            <div class="bkgap__pair">{waffle(19, C25, 'Dari 300 ribu guru BK yang dibutuhkan, baru ada 58 ribu')}
              <div><p class="bkgap__n" data-en="58 thousand">58 ribu</p><p class="bkgap__who" data-en="already there">sudah ada</p><p class="bkgap__n" data-en="242 thousand">242 ribu</p><p class="bkgap__who" data-en="still missing">masih kurang</p></div></div>
            <p class="statfig__key" data-en="1 square = 3 thousand counsellors (rounded)">1 kotak = 3 ribu guru BK (dibulatkan)</p>
          </figure>
          <figure class="bkgap__fig">
            <figcaption class="t-label" data-en="Students looked after by one counsellor">Siswa yang didampingi satu guru BK</figcaption>
            {bar(150, C22, 'Seharusnya', 'As it should be', 150 / 5.7)}{bar(570, C25, 'Kenyataannya', 'In reality', 100)}
            {p('Satu guru BK mendampingi hampir empat kali lebih banyak siswa daripada seharusnya. Wajar kalau tidak semua siswa sempat mengobrol lama soal jurusan.', 'One counsellor looks after almost four times as many students as they should. No wonder not every student gets a long talk about majors.')}
          </figure>
        </div>
        <p class="src" data-en="{en_attr(src_e)}">{src_i}</p>
      </article>'''

worry_ic = ['trend', 'users', 'home', 'clock', 'clip', 'pin', 'eye', 'spark']
factor_ic = ['trend', 'users', 'eye', 'compass']
msg_ic = {'Siswa': 'cap', 'Orang Tua': 'heart', 'Guru BK': 'compass'}
data_ic = ['lock', 'eyeoff', 'school', 'compass']

# the two people behind the project; one shared contact for both (the team's email)
TEAM = [
    ('jodi', 'Muhammad Jodi Avansyah', 'Pendiri', 'Founder', 'Sosiologi, Universitas Padjadjaran', 'Sociology, Universitas Padjadjaran', 'Berdiri dengan tangan bersedekap di halaman sekolah', 'Standing with arms crossed in a school yard'),
    ('haykal', 'Muhammad Haykal Ardiaz', 'Salah Satu Pendiri', 'Co-Founder', 'Psikologi, Universitas Negeri Jakarta', 'Psychology, Universitas Negeri Jakarta', 'Bersandar di dinding atap dengan satu tangan di saku', 'Leaning on a rooftop wall with one hand in a pocket'),
]
def person(t):
    k, n, r, re_, ed, ede, alt, alte = t
    return f'''<article class="crew crew--s" data-rise>
          <div class="crew__ph"><img src="assets/art/team/{k}.webp" alt="{A(n)}, {A(alt)}" data-en-alt="{en_attr(n + ', ' + alte)}" width="840" height="1050" loading="lazy"></div>
          <div class="crew__body">
            <p class="crew__role" data-en="{en_attr(re_)}">{A(r)}</p>
            <h3 class="crew__name">{A(n)}</h3>
            <p class="crew__ed" data-en="{en_attr(ede)}">{A(ed)}</p>
          </div>
        </article>'''

CH = [('#landasan', '01', 'Data PISA 2025', 'PISA 2025 data'), ('#jurusan', '02', 'Salah jurusan & kekurangan Guru BK', 'Wrong majors & the BK teacher shortage'), ('#akar', '03', 'Delapan keresahan', 'Eight worries'),
      ('#visi', '04', 'Visi & batasan', 'Vision & limits'), ('#pesan', '05', 'Surat untuk siswa, orang tua, Guru BK', 'Letters to students, parents, BK teachers'), ('#inklusi', '06', 'Komitmen inklusi', 'Inclusion'), ('#data', '07', 'Perlindungan data', 'Data protection')]


# data principle 1 as the form's privacy note says it
data4[0] = ('1', 'Kami mencatat nama, sekolah, kelas, cita-cita, jawaban, dan tautan hasilmu.', 'We record your name, school, grade, dream, answers and the link to your results.')
ARROW = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>'
def more(href, i, e):
    return f'<a class="ab-more" href="{href}"><span data-en="{en_attr(e)}">{A(i)}</span>{ARROW}</a>'

short = [worries[0], worries[5], worries[6]]
safe = [('clip', 'Yang kami catat: nama, sekolah, kelas, cita-cita, jawaban, dan tautan hasilmu.', 'What we record: your name, school, grade, dream, answers and the link to your results.'),
        ('eyeoff', 'Nama dan hasilmu tidak pernah ditampilkan ke publik.', 'Your name and results are never shown to the public.'),
        ('compass', 'Hasilnya bahan refleksi, bukan diagnosis atau vonis masa depan.', 'The result is for reflection, not a diagnosis or a verdict on your future.')]

# ================= tentang.html =================
body = f'''<main id="top" class="about about--short">
  <script>/* sections that moved to riset.html: old links still arrive */if(/^#(landasan|jurusan|akar|visi|pesan|inklusi)$/.test(location.hash))location.replace('riset.html'+location.hash)</script>
  <section class="hero ahero" data-enter data-tone="dark" aria-labelledby="ab-h">
    <img class="ahero__img" src="assets/art/canva/tentang-dermaga-senja.jpg" width="1344" height="758" alt="" aria-hidden="true">
    <div class="ahero__shade" aria-hidden="true"></div>
    <div class="dhero__bars" aria-hidden="true"><i></i><i></i></div>
    <div class="wrap ahero__wrap">
      {slate('01', 'Tentang Dermaga Harapan', 'About Dermaga Harapan')}
      {h('h1', 'Sebelum Menentukan Arahmu.', 'Before Choosing Your Direction.', ' id="ab-h" class="ahero__h"')}
      {p('Dermaga Harapan adalah tes gratis berisi 30 soal untuk mengenali minat dan kemampuanmu sebelum memilih jurusan.', 'Dermaga Harapan is a free 30-question test that helps you see your interests and abilities before you choose a major.', 'chero__lead')}
    </div>
  </section>

  <!-- the name: two full-bleed pictures that meet at one lit lantern -->
  <section class="scene nm no-day" id="nama" aria-labelledby="nm-h">
    <div class="nm__half nm__half--pier" aria-hidden="true"><img src="assets/app/harbour-pier.jpg" width="1200" height="900" alt="" loading="lazy"></div>
    <div class="nm__half nm__half--hope" aria-hidden="true"><img src="assets/app/harbour-poster.jpg" width="1600" height="900" alt="" loading="lazy"></div>
    <svg class="nm__seam nm__seam--v" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="54" y1="0" x2="46" y2="100"/></svg>
    <svg class="nm__seam nm__seam--h" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="54" x2="100" y2="48"/></svg>
    <div class="nm__lamp" aria-hidden="true"><i class="nm__halo"></i><svg viewBox="0 0 60 200"><path d="M30 0V112" stroke="#d9a066" stroke-width="1.6"/><circle cx="30" cy="117" r="5" fill="none" stroke="#e8b27a" stroke-width="2.4"/><path d="M14 134 30 121l16 13z" fill="#24405f"/><rect x="15" y="134" width="30" height="42" rx="4" fill="#1f3b5c"/><rect x="19" y="138" width="22" height="34" rx="3" fill="#ffe7ae"/><path d="M30 144q-7 11 0 21 7-10 0-21z" fill="#f08a3c"/><path d="M30 138v34" stroke="#1f3b5c" stroke-width="1.4" opacity=".5"/><rect x="12" y="176" width="36" height="6" rx="3" fill="#15293f"/></svg></div>
    <div class="nm__head">
      {slate('02', 'Makna Nama', 'Our name')}
      {h('h2', 'Dua kata, satu perjalanan', 'Two words, one voyage', ' id="nm-h" data-rise')}
    </div>
    <dl class="nm__dl">
      <div class="nm__t nm__t--pier" data-rise><dt>Dermaga</dt><dd data-en="The pier: a place to pause and pack before you sail, not the end of the trip.">Tempat berhenti sejenak dan menyiapkan bekal sebelum berlayar, bukan tujuan akhir.</dd></div>
      <div class="nm__t nm__t--hope" data-rise><dt>Harapan</dt><dd data-en="Hope: the belief that every student can grow, including those who never had the chance to find out how.">Keyakinan bahwa setiap siswa bisa berkembang, termasuk yang belum sempat mengenali potensinya.</dd></div>
    </dl>
  </section>

  <section class="scene scene--dusk2 ab-why" id="kenapa" aria-labelledby="why-h">
    <div class="wrap">
      <div class="ab-why__grid">
        <div class="ahead">
          {slate('03', 'Kenapa Dibuat', 'Why we made it')}
          <p class="ab-why__n" data-rise><span data-en="nearly">hampir</span> <b>30%</b></p>
          {h('h2', 'mahasiswa dalam sebuah penelitian merasa salah jurusan', 'of students in one study felt they had chosen the wrong major', ' id="why-h" data-rise')}
          {p('Penelitian terhadap 1.283 mahasiswa di Indonesia.', 'A study of 1,283 university students in Indonesia.', 'ahead__sub')}
        </div>
        <ul class="ab-why__list">{''.join(f'<li data-rise><span class="worries__ic">{ic(worry_ic[int(n) - 1])}</span><span class="worries__t" data-en="{en_attr(e)}">{A(i)}</span></li>' for n, i, e in short)}</ul>
      </div>
      {more('riset.html', 'Baca riset dan data lengkapnya', 'Read the full research and data')}
    </div>
  </section>

  <section class="scene scene--paper" id="batas" aria-labelledby="b5-h">
    <div class="wrap">
      <div class="ahead">
        {slate('04', 'Bukan dan Adalah', 'What it is and is not')}
        {h('h2', 'Yang bisa dan tidak bisa kami lakukan', 'What we can and cannot do', ' id="b5-h" data-rise')}
      </div>
      <div class="swap" role="table" aria-label="Dermaga Harapan bukan dan adalah" data-en-aria-label="What Dermaga Harapan is not and is">
        <div class="swap__head" role="row"><span role="columnheader" class="swap__no">{ic('x')}<span data-en="What Dermaga Harapan IS NOT">Dermaga Harapan BUKAN</span></span><span aria-hidden="true"></span><span role="columnheader" class="swap__yes">{ic('check')}<span data-en="What Dermaga Harapan IS">Dermaga Harapan ADALAH</span></span></div>
        {''.join(f'<div class="swap__row" role="row" data-rise><p role="cell" class="swap__no" data-en="{en_attr(r[1])}">{A(r[0])}</p><span class="swap__arrow" aria-hidden="true">→</span><p role="cell" class="swap__yes" data-en="{en_attr(r[3])}">{A(r[2])}</p></div>' for r in pos[:3])}
      </div>
    </div>
  </section>

  <section class="scene scene--sand" id="tim" aria-labelledby="b9-h">
    <div class="wrap">
      <div class="ahead">
        {slate('05', 'Tim', 'The team')}
        {h('h2', 'Orang di Balik Dermaga Harapan', 'The People Behind Dermaga Harapan', ' id="b9-h" data-rise')}
      </div>
      <div class="people2">{''.join(person(t) for t in TEAM)}</div>
      <p class="ab-mail" data-rise>{ic('mail')}<span><span data-en="Questions or a school partnership? Write to">Ada pertanyaan atau ingin bekerja sama untuk sekolahmu? Tulis ke</span> <a href="mailto:dermagaharapan2026@gmail.com">dermagaharapan2026<wbr>@gmail.com</a></span></p>
    </div>
  </section>

  <section class="scene scene--paper" id="data" aria-labelledby="b8-h">
    <div class="wrap">
      <div class="ahead">
        {slate('06', 'Datamu', 'Your data')}
        {h('h2', 'Apa yang terjadi dengan datamu', 'What happens to your data', ' id="b8-h" data-rise')}
      </div>
      <ul class="ab-safe">{''.join(f'<li data-rise><span class="privacy__ic">{ic(k)}</span><span data-en="{en_attr(e)}">{A(i)}</span></li>' for k, i, e in safe)}</ul>
      {more('riset.html#data', 'Baca prinsip perlindungan data', 'Read our data principles')}
    </div>
  </section>

  <section class="scene aclose" aria-labelledby="b10-h">
    <img class="aclose__img" src="assets/art/canva/dermaga-3d.jpg" width="1600" height="900" alt="" aria-hidden="true" loading="lazy">
    <div class="aclose__shade" aria-hidden="true"></div>
    <div class="wrap aclose__wrap">
      {h('h2', 'Beri dirimu kesempatan untuk mengenal siapa dirimu.', 'Give yourself the chance to know who you are.', ' id="b10-h" data-rise')}
      <a class="btn btn--primary aclose__btn" href="index.html#mulai" data-rise><span data-en="Set sail">Mulai Berlayar</span>{ARROW}</a>
      {more('riset.html', 'Untuk guru, orang tua, dan sekolah: Riset & Komitmen', 'For teachers, parents and schools: Research & Commitments')}
    </div>
  </section>
</main>'''
page('tentang.html', 'Tentang Dermaga Harapan: siapa kami dan kenapa ini dibuat', 'About Dermaga Harapan: who we are and why we made this',
     'Apa itu Dermaga Harapan, kenapa dibuat, siapa pembuatnya, dan bagaimana datamu dijaga.',
     body, '<script src="assets/app/cinema.js?v=130"></script>', current='tentang.html')

# ================= riset.html =================
body = f'''<main id="top" class="about about--riset">
  <section class="hero chero" data-enter data-tone="dark" aria-labelledby="rs-h">
    <img class="ahero__img chero__img" src="assets/art/canva/tentang-peta-pesan.jpg" width="1344" height="756" alt="" aria-hidden="true">
    <div class="ahero__shade" aria-hidden="true"></div>
    <div class="dhero__bars" aria-hidden="true"><i></i><i></i></div>
    <div class="wrap ahero__wrap">
      <a class="ahero__back" href="tentang.html">{ic('back')}<span data-en="Back to About Us">Kembali ke Tentang Kami</span></a>
      <p class="chero__kicker" data-en="For teachers, parents and schools">Untuk guru, orang tua, dan sekolah</p>
      {h('h1', 'Riset & Komitmen', 'Research & Commitments', ' id="rs-h" class="ahero__h"')}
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

  <!-- why it matters: the data, on a night sea -->
  <section class="scene scene--night" id="landasan" aria-labelledby="b3-h">
    <div class="wrap">
      <div class="ahead">
        {slate('01', 'Mengapa Ini Penting', 'Why it matters')}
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

  <!-- wrong majors, and the guidance teachers -->
  <section class="scene scene--sand" id="jurusan" aria-labelledby="b32-h">
    <div class="wrap">
      <div class="ahead">{slate('02', 'Di Balik Pilihan Jurusan', 'Behind the choice of a major')}</div>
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
      {bk_gap()}
    </div>
  </section>

  <!-- the eight worries -->
  <section class="scene scene--dusk2" id="akar" aria-labelledby="b4-h">
    <div class="wrap">
      <div class="ahead">
        {slate('03', 'Akar Keresahan', 'Founding roots')}
        {h('h2', 'Akar Keresahan Pendiri', 'Founding Roots', ' id="b4-h" data-rise')}
        {p('Lahir dari pengalaman pribadi, studi Sosiologi, dan riset lapangan yang mempertemukan dengan ketimpangan', 'Born from personal journeys, sociological studies, and field social research', 'ahead__sub')}
        {p(intro4.group(1), intro4.group(2), 'ahead__lead')}
      </div>
      <ol class="worries">{''.join(f'<li data-rise><span class="worries__n">0{n}</span><span class="worries__ic">{ic(worry_ic[int(n) - 1])}</span><span class="worries__t" data-en="{en_attr(e)}">{A(i)}</span></li>' for n, i, e in worries)}</ol>
    </div>
  </section>

  <!-- where we are going, and what we are and are not -->
  <section class="scene scene--paper" id="visi" aria-labelledby="b5-h">
    <div class="wrap">
      <div class="ahead">
        {slate('04', 'Visi & Posisi', 'Vision & stance')}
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

  <!-- three letters -->
  <section class="scene scene--sand" id="pesan" aria-labelledby="b7-h">
    <div class="wrap">
      <div class="ahead">
        {slate('05', 'Surat dari Dermaga', 'Letters from the harbour')}
        {h('h2', 'Pesan', 'Messages', ' id="b7-h" data-rise')}
      </div>
      <div class="letters">{''.join(f'<figure class="letter" data-rise><span class="letter__stamp">{ic(msg_ic.get(who, "mail"))}</span><figcaption data-en="For {A(who_en)}">Untuk {A(who)}</figcaption><blockquote data-en="{en_attr(chr(8220) + me + chr(8221))}">“{A(mi)}”</blockquote><span class="letter__sign">Dermaga Harapan</span></figure>' for who, who_en, mi, me in msgs)}</div>
    </div>
  </section>

  <!-- the long view, GEDSI, and the data promise -->
  <section class="scene scene--paper" id="inklusi" aria-labelledby="b8-h">
    <div class="wrap">
      <div class="ahead">
        {slate('06', 'Inklusi & Data', 'Inclusion & data')}
        {h('h2', 'Komitmen GEDSI & Etika Perlindungan Data', 'Our GEDSI Commitment & Data Ethics', ' id="b8-h" data-rise')}
      </div>
      <div class="split2 split2--top">
        <article class="gedsi" data-rise>
          <ul class="gedsi__ics" aria-hidden="true"><li>{ic('users')}<span data-en="Gender">Gender</span></li><li>{ic('access')}<span data-en="Disability">Disabilitas</span></li><li>{ic('globe')}<span>3T</span></li></ul>
          {h('h3', 'Komitmen GEDSI sebagai Arah Pengembangan Jangka Panjang', 'Our Long-Term GEDSI Commitment')}{p(g1.group(1), g1.group(2))}{p(g2.group(1), g2.group(2))}
        </article>
        <article class="privacy" id="data" data-rise>
          {h('h3', 'Prinsip Perlindungan Data Pribadi', 'Data Protection Principles')}
          <ol>{''.join(f'<li><span class="privacy__ic">{ic(data_ic[k])}</span><span data-en="{en_attr(e)}">{A(i)}</span></li>' for k, (n, i, e) in enumerate(data4))}</ol>
        </article>
      </div>
    </div>
  </section>

</main>'''
page('riset.html', 'Riset dan Komitmen Dermaga Harapan: PISA 2025, Guru BK, inklusi, dan data', 'Dermaga Harapan research and commitments: PISA 2025, BK teachers, inclusion and data',
     'Data PISA 2025, penelitian salah jurusan, peran Guru BK, akar keresahan pendiri, komitmen GEDSI, dan prinsip perlindungan data.',
     body, '<script src="assets/app/cinema.js?v=130"></script>')
