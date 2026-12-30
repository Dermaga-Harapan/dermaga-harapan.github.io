# v156: puts the rewritten question texts into the bank. Never touches k, w, to, ids or order.
import json,re,glob,sys
R='_dev/corong/'
icons=set(open(R+'lucide-names.txt').read().split())
P={};cur=None
for l in open(R+'v156/pembuka.txt').read().splitlines():
    if not l.strip(): continue
    f=l.lstrip('#').split('|')
    if l[0]=='#': assert len(f)==5,l; cur=P[f[0]]=dict(q=dict(id=f[1],en=f[2]),calm=dict(id=f[3],en=f[4]),o=[])
    else:
        assert len(f)==9,(len(f),l); assert f[0] in icons,f[0]
        if len(f[1])>34: print('judul',len(f[1]),f[1])
        if len(f[2])>110: print('lengkap',len(f[2]),f[2])
        if len(f[5])>36: print('judul en',len(f[5]),f[5])
        cur['o'].append(dict(icon=f[0],t=dict(id=f[1],en=f[5]),full=dict(id=f[2],en=f[6]),mean=dict(id=f[3],en=f[7]),ex=dict(id=f[4],en=f[8])))
assert len(P)==12 and all(len(p['o'])==8 for p in P.values())
S={}
for l in open(R+'v156/soal.txt').read().splitlines():
    a,b,c=l.split('|'); S[a]=dict(id=b,en=c)
for x in 'E3 S1 T1 T3 E2 K3 A2'.split():
    for n in (1,2,3): S['J-%s-%d'%(x,n+3)]=S['J-%s-%d'%(x,n)]
if '--cek' in sys.argv: sys.exit()
done=set()
for f in sorted(glob.glob(R+'bank/*.json')):
    raw=open(f).read(); d=json.loads(raw)
    if not isinstance(d,list): continue
    n=0
    for q in d:
        i=q.get('id')
        if i in P:
            q['q']=P[i]['q']
            for o,x in zip(q['opts'],P[i]['o']):
                o.update(x); o['calm']=P[i]['calm']; o.pop('note',None)
            done.add(i);n+=1
        elif i in S: q['q']=S[i]; done.add(i);n+=1
    if n: open(f,'w').write(json.dumps(d,ensure_ascii=False,indent=(lambda m: len(m[1]) if m else None)(re.match(r'\[\s*?\n( +)',raw)))+('\n' if raw.endswith('\n') else ''))
    print(f,n)
# q01-q05, q10
f='assets/data/questions.js'; s=open(f).read()
m=re.search(r'window\.DH_QS\s*=\s*',s); d,e=json.JSONDecoder().raw_decode(s,m.end())
for q in d:
    if q['id'] in P:
        p=P[q['id']]; q['q']=p['q']; done.add(q['id'])
        for o,x in zip(q['opts'],p['o']): o['t']=x['t'];o['full']=x['full'];o['d']=dict(mean=x['mean'],ex=x['ex'],calm=p['calm'])
open(f,'w').write(s[:m.end()]+json.dumps(d,ensure_ascii=False)+s[e:] if ', "' in s[m.end():m.end()+400] else s[:m.end()]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+s[e:])
# engine copy
f='_dev/app-source/src/data/assessmentData.ts'; s=open(f).read(); J=lambda x:json.dumps(x,ensure_ascii=False)
def sub(seg,key,val):
    r,n=re.subn(r'("%s": )"(?:[^"\\]|\\.)*"'%key,lambda m:m[1]+J(val),seg,1); assert n==1,key; return r
for i,p in P.items():
    if i[0]!='q': continue
    a=s.index('"id": "%s"'%i); b=s.index('"contextPrompt_en"',a); b=s.index('\n',b); seg=s[a:b]
    seg=sub(sub(seg,'contextPrompt',p['q']['id']),'contextPrompt_en',p['q']['en'])
    for n,x in enumerate(p['o']):
        c=seg.index('"id": "%s_opt%d"'%(i,n)); e=seg.find('"id": "%s_opt%d"'%(i,n+1)); e=e if e>0 else len(seg)
        seg=seg[:c]+sub(sub(seg[c:e],'label',x['full']['id']),'label_en',x['full']['en'])+seg[e:]
    s=s[:a]+seg+s[b:]
open(f,'w').write(s)
# icons
f='_dev/build/option-icons.txt'; L=open(f).read().splitlines()
L=[' '.join([l.split()[0]]+[x['icon'] for x in P[l.split()[0]]['o']]) if l.split() and l.split()[0] in P else l for l in L]; open(f,'w').write('\n'.join(L)+'\n')
f='assets/data/option-art.js'; s=open(f).read(); m=re.search(r'window\.DH_OPT_ICON\s*=\s*',s); d,e=json.JSONDecoder().raw_decode(s,m.end())
for i,p in P.items():
    if i in d: d[i]=[x['icon'] for x in p['o']]
open(f,'w').write(s[:m.end()]+json.dumps(d,separators=(',',':'))+s[e:])
print('belum ketemu',[x for x in list(P)+list(S) if x not in done])
