export function makeExam(units,random=Math.random){return units.map(u=>{const [question,options,correct]=u.quiz[Math.floor(random()*u.quiz.length)];return {id:u.id,title:u.title,question,options,correct}})}
export function gradeExam(exam,answers){const missed=exam.filter(q=>answers[q.id]!==q.correct);return {score:exam.length-missed.length,total:exam.length,missed:missed.map(q=>({id:q.id,title:q.title})),groups:Array.from({length:Math.ceil(exam.length/10)},(_,i)=>{const part=exam.slice(i*10,i*10+10);return {from:part[0].id,to:part[part.length-1].id,score:part.filter(q=>answers[q.id]===q.correct).length,total:part.length}})}}
export const skills=['تحديد نطاق اختبار مصرح به','تفسير IP وDNS والمنافذ','إدارة صلاحيات الملفات','تحليل سجلات اصطناعية','مراجعة المصادقة والتفويض','التحقق من سلامة الأدلة','تقييم المخاطر','مراجعة عزل الشبكات','اختبار الاستعادة في مختبر','توثيق النتائج وإعادة الاختبار'];

export function recordAttempt(history,result,date=new Date().toISOString()){return [{...result,date},...history].slice(0,50)}
export function bestScore(history){return history.reduce((best,r)=>Math.max(best,r.total?Math.round(100*r.score/r.total):0),0)}
