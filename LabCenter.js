import React,{useState} from 'react';
import {ScrollView,View,TouchableOpacity} from 'react-native';
import {Text,TextInput} from './ui';
import {buildLabIndex,searchLabs} from './labCenter';
import {labs as web} from './webLabs';
import {scenarios as infra} from './infraLabs';
import {scenarios as forensic} from './forensicLabs';
import {proLabs} from './proLabs';
export default function LabCenter({lessons,professional,s,onClose,onOpen}){
 const [query,Q]=useState(''),[category,C]=useState('all');
 const rows=buildLabIndex(lessons,professional,web,infra,forensic,proLabs),found=searchLabs(rows,query,category);
 const button=(label,fn,key=label)=><TouchableOpacity key={key} accessibilityRole="button" style={s.btn} onPress={fn}><Text style={s.accent}>{label}</Text></TouchableOpacity>;
 return <ScrollView contentContainerStyle={s.body}>{button('العودة للفهرس',onClose)}<Text style={s.h}>مركز المختبرات والمحاكيات</Text><Text style={s.text}>محاكيات تعليمية محلية؛ لا تتصل بأهداف حقيقية.</Text><TextInput style={s.input} value={query} onChangeText={Q} placeholder="ابحث عن مختبر" placeholderTextColor="#94a3b8"/>{[['all','الكل'],['network','الشبكات'],['study','الأساسيات'],['web','أمن الويب'],['infra','البنية التحتية'],['forensic','التحقيق الرقمي'],['professional','احترافي']].map(([id,label])=>button((category===id?'✓ ':'')+label,()=>C(id),id))}<Text style={s.subtitle}>{found.length} / {rows.length}</Text>{!found.length&&<Text style={s.text}>لا توجد نتائج مطابقة.</Text>}{found.map(x=><View key={x.key} style={s.card}><Text style={[s.accent,{writingDirection:'ltr',textAlign:'left'}]}>{x.name}</Text><Text style={s.text}>{x.title}</Text>{button('فتح المحاكاة',()=>onOpen(x),x.key)}</View>)}</ScrollView>;
}
