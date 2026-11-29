// Page indices match the existing lesson render conditions (zero-based).
export function buildLabIndex(lessons,professional,web,infra,forensic,pro){
 const rows=[];
 const add=(id,page,name,category)=>{const unit=[...lessons,...professional].find(x=>x.id===id);if(!unit||page<0||page>=unit.pages.length+(id===1?2:0))throw new Error(`Invalid lab ${id}:${page}`);rows.push({key:`${id}:${page}`,id,page,name,category,title:unit.title});};
 [[1,lessons.find(x=>x.id===1).pages.length,'HTTP Request / Response'],[2,3,'IPv4'],[3,5,'MAC'],[4,1,'ARP'],[5,1,'Gateway'],[6,1,'DHCP DORA'],[6,3,'DHCP Pool'],[7,3,'DNS'],[7,5,'TTL'],[8,6,'Firewall'],[9,2,'TCP Handshake'],[9,5,'TCP / UDP']].forEach(x=>add(...x,'network'));
 [[10,1,'Linux'],[11,0,'Files'],[12,0,'Terminal'],[13,1,'CHMOD'],[15,2,'Process'],[17,2,'Bash'],[18,2,'Python'],[19,0,'CIA'],[27,0,'Cryptography'],[28,3,'Roles']].forEach(x=>add(...x,'study'));
 for(const [category,items] of [['web',web],['infra',infra],['forensic',forensic]])Object.entries(items).forEach(([id,x])=>add(Number(id),0,x[0],category));
 pro.forEach((x,i)=>add(101+i,0,x[0],'professional'));
 return rows;
}
export function searchLabs(rows,query='',category='all'){const q=query.trim().toLowerCase();return rows.filter(x=>(category==='all'||x.category===category)&&`${x.name} ${x.title} ${x.id}`.toLowerCase().includes(q));}
