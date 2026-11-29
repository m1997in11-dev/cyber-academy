import React,{useState,useRef} from 'react';
import {ScrollView,TouchableOpacity,View,Alert} from 'react-native';
import {Text,TextInput} from './ui';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {keys,makeBackup,restoreRows} from './settings';
export default function Settings({s,largeText,onSize,onClose,onRestore}){
 const [text,T]=useState(''),[status,S]=useState(''),[busy,B]=useState(false);const lock=useRef(false);
 const run=async fn=>{if(lock.current)return;lock.current=true;B(true);try{await fn()}catch(e){S('تعذر تنفيذ العملية. تحقق من البيانات والتخزين.')}finally{lock.current=false;B(false)}};
 const button=(label,fn)=><TouchableOpacity disabled={busy} style={[s.btn,busy&&{opacity:.5}]} onPress={fn}><Text style={s.accent}>{label}</Text></TouchableOpacity>;
 return <ScrollView contentContainerStyle={s.body}>{button('العودة',onClose)}<Text style={s.h}>الإعدادات</Text><View style={s.card}><Text style={s.h}>حجم نص الدرس</Text>{button(largeText?'كبير — تغيير إلى عادي':'عادي — تغيير إلى كبير',()=>onSize(!largeText))}<Text style={[s.text,largeText&&{fontSize:20,lineHeight:34}]}>معاينة نص القراءة</Text></View><View style={s.card}><Text style={s.h}>النسخ الاحتياطي المحلي</Text><Text style={s.text}>انسخ النص واحفظه في مكان آمن. يحتوي على ملاحظاتك ونتائجك دون تشفير. لا تشاركه مع الآخرين.</Text>{button('إنشاء نسخة نصية',()=>run(async()=>{T(makeBackup(await AsyncStorage.multiGet(keys)));S('تم تجهيز النص للنسخ بالضغط المطول.')}))}<TextInput multiline value={text} onChangeText={T} editable={!busy} autoCorrect={false} autoCapitalize="none" style={[s.code,{minHeight:140}]} placeholder="ألصق النسخة الاحتياطية هنا" placeholderTextColor="#94a3b8"/>{button('استعادة البيانات',()=>{let rows;try{rows=restoreRows(text)}catch(e){S('النسخة غير صالحة أو غير مدعومة.');return}Alert.alert('تأكيد الاستعادة','ستستبدل البيانات الموجودة للمفاتيح الواردة في النسخة.',[{text:'إلغاء',style:'cancel'},{text:'استعادة',onPress:()=>run(async()=>{await AsyncStorage.multiSet(rows);onRestore(rows);S('تمت الاستعادة.');})}])})}<Text style={s.text}>{status}</Text></View></ScrollView>;
}
