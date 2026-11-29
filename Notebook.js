import React,{useState} from 'react';
import {ScrollView,View,TouchableOpacity} from 'react-native';
import {Text,TextInput} from './ui';
import {notebookEntries} from './notebook';
export default function Notebook({units,notes,favorites,onNote,onFavorite,onOpen,onClose,s}){
 const [query,Q]=useState(''),[mode,M]=useState('all'),[editing,E]=useState(null),[draft,D]=useState('');
 const button=(label,fn)=><TouchableOpacity key={label} style={s.btn} onPress={fn}><Text style={s.accent}>{label}</Text></TouchableOpacity>;
 const entries=notebookEntries(units,notes,favorites,query,mode);
 return <ScrollView contentContainerStyle={s.body}>{button('العودة',onClose)}<Text style={s.h}>الملاحظات والمفضلة</Text><TextInput style={s.input} placeholder="ابحث في العناوين والملاحظات" placeholderTextColor="#94a3b8" value={query} onChangeText={Q}/>{[['all','الكل'],['notes','الملاحظات'],['favorites','المفضلة']].map(([id,label])=>button((mode===id?'✓ ':'')+label,()=>M(id)))}<Text style={s.text}>النتائج: {entries.length}</Text>{entries.map(({unit,note,favorite})=><View key={unit.id} style={s.card}><Text style={s.h}>{unit.title}</Text><Text style={s.subtitle}>{unit.id>=101?'تدريب احترافي':'درس أساسي'}</Text>{editing===unit.id?<><TextInput multiline style={s.input} value={draft} onChangeText={D}/>{button('حفظ',()=>{onNote(unit.id,draft);E(null)})}{button('إلغاء',()=>E(null))}</>:<><Text selectable style={s.text}>{note||'لا توجد ملاحظة'}</Text>{button('تعديل الملاحظة',()=>{D(note);E(unit.id)})}</>}{button(favorite?'إزالة من المفضلة':'إضافة إلى المفضلة',()=>onFavorite(unit.id))}{button('فتح الدرس',()=>onOpen(unit))}</View>)}{!entries.length&&<Text style={s.text}>لا توجد نتائج مطابقة.</Text>}</ScrollView>;
}
