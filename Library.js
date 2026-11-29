import React,{useState} from 'react';
import {ScrollView,View,TouchableOpacity} from 'react-native';
import {Text,TextInput} from './ui';
import {searchLibrary} from './library';
export default function Library({lessons,s,onClose,onOpen}){
 const [query,Q]=useState(''),[category,C]=useState('all');
 const entries=searchLibrary(query,category);
 const button=(label,fn,key=label)=> <TouchableOpacity key={key} style={s.btn} accessibilityRole="button" onPress={fn}><Text style={s.accent}>{label}</Text></TouchableOpacity>;
 return <ScrollView contentContainerStyle={s.body}>{button('العودة للفهرس',onClose)}<Text style={s.h}>المكتبة التعليمية</Text><TextInput style={s.input} value={query} onChangeText={Q} placeholder="ابحث بالعربية أو الإنجليزية" placeholderTextColor="#94a3b8"/>{[['all','الكل'],['terms','المصطلحات'],['commands','الأوامر'],['tools','الأدوات']].map(([id,label])=>button((category===id?'✓ ':'')+label,()=>C(id),id))}<Text style={s.subtitle}>النتائج: {entries.length}</Text>{!entries.length&&<Text style={s.text}>لا توجد نتائج مطابقة.</Text>}{entries.map(x=><View key={x.category+':'+x.name} style={s.card}><Text selectable style={[s.accent,{writingDirection:'ltr',textAlign:'left'}]}>{x.name}</Text><Text style={s.text}>{x.description}</Text>{!!x.example&&<Text selectable style={s.code}>{x.example}</Text>}{x.lessons.map(id=>{const lesson=lessons.find(l=>l.id===id);return lesson?button('الدرس '+id+' — '+lesson.title,()=>onOpen(lesson),id):null})}</View>)}</ScrollView>;
}
