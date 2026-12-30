/* Writes contoh.json: the five made-up students of persona.cjs, finished, for the browser test (ui.js). No real student's answers. */
const m=require(__dirname+'/muat.cjs')();const p=require(__dirname+'/persona.cjs')(m);const o={};let i=0;const BIO=g=>({name:'Uji Coba',school:'SMA Uji',grade:g,level:g==='9'?'SMP':'SMA',dream:'Rahasia Cita',consent:true});
for(const [n,f] of Object.entries(p.orang)){const g=['12','11','9','10','12'][i++];const r=m.jalan(f,{name:'Uji Coba',school:'SMA Uji',grade:g,level:g==='9'?'SMP':'SMA',dream:'Rahasia Cita',consent:true});r.at=Date.UTC(2026,11,30);r.cert='DH/EKS/2026/12/0001';o[n]={r,l:m.DH.shareLink(r).split('#h=')[1]}}
{const r=m.jalan(p.acak(7),BIO('11'));r.order=r.order.slice(0,18);for(const k in r.answers)if(!r.order.includes(k))delete r.answers[k];r.at=Date.UTC(2026,11,30);o['Belum selesai (18 jawaban)']={r,l:''}}
require('fs').writeFileSync(__dirname+'/contoh.json',JSON.stringify(o));console.log(Object.keys(o).length);
