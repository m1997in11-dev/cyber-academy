import React,{useState} from 'react';
import {View,Text,TouchableOpacity,StyleSheet,ScrollView} from 'react-native';
import {labs,result} from './webLabs';
export default function WebLab({id,page}){
 const [secure,S]=useState(true),[sent,T]=useState(false);
 const lab=labs[id]; if(!lab||page!==0)return null;
 const button=(label,fn)=><TouchableOpacity accessibilityRole="button" style={s.button} onPress={fn}><Text style={s.text}>{label}</Text></TouchableOpacity>;
 return <View style={s.box}><Text style={s.title}>{lab[0]}</Text><Text style={s.text}>محاكاة محلية ببيانات افتراضية</Text>{button(secure?'الوضع الآمن ✓':'الوضع غير الآمن',()=>{S(!secure);T(false)})}<View style={s.diagram}><Text style={s.node}>Client</Text><Text style={[s.arrow,{color:sent?'#5eead4':'#94a3b8'}]}>↓ Request</Text><Text style={s.node}>Server</Text><Text style={[s.arrow,{color:sent?'#5eead4':'#94a3b8'}]}>↑ Response</Text></View>{button('إرسال طلب افتراضي',()=>T(true))}{sent&&<><Text style={[s.text,{color:secure?'#5eead4':'#fbbf24'}]}>{result(id,secure)}</Text><Text style={s.text}>{lab[3]}</Text></>}{button('إعادة المحاكاة',()=>{S(true);T(false)})}</View>;
}
const s=StyleSheet.create({box:{padding:12,gap:8,borderWidth:1,borderColor:'#334155',borderRadius:12},title:{color:'#5eead4',fontSize:16,fontWeight:'500',writingDirection:'ltr'},text:{color:'#e2e8f0',textAlign:'right',fontSize:14},diagram:{padding:12,gap:8,backgroundColor:'#0b1220',borderRadius:10},arrow:{textAlign:'center',writingDirection:'ltr',fontSize:14},node:{backgroundColor:'#20344a',padding:10,minHeight:44,borderRadius:8,color:'#5eead4',textAlign:'center',writingDirection:'ltr'},button:{backgroundColor:'#16383e',padding:12,borderRadius:8}});
