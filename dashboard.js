export function summarize(units,done,results,history=[]){
 const completed=units.filter(u=>done.includes(u.id)).length;
 const attempted=units.filter(u=>results[u.id]?.total>0);
 const review=units.filter(u=>results[u.id]?.total>0&&results[u.id].best<results[u.id].total).map(u=>u.id);
 const missed=new Set((history[0]?.missed||[]).map(x=>x.id));
 const recommended=units.filter(u=>review.includes(u.id)||missed.has(u.id));
 return {completed,total:units.length,percent:units.length?Math.round(100*completed/units.length):0,attempted:attempted.length,recommended,next:units.find(u=>!done.includes(u.id))||null,average:attempted.length?Math.round(attempted.reduce((sum,u)=>sum+100*results[u.id].best/results[u.id].total,0)/attempted.length):null};
}
