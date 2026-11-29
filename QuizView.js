import React,{useState} from 'react';
import {View,Text,TouchableOpacity,StyleSheet} from 'react-native';
export default function QuizView({questions,answers,onAnswer,submitted,onSubmit,onRetry,onComplete,ready,canComplete}){
 const [index,I]=useState(0);
 const total=questions.length, count=questions.filter((q,i)=>Number.isInteger(answers[i])&&answers[i]>=0&&answers[i]<q[1].length).length;
 const score=questions.filter((q,i)=>answers[i]===q[2]).length;
 const [question,options,correct]=questions[index];
 const button=(label,fn,disabled=false,primary=false)=><TouchableOpacity accessibilityRole="button" accessibilityState={{disabled}} disabled={disabled} onPress={fn} style={[s.button,primary&&s.primary,disabled&&{opacity:.35}]}><Text style={[s.label,primary&&{color:'#071820'}]}>{label}</Text></TouchableOpacity>;
 return <View style={s.wrap}>
 <Text style={s.title}>{submitted?'نتيجة الاختبار':'اختبار الدرس'}</Text>
 {submitted&&<View style={s.result}><Text style={s.metric}>{Math.round(score/total*100)}%</Text><Text style={s.label}>{score} / {total} إجابة صحيحة</Text><Text style={s.label}>{score===total?'أحسنت، اجتزت الاختبار':'راجع الإجابات ثم أعد المحاولة'}</Text>{score===total&&button('إكمال الدرس',onComplete,!canComplete,true)}{button('إعادة الاختبار',()=>{I(0);onRetry()})}</View>}
 <Text style={s.caption}>السؤال {index+1} من {total} • تمت الإجابة {count} / {total}</Text>
 <View style={s.track}><View style={[s.fill,{width:`${count/total*100}%`}]}/></View>
 <Text style={s.title}>{question}</Text>
 {options.map((option,j)=>{const selected=answers[index]===j;const color=submitted&&j===correct?'#22c55e':submitted&&selected?'#fb7185':selected?'#19b5c5':'#334155';return <TouchableOpacity key={j} accessibilityRole="radio" accessibilityState={{checked:selected,disabled:submitted}} disabled={submitted} onPress={()=>onAnswer(index,j)} style={[s.option,{borderColor:color}]}><View style={[s.circle,{borderColor:color},selected&&{backgroundColor:color}]}/><Text style={s.optionText}>{option}</Text>{submitted&&j===correct&&<Text style={{color:'#22c55e'}}>✓</Text>}</TouchableOpacity>})}
 {submitted&&<Text style={s.label}>الإجابة الصحيحة: {options[correct]}</Text>}
 <View style={s.row}>{button('السابق',()=>I(index-1),index===0)}{button('التالي',()=>I(index+1),index===total-1)}</View>
 {!submitted&&button('تسليم الاختبار',onSubmit,!ready||count!==total,true)}
 </View>;
}
const s=StyleSheet.create({wrap:{gap:14,paddingVertical:8},title:{color:'#f1f5f9',fontSize:18,fontWeight:'500',lineHeight:28,textAlign:'right'},caption:{color:'#94a3b8',fontSize:13,textAlign:'right'},track:{height:5,backgroundColor:'#334155',borderRadius:5},fill:{height:5,backgroundColor:'#19b5c5',borderRadius:5},option:{flexDirection:'row-reverse',alignItems:'center',gap:12,borderWidth:1,borderRadius:10,padding:14,minHeight:52,backgroundColor:'#172437'},circle:{width:18,height:18,borderWidth:2,borderRadius:9},optionText:{flex:1,color:'#e2e8f0',fontSize:16,lineHeight:24,textAlign:'right'},row:{flexDirection:'row-reverse',gap:10},button:{flexGrow:1,minHeight:44,padding:12,alignItems:'center',justifyContent:'center',backgroundColor:'#20344a',borderRadius:8},primary:{backgroundColor:'#19b5c5'},label:{color:'#e2e8f0',fontSize:15,textAlign:'center'},result:{backgroundColor:'#172437',padding:16,borderRadius:12,gap:12},metric:{color:'#19b5c5',fontSize:34,textAlign:'center',fontWeight:'600'}});
