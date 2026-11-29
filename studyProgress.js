export function resumePoint(units,point){const unit=units.find(u=>u.id===point?.id);if(!unit||!Number.isInteger(point.page)||point.page<0)return null;return {unit,page:Math.min(point.page,unit.pages.length+(unit.id===1?2:0))};}
export function recordVisit(state,id,page,day){return {...state,last:{id,page},days:{...state.days,[day]:[...new Set([...(state.days?.[day]||[]),id])]}};}
export function reviewQueue(units,results,saved,done){return units.filter(u=>saved.includes(u.id)||(results[u.id]?.total>0&&results[u.id].best<results[u.id].total)).sort((a,b)=>Number(saved.includes(b.id))-Number(saved.includes(a.id))||a.id-b.id);}
export function localDay(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
