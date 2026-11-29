import React,{useState,useEffect,useRef} from 'react';
import {View,Text,TouchableOpacity,ScrollView,StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {makeExam,gradeExam,skills,recordAttempt,bestScore} from './finalExam';
export default function FinalExam({units,onClose,s}){
 const [answers,A]=useState({}),[submitted,S]=useState(false),[checked,C]=useState({});
 const [exam,E]=useState(()=>makeExam(units)),[history,H]=useState([]),[ready,R]=useState(false),[error,F]=useState(false),[saving,V]=useState(false);
 const [index,I]=useState(0),[review,U]=useState(false);
 const busy=useRef(false),key='academyFinalHistory:'+units[0].id;
 useEffect(()=>{let active=true;AsyncStorage.getItem(key).then(raw=>{if(active){const data=raw?JSON.parse(raw):[];if(!Array.isArray(data))throw Error('Invalid history');H(data);R(true)}}).catch(()=>{if(active)F(true)});return()=>{active=false}},[key]);
 const result=gradeExam(exam,answers);
 const submit=async()=>{if(busy.current||submitted||!ready||Object.keys(answers).length!==exam.length)return;busy.current=true;V(true);F(false);const next=recordAttempt(history,result);try{await AsyncStorage.setItem(key,JSON.stringify(next));H(next);S(true)}catch{F(true)}finally{busy.current=false;V(false)}};
 const button=(label,fn,disabled=false)=><TouchableOpacity disabled={disabled} onPress={fn} style={[s.btn,disabled&&{opacity:.4}]}><Text style={s.accent}>{label}</Text></TouchableOpacity>;
 const q=exam[index],count=exam.filter(item=>Number.isInteger(answers[item.id])).length;
 const reset=()=>{A({});S(false);I(0);U(false);C({});E(makeExam(units))};
 return <View style={ui.root}>
 <View style={ui.header}>{button('العودة',onClose,saving)}<Text style={ui.title}>الاختبار النهائي</Text></View>
 <ScrollView key={submitted&&!review?'result':index} contentContainerStyle={ui.body}>
 {error&&<Text style={ui.caption}>تعذر حفظ أو قراءة النتائج. أعد المحاولة أو افتح الشاشة مجدداً.</Text>}
 {!submitted&&<Text style={ui.caption}>أفضل نتيجة: {history.length?bestScore(history)+'%':'لا توجد محاولة'} • {history.length} محاولة محفوظة</Text>}
 {submitted&&!review?<View style={ui.result}>
 <Text style={ui.caption}>نتيجة الاختبار النهائي</Text><Text style={ui.metric}>{Math.round(result.score/result.total*100)}%</Text><Text style={ui.title}>{result.score} / {result.total} إجابة صحيحة</Text>
 {result.groups.map(g=><View key={g.from} style={ui.group}><Text style={ui.caption}>الوحدات {g.from}–{g.to}</Text><Text style={ui.title}>{g.score}/{g.total}</Text></View>)}
 <Text style={ui.title}>وحدات للمراجعة</Text>{result.missed.length===0?<Text style={ui.caption}>لا توجد إجابات خاطئة.</Text>:result.missed.map(item=><Text key={item.id} style={ui.caption}>{item.title}</Text>)}
 {button('مراجعة الإجابات',()=>{I(0);U(true)})}{button('إعادة الاختبار',reset,saving)}
 <Text style={ui.title}>تقييم عملي ذاتي</Text><Text style={ui.caption}>لا يمثل تحققاً آلياً من المهارات.</Text>{skills.map((skill,i)=><View key={i}>{button((checked[i]?'✓ ':'○ ')+skill,()=>C(old=>({...old,[i]:!old[i]})))}</View>)}<Text style={ui.caption}>{Object.values(checked).filter(Boolean).length} / {skills.length}</Text>
 </View>:<View style={ui.bodyInner}>
 <Text style={ui.caption}>السؤال {index+1} من {exam.length} • تمت الإجابة {count}/{exam.length}</Text>
 <View style={ui.track}><View style={[ui.fill,{width:`${count/exam.length*100}%`}]}/></View>
 <Text style={ui.title}>{q.question}</Text>
 {q.options.map((option,j)=>{const selected=answers[q.id]===j,color=submitted&&j===q.correct?'#22c55e':submitted&&selected?'#fb7185':selected?'#19b5c5':'#334155';return <TouchableOpacity key={j} accessibilityRole="radio" accessibilityState={{checked:selected,disabled:submitted||saving}} disabled={submitted||saving} onPress={()=>A(old=>({...old,[q.id]:j}))} style={[ui.option,{borderColor:color}]}><View style={[ui.circle,{borderColor:color},selected&&{backgroundColor:color}]}/><Text style={ui.optionText}>{option}</Text></TouchableOpacity>})}
 {submitted&&<Text style={ui.caption}>الإجابة الصحيحة: {q.options[q.correct]}</Text>}
 </View>}
 </ScrollView>
 {(!submitted||review)&&<View style={ui.footer}><View style={ui.row}>{button('السابق',()=>I(i=>Math.max(0,i-1)),index===0||saving)}{button('التالي',()=>I(i=>Math.min(exam.length-1,i+1)),index===exam.length-1||saving)}</View>{submitted?button('عرض النتيجة',()=>U(false)):button(saving?'جارٍ الحفظ':'تسليم الاختبار',submit,saving||!ready||count!==exam.length)}</View>}
 </View>;
}
const ui=StyleSheet.create({root:{flex:1,backgroundColor:'#0e1623'},header:{padding:12,flexDirection:'row',alignItems:'center',justifyContent:'space-between',borderBottomWidth:1,borderColor:'#334155'},body:{padding:16,gap:12},bodyInner:{gap:14},title:{color:'#f1f5f9',fontSize:18,fontWeight:'500',lineHeight:28,textAlign:'right'},caption:{color:'#94a3b8',fontSize:13,lineHeight:21,textAlign:'right'},track:{height:5,backgroundColor:'#334155',borderRadius:5},fill:{height:5,backgroundColor:'#19b5c5',borderRadius:5},option:{flexDirection:'row-reverse',alignItems:'center',gap:12,borderWidth:1,borderRadius:10,padding:14,minHeight:52,backgroundColor:'#172437'},circle:{width:18,height:18,borderWidth:2,borderRadius:9},optionText:{flex:1,color:'#e2e8f0',fontSize:16,lineHeight:24,textAlign:'right'},footer:{padding:12,gap:8,borderTopWidth:1,borderColor:'#334155'},row:{flexDirection:'row-reverse',justifyContent:'space-between',gap:10},result:{gap:12},metric:{color:'#19b5c5',fontSize:36,textAlign:'center'},group:{backgroundColor:'#172437',padding:12,borderRadius:8,flexDirection:'row-reverse',justifyContent:'space-between',alignItems:'center'}});
