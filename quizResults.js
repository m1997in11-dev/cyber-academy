export function recordResult(previous,id,score,total){
 if(!Number.isInteger(score)||!Number.isInteger(total)||total<1||score<0||score>total) throw new Error('Invalid result');
 const old=previous[id];
 return {...previous,[id]:{score,total,best:old?.total===total?Math.max(old.best,score):score,attempts:(old?.attempts||0)+1}};
}
export function answeredCount(quiz,answers){return quiz.filter((q,i)=>Number.isInteger(answers[i])&&answers[i]>=0&&answers[i]<q[1].length).length;}
