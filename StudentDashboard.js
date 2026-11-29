import React,{useState,useEffect} from 'react';
import {View,TouchableOpacity,ScrollView} from 'react-native';
import {Text} from './ui';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {summarize} from './dashboard';
import {proLabs} from './proLabs';
import {practicalProgress,milestones} from './achievements';
export default function StudentDashboard({lessons,professional,done,results,onClose,onOpen,s}){
 const [homework,W]=useState({});
 const [hist,H]=useState({}),[error,F]=useState(false),[ready,R]=useState(false);
 useEffect(()=>{let active=true;AsyncStorage.multiGet(['academyFinalHistory:1','academyFinalHistory:101',...proLabs.map((_,i)=>'academyHomework:'+(101+i))]).then(rows=>{const data=Object.fromEntries(rows.map(([k,v])=>[k,v?JSON.parse(v):[]]));if(active){H(data);W(Object.fromEntries(proLabs.map((_,i)=>[101+i,data['academyHomework:'+(101+i)]||[]])));R(true)}}).catch(()=>{if(active)F(true)});return()=>{active=false}},[]);
 const practice=practicalProgress(proLabs,homework);
 const awards=milestones(summarize(lessons,done,results),summarize(professional,done,results),practice);
 const button=(label,fn)=><TouchableOpacity style={s.btn} onPress={fn}><Text style={s.accent}>{label}</Text></TouchableOpacity>;
 return <ScrollView contentContainerStyle={s.body}>{button('العودة للفهرس',onClose)}<Text style={s.h}>لوحة متابعة الطالب</Text>{error&&<Text style={s.text}>تعذر قراءة سجل الاختبارات النهائية.</Text>}{!ready&&!error&&<Text style={s.text}>جارٍ قراءة النتائج النهائية...</Text>}{[lessons,professional].map((units,i)=>{const d=summarize(units,done,results,hist['academyFinalHistory:'+units[0].id]||[]);return <View key={i} style={s.card}><Text style={s.h}>{i?'المستوى الاحترافي':'المستوى الأساسي'}</Text><Text style={s.metric}>{d.completed}/{d.total} — {d.percent}%</Text><View style={s.track}><View style={[s.fill,{width:d.percent+'%'}]}/></View><Text style={s.text}>الدروس التي اختبرتها: {d.attempted}</Text><Text style={s.text}>متوسط أفضل نتائج الدروس: {d.average===null?'لا توجد نتائج':d.average+'%'}</Text><Text style={s.text}>هذا مؤشر نظري وليس إثباتاً للمهارة العملية.</Text>{d.completed===d.total&&<Text style={s.accent}>إنجاز: إكمال المسار</Text>}{d.next&&button('متابعة: '+d.next.title,()=>onOpen(d.next,i===1))}<Text style={s.h}>مراجعة مقترحة</Text>{d.recommended.length===0?<Text style={s.text}>لا توجد توصيات من النتائج المتاحة.</Text>:d.recommended.map(u=><View key={u.id}>{button(u.title,()=>onOpen(u,i===1))}</View>)}</View>})}{ready&&<View style={s.card}><Text style={s.h}>التقدم العملي — تقييم ذاتي</Text><Text style={s.metric}>{practice.checked}/{practice.total}</Text><View style={s.track}><View style={[s.fill,{width:practice.percent+'%'}]}/></View><Text style={s.text}>قوائم الواجبات المكتملة: {practice.finished}/40</Text><Text style={s.text}>لا يتحقق التطبيق من تنفيذ الأوامر فعلياً.</Text></View>}{ready&&<View style={s.card}><Text style={s.h}>الإنجازات التعليمية</Text><Text style={s.metric}>{awards.filter(a=>a[1]).length}/{awards.length}</Text>{awards.map(([name,earned])=><Text key={name} style={earned?s.accent:s.text}>{earned?'✓':'○'} {name}</Text>)}</View>}</ScrollView>;
}
