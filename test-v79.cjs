const a=require('node:assert/strict'),fs=require('node:fs');
const load=f=>import('data:text/javascript;base64,'+fs.readFileSync(f).toString('base64'));
(async()=>{
const [{lessons},{professional},{buildCodeIndex},{buildLabIndex},{library},{labs},{scenarios:infra},{scenarios:forensic},{proLabs}]=await Promise.all(['lessons.js','professional.js','codeCenter.js','labCenter.js','library.js','webLabs.js','infraLabs.js','forensicLabs.js','proLabs.js'].map(load));
const all=[...lessons,...professional], units=new Map(all.map(u=>[u.id,u]));
a.deepEqual(lessons.map(u=>u.id),Array.from({length:60},(_,i)=>i+1));
a.deepEqual(professional.map(u=>u.id),Array.from({length:40},(_,i)=>i+101));
for(const u of all){a.ok(u.title.trim());for(const p of u.pages){a.ok(p[0].trim());a.ok(p[1].trim());}for(const [q,opts,i] of u.quiz){a.ok(q.trim());a.ok(opts.every(o=>typeof o==='string'&&o.trim()));a.ok(opts[i]);}}
const codes=buildCodeIndex(lessons,professional);for(const r of codes){const u=units.get(r.id);a.ok(u);a.equal(r.code,r.key==='1:extra'?u.code:u.pages[r.page][2]);}
const index=buildLabIndex(lessons,professional,labs,infra,forensic,proLabs);for(const r of index){a.ok(units.has(r.id));a.ok(r.page>=0&&r.page<units.get(r.id).pages.length+(r.id===1?2:0));}
for(const r of library){a.ok(r.lessons.every(id=>units.has(id)));}
for(const lab of proLabs){a.ok(Array.isArray(lab[4]));a.ok(lab[4].every(t=>typeof t==='string'&&t.trim()));}
const report={units:all.length,pages:all.reduce((n,u)=>n+u.pages.length,0),questions:all.reduce((n,u)=>n+u.quiz.length,0),codeReferences:codes.length,labReferences:index.length,libraryEntries:library.length,homework:proLabs.reduce((n,l)=>n+l[4].length,0),scope:'Structural and reference checks only; not scientific or Android runtime validation'};
console.log(JSON.stringify(report,null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
