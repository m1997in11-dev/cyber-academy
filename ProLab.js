import CodePanel from './CodePanel';
import React,{useState,useEffect,useRef} from 'react';
import {View,Text,TouchableOpacity,StyleSheet,ScrollView} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {proLabs,result} from './proLabs';
export default function ProLab({id,page}){
 const lab=proLabs[id-101];
 const [values,V]=useState(()=>Array(lab?.[2].length||0).fill(false));
 const [choice,C]=useState(null),[tasks,T]=useState([]);
 const [ready,setReady]=useState(false),[error,setError]=useState(false);
 const queue=useRef(Promise.resolve());
 const storageKey=`academyHomework:${id}`;
 useEffect(()=>{
  if(!lab||page!==0)return;
  let active=true;
  AsyncStorage.getItem(storageKey).then(raw=>{
   if(!active)return;
   const data=raw?JSON.parse(raw):[];
   if(!Array.isArray(data))throw new Error('Invalid homework');
   T([...new Set(data.filter(i=>Number.isInteger(i)&&i>=0&&i<lab[4].length))]);
   setReady(true);
  }).catch(()=>{if(active)setError(true)});
  return ()=>{active=false};
 },[id,page]);
 const changeTasks=next=>{
  T(next);
  queue.current=queue.current.catch(()=>{}).then(()=>AsyncStorage.setItem(storageKey,JSON.stringify(next))).catch(()=>setError(true));
 };
 if(!lab||page!==0)return null;
 const [title,flow,options,mode,homework]=lab;
 const single=['choice','scope','protocol'].includes(mode);
 return <View style={s.box}><Text style={s.title}>{title}</Text><Text style={s.ar}>محاكاة تعليمية محلية دون اتصال فعلي</Text>{flow.split(' → ').map((node,i)=><View key={"pro-option-"+i}>{i>0&&<Text style={s.arrow}>↓</Text>}<Text style={[s.node,{backgroundColor:['#1e40af','#0e7490','#6d28d9','#047857'][i%4]}]}>{node}</Text></View>)}{options.map((o,i)=><TouchableOpacity key={"pro-homework-"+i} accessibilityRole="button" accessibilityState={{selected:single?choice===i:values[i]}} style={[s.btn,(single?choice===i:values[i])&&s.active]} onPress={()=>single?C(i):V(a=>a.map((v,j)=>j===i?!v:v))}><Text style={s.ltr}>{(single?choice===i:values[i])?'✓ ':''}{o}</Text></TouchableOpacity>)}<Text style={s.ar}>نتيجة المحاكاة</Text><View style={{writingDirection:'ltr',maxWidth:'100%'}}><CodePanel value={result(mode,values,choice)}/></View><Text style={s.ar}>الواجب العملي {tasks.length}/{homework.length}</Text>{homework.map((t,i)=><TouchableOpacity key={i} style={s.btn} accessibilityRole="checkbox" accessibilityState={{checked:tasks.includes(i)}} disabled={!ready} onPress={()=>changeTasks(tasks.includes(i)?tasks.filter(x=>x!==i):[...tasks,i])}><Text style={s.ar}>{tasks.includes(i)?'☑':'☐'} {t}</Text></TouchableOpacity>)}<TouchableOpacity style={s.btn} onPress={()=>{V(options.map(()=>false));C(null)}}><Text style={s.ar}>إعادة المحاكاة</Text></TouchableOpacity><Text style={s.ar}>{error?"تعذر قراءة أو حفظ الواجب المحلي.":ready?"يُحفظ تقدم الواجب على الجهاز؛ ولا يثبت تنفيذ الأوامر فعلياً.":"جارٍ تحميل تقدم الواجب..."}</Text></View>;
}
const s=StyleSheet.create({box:{gap:9,padding:12,borderColor:'#19b5c5',borderWidth:1,borderRadius:12},title:{color:'#5eead4',fontSize:16,textAlign:'center',writingDirection:'ltr'},ar:{color:'#e2e8f0',textAlign:'right',fontSize:14},ltr:{color:'#e2e8f0',writingDirection:'ltr',textAlign:'left',fontSize:14},node:{padding:12,color:'white',textAlign:'center',borderRadius:7,writingDirection:'ltr'},arrow:{color:'#5eead4',textAlign:'center',fontSize:20},btn:{padding:12,backgroundColor:'#172437',borderColor:'#334155',borderWidth:1,borderRadius:8},active:{borderColor:'#5eead4'},output:{color:'#5eead4',backgroundColor:'#080e17',padding:12,writingDirection:'ltr',textAlign:'left',fontFamily:'monospace'}});
