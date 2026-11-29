import React,{useMemo,useState} from 'react';
import {ScrollView,View,TouchableOpacity} from 'react-native';
import {Text,TextInput} from './ui';
import {buildCodeIndex,searchCodes} from './codeCenter';
export default function CodeCenter({lessons,professional,s,onClose,onOpen}){
 const [q,Q]=useState(''),[category,C]=useState('all'),[expanded,E]=useState(null);
 const rows=useMemo(()=>buildCodeIndex(lessons,professional),[lessons,professional]);
 const found=searchCodes(rows,q,category);
 const button=(label,fn,key=label)=><TouchableOpacity key={key} style={s.btn} accessibilityRole="button" onPress={fn}><Text style={s.accent}>{label}</Text></TouchableOpacity>;
 return <ScrollView contentContainerStyle={s.body}>{button('العودة للفهرس',onClose)}<Text style={s.h}>مركز الأكواد والأمثلة</Text><Text style={s.text}>أمثلة ومخططات تعليمية. اضغط مطولاً على النص لتحديده ونسخه. لا تنفذ الأوامر إلا في مختبر مصرح به.</Text><TextInput style={s.input} value={q} onChangeText={Q} placeholder="ابحث في الأكواد والدروس" placeholderTextColor="#94a3b8"/>{[['all','الكل'],['python','Python'],['shell','Terminal'],['sql','SQL'],['other','أخرى ومخططات']].filter(([id])=>id==='all'||rows.some(r=>r.category===id)).map(([id,label])=>button((category===id?'✓ ':'')+label,()=>{C(id);E(null)},id))}<Text style={s.subtitle}>النتائج: {found.length}</Text>{!found.length&&<Text style={s.text}>لا توجد نتائج مطابقة.</Text>}{found.map(r=><View key={r.key} style={s.card}><Text style={s.accent}>{r.title}</Text><Text style={s.text}>{r.unit}</Text>{button(expanded===r.key?'إخفاء المثال':'عرض المثال',()=>E(v=>v===r.key?null:r.key))}{expanded===r.key&&<Text selectable style={[s.code,{writingDirection:'ltr',textAlign:'left'}]}>{r.code}</Text>}{button('فتح الدرس',()=>onOpen(r))}</View>)}</ScrollView>;
}
