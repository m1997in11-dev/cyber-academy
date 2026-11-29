import React,{useState} from 'react';
import {View,Text,TouchableOpacity,StyleSheet,ScrollView} from 'react-native';
export const modeFor=(id,page)=>({10:[1,'linux'],11:[0,'files'],12:[0,'terminal'],13:[1,'chmod'],15:[2,'process'],17:[2,'bash'],18:[2,'python'],19:[0,'cia'],27:[0,'crypto'],28:[3,'roles']}[id]?.[0]===page?({10:'linux',11:'files',12:'terminal',13:'chmod',15:'process',17:'bash',18:'python',19:'cia',27:'crypto',28:'roles'}[id]):null);
export const permission=(bits)=>[0,3,6].map(i=>bits.slice(i,i+3).reduce((n,b,j)=>n+(b?4>>j:0),0)).join('');
export const allowed=(role,action)=>role==='admin'||(role==='customer'&&action==='own');
export default function StudyLab({id,page}){
 const [choice,C]=useState(0),[bits,B]=useState([true,true,false,true,false,false,true,false,false]),[running,R]=useState(false),[role,S]=useState('customer'),[action,A]=useState('own');
 const mode=modeFor(id,page); if(!mode)return null;
 const button=(label,fn)=><TouchableOpacity accessibilityRole="button" key={label} style={s.button} onPress={fn}><Text style={s.label}>{label}</Text></TouchableOpacity>;
 const code=t=><ScrollView horizontal style={{direction:'ltr'}}><Text selectable style={s.code}>{t}</Text></ScrollView>;
 const msg=t=><Text style={s.message}>{t}</Text>;
 const select=(items)=>items.map((x,i)=>button(`${choice===i?'✓ ':''}${x}`,()=>C(i)));
 let title='',body=null;
 switch(mode){
 case 'linux':title='طبقات Linux';body=<>{select(['Applications','Shell','Kernel','Hardware'])}{msg(['برامج المستخدم تطلب الخدمات','الطرفية تفسر الأوامر','النواة تدير الذاكرة والعمليات والأجهزة','المكونات المادية تنفذ العمليات'][choice])}</>;break;
 case 'files':title='شجرة الملفات الافتراضية';body=<>{select(['/','/home','/home/student','/home/student/lab'])}{code(['/\n├── home\n└── etc','/home\n└── student','/home/student\n└── lab','/home/student/lab\n└── notes.txt'][choice])}{msg('شجرة تعليمية وليست ملفات هاتفك.')}</>;break;
 case 'terminal':title='طرفية تعليمية';body=<>{select(['pwd','ls','cat notes.txt','whoami'])}{code(['$ pwd\n/home/student/lab','$ ls\nnotes.txt','$ cat notes.txt\nCyber Academy','$ whoami\nstudent'][choice])}</>;break;
 case 'chmod':title='حاسبة صلاحيات CHMOD';body=<>{['Owner','Group','Others'].map((g,i)=><View key={g}><Text style={s.label}>{g}</Text><View style={s.row}>{['r','w','x'].map((v,j)=>button(`${v}: ${bits[i*3+j]?'✓':'×'}`,()=>B(old=>old.map((b,k)=>k===i*3+j?!b:b))))}</View></View>)}{code(`chmod ${permission(bits)} notes.txt`)}{code(bits.map((b,i)=>b?'rwx'[i%3]:'-').join(''))}</>;break;
 case 'process':title='إدارة عملية افتراضية';body=<>{button(running?'إيقاف العملية':'تشغيل العملية',()=>R(!running))}{code(running?'PID 4242   sleep 60   RUNNING':'PID 4242   STOPPED')}{msg('لا يتم تشغيل أو إيقاف عمليات حقيقية.')}</>;break;
 case 'bash':title='حلقة Bash';body=<>{select(['1','3','5'])}{code(`for i in $(seq 1 ${[1,3,5][choice]}); do\n  echo "$i"\ndone`)}{code(Array.from({length:[1,3,5][choice]},(_,i)=>i+1).join('\n'))}</>;break;
 case 'python':title='محاكي دالة Python';body=<>{select(['2','5','10'])}{code(`def square(n):\n    return n * n\nprint(square(${[2,5,10][choice]}))`)}{code(String([2,5,10][choice]**2))}</>;break;
 case 'cia':title='مثلث CIA';body=<>{select(['Confidentiality','Integrity','Availability'])}{msg(['منع قراءة البيانات دون إذن: التحكم في الوصول والتشفير.','منع التعديل غير المصرح به: التحقق من البصمات والصلاحيات.','استمرار الخدمة: النسخ الاحتياطي والتعافي والمراقبة.'][choice])}</>;break;
 case 'crypto':title='التشفير والتجزئة';body=<>{select(['Encryption','Hashing'])}{code(choice===0?'Plaintext → Ciphertext → Plaintext':'Message → Digest')}{msg(choice===0?'يمكن فك التشفير بالمفتاح المناسب.':'التجزئة ليست تشفيراً ولا توجد عملية فك تجزئة عامة. هذا رسم مفاهيمي وليس تنفيذ خوارزمية.')}</>;break;
 case 'roles':title='محاكي التحكم في الوصول';body=<>{['guest','customer','admin'].map(x=>button(`${role===x?'✓ ':''}${x}`,()=>S(x)))}{['own','other','admin'].map(x=>button(`${action===x?'✓ ':''}${x}`,()=>A(x)))}{code(allowed(role,action)?'ALLOW':'DENY')}{msg('قواعد افتراضية: العميل يصل إلى سجله فقط، والمسؤول يصل إلى الجميع.')}</>;break;
 }
 return <View style={s.panel}><Text style={s.title}>{title}</Text>{body}<Text style={s.message}>محاكاة تعليمية محلية؛ لا تنفذ أوامر حقيقية.</Text></View>;
}
const s=StyleSheet.create({panel:{backgroundColor:'#172437',padding:12,borderRadius:12,gap:10,borderWidth:1,borderColor:'#334155'},title:{color:'#fff',fontSize:16,fontWeight:'500',textAlign:'right'},button:{backgroundColor:'#20344a',padding:10,minHeight:44,borderRadius:8,flexGrow:1},label:{color:'#5eead4',textAlign:'center'},message:{color:'#cbd5e1',textAlign:'right',lineHeight:24},code:{color:'#5eead4',backgroundColor:'#142238',padding:12,fontFamily:'monospace',textAlign:'left',writingDirection:'ltr'},row:{flexDirection:'row',gap:5}});
