"""Writes assets/data/soal-contoh.js: the one question the home page shows, so it need not load the whole old bank."""
import json, os, sys
os.chdir(sys.argv[1])
s = open('assets/data/questions.js').read(); i = s.index('window.DH_QS=') + len('window.DH_QS=')
q = next(x for x in json.JSONDecoder().raw_decode(s[i:])[0] if x['id'] == 'q01')
q['opts'] = q['opts'][:4]
open('assets/data/soal-contoh.js', 'w').write('/* From questions.js (_dev/build/contoh.py). */\nwindow.DH_QS=' + json.dumps([q], ensure_ascii=False) + ';\n')
