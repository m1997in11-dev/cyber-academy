export const proLabs = [
['Tool readiness','Termux → venv → Tools → Reports',['Python','Nmap','Curl','OpenSSL','Git','SQLite','Bandit','pip-audit','Flask','Requests','Scapy','Rich','SSH','Dig'], 'readiness', ['تجهيز البيئة','التحقق من الأدوات','حفظ النتائج']],
['Lab control','Dashboard → Control token → Local service',['9000','9001','9002','9003','9004','9005'],'services',['تشغيل خدمة محلية','فحص health','إيقاف الخدمة','مراجعة السجل']],
['Booking authorization','Customer → API → Authorization → Database',['Customer: own booking','Customer: other booking','Agent: unassigned booking','Admin: payment'],'choice',['اختبار ملكية الحجز','التحقق من السعر على الخادم','اختبار منع الدفع المكرر']],
['Identity security','Login → MFA → Session → Access',['Valid password','MFA verified','Session valid','Low risk'],'all',['مراجعة صلاحية الجلسة','اختبار رفض المصادقة','مراجعة سجل الدخول']],
['SIEM correlation','Events → Normalize → Correlate → Alert',['5 failures within 60s','Success after failures','Data export','Audit disabled'],'siem',['توليد أحداث اصطناعية','تحليل الارتباط الزمني','حفظ التقرير']],
['Scope validator','Authorization → Scope → Validation',['127.0.0.1:9000','127.0.0.1:22','192.0.2.50:9000','127.0.0.1:9006'],'scope',['إنشاء سياسة النطاق','اختبار هدف مسموح','اختبار هدف مرفوض','توثيق شروط الإيقاف']],
['HTTP header review','HTTP → Headers → Review',['Content-Security-Policy','X-Frame-Options','X-Content-Type-Options','Strict-Transport-Security','Cache-Control','Referrer-Policy'],'headers',['تحليل DNS','تحليل TLS','مراجعة الترويسات','حفظ تقرير JSON']],
['Network discovery','Client → TCP → Local service',['9000','9001','9002','9003','9004','9005'],'ports',['فحص المنافذ المحلية','مقارنة النتائج قبل وبعد التشغيل','حفظ XML','تحليل التقرير']],
['Protocol analyzer','Client → Request → Server → Response',['HTTP','HTTPS','SSH','FTP','DNS'],'protocol',['تحليل استجابة HTTP','مراجعة Service Banner','تصنيف الخدمات','حفظ التقرير']],
['Vulnerability workflow','Discover → Assess → Fix → Verify',['Missing authorization','Hardcoded secret','Weak hash','Version disclosure'],'findings',['فحص Bandit','مراجعة التبعيات','إنشاء سجل الثغرات','إعادة الاختبار']],
["Validation", "Scope → Evidence → Retest", ["Authorized", "Reproducible", "Evidence saved", "Retest passed"], "gate:CONFIRMED AND VERIFIED", ["توثيق النطاق", "حفظ الأدلة", "إعادة الاختبار"]],
["Authentication", "Password → KDF → MFA → Session", ["Salt", "Slow KDF", "MFA", "Rate limit"], "gate:CONTROLS ENABLED", ["مراجعة التجزئة", "اختبار الجلسة", "مراجعة الحدود"]],
["Privileges", "Identity → Role → Permission", ["Least privilege", "Role review", "Audit"], "gate:POLICY READY", ["مراجعة الأدوار", "توثيق الصلاحيات"]],
["Reporting", "Finding → Evidence → Fix → Retest", ["Evidence", "Impact", "Remediation", "Retest"], "gate:REPORT READY", ["كتابة تقرير", "مراجعة الأدلة"]],
["Ethical assessment", "Scope → Test → Report", ["Authorization", "Local target", "Evidence", "Retest"], "gate:ASSESSMENT READY", ["تحديد النطاق", "مراجعة النتائج"]],
["API security", "Client → API → Policy", ["Authentication", "Authorization", "Validation", "Rate limit"], "gate:CONTROLS ENABLED", ["مراجعة API", "اختبار الرفض"]],
["HTTP review", "Client → Proxy → Server", ["Local scope", "TLS review", "Redacted logs"], "gate:REVIEW READY", ["مراجعة الترويسات", "حجب الأسرار"]],
["Database", "Input → Parameters → Database", ["Bound parameters", "Read-only role", "Backup"], "gate:CONTROLS ENABLED", ["اختبار المعاملات", "فحص النسخة"]],
["XSS defense", "Input → Encoding → DOM", ["Output encoding", "textContent", "CSP"], "gate:CONTROLS ENABLED", ["مراجعة الترميز", "اختبار العرض"]],
["Session defense", "Login → Cookie → CSRF", ["HttpOnly", "Secure", "SameSite", "CSRF token"], "gate:CONTROLS ENABLED", ["مراجعة الكوكيز", "اختبار الإبطال"]],
["Access control", "Identity → Tenant → Ownership", ["Authenticated", "Tenant match", "Owner match"], "gate:ACCESS ALLOWED", ["اختبار الملكية", "اختبار العزل"]],
["File upload", "Upload → Validate → Private storage", ["Allowed type", "Size limit", "Private storage", "Owner check"], "gate:UPLOAD POLICY READY", ["فحص النوع", "مراجعة التخزين"]],
["Path policy", "Resource ID → Allowlist → File", ["Known ID", "Inside root", "Authorized"], "gate:DOCUMENT ALLOWED", ["مراجعة المسارات", "اختبار الرفض"]],
["Process policy", "Job → Allowlist → Worker", ["Known job", "No shell", "Timeout"], "gate:JOB POLICY READY", ["مراجعة قائمة المهام", "اختبار المهلة"]],
["Web capstone", "Identity → Booking → Payment", ["Owner check", "Server price", "Admin MFA", "Unique payment"], "gate:CONTROLS ENABLED", ["اختبار السعر", "اختبار الدفع المكرر"]],
["SOC triage", "Event → Alert → Analyst", ["Evidence", "Severity", "Owner", "Response plan"], "gate:TRIAGE READY", ["تصنيف التنبيه", "توثيق القرار"]],
["Log normalization", "JSONL → Validate → UTC", ["Valid JSON", "Timestamp", "Event type", "Redaction"], "gate:RECORD READY", ["تحليل سجل اصطناعي", "مراجعة الوقت"]],
["SIEM correlation", "Events → Window → Alert", ["Same account", "Five failures", "Within 60 seconds"], "gate:ALERT: REPEATED FAILURES", ["ربط الأحداث", "اختبار النافذة"]],
["Detection rule", "Rule → Test → Review", ["Positive case", "Negative case", "False positive review"], "gate:RULE REVIEWED", ["اختبار القاعدة", "حساب الدقة"]],
["Threat intelligence", "IOC → Match → Expiry", ["Indicator match", "Not expired", "Trusted source"], "gate:IOC MATCH FOR REVIEW", ["مراجعة المؤشر", "فحص الصلاحية"]],
["Threat hunting", "Hypothesis → Search → Evidence", ["Hypothesis", "Relevant logs", "Evidence", "Review"], "gate:HUNT REVIEW READY", ["صياغة فرضية", "مراجعة السجلات"]],
["File forensics", "Acquire → Hash → Verify", ["Read-only copy", "SHA-256 match", "Chain of custody"], "gate:INTEGRITY CHECK READY", ["حساب البصمة", "توثيق الدليل"]],
["Memory and network", "Capture → Timeline → Review", ["Authorized capture", "Process evidence", "Network evidence"], "gate:REVIEW READY", ["تحليل بيانات اصطناعية", "ربط الأحداث"]],
["Incident response", "Triage → Contain → Recover", ["Evidence saved", "Containment approved", "Recovery verified"], "gate:RECOVERY REVIEW READY", ["توثيق الحادث", "مراجعة الاستعادة"]],
["Blue team capstone", "Collect → Detect → Respond", ["Logs", "Detection", "Evidence", "Recovery"], "gate:EXERCISE READY", ["تحليل الحادث", "إعداد التقرير"]],
["MikroTik defense", "WAN → Firewall → LAN", ["Management isolated", "Default deny inbound", "Backup", "Guest isolation"], "gate:POLICY REVIEW READY", ["مراجعة العزل", "حفظ نسخة إعدادات"]],
["Server security", "Host → Container → Service", ["Non-root", "Patched image", "Limited ports", "Secrets protected"], "gate:CONTROLS ENABLED", ["مراجعة الصلاحيات", "فحص الصورة"]],
["DevSecOps", "Commit → Scan → Deploy", ["Secret scan", "Dependency scan", "Approval", "Rollback"], "gate:PIPELINE REVIEW READY", ["فحص التبعيات", "مراجعة النشر"]],
["Zero Trust", "Identity → Device → Policy", ["Verified identity", "Trusted device", "Least privilege", "Low risk"], "gate:ACCESS ALLOWED", ["رسم حدود الثقة", "مراجعة السياسة"]],
["Final capstone", "Scope → Assess → Defend → Report", ["Scope", "Tests", "Evidence", "Remediation", "Retest"], "gate:CAPSTONE REVIEW READY", ["إعداد التقرير", "مراجعة جميع النتائج"]]
];
export function result(mode,values,choice){
 const n=values.filter(Boolean).length;
 if(mode.startsWith("gate:")) return values.length>0 && values.every(Boolean) ? mode.slice(5) : `${n}/${values.length} — INCOMPLETE / DENIED`;
 switch(mode){
 case 'readiness':return `${n}/14 — ${n===14?'READY':'INCOMPLETE'}`;
 case 'services':return `${n}/6 SIMULATED ONLINE`;
 case 'choice':return ['200 — own booking','403 — denied','403 — denied','200 — simulated payment'][choice]||'Select scenario';
 case 'all':return n===4?'ACCESS ALLOWED':'ACCESS DENIED';
 case 'siem':return `Risk: ${Math.min(100,(values[0]?25:0)+(values[0]&&values[1]?35:0)+(values[2]?20:0)+(values[3]?40:0))}/100`;
 case 'scope':return ['ALLOWED','DENIED','DENIED','DENIED'][choice]||'Select target';
 case 'headers':return `${n}/6 headers present — not a security score`;
 case 'ports':return values.map((v,i)=>`${9000+i}/tcp ${v?'open':'closed'}`).join('\n');
 case 'protocol':return ['TCP/80 — HTTP 200 OK','TCP/443 — TLS negotiation','TCP/22 — SSH-2.0','TCP/21 — 331 Password required','UDP or TCP/53 — DNS answer'][choice]||'Select protocol';
 case 'findings':return `${n}/4 VERIFIED (simulation)`;
 default:return '';
 }
}
