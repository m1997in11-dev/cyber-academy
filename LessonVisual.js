import NetworkInteractive from './NetworkInteractive';
import VisualConcepts from './VisualConcepts';
import SecurityExtra from './SecurityExtra';
import LinuxExtra from './LinuxExtra';
import NetworkExtra from './NetworkExtra';
import ProVisual from './ProVisual';
import DefenseVisual from './DefenseVisual';
import InfraVisual from './InfraVisual';
import WebVisual from './WebVisual';
import SecurityVisual from './SecurityVisual';
import LinuxVisual from './LinuxVisual';
import React,{useState,useEffect,useRef} from 'react';
import {View,Text,TouchableOpacity,Animated} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
const cases={
136:["Guest VLAN", "Management VLAN", ["عميل يطلب واجهة الإدارة", "تراجع السياسة منطقة المصدر والوجهة", "ترفض الإدارة وتسمح فقط بالخدمات المحددة"]],
137:["Container", "Host", ["تراجع إعداد الحاوية", "تفحص الصلاحيات والكتابة", "تسجل نتيجة المراجعة دون تشغيل الحاوية"]],
138:["Build pipeline", "Release gate", ["تبدأ فحوص البناء", "يفشل فحص الأسرار التجريبي", "تمنع بوابة الإصدار النشر"]],
139:["Identity", "Resource", ["تتحقق الخدمة من الهوية", "تفحص الصلاحية وحالة الجهاز", "تقرر السماح أو الرفض وفق السياسة"]],
140:["Security review", "Evidence report", ["تجمع نتائج الاختبارات", "تكتشف فشل اختبار الاستعادة", "تؤجل الاعتماد حتى الإصلاح وإعادة الاختبار"]],
126:["SOC", "Event queue", ["استقبل الحدث", "صنف الأولوية", "افتح تحقيقاً"]],
127:["JSON log", "Timeline", ["اقرأ السجل", "رتب الزمن", "راجع السياق"]],
128:["Event stream", "SIEM", ["اجمع الأحداث", "احسب التكرار", "أنشئ تنبيهاً"]],
129:["Detection rule", "Alert", ["حدد الشرط", "اختبر الحد", "راجع الإنذار"]],
130:["Indicator", "Context", ["استقبل المؤشر", "قارن بالسجل", "تحقق من السياق"]],
131:["Hypothesis", "Evidence", ["صغ فرضية", "افحص البيانات", "وثق النتيجة"]],
132:["Evidence file", "SHA-256", ["احفظ نسخة", "احسب البصمة", "قارن البصمتين"]],
133:["Synthetic memory", "Network log", ["اقرأ العمليات", "اربط معرف العملية", "راجع الاتصال"]],
134:["Incident", "Response plan", ["تحقق", "احفظ الأدلة", "خطط للاحتواء"]],
135:["Defense project", "Report", ["اكتشف الحدث", "راجع الأدلة", "اكتب التقرير"]],

116:["HTTP API", "JSON response", ["اقرأ العقد", "تحقق من المدخلات", "قارن الاستجابة بالعقد"]],
117:["HTTP client", "Local proxy", ["استقبل الطلب", "احذف الحقول الحساسة من السجل", "اعرض الحالة والمدة"]],
118:["Input", "SQLite", ["استقبل المعرف", "اربط القيمة بالاستعلام", "أعد الصف المطابق"]],
119:["User text", "HTML output", ["استقبل النص", "رمز علامات HTML", "اعرض النص"]],
120:["Session", "CSRF check", ["اقرأ الجلسة", "قارن الرمز", "ارفض عدم التطابق"]],
121:["Customer A", "Booking B", ["حدد الهوية", "اقرأ المالك", "ارفض الوصول"]],
122:["Upload", "Private storage", ["افحص الحجم", "تحقق من المحتوى", "خزن باسم داخلي"]],
123:["Resource ID", "Allowlist", ["استقبل المعرف", "ابحث في القائمة", "ارفض المجهول"]],
124:["Job ID", "Fixed function", ["حدد المهمة", "تحقق من القائمة", "نفذ الوظيفة الثابتة"]],
125:["Booking API", "Payment policy", ["تحقق من الكمية", "احسب السعر في الخادم", "راجع سياسة الدفع"]],

106:["Scope", "Test plan", ["حدد المختبر المحلي", "حدد العمليات المسموحة", "ارفض أي هدف خارج الاتفاق"]],
107:["Asset list", "Evidence", ["اقرأ سجل أصل تجريبي", "حدد مصدر المعلومة", "ميز المعلومة المؤكدة عن الافتراض"]],
108:["Service inventory", "State", ["اقرأ نتيجة فحص تجريبية", "ميز open وclosed وfiltered", "سجل ما يحتاج إلى تحقق"]],
109:["HTTP response", "Service evidence", ["اقرأ الاستجابة", "افصل الحالة عن الترويسات", "سجل حدود الدليل"]],
110:["Finding", "Priority", ["حدد الأصل المتأثر", "قدر الأثر والتعرض", "رتب الإصلاح ثم تحقق"]],
111:["Expected", "Observed", ["حدد النتيجة المتوقعة", "قارن الدليل الفعلي", "صنف النتيجة أو اطلب دليلا إضافيا"]],
112:["Password", "Verifier", ["استقبل كلمة مرور تدريبية", "اشتق قيمة باستخدام ملح", "قارن القيم دون عرض كلمة المرور"]],
113:["User role", "Policy", ["حدد هوية الطالب", "قارن مالك المورد", "اسمح أو ارفض وفق السياسة"]],
114:["Evidence", "Retest", ["وثق الملاحظة", "سجل الإصلاح", "أعد الاختبار وسجل النتيجة"]],
115:["Test plan", "Final report", ["حدد النطاق المحلي", "نفذ اختبارات السياسة التجريبية", "راجع النتائج وأعد الاختبار"]],

101:["Termux", "venv", ["إنشاء مجلد مستقل للمختبر", "إنشاء بيئة Python معزولة للحزم", "التحقق من مسار المفسر قبل تثبيت الأدوات"]],
102:["Dashboard", "Health endpoint", ["طلب تشغيل خدمة محلية", "فحص حالة العملية واستجابة الخدمة", "عرض الحالة دون كشف رمز التحكم"]],
103:["Customer", "Booking API", ["اختيار رحلة تجريبية", "حساب السعر في الخادم", "حفظ الحجز وربطه بصاحبه"]],
104:["Identity", "Authorization", ["التحقق من الهوية", "التحقق الإضافي عند الحاجة", "فحص صلاحية العملية المطلوبة"]],
105:["Auth events", "SOC alert", ["قراءة أحداث فشل اصطناعية", "تجميع الأحداث حسب الحساب والمصدر والوقت", "إصدار تنبيه ومراجعة السياق"]],

51:["Original", "Working copy", ["توثيق مصدر الملف", "إنشاء نسخة وحساب البصمتين", "مقارنة البصمتين قبل التحليل"]],
52:["File", "Metadata", ["إنشاء ملف تجريبي", "قراءة الحجم والأوقات", "تسجيل الملاحظات دون استنتاج هوية الفاعل"]],
53:["Running process", "Process list", ["برنامج يعمل في الذاكرة", "قراءة معرف العملية المتاح", "تمييز قائمة العمليات عن صورة الذاكرة"]],
54:["App log", "Timeline", ["قراءة حدث الدخول", "قراءة حدث التغيير", "ربط المعرف والوقت مع توثيق حدود الاستنتاج"]],
55:["Auth logs", "SOC alert", ["جمع أحداث اصطناعية", "عد خمس محاولات فاشلة", "فتح تنبيه للتحقق لا لإدانة المستخدم"]],
56:["Observed value", "Indicator list", ["قراءة قيمة تجريبية", "مطابقة قائمة المؤشرات", "مراجعة السياق قبل اتخاذ قرار"]],
57:["Incident", "Response plan", ["اكتشاف وتقييم", "احتواء مع حفظ الأدلة", "تعاف واختبار ومراجعة"]],
58:["Evidence", "Containment", ["تقييم خطر استمرار الحادث", "حفظ ما يمكن وفق الصلاحيات", "توثيق قرار الاحتواء والتحقق"]],
59:["Access request", "Policy engine", ["طلب وصول إداري", "فحص الدور والتحقق الإضافي", "رفض افتراضي عند عدم تحقق الشروط"]],
60:["Local lab", "Final report", ["تحديد نطاق الاختبار والحالات", "تنفيذ الاختبارات وتسجيل الأدلة", "إصلاح الخلل وإعادة الاختبار وتوثيق الحدود"]],

41:["Packet", "Analyzer", ["قراءة عنوان المصدر", "قراءة الوجهة والمنفذ", "تصنيف الاتصال دون قراءة المحتوى المشفر"]],
42:["ARP record", "Inventory", ["قراءة السجل المعروف", "ملاحظة تغير MAC", "طلب تحقق من مسؤول الشبكة"]],
43:["Guest Wi-Fi", "Admin LAN", ["اتصال العميل بشبكة الضيوف", "السماح بالإنترنت وفق السياسة", "رفض الوصول إلى الإدارة عند تطبيق العزل"]],
44:["DHCP offer", "Policy", ["استلام إعدادات تجريبية", "مقارنة DNS بالقائمة", "الإبلاغ عن إعداد غير معتمد"]],
45:["VLAN 20", "VLAN 10", ["عميل يطلب الوصول للإدارة", "الجدار يقارن المناطق", "رفض حسب السياسة التجريبية"]],
46:["VPN client", "VPN gateway", ["التحقق من هوية الطرف", "نقل البيانات داخل النفق المشفر", "فك التشفير عند نهاية النفق"]],
47:["SSH client", "Server", ["التحقق من مفتاح الخادم", "مصادقة المستخدم", "فتح جلسة مشفرة عند النجاح"]],
48:["Container", "Host", ["تشغيل التطبيق بإعداد محدود", "طلب كتابة خارج الحدود", "رفض وفق سياسة العزل المفترضة"]],
49:["Cloud identity", "Private storage", ["طلب حذف ملف", "فحص صلاحية الدور", "رفض العملية غير المصرح بها"]],
50:["Guest network", "Admin network", ["تحديد مناطق الثقة", "اختبار سياسة السماح والرفض", "توثيق النتائج قبل التطبيق الفعلي"]],

31:["Browser", "Local server", ["المتصفح يجهز GET /", "الخادم يستقبل الطلب", "الاستجابة تحمل 200 والمحتوى"]],
32:["Input", "SQL parameter", ["المستخدم يدخل demo", "المحرك يربط القيمة بعلامة ?", "تعاد القيمة دون تغيير بنية الاستعلام"]],
33:["User text", "HTML output", ["المدخل يحتوي وسما", "ترميز العلامات الخاصة", "يعرض المتصفح النص بدلا من تفسير الوسم"]],
34:["Session", "CSRF check", ["جلسة صالحة", "الطلب لا يحمل رمز التحقق", "الخادم يرفض تغيير البيانات"]],
35:["User 8", "Booking owner 7", ["طلب قراءة الحجز", "مقارنة الهوية بالمالك", "403: رفض الوصول"]],
36:["Upload", "Private storage", ["استلام ملف تجريبي", "فحص الحجم والنوع والمحتوى", "حفظ خاص باسم يولده الخادم"]],
37:["Document ID", "Allowed files", ["العميل يرسل معرفا", "الخادم يبحث في قائمة الملفات", "يرفض المعرف غير المعروف"]],
38:["Provider ID", "Allowlist", ["طلب مزود غير معروف", "مقارنة المعرف بالقائمة", "رفض قبل الاتصال"]],
39:["User choice", "Fixed operation", ["اختيار وظيفة معروفة", "استدعاء مكتبة محددة", "إرجاع النتيجة دون تفسير أمر حر"]],
40:["Test cases", "Report", ["تحديد النتائج المتوقعة", "مقارنة النتائج التجريبية", "توثيق النجاح والفشل وحدود الاختبار"]],

19:["Booking", "CIA", ["السجل متاح للموظف المصرح", "تغيير السعر يهدد السلامة", "تعطل الخادم يهدد التوافر"]],
20:["Weakness", "Risk", ["ثغرة في التحقق", "احتمال استغلالها وأثرها", "إصلاح ثم إعادة تقييم"]],
21:["Scope", "Report", ["تحديد النطاق", "اختبار محلي وتسجيل الدليل", "إصلاح وإعادة الاختبار"]],
22:["Name", "Address", ["اسم localhost", "حل الاسم محليا", "تسجيل العنوان ومصدره"]],
23:["Scanner", "Local 8080", ["الخادم متوقف", "الخادم يعمل على 8080", "المقارنة بين حالتي المنفذ"]],
24:["Finding", "Fix", ["ملاحظة صلاحيات الملف", "تقييد الصلاحيات", "التحقق من النتيجة"]],
25:["Input", "HTML", ["نص يحتوي علامات خاصة", "ترميز النص للسياق المناسب", "عرضه كنص لا كوسم"]],
26:["User 8", "Booking 7", ["المستخدم يطلب سجلا", "الخادم يقارن الملكية", "رفض الطلب غير المصرح"]],
27:["Message", "Digest", ["النص hello", "حساب SHA256", "تغيير حرف يغير البصمة"]],
28:["Agent", "Admin action", ["هوية المستخدم معروفة", "فحص الدور", "رفض عملية الإدارة"]],
29:["Traffic", "Policy", ["طلب إلى 8080", "مقارنة بقاعدة السماح", "رفض في النموذج التدريبي"]],
30:["Demo record", "Evidence", ["إنشاء سجل وهمي", "نسخ السجل وحساب البصمة", "مقارنة وتوثيق النتيجة"]],

10:["Terminal", "Kernel", ["تكتب pwd في الطرفية", "تفسر الصدفة الأمر", "يعاد مسار المجلد إلى الشاشة"]],
11:["Folder", "note.txt", ["المجلد فارغ في المثال", "ينشئ printf ملف note.txt", "يقرأ cat النص hello"]],
12:["printf", "grep", ["الناتج ثلاثة أسطر", "الأنبوب ينقل النص", "grep يعرض 2:ERROR"]],
13:["Owner", "File", ["الملف التجريبي موجود", "chmod 600 يحدد الصلاحيات", "المالك rw والمجموعة والآخرون ---"]],
14:["Repository", "Termux", ["يطلب pkg فهرس الحزم", "يختار الحزمة والاعتماديات", "يصبح البرنامج متاحا بعد نجاح التثبيت"]],
15:["Shell", "Process", ["تبدأ عملية sleep", "تخزن الصدفة PID", "ترسل TERM إلى العملية التجريبية"]],
16:["curl", "HTTP server", ["الخادم يستمع محليا", "curl يرسل طلب HTTP", "الخادم يعيد Hello lab"]],
17:["Bash", "Loop", ["يخزن name النص", "تبدأ الحلقة بالقيمة 1", "تتكرر للقيم 2 و3"]],
18:["Events", "Counter", ["القائمة تحتوي ثلاثة أحداث", "تمر الحلقة على كل حدث", "يزداد العداد مرتين ويطبع 2"]],
1:['Chrome','Python',['المتصفح جاهز','يرسل المتصفح طلب الصفحة','يعيد الخادم الصفحة']],
2:['192.168.1.20','192.168.1.1',['الهاتف يحمل عنواناً محلياً','يقارن الهاتف عنوان الوجهة بقناع الشبكة','الوجهة على الشبكة المحلية /24']],
3:['02:11:22:33:44:55','Wi-Fi AP',['واجهة الهاتف لها عنوان MAC','يرسل الهاتف إطاراً على الوصلة','تستقبل نقطة الوصول الإطار']],
4:['192.168.1.20','192.168.1.1',['لا يعرف الهاتف MAC للراوتر','ARP Request: من يملك عنوان الراوتر؟','ARP Reply: يرسل الراوتر عنوان MAC']],
5:['Phone','Gateway',['الوجهة خارج الشبكة المحلية','يرسل الهاتف الحزمة إلى البوابة','توجه البوابة الحزمة نحو الشبكة التالية']],
6:['DHCP Client','DHCP Server',['الهاتف يحتاج إعدادات','Discover: يبحث عن خادم','Offer: يعرض الخادم عنواناً','Request: يطلب الهاتف العرض','ACK: يؤكد الخادم التأجير']],
7:['Browser','DNS Resolver',['المتصفح يحتاج عنوان الموقع','Query: يطلب عنوان الاسم','Answer: يعود عنوان IP إن وجد']],
8:['Browser','TCP 8080',['الخادم يستمع على منفذ 8080','يتصل المتصفح بالمنفذ','يستقبل المتصفح صفحة الخادم']],
9:['TCP Client','TCP Server',['لم يبدأ الاتصال','SYN: طلب بدء الاتصال','SYN-ACK: استجابة الخادم','ACK: تأكيد العميل','Established: الاتصال جاهز']]
};
function GenericVisual({id=1}){
 const [step,S]=useState(0); const motion=useRef(new Animated.Value(0)).current;
 const [left,right,steps]=cases[id]||cases[1];
 const reverse=([1,4,7,8,6,9].includes(id)&&step===2)||(id===6&&step===4);
 useEffect(()=>{motion.setValue(0);if(step>0){const a=Animated.timing(motion,{toValue:1,duration:650,useNativeDriver:false});a.start();return ()=>a.stop();}},[step,motion]);
 const icons=id<=9?['phone-portrait-outline',id===7?'globe-outline':id===4||id===5?'wifi-outline':'server-outline']:id<=18?['terminal-outline','document-text-outline']:id>=51&&id<=60||id>=126&&id<=140?['document-text-outline','search-outline']:['laptop-outline','shield-checkmark-outline'];
 return <View style={{backgroundColor:'#172437',padding:14,borderRadius:12,gap:12}}>
 <Text style={{color:'#fff',textAlign:'right',fontSize:17,fontWeight:'600'}}>كيف تعمل التقنية؟</Text>
 <View style={{flexDirection:'row',writingDirection:'ltr',alignItems:'center'}}>
 {[left,right].map((label,i)=><React.Fragment key={i}>{i===1&&<View style={{flex:0.8,height:56,justifyContent:'center'}}><View style={{height:2,backgroundColor:'#64748b'}}/><Animated.View style={{position:'absolute',left:motion.interpolate({inputRange:[0,1],outputRange:reverse?['80%','0%']:['0%','80%']}),opacity:step?1:0}}><Ionicons name={reverse?'arrow-back-circle':'arrow-forward-circle'} size={24} color='#5eead4'/></Animated.View></View>}<View style={{flex:1,alignItems:'center',gap:6}}><Ionicons name={icons[i]} size={46} color={i?'#a78bfa':'#38bdf8'}/><Text style={{color:'#e2e8f0',fontSize:12,textAlign:'center',writingDirection:'ltr'}}>{label}</Text></View></React.Fragment>)}
 </View><Text style={{color:'#5eead4',textAlign:'right'}}>المرحلة {step+1} من {steps.length}</Text>
 {steps.map((label,i)=><TouchableOpacity key={i} accessibilityRole="button" onPress={()=>S(i)} style={{padding:10,borderRadius:8,backgroundColor:i===step?'#164e63':'#0e1623'}}><Text style={{color:i===step?'#fff':'#cbd5e1',textAlign:'right',lineHeight:24}}>{i+1}. {label}</Text></TouchableOpacity>)}
 <TouchableOpacity accessibilityRole="button" onPress={()=>S((step+1)%steps.length)} style={{backgroundColor:'#19b5c5',padding:12,borderRadius:8}}><Text style={{color:'#071820',textAlign:'center'}}>{step===steps.length-1?'إعادة العرض':'الخطوة التالية'}</Text></TouchableOpacity><Text style={{color:'#94a3b8',textAlign:'right',fontSize:12}}>نموذج تعليمي مبسط، لا ينفذ اتصالاً حقيقياً.</Text></View>;
}

const networkModels={
1:{title:'رحلة طلب صفحة ويب',nodes:['Phone','Router','Internet','Server'],events:[[0,1,'طلب محلي'],[1,2,'توجيه الطلب'],[2,3,'HTTP request'],[3,2,'HTTP response'],[2,1,'عودة البيانات'],[1,0,'عرض الصفحة']]},
2:{title:'اختيار مسار الحزمة /24',nodes:['192.168.1.20','192.168.1.30','192.168.1.1','203.0.113.8'],events:[[0,1,'وجهة محلية: نفس الشبكة'],[0,2,'وجهة خارجية: البوابة'],[2,3,'توجيه نحو الوجهة الخارجية']]},
3:{title:'عنوان MAC على الوصلة المحلية',nodes:['Phone','Wi-Fi AP','Router'],events:[[0,1,'إطار لاسلكي من واجهة الهاتف'],[1,2,'تمرير البيانات على الشبكة المحلية']]},
4:{title:'ARP: اكتشاف عنوان الوصلة',nodes:['192.168.1.20','LAN','192.168.1.1'],events:[[0,1,'ARP Request: broadcast'],[1,2,'من يملك 192.168.1.1؟'],[2,0,'ARP Reply: 02:11:22:33:44:55']]},
5:{title:'البوابة الافتراضية',nodes:['Phone','Gateway','Remote network'],events:[[0,1,'الوجهة خارج الشبكة المحلية'],[1,2,'توجيه الحزمة إلى الشبكة التالية']]},
6:{title:'DHCP: توزيع إعدادات الشبكة',nodes:['Client','DHCP Server'],events:[[0,1,'Discover'],[1,0,'Offer: 192.168.1.25'],[0,1,'Request: 192.168.1.25'],[1,0,'ACK: lease confirmed']]},
7:{title:'DNS: البحث عن عنوان الموقع',nodes:['Browser','Resolver','DNS hierarchy'],events:[[0,1,'Query: example.com'],[1,2,'بحث عند غياب التخزين المؤقت'],[2,1,'إجابة DNS'],[1,0,'إرجاع العنوان إلى العميل']]},
9:{title:'TCP: تأسيس الاتصال',nodes:['Client','Server'],events:[[0,1,'SYN'],[1,0,'SYN-ACK'],[0,1,'ACK'],[0,1,'Data']]}
};
const panel={backgroundColor:'#0e1623',borderRadius:12,padding:12,gap:10};
const label={color:'#e2e8f0',textAlign:'right',lineHeight:24};
function Action({children,onPress,active=true}){return <TouchableOpacity accessibilityRole="button" onPress={onPress} style={{padding:12,borderRadius:8,backgroundColor:active?'#164e63':'#334155'}}><Text style={{color:'#fff',textAlign:'center'}}>{children}</Text></TouchableOpacity>}
function NetworkSequence({model}){const [step,S]=useState(0);const event=model.events[step];return <View style={panel}><Text style={[label,{fontWeight:'600'}]}>{model.title}</Text><View style={{gap:8}}>{model.nodes.map((n,i)=><View key={n} style={{flexDirection:'row',alignItems:'center',gap:10,borderWidth:1,borderColor:i===event[0]?'#38bdf8':i===event[1]?'#22c55e':'#334155',padding:10,borderRadius:8}}><Ionicons name={i===0?'phone-portrait-outline':i===model.nodes.length-1?'server-outline':'git-network-outline'} size={28} color={i===event[1]?'#22c55e':'#38bdf8'}/><Text style={{color:'#fff',flex:1,writingDirection:'ltr'}}>{n}</Text><Text style={{color:'#94a3b8'}}>{i===event[0]?'مرسل':i===event[1]?'مستقبل':''}</Text></View>)}</View><Text style={{color:'#5eead4',textAlign:'center',writingDirection:'ltr'}}>{model.nodes[event[0]]} → {model.nodes[event[1]]}</Text><Text style={label}>{event[2]}</Text><Action onPress={()=>S((step+1)%model.events.length)}>{step===model.events.length-1?'إعادة العرض':'المرحلة التالية'} ({step+1}/{model.events.length})</Action></View>}
function PortLab(){const [port,P]=useState(80);const [running,R]=useState(true);return <View style={panel}><Text style={label}>اختر منفذاً ثم غيّر حالة الخدمة</Text><View style={{flexDirection:'row',gap:8}}>{[22,80,443].map(n=><View key={n} style={{flex:1}}><Action active={n===port} onPress={()=>P(n)}>{n}</Action></View>)}</View><Action onPress={()=>R(!running)}>{running?'إيقاف الخدمة التجريبية':'تشغيل الخدمة التجريبية'}</Action><Text style={{color:running?'#22c55e':'#f87171',textAlign:'center'}}>{running?'Open (محاكاة)':'Closed (محاكاة)'}</Text><Text style={label}>{({22:'SSH',80:'HTTP',443:'HTTPS'})[port]} — رقم المنفذ وحده لا يثبت نوع الخدمة.</Text></View>}
function TransportLab(){const [tcp,T]=useState(true);const [loss,L]=useState(false);return <View style={panel}><Text style={label}>مقارنة نقل ثلاث حزم</Text><Action onPress={()=>T(!tcp)}>{tcp?'TCP':'UDP'}</Action><Action onPress={()=>L(!loss)}>{loss?'إلغاء فقد الحزمة الثانية':'محاكاة فقد الحزمة الثانية'}</Action><View style={{flexDirection:'row',gap:8}}>{[1,2,3].map(n=><View key={n} style={{flex:1,padding:12,backgroundColor:loss&&n===2&&!tcp?'#7f1d1d':'#065f46',borderRadius:6}}><Text style={{color:'#fff',textAlign:'center'}}>{n}: {loss&&n===2?(tcp?'Retry':'Lost'):'OK'}</Text></View>)}</View><Text style={label}>{loss?(tcp?'TCP يعيد إرسال البيانات المفقودة في هذا النموذج.':'UDP لا يعيد الإرسال تلقائياً؛ قد يعالجه التطبيق.'):'وصلت الحزم الثلاث في النموذج.'}</Text></View>}
function MoreVisuals({children}){const [open,S]=useState(false);return <View style={panel}><TouchableOpacity accessibilityRole="button" accessibilityState={{expanded:open}} onPress={()=>S(v=>!v)} style={{minHeight:44,justifyContent:'center'}}><Text style={label}>{open?'إخفاء الشرح الإضافي':'عرض الرسومات والشرح الإضافي'}</Text></TouchableOpacity>{open&&children}</View>;}

function GatewayPractice(){const [remote,R]=useState(false),[gateway,G]=useState(true),[sent,S]=useState(false);return <View style={panel}><Text style={label}>مختبر اختيار مسار الحزمة</Text><Action active={!remote} onPress={()=>{R(false);S(false)}}>192.168.1.30 — Local</Action><Action active={remote} onPress={()=>{R(true);S(false)}}>203.0.113.8 — Remote</Action><Action onPress={()=>{G(!gateway);S(false)}}>{gateway?'Gateway: ON':'Gateway: OFF'}</Action><View style={{flexDirection:'row',alignItems:'center',gap:8}}>{['phone-portrait-outline',remote?'git-network-outline':'swap-horizontal-outline',remote?'globe-outline':'laptop-outline'].map((n,i)=><View key={i} style={{flex:1,alignItems:'center',gap:6}}><Ionicons name={n} size={32} color={sent&&remote&&!gateway&&i>0?'#f87171':'#38bdf8'}/><Text style={{color:'#e2e8f0',textAlign:'center'}}>{['192.168.1.20',remote?'192.168.1.1':'LAN',remote?'203.0.113.8':'192.168.1.30'][i]}</Text></View>)}</View><Action onPress={()=>S(true)}>إرسال حزمة افتراضية</Action>{sent&&<Text style={label}>{remote?(gateway?'الوجهة خارج /24: ترسل الحزمة إلى البوابة.':'لا توجد بوابة متاحة للوجهة الخارجية.'):'الوجهة محلية: لا تحتاج إلى البوابة الافتراضية.'}</Text>}<Action onPress={()=>{R(false);G(true);S(false)}}>إعادة ضبط</Action></View>}
function RiskPractice(){const [p,P]=useState(3),[i,I]=useState(4);return <View style={panel}><Text style={label}>مصفوفة المخاطر التعليمية</Text>{[5,4,3,2,1].map(y=><View key={y} style={{flexDirection:'row',gap:4}}>{[1,2,3,4,5].map(x=><TouchableOpacity key={x} accessibilityRole="button" accessibilityLabel={`Likelihood ${x}, impact ${y}`} onPress={()=>{P(x);I(y)}} style={{flex:1,padding:10,borderRadius:5,backgroundColor:x*y>=15?'#991b1b':x*y>=6?'#854d0e':'#065f46',borderWidth:2,borderColor:x===p&&y===i?'#38bdf8':'transparent'}}><Text style={{color:'#fff',textAlign:'center'}}>{x*y}</Text></TouchableOpacity>)}</View>)}<Text style={label}>الاحتمال {p} × الأثر {i} = {p*i}/25</Text><Text style={label}>مقياس تدريبي مبسط وليس CVSS.</Text></View>}


function HttpPractice(){const [method,M]=useState('GET'),[auth,A]=useState(true),[online,N]=useState(true),[valid,V]=useState(true),[sent,S]=useState(false);const status=!online?503:!auth?401:method==='DELETE'?405:method==='POST'&&!valid?400:method==='POST'?201:200;return <View style={panel}><Text style={label}>HTTP Inspector — مختبر محلي</Text><View style={{flexDirection:'row',gap:5}}>{['GET','POST','DELETE'].map(m=><View key={m} style={{flex:1}}><Action active={m===method} onPress={()=>{M(m);S(false)}}>{m}</Action></View>)}</View>{[[online,N,'الخادم يعمل'],[auth,A,'المصادقة صالحة'],[valid,V,'المدخلات صالحة']].map(([v,set,n])=><Action key={n} active={v} onPress={()=>{set(!v);S(false)}}>{v?'✓':'○'} {n}</Action>)}<Text selectable style={{color:'#5eead4',fontFamily:'monospace',writingDirection:'ltr',textAlign:'left'}}>{method+' /bookings HTTP/1.1\nHost: demo.example'}</Text><Action onPress={()=>S(true)}>Send Request</Action>{sent&&<Text style={{color:status<300?'#4ade80':'#f87171',writingDirection:'ltr',textAlign:'left'}}>{status+' '+({200:'OK',201:'Created',400:'Bad Request',401:'Unauthorized',405:'Method Not Allowed',503:'Service Unavailable'})[status]}</Text>}<Action onPress={()=>{M('GET');A(true);N(true);V(true);S(false)}}>إعادة ضبط</Action></View>}
function OwnershipPractice(){const [user,U]=useState('A'),[owner,B]=useState('A'),[sent,S]=useState(false);const ok=user===owner||user==='Admin';return <View style={panel}><Text style={label}>مختبر صلاحيات الحجوزات</Text><Text style={label}>الحساب المستخدم</Text>{['A','B','Admin'].map(n=><Action key={n} active={user===n} onPress={()=>{U(n);S(false)}}>{n}</Action>)}<Text style={label}>مالك الحجز المطلوب</Text>{['A','B'].map(n=><Action key={n} active={owner===n} onPress={()=>{B(n);S(false)}}>{'Booking '+n}</Action>)}<Action onPress={()=>S(true)}>اختبار الوصول</Action>{sent&&<><Text style={{color:ok?'#4ade80':'#f87171',writingDirection:'ltr',textAlign:'left'}}>{ok?'200 OK':'403 Forbidden'}</Text><Text style={label}>{ok?'الوصول مسموح وفق سياسة المختبر.':'رفض الوصول: الحساب لا يملك الحجز.'}</Text></>}<Action onPress={()=>{U('A');B('A');S(false)}}>إعادة ضبط</Action></View>}


function PacketPractice(){const packets=[['DNS','192.168.1.10','192.168.1.1',53,74,'Query'],['TCP','192.168.1.10','192.0.2.20',443,60,'SYN'],['TCP','192.0.2.20','192.168.1.10',51000,60,'SYN-ACK'],['TLS','192.168.1.10','192.0.2.20',443,517,'Client Hello'],['UDP','192.168.1.11','192.0.2.30',5000,128,'Datagram']];const [filter,F]=useState('All'),[selected,S]=useState(0);const p=packets[selected];return <View style={panel}><Text style={label}>محلل الحزم — بيانات تدريبية مسجلة</Text><View style={{flexDirection:'row',flexWrap:'wrap',gap:5}}>{['All','DNS','TCP','TLS','UDP'].map(n=><Action key={n} active={filter===n} onPress={()=>{F(n);S(n==='All'?0:packets.findIndex(p=>p[0]===n))}}>{n}</Action>)}</View>{packets.map((v,i)=>(filter==='All'||v[0]===filter)&&<TouchableOpacity key={i} accessibilityRole="button" onPress={()=>S(i)} style={{padding:10,borderRadius:6,backgroundColor:selected===i?'#164e63':'#172437'}}><Text style={{color:'#5eead4',writingDirection:'ltr',textAlign:'left'}}>{i+1} | {v[0]} | {v[5]}</Text><Text style={{color:'#e2e8f0',writingDirection:'ltr',textAlign:'left'}}>{v[1]+' → '+v[2]}</Text></TouchableOpacity>)}<Text selectable style={{color:'#e2e8f0',writingDirection:'ltr',textAlign:'left',fontFamily:'monospace'}}>{'Protocol: '+p[0]+'\nSource: '+p[1]+'\nDestination: '+p[2]+'\nDestination port: '+p[3]+'\nLength: '+p[4]+' bytes'}</Text><Action onPress={()=>{F('All');S(0)}}>إعادة ضبط</Action></View>}
function RouterPractice(){const [isolate,I]=useState(true),[protect,P]=useState(true),[quota,Q]=useState(true),[target,T]=useState('Internet'),[sent,S]=useState(false);const ok=target==='Internet'?quota:target==='Client B'?!isolate:!protect;return <View style={panel}><Text style={label}>مختبر حماية MikroTik — شبكة افتراضية</Text><View style={{alignItems:'center',gap:5}}><Ionicons name="globe-outline" size={30} color="#38bdf8"/><Text style={label}>Internet</Text><Ionicons name="swap-vertical-outline" size={24} color="#64748b"/><Ionicons name="git-network-outline" size={36} color="#19b5c5"/><Text style={label}>MikroTik</Text><View style={{flexDirection:'row',gap:12}}>{['Client A','Client B','Admin'].map(n=><View key={n} style={{flex:1,alignItems:'center'}}><Ionicons name="laptop-outline" size={28} color={sent&&target===n&&!ok?'#f87171':'#38bdf8'}/><Text style={{color:'#e2e8f0'}}>{n}</Text></View>)}</View></View>{[[isolate,I,'عزل المشتركين'],[protect,P,'حماية شبكة الإدارة'],[quota,Q,'رصيد الإنترنت متاح']].map(([v,set,n])=><Action key={n} active={v} onPress={()=>{set(!v);S(false)}}>{v?'✓':'○'} {n}</Action>)}<Text style={label}>وجهة الاتصال من Client A</Text>{['Internet','Client B','Admin'].map(n=><Action key={n} active={target===n} onPress={()=>{T(n);S(false)}}>{n}</Action>)}<Action onPress={()=>S(true)}>اختبار الاتصال</Action>{sent&&<Text style={{color:ok?'#4ade80':'#f87171',textAlign:'center'}}>{ok?'Connection Allowed':'Connection Blocked'}</Text>}<Action onPress={()=>{I(true);P(true);Q(true);T('Internet');S(false)}}>إعادة ضبط</Action><Text style={label}>نموذج تعليمي لا يتصل براوتر حقيقي.</Text></View>}


function SocPractice(){const events=[['09:01','admin','192.0.2.15',true],['09:02','admin','192.0.2.15',true],['09:03','customer','192.0.2.20',false],['09:04','admin','192.0.2.15',true],['09:05','admin','192.0.2.15',true]];const [limit,L]=useState(3),[only,F]=useState(false),[decision,D]=useState('');const count=events.filter(e=>e[3]).length,alert=count>=limit;return <View style={panel}><Text style={label}>SOC — مركز العمليات الأمنية</Text><Text style={label}>الأحداث: {events.length} | فشل الدخول: {count} | التنبيهات: {alert?1:0}</Text><View style={{flexDirection:'row',alignItems:'flex-end',height:75,gap:8}}>{events.map((e,i)=><View key={i} style={{flex:1,height:e[3]?65:25,backgroundColor:e[3]?'#ef4444':'#22c55e',borderRadius:4}}/>)}</View><Text style={label}>حد التنبيه: {limit}</Text><View style={{flexDirection:'row',gap:5}}>{[2,3,4,5].map(n=><View key={n} style={{flex:1}}><Action active={n===limit} onPress={()=>{L(n);D('')}}>{n}</Action></View>)}</View><Action onPress={()=>F(!only)}>{only?'عرض كل الأحداث':'عرض محاولات الفشل فقط'}</Action>{events.filter(e=>!only||e[3]).map(e=><Text key={e[0]} selectable style={{color:e[3]?'#f87171':'#4ade80',writingDirection:'ltr',textAlign:'left',fontFamily:'monospace'}}>{e[0]+' '+e[1]+' '+e[2]+' '+(e[3]?'FAIL':'OK')}</Text>)}{alert?<><Text style={label}>تنبيه: تكرار فشل الدخول لا يثبت الاختراق. اختر الإجراء.</Text>{['مراجعة الأدلة والسياق','تجاهل التنبيه','تأكيد الاختراق فوراً'].map((n,i)=><Action key={n} active={decision===String(i)} onPress={()=>D(String(i))}>{n}</Action>)}{decision!==''&&<Text style={{color:decision==='0'?'#4ade80':'#f87171',textAlign:'right'}}>{decision==='0'?'صحيح: تحقق من السياق قبل التصعيد.':'راجع الأدلة قبل اتخاذ القرار.'}</Text>}</>:<Text style={label}>لم يبلغ التكرار حد التنبيه.</Text>}<Action onPress={()=>{L(3);F(false);D('')}}>إعادة ضبط</Action></View>}
function IncidentPractice(){const stages=[['التحقق','راجع التنبيه وحدد نطاق الحادث.'],['حفظ الأدلة','وثق السجلات ومصادر الأدلة.'],['الاحتواء','اعزل النظام المتأثر وفق خطة الاستجابة.'],['إزالة السبب','عالج السبب الجذري وتحقق من الإصلاح.'],['الاستعادة','اختبر سلامة الخدمة قبل إعادتها.'],['المراجعة','وثق الدروس المستفادة وحسن الضوابط.']];const [step,S]=useState(0);return <View style={panel}><Text style={label}>غرفة الاستجابة للحوادث — تدريب افتراضي</Text><View style={{height:8,backgroundColor:'#334155',borderRadius:5}}><View style={{height:8,width:(step/6*100)+'%',backgroundColor:'#19b5c5',borderRadius:5}}/></View>{stages.map(([n,d],i)=><View key={n} style={{flexDirection:'row',alignItems:'center',gap:8,padding:8,borderRadius:6,backgroundColor:i===step?'#164e63':'#172437'}}><Ionicons name={i<step?'checkmark-circle-outline':i===step?'shield-outline':'ellipse-outline'} size={24} color={i<step?'#4ade80':'#94a3b8'}/><View style={{flex:1}}><Text style={label}>{n}</Text>{i===step&&<Text style={label}>{d}</Text>}</View></View>)}<Action onPress={()=>S(step===6?0:step+1)}>{step===6?'بدء تدريب جديد':'إتمام المرحلة الحالية'}</Action><Text style={label}>تسلسل مبسط؛ قد تتداخل المراحل في الحوادث الحقيقية.</Text></View>}


function CiaPractice(){const controls=['التحقق من صلاحية الوصول','التحقق من سلامة البيانات','خدمة احتياطية متاحة'];const [enabled,E]=useState([false,false,false]),[scenario,S]=useState(0),[result,R]=useState(null);return <View style={panel}><Text style={label}>مختبر حماية المعلومات CIA</Text><View style={{flexDirection:'row',gap:5}}>{['Confidentiality','Integrity','Availability'].map((n,i)=><View key={n} style={{flex:1,alignItems:'center',gap:5}}><Ionicons name={['lock-closed-outline','shield-checkmark-outline','server-outline'][i]} size={28} color={enabled[i]?'#4ade80':'#f87171'}/><Text style={{color:'#e2e8f0',fontSize:10,textAlign:'center'}}>{n}</Text></View>)}</View>{controls.map((n,i)=><Action key={n} active={enabled[i]} onPress={()=>{E(old=>old.map((v,j)=>j===i?!v:v));R(null)}}>{enabled[i]?'✓':'○'} {n}</Action>)}<Text style={label}>اختر الحادث الافتراضي</Text>{['طلب قراءة غير مصرح','تعديل بيانات غير مصرح','تعطل الخدمة الرئيسية'].map((n,i)=><Action key={n} active={scenario===i} onPress={()=>{S(i);R(null)}}>{n}</Action>)}<Action onPress={()=>R(enabled[scenario])}>اختبار الحماية</Action>{result!==null&&<Text style={{color:result?'#4ade80':'#f87171',textAlign:'right'}}>{result?['رفض القراءة غير المصرح بها','اكتشاف التعديل ورفضه','استمرار الخدمة عبر البديل'][scenario]:['انكشاف البيانات في النموذج','تغيير البيانات دون تحقق','انقطاع الخدمة في النموذج'][scenario]}</Text>}<Action onPress={()=>{E([false,false,false]);S(0);R(null)}}>إعادة ضبط</Action><Text style={label}>محاكاة مبسطة للضوابط وليست ضمانا للأمن الحقيقي.</Text></View>}
function FinalPractice(){const tasks=[['حماية حساب الإدارة','Admin MFA','finger-print-outline'],['ملكية الحجوزات','Booking authorization','lock-closed-outline'],['حساب السعر بالخادم','Server-side pricing','calculator-outline'],['تسجيل العمليات','Audit logging','pulse-outline'],['اختبار الاستعادة','Backup recovery','server-outline']];const [fixed,F]=useState([false,false,false,false,false]),[report,R]=useState(null);const score=fixed.filter(Boolean).length*20;return <View style={panel}><Text style={label}>Cyber Academy PRO — المشروع النهائي</Text><Text style={label}>مهمتك: تفعيل الضوابط الناقصة في منصة حجوزات افتراضية ثم اختبارها.</Text><Text style={label}>تقدم المهمة: {score}%</Text><View style={{height:8,backgroundColor:'#334155',borderRadius:5}}><View style={{height:8,width:score+'%',backgroundColor:'#19b5c5',borderRadius:5}}/></View>{tasks.map(([n,en,ic],i)=><View key={en} style={{flexDirection:'row',alignItems:'center',gap:8}}><Ionicons name={ic} size={25} color={fixed[i]?'#4ade80':'#94a3b8'}/><View style={{flex:1}}><Text style={label}>{n}</Text><Action active={fixed[i]} onPress={()=>{F(old=>old.map((v,j)=>j===i?!v:v));R(null)}}>{fixed[i]?'الضابط مفعل — تعطيل':'تفعيل الضابط'}</Action></View></View>)}<Action onPress={()=>R([...fixed])}>تنفيذ اختبار القبول</Action>{report!==null&&<View style={{gap:6,padding:10,backgroundColor:'#172437',borderRadius:8}}>{tasks.map((t,i)=><Text key={t[1]} selectable style={{color:report[i]?'#4ade80':'#f87171',writingDirection:'ltr',textAlign:'left',fontFamily:'monospace'}}>{t[1]+': '+(report[i]?'PASS':'FAIL')}</Text>)}<Text style={label}>النتيجة: {report.filter(Boolean).length*20}/100</Text><Text style={label}>{report.every(Boolean)?'نجحت جميع ضوابط النموذج.':'أصلح الضوابط الناقصة وأعد الاختبار.'}</Text></View>}<Action onPress={()=>{F([false,false,false,false,false]);R(null)}}>إعادة التدريب</Action><Text style={label}>اختبار افتراضي محلي؛ لا يفحص منصة حقيقية.</Text></View>}

export default function LessonVisual({id=1}){return <View style={{gap:12}}>{id===19&&<CiaPractice/>}{id===140&&<FinalPractice/>}{id===55&&<SocPractice/>}{id===57&&<IncidentPractice/>}{id===41&&<PacketPractice/>}{id===50&&<RouterPractice/>}{id===31&&<HttpPractice/>}{id===35&&<OwnershipPractice/>}{id===5&&<GatewayPractice/>}{id===20&&<RiskPractice/>}{id>=1&&id<=9&&<NetworkInteractive key={`interactive-${id}`} id={id}/>}
{id>=10&&id<=18&&<LinuxVisual key={`linux-${id}`} id={id}/>}
{id>=19&&id<=30&&<SecurityVisual key={`security-${id}`} id={id}/>}
{id>=31&&id<=40&&<WebVisual key={id} id={id}/>}
{id>=41&&id<=50&&<InfraVisual key={id} id={id}/>}
{id>=51&&id<=60&&<DefenseVisual key={id} id={id}/>}
{id>=101&&id<=140&&<ProVisual key={id} id={id}/>}
<MoreVisuals key={`more-${id}`}>{![2,5,6,7].includes(id)&&<GenericVisual key={`generic-${id}`} id={id}/>}<VisualConcepts key={`concept-${id}`} id={id}/>{networkModels[id]&&<NetworkSequence key={`sequence-${id}`} model={networkModels[id]}/>}{id>=1&&id<=9&&<NetworkExtra key={`extra-${id}`} id={id}/>}{id===8&&<PortLab/>}{id===9&&<TransportLab/>}{id>=10&&id<=18&&<LinuxExtra id={id}/>}{id>=19&&id<=30&&<SecurityExtra id={id}/>}</MoreVisuals></View>}
