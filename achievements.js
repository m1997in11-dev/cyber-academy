export function practicalProgress(labs,records){
 let total=0,checked=0,finished=0;
 labs.forEach((lab,i)=>{const count=lab[4].length;total+=count;const raw=records[101+i];const valid=new Set(Array.isArray(raw)?raw.filter(n=>Number.isInteger(n)&&n>=0&&n<count):[]);checked+=valid.size;if(count>0&&valid.size===count)finished++;});
 return {total,checked,finished,percent:total?Math.round(100*checked/total):0};
}
export function milestones(basic,pro,practice){
 return [ ['بداية المسار',basic.completed>=1],['ربع المنهج الأساسي',basic.completed>=15],['نصف المنهج الأساسي',basic.completed>=30],['إكمال المنهج الأساسي',basic.total===60&&basic.completed===60],['بداية المسار الاحترافي',pro.completed>=1],['نصف المسار الاحترافي',pro.completed>=20],['إكمال المسار الاحترافي',pro.total===40&&pro.completed===40],['أول قائمة واجبات مكتملة',practice.finished>=1],['جميع قوائم الواجبات مكتملة',practice.total>0&&practice.finished===40] ];
}
