export function buildCodeIndex(basic,professional){
 return [...basic,...professional].flatMap(unit=>{
 const rows=unit.pages.flatMap((p,page)=>typeof p[2]==='string'&&p[2].trim()?[{key:`${unit.id}:${page}`,id:unit.id,page,title:p[0],unit:unit.title,code:p[2]}]:[]);
 if(unit.id===1&&typeof unit.code==='string'&&unit.code.trim())rows.push({key:'1:extra',id:1,page:unit.pages.length+1,title:'تطبيق عملي على الهاتف',unit:unit.title,code:unit.code});
 return rows.map(r=>({...r,category:classify(r.code)}));
 });
}
export function classify(code){if(/(^|\n)\s*(import |from \w+ import |def |class |print\(|assert )/.test(code))return 'python';if(/(^|\n)\s*(SELECT |CREATE TABLE |INSERT INTO )/i.test(code))return 'sql';if(/(^|\n)\s*(pkg |pip |python |curl |chmod |mkdir |cd |nmap |dig |ls |echo |cat |sha256sum |#!\/.*sh)/.test(code))return 'shell';return 'other';}
export function searchCodes(rows,q='',category='all'){const term=q.trim().toLowerCase();return rows.filter(r=>(category==='all'||r.category===category)&&[r.title,r.unit,r.code,String(r.id)].join(' ').toLowerCase().includes(term));}
