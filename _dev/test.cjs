const fs=require('fs'),vm=require('vm');
const store={};
const ctx={console,setTimeout,URL,TextEncoder,localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},
 document:{addEventListener(){},querySelectorAll(){return []},querySelector(){return null},documentElement:{dataset:{}}},location:{href:'http://x/'},CustomEvent:function(){},history:{}};
ctx.window=ctx; vm.createContext(ctx);
for(const f of ['assets/data/model.js','assets/data/questions.js','assets/app/core.js']) vm.runInContext(fs.readFileSync(process.argv[2]+'/'+f,'utf8'),ctx);
const DH=ctx.DH, M=ctx.DH_MODEL;
for(const s of M.SAMPLES){const p=DH.score(DH.sampleAnswers(s)); console.log(s.id.padEnd(8),p.arch[0].k.padEnd(10),p.aspects.slice(0,3).map(a=>a.k+':'+a.v).join(' '),'|',p.rumpun.slice(0,3).map(r=>r.k).join(','),'|',p.majors.slice(0,3).map(m=>m.id).join(','),'|',p.careers[0].id,'|smk',p.smkLean.toFixed(2),'|learn',p.learnIdx);}
// simulate adaptive runs
for(let trial=0;trial<5;trial++){ const order=['q01'],ans={}; let r=trial*7+1;
 while(true){ const q=order[order.length-1]; ans[q]='ABCDEFGH'[(r=(r*16807)%2147483647)%8]; const nx=order.length<30?DH.nextQuestion(order,ans):null; if(!nx)break; if(order.includes(nx)){console.log('DUP',nx);break;} order.push(nx);
   if(order.length===24||order.length===27) process.stdout.write(' enough@'+order.length+':'+DH.enough(order,ans)); }
 console.log('\ntrial',trial,'len',order.length,'ch',order.map(id=>DH.q(id).ch).join(''));}
// tag sanity
for(const [q,s] of Object.entries(M.TAGS)){ const parts=s.split('|'); if(parts.length!==8) console.log('BAD',q); parts.forEach(p=>p.split(',').forEach(t=>{ if(!M.ASPECTS.find(a=>a.k===t)) console.log('BAD tag',q,t);})); }
for(const c of M.CAREERS) c.path.forEach(p=>{ if(!M.MAJORS.find(m=>m.id===p.m)) console.log('BAD major',p.m)});
console.log('majors',M.MAJORS.length,'careers',M.CAREERS.length);
