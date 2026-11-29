import React,{useState} from 'react';
import {View,TouchableOpacity,StyleSheet} from 'react-native';
import {Text,TextInput} from './ui';
export function poolCount(a,b){const parse=s=>{const p=s.split('.');return p.length===4&&p.every(x=>/^\d{1,3}$/.test(x)&&Number(x)<=255)?p.map(Number):null};const x=parse(a),y=parse(b);return x&&y&&x.slice(0,3).join('.')===y.slice(0,3).join('.')&&y[3]>=x[3]?y[3]-x[3]+1:null;}
export default function NetworkLab({id,page}){
const [step,setStep]=useState(0),[a,A]=useState('192.168.1.100'),[b,B]=useState('192.168.1.199'),[ttl,T]=useState(3600),[random,R]=useState(false);
const button=(label,fn)=><TouchableOpacity key={label} style={s.button} onPress={fn}><Text style={s.label}>{label}</Text></TouchableOpacity>;
const node=(label)=><Text key={label} style={s.node}>{label}</Text>;
const sequence=(title,steps,nodes)=><View style={s.panel}><Text style={s.title}>{title}</Text>{nodes.map(node)}<Text style={s.label}>{step} / {steps.length-1}</Text><Text style={s.message}>{steps[step]}</Text>{button('المرحلة التالية',()=>setStep((step+1)%steps.length))}{button('إعادة',()=>setStep(0))}</View>;
if(id===2&&page===3)return <View style={s.panel}><Text style={s.title}>تركيب IPv4</Text><View style={s.row}>{['192','168','1','5'].map(x=><View key={x} style={{flex:1}}>{node(x)}<Text style={s.label}>8 bits</Text></View>)}</View><Text style={s.label}>8 + 8 + 8 + 8 = 32 bits</Text></View>;
if(id===3&&page===5)return <View style={s.panel}><Text style={s.title}>محاكاة تغيير MAC</Text>{node(random?'02:11:22:33:44:55':'A4:B1:C2:35:8F:90')}{node(random?'192.168.1.102':'192.168.1.100')}{button(random?'Randomized MAC':'Phone MAC',()=>R(!random))}<Text style={s.message}>عناوين افتراضية؛ تغيير MAC لا يضمن تغيير IP.</Text></View>;
if(id===4&&page===1)return sequence('محاكاة ARP',['الهاتف يعرف IP فقط','Broadcast: من يمتلك 192.168.1.1؟','Unicast: الراوتر يرسل MAC','حفظ النتيجة في ARP Cache'],['Phone → LAN','Router: 192.168.1.1']);
if(id===5&&page===1)return sequence('مسار الاتصال',['الهاتف يحدد الوجهة','ARP: معرفة MAC للبوابة','الراوتر يوجه الطلب','الخادم يرسل الرد'],['Phone','Gateway','Internet / Server']);
if(id===6&&page===1)return sequence('DHCP — DORA',['قبل الاتصال: لا يوجد عنوان من الشبكة','Discover: الهاتف يبحث عن خادم','Offer: الخادم يعرض عنواناً','Request: الهاتف يطلب العنوان','ACK: الخادم يؤكد التخصيص'],['Phone ↔ DHCP Server']);
if(id===6&&page===3)return <View style={s.panel}><Text style={s.title}>حاسبة DHCP Pool</Text><Text style={s.message}>بداية النطاق</Text><TextInput style={s.input} value={a} onChangeText={A} autoCorrect={false}/><Text style={s.message}>نهاية النطاق</Text><TextInput style={s.input} value={b} onChangeText={B} autoCorrect={false}/><Text style={s.label}>{poolCount(a,b)===null?'أدخل نطاقاً صحيحاً ضمن /24':`${poolCount(a,b)} IP addresses`}</Text></View>;
if(id===7&&page===3)return sequence('DNS Resolution',['المتصفح يطلب عنوان الموقع','Recursive Resolver يبحث','Root Server يحدد خادم TLD','TLD يحدد الخادم الرسمي','Authoritative Server يعيد السجل ثم يحفظه Resolver'],['Browser','Resolver','Root → TLD → Authoritative']);
if(id===7&&page===5)return <View style={s.panel}><Text style={s.title}>محاكي TTL</Text>{[300,1800,3600,86400].map(x=>button(`${x} seconds${ttl===x?' ✓':''}`,()=>T(x)))}<Text style={s.label}>{ttl/60} دقيقة</Text><Text style={s.message}>الحد الأقصى للتخزين المؤقت وفق القيمة المختارة.</Text></View>;
return null;
}
const s=StyleSheet.create({panel:{backgroundColor:'#0b1220',padding:12,borderRadius:12,gap:10},title:{color:'#fff',fontSize:19,fontWeight:'bold',textAlign:'right'},node:{color:'#5eead4',borderWidth:1,borderColor:'#19b5c5',borderRadius:8,padding:10,textAlign:'center',writingDirection:'ltr'},label:{color:'#5eead4',textAlign:'center'},message:{color:'#cbd5e1',textAlign:'right',lineHeight:24},button:{backgroundColor:'#20344a',padding:12,borderRadius:8},row:{flexDirection:'row',gap:4},input:{color:'#fff',backgroundColor:'#20344a',padding:12,textAlign:'left',writingDirection:'ltr'}});
