import React,{useState} from 'react';
import {View,Text,TouchableOpacity,Platform,StyleSheet} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import {Ionicons} from '@expo/vector-icons';
export default function CodePanel({value}) {
 const raw=String(value??''); const [status,setStatus]=useState('');
 async function copy(){try{await Clipboard.setStringAsync(raw);setStatus('تم النسخ')}catch(e){setStatus('تعذر النسخ؛ حدد النص يدوياً')}}
 return <View style={s.panel}><TouchableOpacity accessibilityRole="button" accessibilityLabel="نسخ الكود" onPress={copy} style={s.copy}><Ionicons name="copy-outline" size={16} color="#94a3b8"/><Text style={s.label}>{status||'نسخ'}</Text></TouchableOpacity>{Platform.OS==='web'?React.createElement('pre',{dir:'ltr',style:{margin:0,whiteSpace:'pre-wrap',overflowWrap:'anywhere',wordBreak:'break-word',fontFamily:'monospace',fontSize:14,lineHeight:1.6,color:'#86efac',textAlign:'left',maxWidth:'100%',minWidth:0}},raw):<Text selectable style={s.code}>{raw}</Text>}</View>
}
const s=StyleSheet.create({panel:{backgroundColor:'#080e14',borderRadius:8,padding:12,width:'100%',minWidth:0,maxWidth:'100%',alignSelf:'stretch',writingDirection:'ltr',gap:8},copy:{alignSelf:'flex-end',flexDirection:'row',alignItems:'center',gap:5,paddingHorizontal:8,minHeight:44,justifyContent:'center'},label:{color:'#94a3b8',fontSize:13},code:{color:'#86efac',fontFamily:'monospace',fontSize:14,lineHeight:23,textAlign:'left',writingDirection:'ltr',flexShrink:1,width:'100%'}});
