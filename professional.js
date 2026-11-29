export const professional=[
  {
    "id": 101,
    "title": "P01 — تهيئة المختبر الاحترافي",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "البيئة الافتراضية تفصل مكتبات Python ولا تعزل الشبكة أو صلاحيات النظام."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. إنشاء مجلد مستقل للمختبر\n2. إنشاء بيئة Python معزولة للحزم\n3. التحقق من مسار المفسر قبل تثبيت الأدوات"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "mkdir ينشئ المجلد، وcd ينتقل إليه، وvenv ينشئ بيئة للحزم، وsource يفعّلها. توقع مساراً ينتهي بـ .venv/bin/python. إذا لم يتوفر Python ثبته أولاً في Termux.",
        "mkdir -p ~/cyberlab-pro\ncd ~/cyberlab-pro\npython -m venv .venv\nsource .venv/bin/activate\npython -c \"import sys; print(sys.executable)\""
      ],
      [
        "الشرح الموسع",
        "تهيئة بيئة محلية معزولة؛ لا تحتاج إلى Root. افصل الأدلة والسجلات والتقارير عن ملفات الخدمات."
      ],
      [
        "خريطة المفاهيم",
        "Termux → Python venv → Tools → Reports"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "mkdir -p ~/cyberlab-pro/{tools,targets,redteam,blueteam,network,web,api,forensics,siem,logs,reports,evidence,backups,config}\ncd ~/cyberlab-pro\numask 077\npkg install python git nano curl nmap openssl-tool openssh dnsutils sqlite jq tree coreutils file\npython -m venv .venv\nsource .venv/bin/activate\npip install flask requests scapy rich bandit pip-audit"
      ],
      [
        "التحقق والواجب",
        "تحقق من الأدوات باستخدام python --version و nmap --version. المنافذ المخططة 9000–9005."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "تحقق من الأدوات المطلوبة قبل بدء المختبر"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ الأوامر في Termux بعد تثبيت الأدوات اللازمة. لا تستخدم أنظمة خارج نطاقك.",
        "mkdir -p ~/cyberlab-pro\ncd ~/cyberlab-pro\npython --version\nnmap --version"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "ظهور إصدارات الأدوات دون أخطاء"
      ],
      [
        "عزل البيئة",
        "تحقق من المسارات والصلاحيات قبل تشغيل الخدمات. لا تستخدم Root."
      ],
      [
        "مخطط تدفق",
        "Termux → venv → أدوات → تقارير"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "python -m pip --version\npython -c \"import flask, requests, scapy, rich; print('Ready')\""
      ],
      [
        "فحص جاهزية المختبر",
        "احفظ الملف باسم p01_check.py ثم نفذ python p01_check.py. النتيجة 14/14 متوقعة فقط عند توفر جميع الأدوات.",
        "import shutil\nimport importlib.util\nimport json\n\nCOMMANDS = ['python','nmap','curl','openssl','ssh','dig','sqlite3','git','bandit','pip-audit']\nMODULES = ['flask','requests','scapy','rich']\n\ndef check():\n    return {**{x: bool(shutil.which(x)) for x in COMMANDS},\n            **{x: importlib.util.find_spec(x) is not None for x in MODULES}}\n\nif __name__ == '__main__':\n    results = check()\n    print(json.dumps(results, indent=2))\n    print(f'Ready: {sum(results.values())}/{len(results)}')\n"
      ],
      [
        "فهم بيئة Python بالتفصيل",
        "المفسر داخل .venv يستخدم مكتبات المشروع بدلا من المكتبات العامة؛ لا يمنع الوصول إلى ملفات الهاتف."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن مسار sys.executable قبل التفعيل وبعده؛ إذا لم يتغير المسار فتحقق من تفعيل البيئة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما فائدة venv؟",
        [
          "عزل المكتبات",
          "فتح منافذ عامة",
          "حذف الأدلة"
        ],
        0
      ],
      [
        "ما معيار نجاح التدريب؟",
        [
          "تجاهل الأخطاء",
          "ظهور إصدارات الأدوات دون أخطاء",
          "فحص أنظمة خارج النطاق"
        ],
        1
      ],
      [
        "أين ينفذ التدريب؟",
        [
          "أي خادم عام",
          "جهاز شخص آخر",
          "مختبر محلي مصرح به"
        ],
        2
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "توثيق النتائج والتحقق منها",
          "اعتبار كل تنبيه اختراقاً",
          "تجاهل حدود المختبر"
        ],
        0
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 102,
    "title": "P02 — لوحة التحكم بالمختبر",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "وجود PID لا يعني أن الخدمة جاهزة؛ قد تكون العملية موجودة لكنها لا تستجيب."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. طلب تشغيل خدمة محلية\n2. فحص حالة العملية واستجابة الخدمة\n3. عرض الحالة دون كشف رمز التحكم"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "curl يرسل طلب HTTP، و-i يعرض الترويسات، و--max-time يحد الانتظار بثلاث ثوان. شغّل لوحة المختبر الأصلية أولاً. رفض الاتصال يعني عدم وجود مستمع أو مشكلة في التشغيل؛ 200 لا يثبت جاهزية كل الخدمات.",
        "curl -i --max-time 3 http://127.0.0.1:9090/"
      ],
      [
        "الشرح الموسع",
        "لوحة محلية لإدارة ست خدمات على المنافذ 9000–9005. تحقق من PID واستجابة health، واقصر التحكم على loopback مع رمز تحكم وOrigin مطابق. استخدم subprocess بقائمة معاملات دون shell."
      ],
      [
        "خريطة المفاهيم",
        "Dashboard :9090 → Start/Stop → Health → Logs"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "cd ~/cyberlab-pro\nmkdir -p dashboard/templates targets logs\npython -m flask --version"
      ],
      [
        "التحقق والواجب",
        "اختبر التشغيل والإيقاف وسجل الأحداث؛ لا تعرض لوحة التحكم للإنترنت."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "افصل الأدلة والتقارير والملفات التجريبية"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ الأوامر في Termux بعد تثبيت الأدوات اللازمة. لا تستخدم أنظمة خارج نطاقك.",
        "cd ~/cyberlab-pro\nmkdir -p tools targets logs reports evidence backups\nls"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "ظهور المجلدات الستة"
      ],
      [
        "دورة التحكم",
        "تحقق من هوية العملية PID وليس مجرد استجابة المنفذ. استخدم رمز التحكم وOrigin مطابقاً."
      ],
      [
        "مخطط تدفق",
        "Dashboard → Start → Health → Stop"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "curl -i http://127.0.0.1:9000/health"
      ],
      [
        "خادم الخدمات المحلي",
        "احفظ الملف باسم p02_service.py. شغله باستخدام python p02_service.py --port 9000 بعد إيقاف أي خدمة تستخدم المنفذ. افحص curl http://127.0.0.1:9000/health. هذا نموذج للخدمة وليس لوحة التحكم الكاملة.",
        "import argparse\nimport os\nfrom flask import Flask, jsonify\n\nPORTS = tuple(range(9000, 9006))\n\ndef create_app(port):\n    if port not in PORTS:\n        raise ValueError('Outside training scope')\n    app = Flask(__name__)\n    @app.get('/')\n    def index():\n        return jsonify(service='Training service', port=port, environment='training')\n    @app.get('/health')\n    def health():\n        return jsonify(status='healthy', pid=os.getpid(), port=port)\n    return app\n\nif __name__ == '__main__':\n    parser = argparse.ArgumentParser()\n    parser.add_argument('--port', type=int, choices=PORTS, required=True)\n    port = parser.parse_args().port\n    create_app(port).run(host='127.0.0.1', port=port, debug=False, threaded=False)\n"
      ],
      [
        "إدارة الخدمات المحلية — P02",
        "احفظ الملف باسم p02_control.py بجانب p02_service.py. يستخدم منافذ 9000–9005 فقط ويتحقق من هوية العملية عبر PID. هذه واجهة طرفية تدريبية وليست لوحة الويب الكاملة.",
        "\"\"\"Local training service controller; no arbitrary commands or targets.\"\"\"\nimport atexit\nimport json\nimport subprocess\nimport sys\nfrom pathlib import Path\nfrom urllib.request import build_opener, ProxyHandler\n\nBASE = Path(__file__).resolve().parent\nPORTS = tuple(range(9000, 9006))\n\nclass Controller:\n    def __init__(self):\n        self.children = {}\n        self.opener = build_opener(ProxyHandler({}))\n\n    def check(self, port):\n        if type(port) is not int or port not in PORTS:\n            raise ValueError('Outside training scope')\n\n    def start(self, port):\n        self.check(port)\n        child = self.children.get(port)\n        if child is not None and child.poll() is None:\n            return\n        logs = BASE / 'logs'\n        logs.mkdir(exist_ok=True, mode=0o700)\n        with (logs / f'server-{port}.log').open('ab') as log:\n            self.children[port] = subprocess.Popen(\n                [sys.executable, str(BASE / 'p02_service.py'), '--port', str(port)],\n                cwd=BASE, stdout=log, stderr=subprocess.STDOUT, shell=False)\n\n    def status(self, port):\n        self.check(port)\n        child = self.children.get(port)\n        if child is None or child.poll() is not None:\n            return 'OFFLINE'\n        try:\n            with self.opener.open(f'http://127.0.0.1:{port}/health', timeout=1) as r:\n                data = json.loads(r.read(4096))\n            if data.get('pid') == child.pid and data.get('port') == port and data.get('status') == 'healthy':\n                return 'ONLINE'\n        except (OSError, ValueError, AttributeError):\n            pass\n        return 'STARTING'\n\n    def stop(self, port):\n        self.check(port)\n        child = self.children.get(port)\n        if child is not None and child.poll() is None:\n            child.terminate()\n            try:\n                child.wait(timeout=3)\n            except subprocess.TimeoutExpired:\n                child.kill()\n                child.wait()\n        self.children.pop(port, None)\n\n    def close(self):\n        for port in list(self.children):\n            self.stop(port)\n\nif __name__ == '__main__':\n    controller = Controller()\n    atexit.register(controller.close)\n    while True:\n        try:\n            command = input('start PORT / stop PORT / status / quit: ').split()\n            if command == ['quit']:\n                break\n            if command == ['status']:\n                for port in PORTS:\n                    print(port, controller.status(port))\n            elif len(command) == 2 and command[0] in ('start', 'stop'):\n                getattr(controller, command[0])(int(command[1]))\n            else:\n                print('Invalid command')\n        except (EOFError, KeyboardInterrupt):\n            break\n        except (ValueError, OSError) as exc:\n            print(exc)\n"
      ],
      [
        "تشغيل وحدة التحكم",
        "ثبت Flask في البيئة الافتراضية ثم شغل وحدة التحكم. اكتب start 9000 ثم status ثم stop 9000 ثم quit.",
        "pip install flask\npython p02_control.py"
      ],
      [
        "لوحة إدارة المختبر عبر المتصفح",
        "احفظ الملف باسم p02_dashboard.py بجوار p02_control.py وp02_service.py. شغل python p02_dashboard.py ثم افتح http://127.0.0.1:9090. تحتاج الخدمات إلى Flask. لا تعرض اللوحة خارج الهاتف.",
        "\"\"\"Local browser dashboard for the six training services.\"\"\"\nimport atexit\nimport json\nimport secrets\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom p02_control import Controller, PORTS\n\nHOST = '127.0.0.1:9090'\nORIGIN = 'http://' + HOST\nTOKEN = secrets.token_urlsafe(32)\ncontroller = Controller()\nNAMES = ['Travel Booking', 'API Security', 'Identity', 'Mini SIEM', 'Network Control', 'Forensics']\nHTML = '''<!doctype html><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Cyber Lab</title><style>body{background:#0b1220;color:white;font:16px sans-serif;padding:20px}article{background:#172437;padding:16px;margin:12px 0;border-radius:12px}button{padding:10px;margin:5px;background:#19b5c5;border:0;border-radius:6px}h1{color:#19b5c5}</style><h1>Cyber Lab Controller</h1><p>Local training only</p><main id=\"services\"></main><p id=\"error\"></p><script>const token=TOKEN_PLACEHOLDER; async function refresh(){try{const r=await fetch('/api/status');if(!r.ok)throw Error('Status failed');const data=await r.json();const main=document.getElementById('services');main.replaceChildren();for(const s of data){const a=document.createElement('article');const h=document.createElement('p');h.textContent=s.name+' | '+s.port+' | '+s.status;a.append(h);for(const action of ['start','stop']){const b=document.createElement('button');b.textContent=action.toUpperCase();b.onclick=async()=>{try{const r=await fetch('/api/'+action+'/'+s.port,{method:'POST',headers:{'X-Control-Token':token}});if(!r.ok)throw Error('Action failed');await refresh()}catch(e){document.getElementById('error').textContent=e.message}};a.append(b)}main.append(a)}document.getElementById('error').textContent=''}catch(e){document.getElementById('error').textContent=e.message}}refresh();setInterval(refresh,4000);</script>'''\n\ndef permitted(host, origin=None, token=None, write=False):\n    return host == HOST and (not write or (origin == ORIGIN and secrets.compare_digest(token or '', TOKEN)))\n\nclass Handler(BaseHTTPRequestHandler):\n    def reply(self, status, body, kind='application/json'):\n        if not isinstance(body, str):\n            body = json.dumps(body)\n        data = body.encode()\n        self.send_response(status)\n        self.send_header('Content-Type', kind + '; charset=utf-8')\n        self.send_header('Cache-Control', 'no-store')\n        self.send_header('X-Frame-Options', 'DENY')\n        self.send_header('X-Content-Type-Options', 'nosniff')\n        self.send_header('Content-Length', str(len(data)))\n        self.end_headers()\n        self.wfile.write(data)\n\n    def do_GET(self):\n        if not permitted(self.headers.get('Host')):\n            return self.reply(403, {'error':'denied'})\n        if self.path == '/':\n            return self.reply(200, HTML.replace('TOKEN_PLACEHOLDER', json.dumps(TOKEN)), 'text/html')\n        if self.path == '/api/status':\n            return self.reply(200, [{'name':n,'port':p,'status':controller.status(p)} for p,n in zip(PORTS,NAMES)])\n        self.reply(404, {'error':'not found'})\n\n    def do_POST(self):\n        if not permitted(self.headers.get('Host'), self.headers.get('Origin'), self.headers.get('X-Control-Token'), True):\n            return self.reply(403, {'error':'denied'})\n        parts = self.path.split('/')\n        if len(parts) != 4 or parts[1] != 'api' or parts[2] not in ('start','stop') or parts[3] not in map(str, PORTS):\n            return self.reply(404, {'error':'not found'})\n        try:\n            getattr(controller, parts[2])(int(parts[3]))\n        except OSError:\n            return self.reply(500, {'error':'service action failed'})\n        self.reply(200, {'status':'requested'})\n\nif __name__ == '__main__':\n    atexit.register(controller.close)\n    with HTTPServer(('127.0.0.1',9090), Handler) as server:\n        try:\n            server.serve_forever()\n        except KeyboardInterrupt:\n            pass\n"
      ],
      [
        "فهم جاهزية الخدمة بالتفصيل",
        "العملية قد تعمل بينما منفذها غير جاهز؛ افصل حالة العملية عن فحص HTTP."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "أوقف خدمة المختبر ثم شغلها وقارن حالة العملية واستجابة فحص الصحة؛ لا تعتبر PID وحده نجاحا.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "لماذا نتحقق من PID؟",
        [
          "لتغيير IP",
          "للتأكد أن الخدمة هي العملية التي بدأناها",
          "لتعطيل التدقيق"
        ],
        1
      ],
      [
        "ما معيار نجاح التدريب؟",
        [
          "تجاهل الأخطاء",
          "فحص أنظمة خارج النطاق",
          "ظهور المجلدات الستة"
        ],
        2
      ],
      [
        "أين ينفذ التدريب؟",
        [
          "مختبر محلي مصرح به",
          "أي خادم عام",
          "جهاز شخص آخر"
        ],
        0
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "اعتبار كل تنبيه اختراقاً",
          "توثيق النتائج والتحقق منها",
          "تجاهل حدود المختبر"
        ],
        1
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 103,
    "title": "P03 — مختبر منصة الحجوزات",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "لا تثق بسعر يرسله العميل. رحلة سعرها 25000 سنت وتذكرتان تعني 50000 سنت قبل أي رسوم معتمدة."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. اختيار رحلة تجريبية\n2. حساب السعر في الخادم\n3. حفظ الحجز وربطه بصاحبه"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "هذا اختبار حسابي مستقل، لا ينشئ حجزاً. الناتج 50000. استخدم اختبار المختبر الأصلي للتحقق من الملكية ومنع تكرار الدفع.",
        "python -c \"print(25000 * 2)\""
      ],
      [
        "الشرح الموسع",
        "جداول users وflights وbookings وpayments. كلمات المرور مجزأة، الجلسات مؤقتة، الأسعار تحسب في الخادم بالسنتات. تحقق من الملكية والدور، واستخدم معاملات SQLite لمنع الحجز أو الدفع المكرر."
      ],
      [
        "خريطة المفاهيم",
        "Customer → API :9000 → SQLite → Audit"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "cd ~/cyberlab-pro\nmkdir -p targets/travel/private\nchmod 700 targets/travel/private\npython -c \"import sqlite3; print(sqlite3.sqlite_version)\""
      ],
      [
        "التحقق والواجب",
        "اختبر رفض الضيف 401، رفض الدفع للعميل 403، منع التكرار 409. الدفع محاكاة فقط."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "أنشئ بيئة مستقلة للمكتبات"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ الأوامر في Termux بعد تثبيت الأدوات اللازمة. لا تستخدم أنظمة خارج نطاقك.",
        "cd ~/cyberlab-pro\npython -m venv .venv\nsource .venv/bin/activate\npython -m pip --version"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "مسار pip داخل البيئة"
      ],
      [
        "سلامة الحجز",
        "السعر يحسب من قاعدة البيانات؛ لا يقبل من العميل. افصل صلاحيات العميل والوكيل والمدير. استخدم معاملة ذرية لحجز المقاعد."
      ],
      [
        "مخطط تدفق",
        "Customer → API → SQLite → Audit"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "curl -i http://127.0.0.1:9000/api/flights"
      ],
      [
        "مختبر الحجوزات المحلي",
        "نموذج SQLite في الذاكرة، يستخدم معرفات حسابات وهمية وليس مصادقة حقيقية. السعر يحسب من قاعدة البيانات بالسنت، والدفع محاكاة فقط. لا توجد اتصالات خارجية.",
        "\"\"\"Local educational booking model; no real payments or network access.\"\"\"\nimport sqlite3\n\nclass BookingLab:\n    def __init__(self):\n        self.db = sqlite3.connect(':memory:')\n        self.db.row_factory = sqlite3.Row\n        self.db.execute('PRAGMA foreign_keys=ON')\n        self.db.executescript('''\n        CREATE TABLE users(id INTEGER PRIMARY KEY, role TEXT NOT NULL);\n        CREATE TABLE flights(id INTEGER PRIMARY KEY, price INTEGER CHECK(price>=0), seats INTEGER CHECK(seats>=0));\n        CREATE TABLE bookings(id INTEGER PRIMARY KEY, owner INTEGER REFERENCES users(id), agent INTEGER REFERENCES users(id), flight INTEGER REFERENCES flights(id), quantity INTEGER CHECK(quantity>0), total INTEGER, status TEXT DEFAULT 'pending');\n        CREATE TABLE payments(booking INTEGER PRIMARY KEY REFERENCES bookings(id), amount INTEGER);\n        INSERT INTO users VALUES(1,'customer'),(2,'customer'),(3,'agent'),(4,'admin');\n        INSERT INTO flights VALUES(1,25000,20),(2,32000,15),(3,28000,10),(4,35000,12);\n        ''')\n    def role(self, user):\n        row=self.db.execute('SELECT role FROM users WHERE id=?',(user,)).fetchone()\n        return row[0] if row else None\n    def book(self,user,flight,quantity):\n        if self.role(user)!='customer': raise PermissionError('Customer required')\n        if type(quantity) is not int or not 1<=quantity<=4: raise ValueError('Quantity')\n        with self.db:\n            self.db.execute('BEGIN IMMEDIATE')\n            row=self.db.execute('SELECT price,seats FROM flights WHERE id=?',(flight,)).fetchone()\n            if not row or row['seats']<quantity: raise ValueError('Unavailable')\n            cursor=self.db.execute('INSERT INTO bookings(owner,flight,quantity,total) VALUES(?,?,?,?)',(user,flight,quantity,row['price']*quantity))\n            self.db.execute('UPDATE flights SET seats=seats-? WHERE id=?',(quantity,flight))\n            return cursor.lastrowid\n    def bookings(self,user):\n        role=self.role(user)\n        if role=='admin': rows=self.db.execute('SELECT * FROM bookings')\n        elif role=='agent': rows=self.db.execute('SELECT * FROM bookings WHERE agent=?',(user,))\n        elif role=='customer': rows=self.db.execute('SELECT * FROM bookings WHERE owner=?',(user,))\n        else: raise PermissionError('Unknown user')\n        return [dict(r) for r in rows]\n    def pay(self,user,booking):\n        if self.role(user)!='admin': raise PermissionError('Admin required')\n        with self.db:\n            self.db.execute('BEGIN IMMEDIATE')\n            row=self.db.execute('SELECT total,status FROM bookings WHERE id=?',(booking,)).fetchone()\n            if not row or row['status']!='pending': raise ValueError('Not pending')\n            self.db.execute('INSERT INTO payments VALUES(?,?)',(booking,row['total']))\n            self.db.execute(\"UPDATE bookings SET status='paid' WHERE id=?\",(booking,))\n            return row['total']\n\nif __name__=='__main__':\n    lab=BookingLab()\n    booking=lab.book(1,1,2)\n    print(lab.bookings(1))\n    print('Simulated payment:',lab.pay(4,booking))\n"
      ],
      [
        "اختبارات صلاحيات الحجوزات",
        "احفظ الملفين في مجلد واحد ثم نفذ python test_p03.py. تتحقق الاختبارات من السعر والعزل والصلاحيات ومنع الدفع المكرر.",
        "import unittest\nfrom p03_booking import BookingLab\nclass Tests(unittest.TestCase):\n    def setUp(self): self.lab=BookingLab(); self.b=self.lab.book(1,1,2)\n    def tearDown(self): self.lab.db.close()\n    def test_price(self): self.assertEqual(self.lab.bookings(1)[0]['total'],50000)\n    def test_isolation(self): self.assertEqual(self.lab.bookings(2),[])\n    def test_agent(self): self.assertEqual(self.lab.bookings(3),[])\n    def test_admin(self): self.assertEqual(len(self.lab.bookings(4)),1)\n    def test_quantity(self):\n        with self.assertRaises(ValueError): self.lab.book(1,1,True)\n    def test_seats(self): self.assertEqual(self.lab.db.execute('SELECT seats FROM flights WHERE id=1').fetchone()[0],18)\n    def test_denied(self):\n        with self.assertRaises(PermissionError): self.lab.pay(1,self.b)\n    def test_payment(self): self.assertEqual(self.lab.pay(4,self.b),50000)\n    def test_duplicate(self):\n        self.lab.pay(4,self.b)\n        with self.assertRaises(ValueError): self.lab.pay(4,self.b)\n    def test_guest(self):\n        with self.assertRaises(PermissionError): self.lab.bookings(99)\nif __name__=='__main__': unittest.main()\n"
      ],
      [
        "واجهة API للحجوزات والمصادقة",
        "مختبر محلي مستقل باستخدام مكتبات Python القياسية. شغّل python p03_api.py بجوار p03_booking.py. الحسابات مؤقتة وتظهر في الطرفية. الجلسات تنتهي بعد 30 دقيقة، والدفع محاكاة فقط. البيانات في الذاكرة وتزول عند إعادة التشغيل.",
        "\"\"\"Local-only training API. Restart resets all bookings and accounts.\"\"\"\nimport hashlib\nimport hmac\nimport secrets\nimport time\nimport json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom p03_booking import BookingLab\n\nclass API:\n    def __init__(self):\n        self.lab = BookingLab()\n        self.credentials = {name: secrets.token_urlsafe(18) for name in ('customer_a','customer_b','agent_a','admin_a')}\n        self.users = {}\n        for uid, (name, password) in enumerate(self.credentials.items(), 1):\n            salt = secrets.token_bytes(16)\n            self.users[name] = (uid, salt, self.digest(password, salt))\n        self.sessions = {}\n        self.attempts = []\n    @staticmethod\n    def digest(password, salt):\n        return hashlib.scrypt(password.encode(), salt=salt, n=16384, r=8, p=1)\n    def handle(self, method, path, data, token=''):\n        now = time.monotonic()\n        self.sessions = {k:v for k,v in self.sessions.items() if v[1]>now}\n        if method == 'POST' and path == '/api/login':\n            self.attempts = [t for t in self.attempts if now-t<60]\n            if len(self.attempts)>=10: return 429, {'error':'Rate limit'}\n            self.attempts.append(now)\n            name, password = data.get('username'), data.get('password')\n            if not isinstance(name,str) or not isinstance(password,str) or len(name)>64 or len(password)>128: return 400, {'error':'Invalid input'}\n            uid,salt,digest = self.users.get(name,(None,b'0'*16,b'0'*64))\n            if not hmac.compare_digest(self.digest(password,salt),digest) or uid is None: return 401, {'error':'Invalid credentials'}\n            token=secrets.token_urlsafe(32)\n            self.sessions[token]=(uid,now+1800)\n            return 200, {'token':token,'role':self.lab.role(uid)}\n        if method=='GET' and path=='/health': return 200, {'status':'healthy'}\n        if method=='GET' and path=='/api/flights': return 200, [dict(r) for r in self.lab.db.execute('SELECT * FROM flights')]\n        if token not in self.sessions: return 401, {'error':'Authentication required'}\n        uid=self.sessions[token][0]\n        try:\n            if method=='POST' and path=='/api/logout':\n                del self.sessions[token]\n                return 200, {'status':'logged out'}\n            if method=='GET' and path=='/api/bookings': return 200,self.lab.bookings(uid)\n            if method=='POST' and path=='/api/bookings':\n                if set(data)!={'flight_id','quantity'} or type(data['flight_id']) is not int: return 400, {'error':'Invalid fields'}\n                return 201, {'id':self.lab.book(uid,data['flight_id'],data['quantity'])}\n            if method=='POST' and path.startswith('/api/payments/'):\n                return 200, {'amount':self.lab.pay(uid,int(path.rsplit('/',1)[1])),'simulated':True}\n        except PermissionError: return 403, {'error':'Forbidden'}\n        except ValueError: return 409, {'error':'Invalid operation'}\n        return 404, {'error':'Not found'}\n\ndef serve():\n    api=API()\n    class Handler(BaseHTTPRequestHandler):\n        def run_request(self):\n            try:\n                size=int(self.headers.get('Content-Length','0'))\n                if not 0<=size<=4096: raise ValueError()\n                data=json.loads(self.rfile.read(size)) if size else {}\n                if not isinstance(data,dict): raise ValueError()\n                auth=self.headers.get('Authorization','')\n                status,result=api.handle(self.command,self.path,data,auth[7:] if auth.startswith('Bearer ') else '')\n            except (ValueError,UnicodeError): status,result=400,{'error':'Invalid request'}\n            body=json.dumps(result).encode()\n            self.send_response(status)\n            for k,v in [('Content-Type','application/json'),('Cache-Control','no-store'),('X-Content-Type-Options','nosniff'),('Content-Length',str(len(body)))]: self.send_header(k,v)\n            self.end_headers(); self.wfile.write(body)\n        do_GET=do_POST=run_request\n    print('Temporary local training credentials:',api.credentials,flush=True)\n    HTTPServer(('127.0.0.1',9000),Handler).serve_forever()\nif __name__=='__main__': serve()\n"
      ],
      [
        "اختبار واجهة الحجوزات",
        "ضع الملف بجوار ملفات المختبر ثم نفذ python test_p03_api.py. الاختبار يستدعي منطق API مباشرة دون اتصال شبكي.",
        "import unittest\nfrom p03_api import API\nclass TestAPI(unittest.TestCase):\n    def test_flow(self):\n        a=API()\n        def call(m,p,d=None,t=''): return a.handle(m,p,d or {},t)\n        self.assertEqual(call('GET','/api/bookings')[0],401)\n        self.assertEqual(call('POST','/api/login',{'username':'customer_a','password':'wrong'})[0],401)\n        tokens={n:call('POST','/api/login',{'username':n,'password':p})[1]['token'] for n,p in a.credentials.items()}\n        c,b,g,admin=tokens.values()\n        self.assertEqual(call('POST','/api/bookings',{'flight_id':1,'quantity':1,'price':1},c)[0],400)\n        status,booking=call('POST','/api/bookings',{'flight_id':1,'quantity':2},c)\n        self.assertEqual(status,201)\n        self.assertEqual(call('GET','/api/bookings',t=c)[1][0]['total'],50000)\n        self.assertEqual(call('GET','/api/bookings',t=b)[1],[])\n        self.assertEqual(call('GET','/api/bookings',t=g)[1],[])\n        path='/api/payments/'+str(booking['id'])\n        self.assertEqual(call('POST',path,t=c)[0],403)\n        self.assertEqual(call('POST',path,t=admin)[1]['amount'],50000)\n        self.assertEqual(call('POST',path,t=admin)[0],409)\n        self.assertEqual(call('POST','/api/logout',t=c)[0],200)\n        self.assertEqual(call('GET','/api/bookings',t=c)[0],401)\nif __name__=='__main__': unittest.main()\n"
      ],
      [
        "فهم حساب السعر بالتفصيل",
        "الخادم يقرأ سعر الرحلة من قاعدة البيانات ويضربه في العدد؛ السنتات الصحيحة تمنع أخطاء الكسور العشرية."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن حجز تذكرة واحدة وتذكرتين من بيانات المختبر؛ يجب أن يتضاعف السعر الأساسي دون قبول سعر من العميل.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "من يحدد سعر الحجز؟",
        [
          "العميل",
          "المتصفح",
          "الخادم"
        ],
        2
      ],
      [
        "ما معيار نجاح التدريب؟",
        [
          "مسار pip داخل البيئة",
          "تجاهل الأخطاء",
          "فحص أنظمة خارج النطاق"
        ],
        0
      ],
      [
        "أين ينفذ التدريب؟",
        [
          "أي خادم عام",
          "مختبر محلي مصرح به",
          "جهاز شخص آخر"
        ],
        1
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "اعتبار كل تنبيه اختراقاً",
          "تجاهل حدود المختبر",
          "توثيق النتائج والتحقق منها"
        ],
        2
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 104,
    "title": "P04 — مختبر الهوية والمصادقة",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "المصادقة تثبت الهوية، والتفويض يحدد ما يسمح لهذه الهوية بفعله. نجاح OTP لا يجعل العميل مديراً."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. التحقق من الهوية\n2. التحقق الإضافي عند الحاجة\n3. فحص صلاحية العملية المطلوبة"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "المتغير role يمثل دوراً تدريبياً، و== يقارن القيم. الناتج False. هذا ليس نظام مصادقة حقيقياً؛ يجب التحقق من الدور في الخادم.",
        "python -c \"role='customer'; print(role == 'admin')\""
      ],
      [
        "الشرح الموسع",
        "محاكاة OTP وMFA والجلسات وتقييم المخاطر. استخدم رموزاً مؤقتة ولا تسجلها في السجلات. افصل المصادقة عن التفويض. هذا القسم مستعاد من ملخص سابق وليس النص الأصلي الكامل."
      ],
      [
        "خريطة المفاهيم",
        "Identity :9002 → OTP → Session → Authorization"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "cd ~/cyberlab-pro\nmkdir -p targets/identity/private\nchmod 700 targets/identity/private\npython -c \"import secrets; print(len(secrets.token_urlsafe(32)))\""
      ],
      [
        "التحقق والواجب",
        "اختبر انتهاء الرمز وإلغاء الجلسة ورفض الصلاحيات غير الممنوحة."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "شغّل خادماً على loopback فقط"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ الأوامر في Termux بعد تثبيت الأدوات اللازمة. لا تستخدم أنظمة خارج نطاقك.",
        "mkdir -p ~/cyberlab-pro/targets/demo\ncd ~/cyberlab-pro/targets/demo\nprintf \"Training only\" > index.html\npython -m http.server 9000 --bind 127.0.0.1"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "افتح جلسة ثانية ونفذ curl http://127.0.0.1:9000 ثم أوقف الخادم Ctrl+C"
      ],
      [
        "المصادقة والجلسات",
        "رمز التحقق قصير العمر ويستخدم مرة واحدة. إلغاء الجلسة يمنع استخدامها لاحقاً. محاكاة فقط دون إرسال واتساب حقيقي."
      ],
      [
        "مخطط تدفق",
        "Identity → MFA → Session → Authorization"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "curl -i http://127.0.0.1:9002/health"
      ],
      [
        "فهم الهوية بالتفصيل",
        "رمز التحقق مؤقت، والجلسة لها مدة مستقلة؛ الدور يحدد العمليات المسموحة بعد الدخول."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اختبر انتهاء الرمز وطلب عميل لوظيفة إدارية؛ يجب رفض الحالتين حتى لو كانت بيانات أخرى صحيحة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما وظيفة MFA؟",
        [
          "إضافة عامل تحقق مستقل",
          "إلغاء الصلاحيات",
          "تغيير المنفذ"
        ],
        0
      ],
      [
        "ما معيار نجاح التدريب؟",
        [
          "تجاهل الأخطاء",
          "افتح جلسة ثانية ونفذ curl http://127.0.0.1:9000 ثم أوقف الخادم Ctrl+C",
          "فحص أنظمة خارج النطاق"
        ],
        1
      ],
      [
        "أين ينفذ التدريب؟",
        [
          "أي خادم عام",
          "جهاز شخص آخر",
          "مختبر محلي مصرح به"
        ],
        2
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "توثيق النتائج والتحقق منها",
          "اعتبار كل تنبيه اختراقاً",
          "تجاهل حدود المختبر"
        ],
        0
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 105,
    "title": "P05 — هندسة المراقبة الأمنية",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "خمس محاولات فاشلة ثم نجاح خلال دقيقة قد تكون خطأ مستخدم أو نشاطاً مشبوهاً. لا تعتبر التنبيه دليلاً قاطعاً."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. قراءة أحداث فشل اصطناعية\n2. تجميع الأحداث حسب الحساب والمصدر والوقت\n3. إصدار تنبيه ومراجعة السياق"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "القائمة تحتوي أحداثاً اصطناعية، وcount تعد حالات الفشل. الناتج 5. لا يطبق المثال نافذة زمنية؛ استخدم محرك الربط الأصلي لاختبار الوقت والمصدر.",
        "python -c \"events=['FAIL']*5+['OK']; print(events.count('FAIL'))\""
      ],
      [
        "الشرح الموسع",
        "اربط محاولات الدخول حسب المستخدم وعنوان IP ضمن 60 ثانية. خمس محاولات فاشلة ثم نجاح تستدعي التحقيق؛ تعطيل التدقيق تنبيه حرج. التنبيه ليس إثبات اختراق."
      ],
      [
        "خريطة المفاهيم",
        "Collection → Normalization → Correlation → Detection → Response"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "from collections import defaultdict\nfrom datetime import datetime\n\ndef analyze(events):\n    failures = defaultdict(list)\n    alerts = []\n    for e in sorted(events, key=lambda e: datetime.fromisoformat(e['time'])):\n        key = (e['user'], e['ip'])\n        now = datetime.fromisoformat(e['time'])\n        failures[key] = [t for t in failures[key] if (now-t).total_seconds() <= 60]\n        if e['event'] == 'LOGIN_FAILED':\n            failures[key].append(now)\n            if len(failures[key]) == 5:\n                alerts.append('LOGIN_FAILURES')\n        elif e['event'] == 'LOGIN_SUCCESS':\n            if len(failures[key]) >= 5:\n                alerts.append('SUCCESS_AFTER_FAILURES')\n            failures[key].clear()\n        elif e['event'] == 'AUDIT_DISABLED':\n            alerts.append('AUDIT_TAMPERING')\n    return alerts"
      ],
      [
        "التحقق والواجب",
        "احفظ أحداثاً اصطناعية في JSONL وتحقق من ثلاثة تنبيهات عند خمس محاولات ثم نجاح وتعطيل التدقيق."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "حدد الأصول المصرح بها قبل الفحص"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ الأوامر في Termux بعد تثبيت الأدوات اللازمة. لا تستخدم أنظمة خارج نطاقك.",
        "cd ~/cyberlab-pro\nprintf \"Scope: 127.0.0.1 only\\n\" > reports/scope.txt\ncat reports/scope.txt"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "تقرير يحدد النطاق المحلي فقط"
      ],
      [
        "الارتباط الزمني",
        "خمس محاولات فاشلة خلال 60 ثانية ثم نجاح تستدعي التحقيق. تعطيل التدقيق تنبيه حرج. التنبيه ليس دليلاً قاطعاً."
      ],
      [
        "مخطط تدفق",
        "Collect → Normalize → Correlate → Alert"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "python targets/siem/generate_events.py\npython targets/siem/correlation.py"
      ],
      [
        "مختبر الارتباط الزمني الكامل — P05",
        "احفظ الكود باسم p05_correlation.py ثم شغله باستخدام Python. يجمع المثال أحداثاً اصطناعية فقط ويربطها بالحساب وعنوان IP خلال 60 ثانية. النتيجة المتوقعة ثلاثة تنبيهات من سبعة أحداث. هذه نسخة تعليمية مستقلة معدلة من المختبر السابق.",
        "from collections import defaultdict\nfrom datetime import datetime, timedelta, timezone\nimport json\nfrom pathlib import Path\n\ndef analyze(events):\n    failures = defaultdict(list)\n    alerts = []\n    def timestamp(e):\n        return datetime.fromisoformat(e['time'].replace('Z', '+00:00'))\n    for e in sorted(events, key=timestamp):\n        now = timestamp(e)\n        key = (e['user'], e['ip'])\n        failures[key] = [t for t in failures[key] if (now-t).total_seconds() <= 60]\n        if e['event'] == 'LOGIN_FAILED':\n            failures[key].append(now)\n            if len(failures[key]) == 5:\n                alerts.append('LOGIN_FAILURES')\n        elif e['event'] == 'LOGIN_SUCCESS':\n            if len(failures[key]) >= 5:\n                alerts.append('SUCCESS_AFTER_FAILURES')\n            failures[key].clear()\n        elif e['event'] == 'AUDIT_DISABLED':\n            alerts.append('AUDIT_TAMPERING')\n    return alerts\n\nif __name__ == '__main__':\n    start = datetime.now(timezone.utc)\n    events = [dict(time=(start+timedelta(seconds=i*5)).isoformat(), user='admin_lab', ip='192.0.2.50', event=e) for i,e in enumerate(['LOGIN_FAILED']*5+['LOGIN_SUCCESS','AUDIT_DISABLED'])]\n    alerts = analyze(events)\n    assert len(alerts) == 3\n    report = dict(events=len(events), alerts=alerts)\n    out = Path.home() / 'cyberlab-pro/reports/p05-correlation.json'\n    out.parent.mkdir(parents=True, exist_ok=True)\n    out.write_text(json.dumps(report, indent=2))\n    print(json.dumps(report, indent=2))\n"
      ],
      [
        "التحقق من الارتباط الزمني",
        "غيّر الفاصل بين المحاولات إلى 20 ثانية ولاحظ أن خمس محاولات لن تقع ضمن نافذة 60 ثانية. احذف assert الخاص بالسيناريو الأول عند تجربة سيناريو مختلف. لا تخلط السجلات الاصطناعية بسجلات الخدمات الفعلية."
      ],
      [
        "فهم ارتباط الأحداث بالتفصيل",
        "اجمع الأحداث حسب الهوية والمصدر والوقت، لا حسب عدد الأخطاء الإجمالي فقط."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن خمس حالات فشل لنفس الهوية بخمس حالات موزعة؛ راجع سبب التنبيه ولا تصنفه اختراقا مؤكدا.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما معنى الارتباط الزمني؟",
        [
          "حذف السجلات",
          "ربط الأحداث ضمن نافذة زمنية",
          "تشفير الشبكة"
        ],
        1
      ],
      [
        "ما معيار نجاح التدريب؟",
        [
          "تجاهل الأخطاء",
          "فحص أنظمة خارج النطاق",
          "تقرير يحدد النطاق المحلي فقط"
        ],
        2
      ],
      [
        "أين ينفذ التدريب؟",
        [
          "مختبر محلي مصرح به",
          "أي خادم عام",
          "جهاز شخص آخر"
        ],
        0
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "اعتبار كل تنبيه اختراقاً",
          "توثيق النتائج والتحقق منها",
          "تجاهل حدود المختبر"
        ],
        1
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 106,
    "title": "P06 — التخطيط وتحديد النطاق",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "النطاق هو اتفاق يحدد الأجهزة والعمليات المسموح بها. امتلاك حساب في خدمة لا يعني امتلاك حق اختبار خادمها."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. حدد المختبر المحلي\n2. حدد العمليات المسموحة\n3. ارفض أي هدف خارج الاتفاق"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "اكتب قائمة أهداف محلية وحدد سبب السماح لكل هدف. احفظ المثال في ملف Python محلي وشغله باستخدام python. تظهر allowed للعنوان المحلي فقط. هذا نموذج قرار وليس حاجزا شبكيا.",
        "targets = [\"127.0.0.1\", \"192.0.2.10\"]\nfor host in targets:\n    print(host, \"allowed\" if host == \"127.0.0.1\" else \"out of scope\")"
      ],
      [
        "الشرح الموسع",
        "اختبار Black Box أو Gray Box أو White Box. النطاق المحلي 127.0.0.1 والمنافذ 9000–9005. يمنع اختبار الإنتاج والبيانات الحقيقية والاختبارات التخريبية. المخاطر = الاحتمالية × التأثير في النموذج التدريبي."
      ],
      [
        "خريطة المفاهيم",
        "Authorization → Scope → Assessment → Report → Retest"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "import json\nfrom pathlib import Path\np = Path.home() / 'cyberlab-pro/config/scope.json'\np.parent.mkdir(parents=True, exist_ok=True)\np.write_text(json.dumps({'allowed_hosts':['127.0.0.1'],'allowed_ports':list(range(9000,9006)),'production_testing':False,'destructive_testing':False,'real_customer_data':False},indent=2))"
      ],
      [
        "التحقق والواجب",
        "اختبر قبول 9000 ورفض 22 و9999 وعنوان خارجي. السياسة لا تمنع أدوات النظام الأخرى من الاتصال."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "حدد الخدمة والمنفذ والمالك قبل الاختبار"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ في مختبرك المحلي فقط. الأوامر تفترض توفر الأدوات من P01.",
        "python -c \"import json; print(json.dumps(dict(host='127.0.0.1',port=9000,owner='lab')))\""
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "سجل أصل محلي واحد"
      ],
      [
        "ملحق من الإصدار السابق — المهمة",
        "سجل النتيجة الفعلية وقارنها بالمتوقع، ووثق أي اختلاف دون ادعاء نجاح غير مثبت."
      ],
      [
        "حدود الاختبار",
        "الهدف المحلي والمنافذ المصرح بها فقط. أداة التحقق ليست جدار حماية. أوقف الاختبار عند تأثير غير متوقع."
      ],
      [
        "مخطط تدفق",
        "Authorization → Scope → Validation → Report"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "python tools/scope_check.py 127.0.0.1 9000\npython tools/scope_check.py 127.0.0.1 22"
      ],
      [
        "سياسة النطاق — config/scope.json",
        "احفظ الملف داخل ~/cyberlab-pro/config. يشمل المنفذ 9006 المضاف في P09.",
        "{\n  \"project\": \"Cyber Lab Pro\",\n  \"environment\": \"local_training\",\n  \"allowed_hosts\": [\n    \"127.0.0.1\"\n  ],\n  \"allowed_ports\": [\n    9000,\n    9001,\n    9002,\n    9003,\n    9004,\n    9005,\n    9006\n  ],\n  \"production_testing\": false,\n  \"destructive_testing\": false,\n  \"real_customer_data\": false\n}"
      ],
      [
        "أداة التحقق — tools/scope_check.py",
        "احفظ داخل مجلد tools. الأداة تتحقق من السياسة فقط ولا تفرض قيوداً على أدوات النظام الأخرى.",
        "import json\nimport argparse\nfrom pathlib import Path\n\nBASE = Path(__file__).resolve().parent.parent\npolicy = json.loads((BASE / 'config/scope.json').read_text())\n\ndef allowed(host, port):\n    return host in policy['allowed_hosts'] and port in policy['allowed_ports']\n\nif __name__ == '__main__':\n    parser = argparse.ArgumentParser()\n    parser.add_argument('host')\n    parser.add_argument('port', type=int)\n    args = parser.parse_args()\n    if allowed(args.host, args.port):\n        print('ALLOWED: Training scope')\n    else:\n        print('DENIED: Outside training scope')\n        raise SystemExit(1)\n"
      ],
      [
        "اختبارات النطاق",
        "نفذ من مجلد cyberlab-pro. الأول يسمح والثاني يرفض.",
        "python tools/scope_check.py 127.0.0.1 9000\npython tools/scope_check.py 127.0.0.1 22"
      ],
      [
        "فهم النطاق بالتفصيل",
        "وثيقة النطاق تحدد الأصول والفترة والعمليات المسموحة وشروط الإيقاف."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "راجع قائمة المختبر المحلية وحدد ما يقع خارجها؛ توقف عند أي وجهة غير مصرح بها.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما أول خطوة؟",
        [
          "فحص أي هدف",
          "حذف السجلات",
          "التصريح وتحديد النطاق"
        ],
        2
      ],
      [
        "هل أداة التحقق من النطاق تمنع اتصال أدوات النظام الأخرى؟",
        [
          "لا، تتحقق من السياسة فقط",
          "نعم، تعمل كجدار حماية",
          "نعم، تحذف الاتصالات"
        ],
        0
      ],
      [
        "ما الإجراء عند اختلاف النتيجة؟",
        [
          "اختلاق نتيجة",
          "توثيق الاختلاف والتحقق",
          "تجاهل المشكلة"
        ],
        1
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "اعتبار كل تنبيه اختراقاً",
          "تجاهل حدود المختبر",
          "توثيق النتائج والتحقق منها"
        ],
        2
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 107,
    "title": "P07 — الاستطلاع الاحترافي وجمع المعلومات",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "الاستطلاع يبني قائمة أصول مع مصدر كل معلومة وتاريخها. لا تعتبر اسم نطاق أو عنوان CDN دليلا على ملكية خادم."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. اقرأ سجل أصل تجريبي\n2. حدد مصدر المعلومة\n3. ميز المعلومة المؤكدة عن الافتراض"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "صنف سجلات DNS اصطناعية دون إرسال طلبات خارجية. احفظ المثال في ملف Python محلي وشغله باستخدام python. A عنوان IPv4 وMX يحدد خادم البريد. البيانات اصطناعية وليست اكتشافا حقيقيا.",
        "records = [(\"A\", \"192.0.2.10\"), (\"MX\", \"mail.example.test\")]\nfor kind, value in records:\n    print(kind, value)"
      ],
      [
        "الشرح الموسع",
        "الاستطلاع السلبي من المصادر العامة والنشط باتصال مباشر مصرح به. سجلات A وAAAA وCNAME وMX وTXT وNS وCAA. شهادة TLS تتضمن Subject وIssuer وSAN والصلاحية. عنوان CDN ليس بالضرورة عنوان الخادم الأصلي."
      ],
      [
        "خريطة المفاهيم",
        "Domain → DNS → CDN/WAF → Web → API → Database"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "dig example.com A +short\ndig example.com AAAA +short\ndig example.com MX +short\ndig example.com NS +short\ndig example.com TXT +short\ncurl -I https://example.com\ncurl -i http://127.0.0.1:9000/\nopenssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates"
      ],
      [
        "التحقق والواجب",
        "راجع CSP وX-Frame-Options وnosniff وCache-Control وHSTS. غياب ترويسة لا يثبت ثغرة. احفظ تقرير JSON للخدمات المحلية فقط."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "قارن حالة منفذ الخادم المحلي قبل تشغيله وبعده"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ في مختبرك المحلي فقط. الأوامر تفترض توفر الأدوات من P01.",
        "nmap -sT -p 9000 127.0.0.1"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "open عند تشغيل خادم P04، وإلا closed عادة"
      ],
      [
        "ملحق من الإصدار السابق — المهمة",
        "سجل النتيجة الفعلية وقارنها بالمتوقع، ووثق أي اختلاف دون ادعاء نجاح غير مثبت."
      ],
      [
        "تحليل الاستجابات",
        "الاستطلاع السلبي لا يتصل مباشرة بالهدف. سجل MX للبريد وAAAA لعنوان IPv6. غياب ترويسة لا يثبت وجود ثغرة."
      ],
      [
        "مخطط تدفق",
        "DNS → TLS → HTTP → Report"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "dig example.com A +short\ndig example.com MX +short\ncurl -i http://127.0.0.1:9000/"
      ],
      [
        "تحليل ترويسات الخدمات المحلية",
        "يفحص المنافذ المحلية المسموح بها فقط. يحتاج requests وملف سياسة P06. يحفظ التقرير في reports.\nFile: lab-examples/p07_recon.py",
        "import json\nfrom pathlib import Path\nimport requests\nfrom tools.scope_check import allowed\n\nHOST = '127.0.0.1'\nHEADERS = ['Content-Security-Policy', 'X-Frame-Options', 'X-Content-Type-Options', 'Cache-Control', 'Referrer-Policy']\n\ndef collect(session, port, path='/'):\n    if not allowed(HOST, port):\n        return {'port': port, 'status': 'denied'}\n    try:\n        with session.get(f'http://{HOST}:{port}{path}', timeout=3, allow_redirects=False, stream=True) as r:\n            return {'port': port, 'path': path, 'status': r.status_code, 'server': r.headers.get('Server'), 'headers': {h: r.headers.get(h) for h in HEADERS}}\n    except requests.RequestException:\n        return {'port': port, 'path': path, 'status': 'unreachable'}\n\nif __name__ == '__main__':\n    with requests.Session() as session:\n        session.trust_env = False\n        results = [collect(session, p) for p in range(9000, 9006)]\n    out = Path(__file__).parent / 'reports'\n    out.mkdir(exist_ok=True)\n    (out / 'p07-recon.json').write_text(json.dumps(results, indent=2))\n    print(json.dumps(results, indent=2))\n"
      ],
      [
        "فهم جرد الأصول بالتفصيل",
        "المعلومة المرصودة تختلف عن الاستنتاج؛ سجل مصدرها وتاريخها ودرجة الثقة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "أنشئ جدول أصول المختبر من إعداداته وقارن الأسماء بالعناوين؛ ضع علامة غير مؤكد عند غياب الدليل.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما وظيفة MX؟",
        [
          "تحديد خادم البريد",
          "تحديد MAC",
          "تشفير الملفات"
        ],
        0
      ],
      [
        "هل المنفذ المفتوح ثغرة بالضرورة؟",
        [
          "نعم",
          "لا",
          "دائما"
        ],
        1
      ],
      [
        "ما الإجراء عند اختلاف النتيجة؟",
        [
          "اختلاق نتيجة",
          "تجاهل المشكلة",
          "توثيق الاختلاف والتحقق"
        ],
        2
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "توثيق النتائج والتحقق منها",
          "اعتبار كل تنبيه اختراقاً",
          "تجاهل حدود المختبر"
        ],
        0
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 108,
    "title": "P08 — اكتشاف الشبكات والخدمات",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "المنفذ المفتوح يدل على وجود خدمة تستقبل الاتصال، وليس بالضرورة ثغرة. حالة filtered لا تثبت أن الخدمة مغلقة."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. اقرأ نتيجة فحص تجريبية\n2. ميز open وclosed وfiltered\n3. سجل ما يحتاج إلى تحقق"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "حلل نتائج محلية افتراضية بدلا من فحص أجهزة الآخرين. احفظ المثال في ملف Python محلي وشغله باستخدام python. تظهر ثلاث حالات مختلفة. لا تستنتج إصدار الخدمة من رقم المنفذ.",
        "states = {8080: \"open\", 8081: \"closed\", 8082: \"filtered\"}\nfor port, state in states.items():\n    print(port, state)"
      ],
      [
        "الشرح الموسع",
        "Open خدمة تقبل الاتصال؛ Closed رفض الاتصال؛ Filtered لا يمكن تحديد الحالة بسبب التصفية أو غياب الاستجابة. TCP Connect مناسب لـTermux دون Root. المنفذ المفتوح ليس ثغرة بحد ذاته."
      ],
      [
        "خريطة المفاهيم",
        "SYN → SYN-ACK → ACK → Connection"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "cd ~/cyberlab-pro\nmkdir -p reports\nnmap -sT -p 9000-9005 -oN reports/p08-network.txt 127.0.0.1\nnmap -sT -p 9000-9005 -oX reports/p08-network.xml 127.0.0.1\nnmap -sT -sV -p 9000,9002 127.0.0.1"
      ],
      [
        "التحقق والواجب",
        "قارن قبل تشغيل الخدمة وبعدها. قلل سطح الهجوم بعزل قواعد البيانات وواجهات الإدارة."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "شغل خادم P04 في جلسة منفصلة ثم افحص الترويسات"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ في مختبرك المحلي فقط. الأوامر تفترض توفر الأدوات من P01.",
        "curl -i http://127.0.0.1:9000/"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "HTTP 200 عند توفر الخادم"
      ],
      [
        "ملحق من الإصدار السابق — المهمة",
        "سجل النتيجة الفعلية وقارنها بالمتوقع، ووثق أي اختلاف دون ادعاء نجاح غير مثبت."
      ],
      [
        "حالات المنافذ",
        "Open خدمة تقبل الاتصال؛ Closed رفض الاتصال؛ Filtered حالة غير محسومة بسبب التصفية. انتهاء المهلة وحده لا يثبت وجود جدار حماية."
      ],
      [
        "مخطط تدفق",
        "TCP SYN → SYN-ACK → ACK"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "nmap -sT -p 9000-9005 -oX reports/p08-network.xml 127.0.0.1"
      ],
      [
        "ماسح المنافذ المحلي",
        "يميز بين المنفذ المفتوح والمغلق وعدم الاستجابة. لا يختبر أي عنوان خارجي.\nFile: lab-examples/p08_scanner.py",
        "import socket\nimport json\nfrom pathlib import Path\nfrom tools.scope_check import allowed\n\nHOST = '127.0.0.1'\n\ndef scan(port):\n    if not allowed(HOST, port):\n        return 'denied'\n    try:\n        with socket.create_connection((HOST, port), timeout=2):\n            return 'open'\n    except ConnectionRefusedError:\n        return 'closed'\n    except TimeoutError:\n        return 'no_response'\n    except OSError:\n        return 'unknown'\n\nif __name__ == '__main__':\n    results = [{'port': p, 'state': scan(p)} for p in range(9000, 9006)]\n    out = Path(__file__).parent / 'reports'\n    out.mkdir(exist_ok=True)\n    (out / 'p08-python.json').write_text(json.dumps(results, indent=2))\n    print(json.dumps(results, indent=2))\n"
      ],
      [
        "فهم حالات المنافذ بالتفصيل",
        "open يعني استجابة خدمة، وclosed يعني عدم وجود مستمع عادة، وfiltered يعني عدم حسم الحالة بسبب التصفية."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن نتيجة فحص الخدمة المحلية قبل تشغيلها وبعده؛ راجع عنوان الربط إذا لم تظهر.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما معنى Open؟",
        [
          "اختراق مؤكد",
          "خدمة تقبل الاتصال",
          "انقطاع الإنترنت"
        ],
        1
      ],
      [
        "ماذا يعني 200؟",
        [
          "رفض",
          "تشفير البيانات",
          "نجاح الطلب"
        ],
        2
      ],
      [
        "ما الإجراء عند اختلاف النتيجة؟",
        [
          "توثيق الاختلاف والتحقق",
          "اختلاق نتيجة",
          "تجاهل المشكلة"
        ],
        0
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "اعتبار كل تنبيه اختراقاً",
          "توثيق النتائج والتحقق منها",
          "تجاهل حدود المختبر"
        ],
        1
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 109,
    "title": "P09 — تحليل الخدمات والبروتوكولات",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "تحليل الخدمة يعني فهم البروتوكول والاستجابة. ترويسة Server قد تكون ناقصة أو مضللة، فلا تعتمد عليها وحدها."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. اقرأ الاستجابة\n2. افصل الحالة عن الترويسات\n3. سجل حدود الدليل"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "حلل استجابة HTTP اصطناعية. احفظ المثال في ملف Python محلي وشغله باستخدام python. تظهر حالة 200 وترويسة Server. لا تثبت الترويسة إصدار البرنامج الحقيقي.",
        "response = \"HTTP/1.1 200 OK\\r\\nServer: demo\\r\\n\\r\\nHello\"\nprint(response.splitlines()[0])\nprint(response.splitlines()[1])"
      ],
      [
        "الشرح الموسع",
        "HTTP 80، HTTPS 443، SSH 22، FTP 21، DNS 53، SMB 445، MySQL 3306، PostgreSQL 5432، Redis 6379، WinBox 8291. قد تعمل الخدمات على منافذ مختلفة. Banner معلومة غير قاطعة."
      ],
      [
        "خريطة المفاهيم",
        "Recon → Scan → Enumeration → Assessment"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "from http.server import BaseHTTPRequestHandler, HTTPServer\nimport json\nclass Handler(BaseHTTPRequestHandler):\n    server_version = 'TrainingServer/1.0'\n    sys_version = ''\n    def do_GET(self):\n        routes = {'/':{'service':'Enumeration Lab'},'/health':{'status':'healthy'},'/api/version':{'version':'1.0.0'}}\n        body = json.dumps(routes.get(self.path,{'error':'Not found'})).encode()\n        self.send_response(200 if self.path in routes else 404)\n        self.send_header('Content-Type','application/json')\n        self.send_header('Cache-Control','no-store')\n        self.send_header('X-Content-Type-Options','nosniff')\n        self.send_header('Content-Length',str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\nHTTPServer(('127.0.0.1',9006),Handler).serve_forever()"
      ],
      [
        "التحقق والواجب",
        "احفظ الكود في targets/enumeration/server.py. أضف 9006 إلى allowed_ports قبل الاختبار. curl -i http://127.0.0.1:9006/health يعيد 200، والمسار /missing يعيد 404."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "أنشئ ملفا تدريبيا جديدا واحصر صلاحياته"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ في مختبرك المحلي فقط. الأوامر تفترض توفر الأدوات من P01.",
        "mkdir -p ~/cyberlab-pro/p09\ncd ~/cyberlab-pro/p09\nprintf \"demo\" > sample.txt\nchmod 600 sample.txt\nls -l sample.txt"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "صلاحيات rw-------"
      ],
      [
        "ملحق من الإصدار السابق — المهمة",
        "سجل النتيجة الفعلية وقارنها بالمتوقع، ووثق أي اختلاف دون ادعاء نجاح غير مثبت."
      ],
      [
        "تحليل الخدمة",
        "قد يكون الإصدار المعلن غير دقيق. تحقق من سجل الحزم. HTTP 404 يعني عدم وجود المورد؛ ليس دليلاً على ثغرة."
      ],
      [
        "مخطط تدفق",
        "Port → Protocol → Banner → Verification"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "curl -i http://127.0.0.1:9006/health\ncurl -i http://127.0.0.1:9006/api/version"
      ],
      [
        "خادم تحليل البروتوكولات P09",
        "احفظ الكود باسم p09_server.py وشغله محلياً فقط على المنفذ 9006. الخادم يعرض بيانات اصطناعية.",
        "from http.server import BaseHTTPRequestHandler, HTTPServer\nimport json\n\nclass Handler(BaseHTTPRequestHandler):\n    server_version = \"TrainingServer/1.0\"\n    sys_version = \"\"\n    def do_GET(self):\n        routes = {\"/\": {\"service\": \"Enumeration Lab\", \"environment\": \"training\"}, \"/health\": {\"status\": \"healthy\"}, \"/api/version\": {\"version\": \"1.0.0\"}}\n        body = json.dumps(routes.get(self.path, {\"error\": \"Not found\"})).encode()\n        self.send_response(200 if self.path in routes else 404)\n        for k,v in {\"Content-Type\":\"application/json\", \"Cache-Control\":\"no-store\", \"X-Content-Type-Options\":\"nosniff\", \"Content-Length\":str(len(body))}.items():\n            self.send_header(k,v)\n        self.end_headers()\n        self.wfile.write(body)\n\nif __name__ == \"__main__\":\n    HTTPServer((\"127.0.0.1\",9006), Handler).serve_forever()\n"
      ],
      [
        "التحقق من استجابات الخدمة",
        "افتح جلسة ثانية بعد تشغيل الخادم. المسارات الثلاثة الأولى تعيد 200 والمسار الأخير 404.",
        "curl -i http://127.0.0.1:9006/\ncurl -i http://127.0.0.1:9006/health\ncurl -i http://127.0.0.1:9006/api/version\ncurl -i http://127.0.0.1:9006/missing"
      ],
      [
        "تحليل مسارات HTTP",
        "يشغّل بعد خادم P09 على المنفذ 9006 ويستخدم دالة collect من P07.\nFile: lab-examples/p09_analyze.py",
        "import json\nfrom pathlib import Path\nimport requests\nfrom p07_recon import collect\n\nif __name__ == '__main__':\n    with requests.Session() as session:\n        session.trust_env = False\n        results = [collect(session, 9006, path) for path in ['/', '/health', '/api/version', '/missing']]\n    out = Path(__file__).parent / 'reports'\n    out.mkdir(exist_ok=True)\n    (out / 'p09-services.json').write_text(json.dumps(results, indent=2))\n    print(json.dumps(results, indent=2))\n"
      ],
      [
        "فهم البروتوكول بالتفصيل",
        "رمز HTTP يصف نتيجة الطلب، والترويسات تصف خصائص الاستجابة؛ لا تثبت إصدار الخدمة وحدها."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن استجابة مسار معروف ومسار غير موجود في المختبر؛ سجل الحالة دون افتراض وجود ثغرة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "هل Banner دليل قاطع على الإصدار؟",
        [
          "نعم",
          "دائماً",
          "لا"
        ],
        2
      ],
      [
        "من يستطيع القراءة وفق 600؟",
        [
          "المالك",
          "الجميع",
          "المجموعة"
        ],
        0
      ],
      [
        "ما الإجراء عند اختلاف النتيجة؟",
        [
          "اختلاق نتيجة",
          "توثيق الاختلاف والتحقق",
          "تجاهل المشكلة"
        ],
        1
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "اعتبار كل تنبيه اختراقاً",
          "تجاهل حدود المختبر",
          "توثيق النتائج والتحقق منها"
        ],
        2
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 110,
    "title": "P10 — إدارة الثغرات وتقييم الخطورة",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "شدة الثغرة ليست أولوية الإصلاح وحدها. تؤثر أهمية الأصل وإمكانية الوصول والضوابط الموجودة في القرار."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. حدد الأصل المتأثر\n2. قدر الأثر والتعرض\n3. رتب الإصلاح ثم تحقق"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "قارن خطرين افتراضيين باستخدام مقياس تدريبي وليس CVSS. احفظ المثال في ملف Python محلي وشغله باستخدام python. A يساوي 10 وB يساوي 16. هذا مقياس مبسط وليس درجة CVSS رسمية.",
        "for name, impact, likelihood in [(\"A\",5,2),(\"B\",4,4)]:\n    print(name, impact * likelihood)"
      ],
      [
        "الشرح الموسع",
        "CVE معرف الثغرة؛ CWE نوع الضعف؛ CVSS شدة 0–10؛ EPSS احتمال الاستغلال خلال 30 يوماً؛ KEV استغلال معروف. الأولوية تراعي التعرض وأهمية الأصل والضوابط. SAST للكود وSCA للتبعيات وDAST للتطبيق العامل."
      ],
      [
        "خريطة المفاهيم",
        "Discover → Assess → Prioritize → Remediate → Verify → Report"
      ],
      [
        "التطبيق العملي",
        "نموذج محلي تعليمي؛ راجع المتطلبات قبل التنفيذ.",
        "cd ~/cyberlab-pro\nsource .venv/bin/activate\nmkdir -p redteam/vulnerability reports\npip install bandit pip-audit\nbandit --version\npip-audit -f json -o reports/p10-dependencies.json"
      ],
      [
        "التحقق والواجب",
        "قارن MD5 مع SHA-256 لبصمات الملفات، والأسرار المكتوبة في الكود مع إدارة الأسرار. لا تستخدم SHA-256 وحده لكلمات المرور. سجل OPEN ثم FIXED ثم VERIFIED بعد إعادة الاختبار."
      ],
      [
        "ملحق من الإصدار السابق — الهدف",
        "احفظ بصمة ملف تدريبي ثم تحقق منها"
      ],
      [
        "ملحق من الإصدار السابق — التطبيق العملي",
        "نفذ في مختبرك المحلي فقط. الأوامر تفترض توفر الأدوات من P01.",
        "mkdir -p ~/cyberlab-pro/p10\ncd ~/cyberlab-pro/p10\nprintf \"demo\" > sample.txt\nsha256sum sample.txt > baseline.sha256\nsha256sum -c baseline.sha256"
      ],
      [
        "ملحق من الإصدار السابق — التحقق",
        "sample.txt: OK"
      ],
      [
        "ملحق من الإصدار السابق — المهمة",
        "سجل النتيجة الفعلية وقارنها بالمتوقع، ووثق أي اختلاف دون ادعاء نجاح غير مثبت."
      ],
      [
        "إدارة الثغرات",
        "CVE معرف، CWE تصنيف، CVSS شدة، EPSS احتمال الاستغلال. راجع أهمية الأصل والتعرض والضوابط. لا تغلق الملاحظة قبل إعادة الاختبار."
      ],
      [
        "مخطط تدفق",
        "Discover → Assess → Prioritize → Fix → Verify"
      ],
      [
        "أوامر التحقق الإضافية",
        "نفذ بعد تجهيز الملفات والمتطلبات السابقة. النتائج تعتمد على بيئتك.",
        "bandit redteam/vulnerability/weak.py\npip-audit"
      ],
      [
        "نموذج التحليل الساكن",
        "احفظ باسم p10_weak.py. نموذج تعليمي لا يحتوي أسراراً حقيقية.",
        "import hashlib\nDEBUG = True\nPASSWORD = \"DEMO_PASSWORD_ONLY\"\ndef file_hash(data):\n    return hashlib.md5(data).hexdigest()\n"
      ],
      [
        "إصلاح النموذج",
        "احفظ باسم p10_secure.py. SHA-256 لبصمة الملف وليس لتخزين كلمات المرور مباشرة.",
        "import hashlib\nimport os\nDEBUG = False\ndef get_password():\n    return os.environ[\"LAB_PASSWORD\"]\ndef file_hash(data):\n    return hashlib.sha256(data).hexdigest()\n"
      ],
      [
        "إعادة الفحص",
        "نفذ في البيئة الافتراضية. قد يعيد Bandit رمز خروج غير صفري عند وجود ملاحظات. يتطلب pip-audit اتصالاً بالإنترنت.",
        "mkdir -p reports\nbandit p10_weak.py -f json -o reports/p10-bandit-weak.json\nbandit p10_secure.py -f json -o reports/p10-bandit-secure.json\npip-audit -f json -o reports/p10-dependencies.json"
      ],
      [
        "سجل الثغرات التدريبي",
        "بيانات افتراضية وليست نتائج فحص حقيقية.\nFile: lab-examples/p10_findings.json",
        "[\n  {\n    \"id\": \"SEC-001\",\n    \"asset\": \"Booking API\",\n    \"title\": \"Missing authorization\",\n    \"severity\": \"HIGH\",\n    \"status\": \"OPEN\"\n  },\n  {\n    \"id\": \"SEC-002\",\n    \"asset\": \"Training Application\",\n    \"title\": \"Hardcoded secret\",\n    \"severity\": \"HIGH\",\n    \"status\": \"OPEN\"\n  },\n  {\n    \"id\": \"SEC-003\",\n    \"asset\": \"File Integrity\",\n    \"title\": \"Weak hash algorithm\",\n    \"severity\": \"MEDIUM\",\n    \"status\": \"OPEN\"\n  },\n  {\n    \"id\": \"SEC-004\",\n    \"asset\": \"HTTP Service\",\n    \"title\": \"Unnecessary version disclosure\",\n    \"severity\": \"LOW\",\n    \"status\": \"OPEN\"\n  }\n]"
      ],
      [
        "توليد تقرير الثغرات",
        "يقرأ سجل الثغرات ويجمع النتائج حسب الشدة والحالة.\nFile: lab-examples/p10_report.py",
        "import json\nfrom collections import Counter\nfrom pathlib import Path\n\nBASE = Path(__file__).parent\n\ndef summarize(findings):\n    return {'total_findings': len(findings), 'severity': dict(Counter(f['severity'] for f in findings)), 'status': dict(Counter(f['status'] for f in findings)), 'findings': findings}\n\nif __name__ == '__main__':\n    report = summarize(json.loads((BASE / 'p10_findings.json').read_text()))\n    out = BASE / 'reports'\n    out.mkdir(exist_ok=True)\n    (out / 'p10-summary.json').write_text(json.dumps(report, indent=2))\n    print(json.dumps(report, indent=2))\n"
      ],
      [
        "فهم أولوية الإصلاح بالتفصيل",
        "الأثر والاحتمال والتعرض للاتصال تحدد الأولوية مع شدة الثغرة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "رتب ثلاث ملاحظات افتراضية بحسب أثرها على بيانات العملاء؛ وثق سبب الترتيب وأعد تقييمه بعد الإصلاح.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "متى تغلق الملاحظة؟",
        [
          "بعد التحقق من الإصلاح",
          "قبل الإصلاح",
          "عند تجاهلها"
        ],
        0
      ],
      [
        "ماذا تقيس البصمة؟",
        [
          "سرعة الإنترنت",
          "سلامة المحتوى",
          "صلاحية الحساب"
        ],
        1
      ],
      [
        "ما الإجراء عند اختلاف النتيجة؟",
        [
          "اختلاق نتيجة",
          "تجاهل المشكلة",
          "توثيق الاختلاف والتحقق"
        ],
        2
      ],
      [
        "ما الإجراء الصحيح بعد تنفيذ التدريب؟",
        [
          "توثيق النتائج والتحقق منها",
          "اعتبار كل تنبيه اختراقاً",
          "تجاهل حدود المختبر"
        ],
        0
      ]
    ],
    "expandedDraft": true
  },
  {
    "id": 111,
    "title": "P11 — التحقق المنضبط من الثغرات",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "التحقق المنضبط يقارن السلوك المتوقع بالفعلي. إذا كان المورد خاصا يجب أن يرفض الطلب غير المصرح به."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. حدد النتيجة المتوقعة\n2. قارن الدليل الفعلي\n3. صنف النتيجة أو اطلب دليلا إضافيا"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "قارن حالات استجابة افتراضية دون الاتصال بخادم. احفظ المثال في ملف Python محلي وشغله باستخدام python. match ثم review ثم unknown. الاختلاف يحتاج إلى تحقيق وليس إثباتا نهائيا.",
        "for observed in [401, 200, None]:\n    print(\"unknown\" if observed is None else \"match\" if observed == 401 else \"review\")"
      ],
      [
        "مراجعة التدريب",
        "التحقق المنضبط من الثغرات — أسئلة مراجعة معاد صياغتها من المنهج التدريبي. المحتوى التفصيلي السابق محفوظ في النسخة الاحتياطية."
      ],
      [
        "التحقق من نتيجة أمنية",
        "حدد الاستجابة المتوقعة قبل الاختبار. مثال: طلب مورد خاص دون هوية يجب أن يرفض. اختلاف النتيجة يستدعي التحقيق، ولا يثبت وحده وجود ثغرة. عند غياب التصريح أو الدليل تكون النتيجة غير حاسمة."
      ],
      [
        "مختبر Python محلي",
        "احفظ الكود في ملف p11_validation.py ثم شغله في Termux باستخدام python p11_validation.py. لا يحتاج إلى اتصال بالشبكة.",
        "def classify(expected, observed, authorized=True):\n    if not authorized or observed is None:\n        return 'INCONCLUSIVE'\n    return 'VERIFIED' if expected == observed else 'FINDING'\n\nif __name__ == '__main__':\n    print(classify(401, 401))\n    print(classify(401, 200))\n"
      ],
      [
        "النتيجة والواجب",
        "VERIFIED ثم FINDING. غيّر authorized إلى False وتحقق من INCONCLUSIVE."
      ],
      [
        "فهم اختبار الضوابط بالتفصيل",
        "حدد النتيجة المتوقعة قبل الاختبار حتى لا تفسر كل استجابة باعتبارها نجاحا."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن وصول مستخدم مصرح وغير مصرح إلى مورد المختبر؛ سجل المتوقع والفعلي وحالة الاختبار.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما شرط بدء التحقق؟",
        [
          "وجود عنوان IP",
          "تفويض ونطاق محدد",
          "غياب السجلات"
        ],
        1
      ],
      [
        "ما معنى False Positive؟",
        [
          "إصلاح مكتمل",
          "ثغرة مؤكدة",
          "نتيجة إيجابية خاطئة"
        ],
        2
      ],
      [
        "متى يعد الإصلاح متحققاً؟",
        [
          "بعد إعادة الاختبار",
          "عند كتابة التقرير",
          "عند تغيير العنوان"
        ],
        0
      ],
      [
        "ما فائدة SHA-256 للأدلة؟",
        [
          "إخفاء المصدر",
          "التحقق من سلامتها",
          "رفع الصلاحيات"
        ],
        1
      ],
      [
        "ما معنى Inconclusive؟",
        [
          "غياب المخاطر",
          "نجاح الإصلاح",
          "الأدلة غير كافية"
        ],
        2
      ],
      [
        "ما معنى HTTP 401؟",
        [
          "المصادقة مطلوبة",
          "نجاح الطلب",
          "تعارض الحالة"
        ],
        0
      ],
      [
        "ما وظيفة Baseline؟",
        [
          "حذف السجلات",
          "مرجع للمقارنة",
          "تغيير الهوية"
        ],
        1
      ],
      [
        "ما فائدة اختبار الانحدار؟",
        [
          "زيادة المنافذ",
          "توليد كلمة مرور",
          "كشف عودة الخلل"
        ],
        2
      ],
      [
        "كيف تحفظ الأدلة؟",
        [
          "بتقييد الوصول وتوثيق المصدر",
          "بنشرها للعامة",
          "بحذف وقت الجمع"
        ],
        0
      ],
      [
        "هل نجاح اختبار واحد يكفي؟",
        [
          "نعم دائماً",
          "لا",
          "فقط عند استخدام Python"
        ],
        1
      ]
    ]
  },
  {
    "id": 112,
    "title": "P12 — أمن كلمات المرور والمصادقة",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "لا تخزن كلمة المرور كنص صريح. استخدم دالة اشتقاق مخصصة لكلمات المرور وملحا عشوائيا، مع تحديد المحاولات."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. استقبل كلمة مرور تدريبية\n2. اشتق قيمة باستخدام ملح\n3. قارن القيم دون عرض كلمة المرور"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "جرب اختلاف الملح باستخدام مكتبة Python القياسية. احفظ المثال في ملف Python محلي وشغله باستخدام python. تظهر False لأن الملحين مختلفان. هذا مثال تعليمي وليس نظام مصادقة كاملا.",
        "import hashlib, os\np = b\"demo-only\"\na,b = os.urandom(16),os.urandom(16)\nprint(hashlib.pbkdf2_hmac(\"sha256\",p,a,600000) == hashlib.pbkdf2_hmac(\"sha256\",p,b,600000))"
      ],
      [
        "مراجعة التدريب",
        "أمن كلمات المرور والمصادقة — أسئلة مراجعة معاد صياغتها من المنهج التدريبي. المحتوى التفصيلي السابق محفوظ في النسخة الاحتياطية."
      ],
      [
        "تخزين كلمات المرور",
        "الملح العشوائي يجعل بصمات كلمات المرور المتطابقة مختلفة. PBKDF2 يرفع تكلفة التخمين؛ لا تخزن كلمة المرور الأصلية. المثال يستخدم مكتبة Python القياسية و600000 دورة، ولا يمثل نظام تسجيل دخول كاملاً."
      ],
      [
        "مختبر Python محلي",
        "احفظ الكود في ملف p12_password.py ثم شغله في Termux باستخدام python p12_password.py. لا يحتاج إلى اتصال بالشبكة.",
        "import hashlib\nimport hmac\nimport secrets\n\ndef derive(password, salt):\n    return hashlib.pbkdf2_hmac('sha256', password.encode(), salt, 600000)\n\ndef enroll(password):\n    salt = secrets.token_bytes(16)\n    return salt, derive(password, salt)\n\ndef verify(password, record):\n    salt, digest = record\n    return hmac.compare_digest(derive(password, salt), digest)\n\nif __name__ == '__main__':\n    password = secrets.token_urlsafe(18)\n    record = enroll(password)\n    print('Correct:', verify(password, record))\n    print('Wrong:', verify('wrong', record))\n"
      ],
      [
        "النتيجة والواجب",
        "Correct: True و Wrong: False. قارن الملح عند إنشاء سجلين للكلمة نفسها."
      ],
      [
        "فهم تخزين كلمات المرور بالتفصيل",
        "الملح العشوائي يمنع تطابق التجزئات لكلمتين متساويتين، ودالة الاشتقاق تزيد تكلفة التخمين."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن قيمتين مشتقتين لكلمة تجريبية واحدة بملحين مختلفين؛ تحقق من نجاح التحقق بالكلمة الصحيحة وفشل الخاطئة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما وظيفة Salt؟",
        [
          "تشفير الشبكة",
          "تحديد IP",
          "تمييز تجزئات كلمات المرور المتطابقة"
        ],
        2
      ],
      [
        "أي خوارزمية مناسبة لكلمات المرور؟",
        [
          "Argon2id",
          "Base64",
          "MD5 وحدها"
        ],
        0
      ],
      [
        "ما وظيفة KDF؟",
        [
          "توزيع العناوين",
          "اشتقاق مفتاح بتكلفة محسوبة",
          "حذف الحسابات"
        ],
        1
      ],
      [
        "ما وظيفة Rate Limiting؟",
        [
          "إلغاء المصادقة",
          "تغيير المنفذ",
          "تقييد معدل المحاولات"
        ],
        2
      ],
      [
        "ما معنى MFA؟",
        [
          "مصادقة متعددة العوامل",
          "توجيه الشبكة",
          "نسخ الملفات"
        ],
        0
      ],
      [
        "ما وظيفة انتهاء الجلسة؟",
        [
          "زيادة الصلاحيات",
          "تقييد مدة صلاحيتها",
          "حذف قاعدة البيانات"
        ],
        1
      ],
      [
        "كيف تلغى الجلسة؟",
        [
          "إخفاء الزر فقط",
          "تغيير لون الصفحة",
          "إبطال الرمز على الخادم"
        ],
        2
      ],
      [
        "هل Base64 تشفير؟",
        [
          "لا",
          "فقط لكلمات المرور",
          "نعم دائماً"
        ],
        0
      ],
      [
        "متى تصح معادلة L log2 N؟",
        [
          "لكل كلمة بشرية",
          "عند الاختيار العشوائي المستقل المنتظم",
          "عند غياب العشوائية"
        ],
        1
      ],
      [
        "ما وظيفة secrets في Python؟",
        [
          "تحليل DNS",
          "إنشاء SQL",
          "توليد عشوائية مناسبة للأمن"
        ],
        2
      ],
      [
        "أين يتحقق الخادم من الدور؟",
        [
          "عند طلب المورد المحمي",
          "في اسم الملف",
          "في الواجهة فقط"
        ],
        0
      ],
      [
        "هل تسجل رموز OTP؟",
        [
          "نعم دائماً",
          "لا",
          "في سجل عام"
        ],
        1
      ],
      [
        "ما فائدة hmac.compare_digest؟",
        [
          "ضغط الصور",
          "توزيع IP",
          "تقليل تسرب التوقيت أثناء المقارنة"
        ],
        2
      ],
      [
        "ما معنى Credential Stuffing؟",
        [
          "إعادة استخدام بيانات اعتماد مسربة",
          "تحديث برنامج",
          "نسخ احتياطي"
        ],
        0
      ],
      [
        "ما وظيفة Pepper؟",
        [
          "معرف عام للمستخدم",
          "سر إضافي يحفظ منفصلاً",
          "عنوان DNS"
        ],
        1
      ]
    ]
  },
  {
    "id": 113,
    "title": "P13 — تقييم الصلاحيات والامتيازات",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "المصادقة تثبت الهوية، والتفويض يحدد ما يسمح لتلك الهوية بفعله. يجب التحقق من ملكية المورد في الخادم."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. حدد هوية الطالب\n2. قارن مالك المورد\n3. اسمح أو ارفض وفق السياسة"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "اختبر قاعدة ملكية بسيطة ببيانات اصطناعية. احفظ المثال في ملف Python محلي وشغله باستخدام python. True ثم False. أضف اختبارا لمستخدم غير معروف؛ لا تعتمد على إخفاء الزر في الواجهة.",
        "def allowed(user, owner):\n    return user == owner\nprint(allowed(\"a\", \"a\"))\nprint(allowed(\"b\", \"a\"))"
      ],
      [
        "مراجعة التدريب",
        "مفاهيم مراجعة معاد صياغتها؛ الشرح الأصلي الكامل غير مدمج بعد."
      ],
      [
        "المفاهيم الأساسية",
        "Least Privilege: منح الحد الأدنى من الصلاحيات\nRBAC: ربط الصلاحيات بالأدوار\nPrivilege Escalation: الحصول على امتيازات أعلى من المسموح\nDeny by Default: رفض الوصول ما لم يسمح به صراحة\nSeparation of Duties: فصل المسؤوليات الحساسة\nAccess Review: مراجعة الصلاحيات دورياً\nService Account: هوية مخصصة لخدمة برمجية\nRevocation: إلغاء الصلاحيات غير اللازمة\nAuthorization: التحقق من الإذن بتنفيذ العملية\nAudit Trail: توثيق تغييرات الصلاحيات"
      ],
      [
        "عزل الصلاحيات",
        "المصادقة تحدد الهوية، والتفويض يحدد حق الوصول. افحص المؤسسة أولاً ثم الدور والملكية. بيانات الهوية هنا اصطناعية وموثوقة داخل المختبر فقط؛ في الإنتاج تستخرج من جلسة يتحقق منها الخادم."
      ],
      [
        "مختبر Python محلي",
        "احفظ الكود في ملف p13_access.py ثم شغله في Termux باستخدام python p13_access.py. لا يحتاج إلى اتصال بالشبكة.",
        "def allowed(user, resource):\n    if user['tenant'] != resource['tenant']:\n        return False\n    return user['role'] == 'admin' or (user['role'] == 'customer' and user['id'] == resource['owner'])\n\nif __name__ == '__main__':\n    booking = dict(tenant=10, owner=1)\n    for uid in (1, 2):\n        print(uid, allowed(dict(tenant=10, id=uid, role='customer'), booking))\n"
      ],
      [
        "النتيجة والواجب",
        "المستخدم 1 مسموح والمستخدم 2 مرفوض. جرّب مديراً من مؤسسة مختلفة."
      ],
      [
        "فهم التفويض بالتفصيل",
        "فحص الدور وحده لا يكفي عندما يملك مستخدمان الدور نفسه وموارد مختلفة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اختبر موردين لحسابين تجريبيين؛ يجب ألا يقرأ أحدهما مورد الآخر دون إذن.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ Least Privilege؟",
        [
          "إلغاء الصلاحيات غير اللازمة",
          "رفض الوصول ما لم يسمح به صراحة",
          "منح الحد الأدنى من الصلاحيات"
        ],
        2
      ],
      [
        "ما المقصود بـ RBAC؟",
        [
          "ربط الصلاحيات بالأدوار",
          "التحقق من الإذن بتنفيذ العملية",
          "فصل المسؤوليات الحساسة"
        ],
        0
      ],
      [
        "ما المقصود بـ Privilege Escalation؟",
        [
          "توثيق تغييرات الصلاحيات",
          "الحصول على امتيازات أعلى من المسموح",
          "مراجعة الصلاحيات دورياً"
        ],
        1
      ],
      [
        "ما المقصود بـ Deny by Default؟",
        [
          "منح الحد الأدنى من الصلاحيات",
          "هوية مخصصة لخدمة برمجية",
          "رفض الوصول ما لم يسمح به صراحة"
        ],
        2
      ],
      [
        "ما المقصود بـ Separation of Duties؟",
        [
          "فصل المسؤوليات الحساسة",
          "ربط الصلاحيات بالأدوار",
          "إلغاء الصلاحيات غير اللازمة"
        ],
        0
      ],
      [
        "ما المقصود بـ Access Review؟",
        [
          "الحصول على امتيازات أعلى من المسموح",
          "مراجعة الصلاحيات دورياً",
          "التحقق من الإذن بتنفيذ العملية"
        ],
        1
      ],
      [
        "ما المقصود بـ Service Account؟",
        [
          "رفض الوصول ما لم يسمح به صراحة",
          "توثيق تغييرات الصلاحيات",
          "هوية مخصصة لخدمة برمجية"
        ],
        2
      ],
      [
        "ما المقصود بـ Revocation؟",
        [
          "إلغاء الصلاحيات غير اللازمة",
          "منح الحد الأدنى من الصلاحيات",
          "فصل المسؤوليات الحساسة"
        ],
        0
      ],
      [
        "ما المقصود بـ Authorization؟",
        [
          "مراجعة الصلاحيات دورياً",
          "التحقق من الإذن بتنفيذ العملية",
          "ربط الصلاحيات بالأدوار"
        ],
        1
      ],
      [
        "ما المقصود بـ Audit Trail؟",
        [
          "هوية مخصصة لخدمة برمجية",
          "الحصول على امتيازات أعلى من المسموح",
          "توثيق تغييرات الصلاحيات"
        ],
        2
      ]
    ]
  },
  {
    "id": 114,
    "title": "P14 — التقارير الأمنية وإعادة الاختبار",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "التقرير الأمني يوضح الملاحظة والأثر والدليل والإصلاح. إعادة الاختبار تتحقق من الإصلاح ولا تعني اختفاء جميع المخاطر."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. وثق الملاحظة\n2. سجل الإصلاح\n3. أعد الاختبار وسجل النتيجة"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "أنشئ تقرير JSON لنتيجة تدريبية دون بيانات شخصية. احفظ المثال في ملف Python محلي وشغله باستخدام python. تظهر وثيقة منظمة. أضف تاريخ الاختبار وحدود التحقق في تقريرك.",
        "import json\nreport = {\"id\":\"LAB-01\", \"before\":\"review\", \"after\":\"pass\", \"scope\":\"local\"}\nprint(json.dumps(report, indent=2))"
      ],
      [
        "مراجعة التدريب",
        "مفاهيم مراجعة معاد صياغتها؛ الشرح الأصلي الكامل غير مدمج بعد."
      ],
      [
        "المفاهيم الأساسية",
        "Scope: حدود التقييم المصرح به\nEvidence: دليل قابل للتحقق\nSeverity: درجة خطورة الملاحظة\nImpact: الأثر المحتمل على المؤسسة\nRemediation: معالجة سبب المشكلة\nRetest: التحقق من الإصلاح\nFalse Positive: نتيجة إيجابية غير صحيحة\nExecutive Summary: ملخص النتائج للإدارة\nResidual Risk: المخاطر المتبقية بعد المعالجة\nRedaction: إخفاء البيانات الحساسة في التقرير"
      ],
      [
        "تقرير إعادة الاختبار",
        "افصل النتائج المفتوحة عن النتائج التي تحقق إصلاحها. لا تحول النتيجة إلى VERIFIED بمجرد وعد بالإصلاح؛ احتفظ بدليل إعادة الاختبار وتاريخه ونطاقه. المثال يحصي الحالات فقط."
      ],
      [
        "مختبر Python محلي",
        "احفظ الكود في ملف p14_report.py ثم شغله في Termux باستخدام python p14_report.py. لا يحتاج إلى اتصال بالشبكة.",
        "import json\n\ndef summarize(findings):\n    return {'total': len(findings), 'open': sum(f['status'] == 'OPEN' for f in findings), 'verified': sum(f['status'] == 'VERIFIED' for f in findings)}\n\nif __name__ == '__main__':\n    findings = [{'id':'LAB-01','status':'OPEN'}, {'id':'LAB-02','status':'VERIFIED'}]\n    print(json.dumps(summarize(findings), indent=2))\n"
      ],
      [
        "النتيجة والواجب",
        "total=2 و open=1 و verified=1. أضف نتيجة مفتوحة وتحقق من العد."
      ],
      [
        "فهم التقرير بالتفصيل",
        "الدليل يثبت الملاحظة، والأثر يشرح أهميتها، والإصلاح يحدد التغيير المطلوب."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اكتب نتيجة واحدة من المختبر ثم أعد اختبارها بعد الإصلاح؛ سجل الحالة الأصلية والجديدة دون حذف الفشل السابق.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ Scope؟",
        [
          "حدود التقييم المصرح به",
          "ملخص النتائج للإدارة",
          "الأثر المحتمل على المؤسسة"
        ],
        0
      ],
      [
        "ما المقصود بـ Evidence؟",
        [
          "معالجة سبب المشكلة",
          "دليل قابل للتحقق",
          "المخاطر المتبقية بعد المعالجة"
        ],
        1
      ],
      [
        "ما المقصود بـ Severity؟",
        [
          "التحقق من الإصلاح",
          "إخفاء البيانات الحساسة في التقرير",
          "درجة خطورة الملاحظة"
        ],
        2
      ],
      [
        "ما المقصود بـ Impact؟",
        [
          "الأثر المحتمل على المؤسسة",
          "حدود التقييم المصرح به",
          "نتيجة إيجابية غير صحيحة"
        ],
        0
      ],
      [
        "ما المقصود بـ Remediation؟",
        [
          "ملخص النتائج للإدارة",
          "معالجة سبب المشكلة",
          "دليل قابل للتحقق"
        ],
        1
      ],
      [
        "ما المقصود بـ Retest؟",
        [
          "درجة خطورة الملاحظة",
          "المخاطر المتبقية بعد المعالجة",
          "التحقق من الإصلاح"
        ],
        2
      ],
      [
        "ما المقصود بـ False Positive؟",
        [
          "نتيجة إيجابية غير صحيحة",
          "الأثر المحتمل على المؤسسة",
          "إخفاء البيانات الحساسة في التقرير"
        ],
        0
      ],
      [
        "ما المقصود بـ Executive Summary؟",
        [
          "معالجة سبب المشكلة",
          "ملخص النتائج للإدارة",
          "حدود التقييم المصرح به"
        ],
        1
      ],
      [
        "ما المقصود بـ Residual Risk؟",
        [
          "التحقق من الإصلاح",
          "دليل قابل للتحقق",
          "المخاطر المتبقية بعد المعالجة"
        ],
        2
      ],
      [
        "ما المقصود بـ Redaction؟",
        [
          "إخفاء البيانات الحساسة في التقرير",
          "درجة خطورة الملاحظة",
          "نتيجة إيجابية غير صحيحة"
        ],
        0
      ]
    ]
  },
  {
    "id": 115,
    "title": "P15 — المشروع المتكامل للاختبار الأخلاقي",
    "reconstructed": true,
    "pages": [
      [
        "تمهيد ومثال واقعي",
        "المشروع يجمع تحديد النطاق وجمع الأدلة والتحقق والإصلاح وإعادة الاختبار. لا تنتقل إلى مرحلة قبل توثيق نتيجتها."
      ],
      [
        "كيف تعمل التقنية؟",
        "1. حدد النطاق المحلي\n2. نفذ اختبارات السياسة التجريبية\n3. راجع النتائج وأعد الاختبار"
      ],
      [
        "تطبيق عملي وقراءة النتيجة",
        "نفذ قائمة تحقق محلية للضوابط الافتراضية. احفظ المثال في ملف Python محلي وشغله باستخدام python. تظهر logging بحالة REVIEW. لا تعتبر المشروع ناجحا حتى تعالج السبب وتعيد الاختبار.",
        "checks = {\"scope\":True,\"ownership\":True,\"logging\":False}\nfor name, passed in checks.items():\n    print(name, \"PASS\" if passed else \"REVIEW\")"
      ],
      [
        "مراجعة التدريب",
        "مفاهيم مراجعة معاد صياغتها؛ الشرح الأصلي الكامل غير مدمج بعد."
      ],
      [
        "المفاهيم الأساسية",
        "Authorization: الحصول على إذن قبل الاختبار\nAsset Inventory: حصر الأصول ضمن النطاق\nBaseline: توثيق الحالة الأولية\nValidation: التحقق المنضبط من النتائج\nStop Condition: شرط إيقاف الاختبار عند الخطر\nEvidence Integrity: حماية سلامة الأدلة\nPrioritization: ترتيب المعالجة حسب المخاطر\nRegression Test: التحقق من عدم عودة الخلل\nDisclosure: إبلاغ الجهة المسؤولة بالنتائج\nClosure: توثيق المعالجة والمخاطر المتبقية"
      ],
      [
        "مراجعة أمنية متكاملة",
        "قارن نتائج الضوابط المتوقعة بنتائج اختبار محلي. لا تعتبر نجاح فحص واحد دليلا على أمان النظام بالكامل."
      ],
      [
        "المختبر البرمجي",
        "احفظ الكود في p15_lab.py داخل مجلد التدريب ثم نفذ python p15_lab.py في Termux.",
        "def review(expected, observed):\n    return {key: ('PASS' if observed[key] == value else 'FAIL')\n            if key in observed else 'NOT_TESTED'\n            for key, value in expected.items()}\n\nif __name__ == '__main__':\n    print(review({'guest':401,'owner':200}, {'guest':401}))\n"
      ],
      [
        "النتيجة والواجب",
        "النتيجة المتوقعة: guest: PASS, owner: NOT_TESTED\nالواجب: أضف حالة وصول غير مصرح به وتحقق من ظهور FAIL عند اختلاف النتيجة.\nهذا نموذج محلي مستقل وليس اختبارا لنظام إنتاجي."
      ],
      [
        "فهم مشروع الاختبار بالتفصيل",
        "الاختبار المنضبط سلسلة من نطاق وجرد وتحقق وإصلاح وإعادة اختبار."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "أنشئ سجل قبول لكل مرحلة؛ إذا لم تتوفر أدلة كافية فصنف النتيجة غير محسومة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ Authorization؟",
        [
          "التحقق من عدم عودة الخلل",
          "الحصول على إذن قبل الاختبار",
          "التحقق المنضبط من النتائج"
        ],
        1
      ],
      [
        "ما المقصود بـ Asset Inventory؟",
        [
          "شرط إيقاف الاختبار عند الخطر",
          "إبلاغ الجهة المسؤولة بالنتائج",
          "حصر الأصول ضمن النطاق"
        ],
        2
      ],
      [
        "ما المقصود بـ Baseline؟",
        [
          "توثيق الحالة الأولية",
          "توثيق المعالجة والمخاطر المتبقية",
          "حماية سلامة الأدلة"
        ],
        0
      ],
      [
        "ما المقصود بـ Validation؟",
        [
          "الحصول على إذن قبل الاختبار",
          "التحقق المنضبط من النتائج",
          "ترتيب المعالجة حسب المخاطر"
        ],
        1
      ],
      [
        "ما المقصود بـ Stop Condition؟",
        [
          "حصر الأصول ضمن النطاق",
          "التحقق من عدم عودة الخلل",
          "شرط إيقاف الاختبار عند الخطر"
        ],
        2
      ],
      [
        "ما المقصود بـ Evidence Integrity؟",
        [
          "حماية سلامة الأدلة",
          "إبلاغ الجهة المسؤولة بالنتائج",
          "توثيق الحالة الأولية"
        ],
        0
      ],
      [
        "ما المقصود بـ Prioritization؟",
        [
          "التحقق المنضبط من النتائج",
          "ترتيب المعالجة حسب المخاطر",
          "توثيق المعالجة والمخاطر المتبقية"
        ],
        1
      ],
      [
        "ما المقصود بـ Regression Test؟",
        [
          "شرط إيقاف الاختبار عند الخطر",
          "الحصول على إذن قبل الاختبار",
          "التحقق من عدم عودة الخلل"
        ],
        2
      ],
      [
        "ما المقصود بـ Disclosure؟",
        [
          "إبلاغ الجهة المسؤولة بالنتائج",
          "حماية سلامة الأدلة",
          "حصر الأصول ضمن النطاق"
        ],
        0
      ],
      [
        "ما المقصود بـ Closure؟",
        [
          "ترتيب المعالجة حسب المخاطر",
          "توثيق المعالجة والمخاطر المتبقية",
          "توثيق الحالة الأولية"
        ],
        1
      ]
    ]
  },
  {
    "id": 116,
    "title": "P16 — تحليل تطبيقات الويب وAPI",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "واجهة API عقد بين العميل والخادم: يحدد المسار والعملية والمدخلات والاستجابة. لا تعني استجابة 200 أن الصلاحيات سليمة."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "افحص عقداً محلياً لحجز تجريبي: GET للقراءة وPOST للإنشاء. تحقق من نوع البيانات والحقول المطلوبة قبل قبول الطلب.\n\n```python\nassert isinstance({\"quantity\": 2}[\"quantity\"], int)\n```\n\nتحقق من النوع ثم اختبر القيمة صفر والحد الأعلى؛ النوع وحده لا يكفي."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "مراجعة التدريب",
        "مفاهيم مراجعة معاد صياغتها؛ الشرح الأصلي الكامل غير مدمج بعد."
      ],
      [
        "المفاهيم الأساسية",
        "GET: قراءة مورد دون تغيير مقصود للحالة\nPOST: إرسال بيانات لمعالجة أو إنشاء مورد\nHTTP 401: المصادقة مطلوبة أو غير صالحة\nHTTP 403: الوصول مرفوض\nHTTP 429: تجاوز حد الطلبات\nContent-Type: نوع محتوى الرسالة\nTLS: حماية الاتصال أثناء النقل\nJSON: صيغة لتبادل البيانات\nAPI Schema: وصف بنية الطلبات والاستجابات\nRate Limiting: تقييد معدل الطلبات"
      ],
      [
        "التحقق من مدخلات API",
        "تقبل واجهة الحجز معرف الرحلة والكمية فقط. السعر يحسب في الخادم، وترفض الحقول الزائدة والقيم المنطقية."
      ],
      [
        "المختبر البرمجي",
        "احفظ الكود في p16_lab.py داخل مجلد التدريب ثم نفذ python p16_lab.py في Termux.",
        "def quote(payload):\n    prices = {1:25000, 2:32000}\n    if not isinstance(payload, dict) or set(payload) != {'flight_id','quantity'}:\n        return 400, None\n    f, q = payload['flight_id'], payload['quantity']\n    if type(f) is not int or type(q) is not int or not 1 <= q <= 4:\n        return 400, None\n    if f not in prices:\n        return 404, None\n    return 200, prices[f] * q\n\nif __name__ == '__main__':\n    print(quote({'flight_id':1,'quantity':2}))\n"
      ],
      [
        "النتيجة والواجب",
        "النتيجة المتوقعة: (200, 50000)\nالواجب: جرب كمية صفر وحقل سعر إضافي ثم سجل النتائج.\nهذا نموذج محلي مستقل وليس اختبارا لنظام إنتاجي."
      ],
      [
        "فهم عقد API بالتفصيل",
        "الطريقة والمسار والمدخلات ونوع الاستجابة والصلاحيات أجزاء من العقد."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن طلبا صحيحا وآخر ناقص الحقول في المختبر؛ تحقق من رمز الحالة وبنية الخطأ وعدم كشف أسرار.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ GET؟",
        [
          "صيغة لتبادل البيانات",
          "الوصول مرفوض",
          "قراءة مورد دون تغيير مقصود للحالة"
        ],
        2
      ],
      [
        "ما المقصود بـ POST؟",
        [
          "إرسال بيانات لمعالجة أو إنشاء مورد",
          "وصف بنية الطلبات والاستجابات",
          "تجاوز حد الطلبات"
        ],
        0
      ],
      [
        "ما المقصود بـ HTTP 401؟",
        [
          "تقييد معدل الطلبات",
          "المصادقة مطلوبة أو غير صالحة",
          "نوع محتوى الرسالة"
        ],
        1
      ],
      [
        "ما المقصود بـ HTTP 403؟",
        [
          "حماية الاتصال أثناء النقل",
          "قراءة مورد دون تغيير مقصود للحالة",
          "الوصول مرفوض"
        ],
        2
      ],
      [
        "ما المقصود بـ HTTP 429؟",
        [
          "تجاوز حد الطلبات",
          "إرسال بيانات لمعالجة أو إنشاء مورد",
          "صيغة لتبادل البيانات"
        ],
        0
      ],
      [
        "ما المقصود بـ Content-Type؟",
        [
          "وصف بنية الطلبات والاستجابات",
          "نوع محتوى الرسالة",
          "المصادقة مطلوبة أو غير صالحة"
        ],
        1
      ],
      [
        "ما المقصود بـ TLS؟",
        [
          "تقييد معدل الطلبات",
          "الوصول مرفوض",
          "حماية الاتصال أثناء النقل"
        ],
        2
      ],
      [
        "ما المقصود بـ JSON؟",
        [
          "صيغة لتبادل البيانات",
          "تجاوز حد الطلبات",
          "قراءة مورد دون تغيير مقصود للحالة"
        ],
        0
      ],
      [
        "ما المقصود بـ API Schema؟",
        [
          "نوع محتوى الرسالة",
          "وصف بنية الطلبات والاستجابات",
          "إرسال بيانات لمعالجة أو إنشاء مورد"
        ],
        1
      ],
      [
        "ما المقصود بـ Rate Limiting؟",
        [
          "حماية الاتصال أثناء النقل",
          "المصادقة مطلوبة أو غير صالحة",
          "تقييد معدل الطلبات"
        ],
        2
      ]
    ]
  },
  {
    "id": 117,
    "title": "P17 — اعتراض HTTP والتحليل الأمني",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "الوسيط يستقبل الطلب ثم يمرره إلى خدمة محددة. يمكنه تسجيل الحالة والمدة دون تسجيل الرموز السرية. HTTPS يتطلب معالجة مختلفة ولا تفك هذه التجربة تشفيره."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "استخدم سجلاً اصطناعياً فيه GET و200 ومدة 12ms؛ افصل طريقة الطلب عن حالة الاستجابة.\n\n```python\nprint({\"method\":\"GET\",\"status\":200,\"duration_ms\":12})\n```\n\nتظهر ثلاثة حقول فقط؛ لا تسجل Authorization أو Cookie."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "مراجعة التدريب",
        "اعتراض HTTP والتحليل الأمني — أسئلة مراجعة معاد صياغتها من المنهج التدريبي. المحتوى التفصيلي السابق محفوظ في النسخة الاحتياطية."
      ],
      [
        "تحليل بيانات HTTP محلية",
        "حلل استجابة HTTP اصطناعية دون اعتراض اتصالات حقيقية. أسماء الترويسات غير حساسة لحالة الأحرف. وجود الترويسة وحده لا يثبت سلامة إعدادها."
      ],
      [
        "المختبر البرمجي",
        "احفظ الكود في p17_lab.py داخل مجلد التدريب ثم نفذ python p17_lab.py في Termux.",
        "def inspect_response(status, headers):\n    h = {k.lower():v.strip().lower() for k,v in headers.items()}\n    return {'status':status,\n            'nosniff':h.get('x-content-type-options') == 'nosniff',\n            'no_store':'no-store' in [x.strip() for x in h.get('cache-control','').split(',')]}\n\nif __name__ == '__main__':\n    print(inspect_response(200, {'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'}))\n"
      ],
      [
        "النتيجة والواجب",
        "النتيجة المتوقعة: status: 200, nosniff: True, no_store: True\nالواجب: احذف ترويسة ثم قارن التقرير. لا تستخدم بيانات جلسات حقيقية.\nهذا نموذج محلي مستقل وليس اختبارا لنظام إنتاجي."
      ],
      [
        "فهم الوسيط بالتفصيل",
        "الوسيط نقطة عبور يمكنها قياس زمن الطلب دون حفظ بيانات الاعتماد؛ ليس بديلا عن TLS."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "راجع سجلات الوسيط المحلي وقارن طلبا ناجحا وآخر لخدمة متوقفة؛ تحقق من غياب الرموز السرية.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما وظيفة الوكيل العكسي؟",
        [
          "تمرير الطلب إلى خدمة خلفية",
          "تخزين كلمات المرور",
          "توزيع MAC"
        ],
        0
      ],
      [
        "ما وظيفة Repeater؟",
        [
          "ضغط الملفات",
          "إعادة إرسال طلب للاختبار المصرح",
          "تغيير DNS"
        ],
        1
      ],
      [
        "ما وظيفة TLS؟",
        [
          "إصلاح SQL",
          "تحديد ملكية الحجز",
          "حماية الاتصال أثناء النقل"
        ],
        2
      ],
      [
        "ما معنى HTTP 502؟",
        [
          "استجابة غير صالحة من الخدمة الخلفية",
          "نجاح الطلب",
          "مصادقة مطلوبة"
        ],
        0
      ],
      [
        "لماذا نحدد Timeout؟",
        [
          "لحذف الأدلة",
          "لتقييد انتظار الخدمة",
          "لزيادة الصلاحيات"
        ],
        1
      ],
      [
        "ما فائدة تحديد حجم الاستجابة؟",
        [
          "إلغاء TLS",
          "تغيير الهوية",
          "تقليل استهلاك الموارد"
        ],
        2
      ],
      [
        "ما وظيفة Allowlist؟",
        [
          "تحديد القيم المقبولة",
          "قبول كل المدخلات",
          "إلغاء السجلات"
        ],
        0
      ],
      [
        "هل نسجل رموز الجلسة؟",
        [
          "في ملف عام",
          "لا",
          "نعم دائماً"
        ],
        1
      ],
      [
        "ما وظيفة no-store؟",
        [
          "تشفير SQL",
          "تحديد IP",
          "طلب عدم تخزين الاستجابة مؤقتاً"
        ],
        2
      ],
      [
        "هل الوكيل المحلي المذكور يعترض TLS فعلياً؟",
        [
          "لا",
          "نعم دائماً",
          "فقط عند استخدام JSON"
        ],
        0
      ]
    ]
  },
  {
    "id": 118,
    "title": "P18 — أمن قواعد البيانات ومنع SQL Injection",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "الاستعلام المعلّم يفصل نص SQL عن قيمة المستخدم؛ فلا تصبح القيمة جزءاً من تعليمات قاعدة البيانات."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "أنشئ قاعدة مؤقتة في الذاكرة ثم ابحث عن رحلة بالمعرف المعلّم.\n\n```python\nimport sqlite3\nc=sqlite3.connect(\":memory:\")\nc.execute(\"CREATE TABLE flights(id INTEGER)\")\nc.execute(\"INSERT INTO flights VALUES (1)\")\nprint(c.execute(\"SELECT id FROM flights WHERE id=?\", (1,)).fetchall())\n```\n\nالنتيجة [(1,)]؛ علامة ? مكان القيمة، والفاصلة تجعل (1,) صفاً من القيم."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "مراجعة التدريب",
        "أمن قواعد البيانات ومنع SQL Injection — أسئلة مراجعة معاد صياغتها من المنهج التدريبي. المحتوى التفصيلي السابق محفوظ في النسخة الاحتياطية."
      ],
      [
        "استعلامات SQLite الآمنة",
        "استخدم معاملات SQL بدلا من دمج مدخل المستخدم داخل نص الاستعلام. قاعدة البيانات هنا مؤقتة في الذاكرة وتحتوي أسماء وهمية."
      ],
      [
        "المختبر البرمجي",
        "احفظ الكود في p18_lab.py داخل مجلد التدريب ثم نفذ python p18_lab.py في Termux.",
        "import sqlite3\nfrom contextlib import closing\n\ndef lookup(name):\n    if not isinstance(name,str) or not 1 <= len(name) <= 100:\n        raise ValueError('Invalid name')\n    with closing(sqlite3.connect(':memory:')) as db:\n        db.execute('CREATE TABLE customers (name TEXT)')\n        db.executemany('INSERT INTO customers VALUES (?)', [('Ahmed',), (\"O'Brien\",)])\n        return db.execute('SELECT name FROM customers WHERE name = ?', (name,)).fetchall()\n\nif __name__ == '__main__':\n    print(lookup(\"O'Brien\"))\n"
      ],
      [
        "النتيجة والواجب",
        "النتيجة المتوقعة: [(\"O'Brien\",)]\nالواجب: ابحث عن اسم موجود وآخر غير موجود وتحقق من معالجة الفاصلة العليا.\nهذا نموذج محلي مستقل وليس اختبارا لنظام إنتاجي."
      ],
      [
        "فهم الاستعلام المعلّم بالتفصيل",
        "القيمة تمر كبيانات مستقلة عن بنية SQL؛ أسماء الأعمدة الديناميكية تحتاج قائمة مسموحة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اختبر اسما عاديا واسما يحتوي علامة اقتباس في قاعدة تجريبية؛ يجب التعامل مع كليهما كقيم نصية.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما الحماية الأساسية من SQL Injection؟",
        [
          "إخفاء الزر",
          "الاستعلامات المعلّمة",
          "تغيير المنفذ"
        ],
        1
      ],
      [
        "ما وظيفة Primary Key؟",
        [
          "حذف السجل",
          "تشفير الاتصال",
          "تمييز الصف"
        ],
        2
      ],
      [
        "ما وظيفة Foreign Key؟",
        [
          "ربط البيانات وفق قيود مرجعية",
          "زيادة سرعة الإنترنت",
          "توليد OTP"
        ],
        0
      ],
      [
        "ما معنى Rollback؟",
        [
          "نشر البيانات",
          "التراجع عن المعاملة",
          "إلغاء المصادقة"
        ],
        1
      ],
      [
        "ما معنى Commit؟",
        [
          "إيقاف DNS",
          "حذف الجدول",
          "تثبيت المعاملة"
        ],
        2
      ],
      [
        "كيف نعالج خيارات الفرز؟",
        [
          "ربطها بقائمة SQL ثابتة",
          "دمج النص الحر",
          "قبول كل المدخلات"
        ],
        0
      ],
      [
        "ما وظيفة mode=ro؟",
        [
          "تشفير الملف",
          "فتح قاعدة البيانات للقراءة فقط",
          "إلغاء القيود"
        ],
        1
      ],
      [
        "ما وظيفة CHECK؟",
        [
          "توليد رمز",
          "تغيير عنوان IP",
          "فرض قيد على القيم"
        ],
        2
      ],
      [
        "ما وظيفة integrity_check؟",
        [
          "فحص سلامة بنية SQLite",
          "إثبات غياب الثغرات",
          "تشفير النسخة"
        ],
        0
      ],
      [
        "لماذا نستخدم السنت؟",
        [
          "إخفاء السعر",
          "تقليل أخطاء حساب الكسور النقدية",
          "زيادة المقاعد"
        ],
        1
      ],
      [
        "ما وظيفة النسخة الاحتياطية؟",
        [
          "تغيير DNS",
          "إلغاء الصلاحيات",
          "المساعدة في الاستعادة"
        ],
        2
      ],
      [
        "هل القراءة فقط تغني عن التفويض؟",
        [
          "لا",
          "نعم دائماً",
          "فقط في SQLite"
        ],
        0
      ],
      [
        "كيف نبحث عن اسم يحوي فاصلة عليا؟",
        [
          "دمجه في SQL",
          "تمريره كمعامل",
          "حذف كل الأسماء"
        ],
        1
      ],
      [
        "ما فائدة أقل الصلاحيات؟",
        [
          "إلغاء التدقيق",
          "زيادة صلاحيات الجميع",
          "تقليل أثر الخلل"
        ],
        2
      ],
      [
        "هل نجاح اختبار SQL يثبت أمان التطبيق كله؟",
        [
          "لا",
          "نعم",
          "دائماً"
        ],
        0
      ]
    ]
  },
  {
    "id": 119,
    "title": "P19 — أمن XSS وترميز المخرجات",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "يجب عرض نص المستخدم كنص لا كتعليمات HTML. الترميز يعتمد على سياق العرض؛ ترميز HTML ليس حلاً لكل سياقات JavaScript."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "حوّل نصاً يحتوي علامات HTML إلى نص مرمز قبل عرضه في سياق HTML النصي.\n\n```python\nimport html\nprint(html.escape(\"<b>Hello</b>\"))\n```\n\nتظهر &lt;b&gt;Hello&lt;/b&gt; بدلاً من وسم قابل للتفسير."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "مراجعة التدريب",
        "مفاهيم مراجعة معاد صياغتها؛ الشرح الأصلي الكامل غير مدمج بعد."
      ],
      [
        "المفاهيم الأساسية",
        "XSS: تنفيذ محتوى برمجي غير موثوق في سياق صفحة\nStored XSS: محتوى غير موثوق مخزن يعرض لاحقاً\nReflected XSS: محتوى غير موثوق ينعكس في الاستجابة\nDOM XSS: خلل في معالجة البيانات داخل DOM\nOutput Encoding: ترميز البيانات وفق سياق العرض\ntextContent: عرض النص دون تفسيره كوسوم HTML\nSanitization: تنقية HTML المسموح به\nCSP: تقييد مصادر المحتوى والتنفيذ\nAutoescaping: ترميز المخرجات تلقائياً في القوالب\nHttpOnly: تقليل وصول JavaScript إلى ملف تعريف الارتباط"
      ],
      [
        "ترميز النص داخل HTML",
        "الترميز يحول العلامات إلى نص ظاهر بدلاً من تفسيرها كعناصر HTML. هذا المثال خاص بسياق النص وليس JavaScript أو URL."
      ],
      [
        "المختبر البرمجي",
        "شغل المثال محلياً في Termux باستخدام Python 3. البيانات اصطناعية.",
        "python - <<'PY'\nfrom html import escape\n\ndef render_comment(value):\n    if not isinstance(value, str) or not 1 <= len(value) <= 200:\n        raise ValueError('Invalid comment')\n    return '<p>' + escape(value, quote=True) + '</p>'\n\nif __name__ == '__main__':\n    print(render_comment('<b>Training</b>'))\nPY"
      ],
      [
        "النتيجة والواجب",
        "<p>&lt;b&gt;Training&lt;/b&gt;</p>\nجرب نصاً عادياً وعلامات HTML وتحقق من الترميز."
      ],
      [
        "فهم ترميز المخرجات بالتفصيل",
        "النص الذي يعرضه المتصفح يختلف عن تعليمات HTML؛ استخدم واجهات عرض نصية وترميزا مناسبا للسياق."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "أدخل نصا تجريبيا يحتوي أقواسا زاوية؛ تحقق من ظهوره كنص لا كعنصر HTML، واختبر في المتصفح.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ XSS؟",
        [
          "تقييد مصادر المحتوى والتنفيذ",
          "تنفيذ محتوى برمجي غير موثوق في سياق صفحة",
          "خلل في معالجة البيانات داخل DOM"
        ],
        1
      ],
      [
        "ما المقصود بـ Stored XSS؟",
        [
          "ترميز البيانات وفق سياق العرض",
          "ترميز المخرجات تلقائياً في القوالب",
          "محتوى غير موثوق مخزن يعرض لاحقاً"
        ],
        2
      ],
      [
        "ما المقصود بـ Reflected XSS؟",
        [
          "محتوى غير موثوق ينعكس في الاستجابة",
          "عرض النص دون تفسيره كوسوم HTML",
          "تقليل وصول JavaScript إلى ملف تعريف الارتباط"
        ],
        0
      ],
      [
        "ما المقصود بـ DOM XSS؟",
        [
          "تنقية HTML المسموح به",
          "خلل في معالجة البيانات داخل DOM",
          "تنفيذ محتوى برمجي غير موثوق في سياق صفحة"
        ],
        1
      ],
      [
        "ما المقصود بـ Output Encoding؟",
        [
          "محتوى غير موثوق مخزن يعرض لاحقاً",
          "تقييد مصادر المحتوى والتنفيذ",
          "ترميز البيانات وفق سياق العرض"
        ],
        2
      ],
      [
        "ما المقصود بـ textContent؟",
        [
          "عرض النص دون تفسيره كوسوم HTML",
          "ترميز المخرجات تلقائياً في القوالب",
          "محتوى غير موثوق ينعكس في الاستجابة"
        ],
        0
      ],
      [
        "ما المقصود بـ Sanitization؟",
        [
          "خلل في معالجة البيانات داخل DOM",
          "تنقية HTML المسموح به",
          "تقليل وصول JavaScript إلى ملف تعريف الارتباط"
        ],
        1
      ],
      [
        "ما المقصود بـ CSP؟",
        [
          "تنفيذ محتوى برمجي غير موثوق في سياق صفحة",
          "ترميز البيانات وفق سياق العرض",
          "تقييد مصادر المحتوى والتنفيذ"
        ],
        2
      ],
      [
        "ما المقصود بـ Autoescaping؟",
        [
          "ترميز المخرجات تلقائياً في القوالب",
          "عرض النص دون تفسيره كوسوم HTML",
          "محتوى غير موثوق مخزن يعرض لاحقاً"
        ],
        0
      ],
      [
        "ما المقصود بـ HttpOnly؟",
        [
          "تنقية HTML المسموح به",
          "تقليل وصول JavaScript إلى ملف تعريف الارتباط",
          "محتوى غير موثوق ينعكس في الاستجابة"
        ],
        1
      ]
    ]
  },
  {
    "id": 120,
    "title": "P20 — أمن الجلسات وCookies وCSRF",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "الجلسة تربط الطلب بهوية المستخدم. رمز CSRF يثبت أن الطلب المتغير للحالة يحمل قيمة متوقعة مرتبطة بالجلسة؛ لا يغني عن التحقق من الصلاحيات."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "قارن رمزين تدريبيين باستخدام مقارنة ثابتة الزمن.\n\n```python\nimport hmac\nprint(hmac.compare_digest(\"demo-token\", \"wrong-token\"))\n```\n\nFalse تعني رفض الطلب في هذا النموذج؛ استخدم رموزاً عشوائية في التطبيق الحقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "مراجعة التدريب",
        "مفاهيم مراجعة معاد صياغتها؛ الشرح الأصلي الكامل غير مدمج بعد."
      ],
      [
        "المفاهيم الأساسية",
        "Session: ربط الطلبات بهوية مصادق عليها\nSecure Cookie: إرسال ملف الارتباط عبر اتصال آمن\nHttpOnly: منع الوصول المعتاد للملف عبر JavaScript\nSameSite: تقييد إرسال ملفات الارتباط عبر المواقع\nCSRF: استغلال اعتماد المتصفح لتنفيذ طلب غير مقصود\nCSRF Token: رمز للتحقق من شرعية الطلب\nSession Rotation: تجديد معرف الجلسة بعد المصادقة\nLogout: إبطال الجلسة على الخادم\nSession Expiry: إنهاء صلاحية الجلسة بعد مدة محددة\nOrigin Validation: التحقق من مصدر الطلب"
      ],
      [
        "حماية الجلسة وCSRF",
        "يتحقق النموذج من المصدر والرمز وعمر الجلسة والخمول والإلغاء. الزمن افتراضي ولا توجد Cookies أو خدمة HTTP فعلية."
      ],
      [
        "المختبر البرمجي",
        "شغل المثال محلياً في Termux باستخدام Python 3. البيانات اصطناعية.",
        "python - <<'PY'\nimport secrets\nimport hmac\n\nclass Session:\n    def __init__(self, now):\n        self.csrf = secrets.token_urlsafe(32)\n        self.created = self.last = now\n        self.revoked = False\n\n    def authorize(self, now, origin, token):\n        if self.revoked or now < self.last or now-self.created >= 7200 or now-self.last >= 900:\n            return False\n        if origin != 'http://127.0.0.1:9020' or not isinstance(token, str) or not token.isascii() or len(token)>128:\n            return False\n        if not hmac.compare_digest(self.csrf, token):\n            return False\n        self.last = now\n        return True\n\nif __name__ == '__main__':\n    s = Session(0)\n    print(s.authorize(10, 'http://127.0.0.1:9020', s.csrf))\n    print(s.authorize(11, 'http://127.0.0.1:9020', 'wrong'))\nPY"
      ],
      [
        "النتيجة والواجب",
        "True ثم False\nاختبر انتهاء الخمول وإلغاء الجلسة ومصدر طلب مختلف."
      ],
      [
        "فهم الجلسة بالتفصيل",
        "Cookie تحمل معرف الجلسة، ورمز CSRF يحمي الطلبات المغيرة للحالة؛ لكل منهما وظيفة مختلفة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن طلبا صحيحا وآخر بلا رمز CSRF في المختبر؛ تحقق من الرفض ومن انتهاء الجلسة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ Session؟",
        [
          "إبطال الجلسة على الخادم",
          "تقييد إرسال ملفات الارتباط عبر المواقع",
          "ربط الطلبات بهوية مصادق عليها"
        ],
        2
      ],
      [
        "ما المقصود بـ Secure Cookie؟",
        [
          "إرسال ملف الارتباط عبر اتصال آمن",
          "استغلال اعتماد المتصفح لتنفيذ طلب غير مقصود",
          "إنهاء صلاحية الجلسة بعد مدة محددة"
        ],
        0
      ],
      [
        "ما المقصود بـ HttpOnly؟",
        [
          "رمز للتحقق من شرعية الطلب",
          "منع الوصول المعتاد للملف عبر JavaScript",
          "التحقق من مصدر الطلب"
        ],
        1
      ],
      [
        "ما المقصود بـ SameSite؟",
        [
          "تجديد معرف الجلسة بعد المصادقة",
          "ربط الطلبات بهوية مصادق عليها",
          "تقييد إرسال ملفات الارتباط عبر المواقع"
        ],
        2
      ],
      [
        "ما المقصود بـ CSRF؟",
        [
          "استغلال اعتماد المتصفح لتنفيذ طلب غير مقصود",
          "إبطال الجلسة على الخادم",
          "إرسال ملف الارتباط عبر اتصال آمن"
        ],
        0
      ],
      [
        "ما المقصود بـ CSRF Token؟",
        [
          "منع الوصول المعتاد للملف عبر JavaScript",
          "رمز للتحقق من شرعية الطلب",
          "إنهاء صلاحية الجلسة بعد مدة محددة"
        ],
        1
      ],
      [
        "ما المقصود بـ Session Rotation؟",
        [
          "التحقق من مصدر الطلب",
          "تقييد إرسال ملفات الارتباط عبر المواقع",
          "تجديد معرف الجلسة بعد المصادقة"
        ],
        2
      ],
      [
        "ما المقصود بـ Logout؟",
        [
          "إبطال الجلسة على الخادم",
          "ربط الطلبات بهوية مصادق عليها",
          "استغلال اعتماد المتصفح لتنفيذ طلب غير مقصود"
        ],
        0
      ],
      [
        "ما المقصود بـ Session Expiry؟",
        [
          "رمز للتحقق من شرعية الطلب",
          "إنهاء صلاحية الجلسة بعد مدة محددة",
          "إرسال ملف الارتباط عبر اتصال آمن"
        ],
        1
      ],
      [
        "ما المقصود بـ Origin Validation؟",
        [
          "تجديد معرف الجلسة بعد المصادقة",
          "منع الوصول المعتاد للملف عبر JavaScript",
          "التحقق من مصدر الطلب"
        ],
        2
      ]
    ]
  },
  {
    "id": 121,
    "title": "P21 — أمن التحكم في الوصول وBOLA",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "BOLA تحدث عندما يسمح الخادم بالوصول إلى مورد دون التحقق من حق المستخدم فيه. معرفة رقم الحجز ليست إذناً."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "قارن هوية العميل بمالك حجز تجريبي.\n\n```python\nbooking={\"owner\":\"B\"}\nprint(\"allow\" if booking[\"owner\"]==\"A\" else \"deny\")\n```\n\ndeny؛ أضف اختبارات للمالك وغير المالك والأدوار المصرح بها."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "مراجعة التدريب",
        "مفاهيم مراجعة معاد صياغتها؛ الشرح الأصلي الكامل غير مدمج بعد."
      ],
      [
        "المفاهيم الأساسية",
        "BOLA: غياب التحقق من صلاحية الوصول إلى المورد\nBFLA: غياب التحقق من صلاحية تنفيذ الوظيفة\nOwnership Check: التحقق من ملكية المورد\nRBAC: تحديد الأذونات حسب الدور\nServer-side Authorization: فرض الصلاحيات على الخادم\nHorizontal Escalation: الوصول إلى موارد مستخدم آخر بمستوى مماثل\nVertical Escalation: الوصول إلى وظائف دور أعلى\nDeny by Default: رفض الطلب عند غياب الإذن\nTenant Isolation: عزل بيانات المؤسسات أو المستأجرين\nNegative Test: اختبار رفض الوصول غير المصرح"
      ],
      [
        "عزل الموارد والصلاحيات",
        "تحقق من المؤسسة أولاً ثم الدور والملكية أو تعيين الوكيل. هوية المستخدم هنا بيانات موثوقة افتراضية وليست مصادقة فعلية."
      ],
      [
        "المختبر البرمجي",
        "شغل المثال محلياً في Termux باستخدام Python 3. البيانات اصطناعية.",
        "python - <<'PY'\ndef can_read(user, booking):\n    if not user or user['tenant'] != booking['tenant']:\n        return False\n    role = user['role']\n    if role == 'admin':\n        return user.get('mfa') is True\n    if role == 'customer':\n        return user['id'] == booking['owner']\n    if role == 'agent':\n        return user['id'] == booking['agent']\n    return False\n\nif __name__ == '__main__':\n    booking = dict(tenant=10, owner=1, agent=3)\n    print(can_read(dict(tenant=10, id=1, role='customer'), booking))\n    print(can_read(dict(tenant=10, id=2, role='customer'), booking))\nPY"
      ],
      [
        "النتيجة والواجب",
        "True ثم False\nاختبر مستخدماً آخر داخل المؤسسة ومديراً دون MFA."
      ],
      [
        "فهم ملكية المورد بالتفصيل",
        "معرف الحجز ليس سرا ولا إذنا؛ قرار الوصول يجب أن يستند إلى الهوية والملكية."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اختبر حجزك التجريبي وحجز حساب آخر؛ تحقق من عدم كشف بيانات المورد المرفوض.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ BOLA؟",
        [
          "غياب التحقق من صلاحية الوصول إلى المورد",
          "رفض الطلب عند غياب الإذن",
          "تحديد الأذونات حسب الدور"
        ],
        0
      ],
      [
        "ما المقصود بـ BFLA؟",
        [
          "فرض الصلاحيات على الخادم",
          "غياب التحقق من صلاحية تنفيذ الوظيفة",
          "عزل بيانات المؤسسات أو المستأجرين"
        ],
        1
      ],
      [
        "ما المقصود بـ Ownership Check؟",
        [
          "اختبار رفض الوصول غير المصرح",
          "الوصول إلى موارد مستخدم آخر بمستوى مماثل",
          "التحقق من ملكية المورد"
        ],
        2
      ],
      [
        "ما المقصود بـ RBAC؟",
        [
          "تحديد الأذونات حسب الدور",
          "غياب التحقق من صلاحية الوصول إلى المورد",
          "الوصول إلى وظائف دور أعلى"
        ],
        0
      ],
      [
        "ما المقصود بـ Server-side Authorization؟",
        [
          "رفض الطلب عند غياب الإذن",
          "فرض الصلاحيات على الخادم",
          "غياب التحقق من صلاحية تنفيذ الوظيفة"
        ],
        1
      ],
      [
        "ما المقصود بـ Horizontal Escalation؟",
        [
          "التحقق من ملكية المورد",
          "عزل بيانات المؤسسات أو المستأجرين",
          "الوصول إلى موارد مستخدم آخر بمستوى مماثل"
        ],
        2
      ],
      [
        "ما المقصود بـ Vertical Escalation؟",
        [
          "الوصول إلى وظائف دور أعلى",
          "تحديد الأذونات حسب الدور",
          "اختبار رفض الوصول غير المصرح"
        ],
        0
      ],
      [
        "ما المقصود بـ Deny by Default؟",
        [
          "غياب التحقق من صلاحية الوصول إلى المورد",
          "رفض الطلب عند غياب الإذن",
          "فرض الصلاحيات على الخادم"
        ],
        1
      ],
      [
        "ما المقصود بـ Tenant Isolation؟",
        [
          "الوصول إلى موارد مستخدم آخر بمستوى مماثل",
          "غياب التحقق من صلاحية تنفيذ الوظيفة",
          "عزل بيانات المؤسسات أو المستأجرين"
        ],
        2
      ],
      [
        "ما المقصود بـ Negative Test؟",
        [
          "اختبار رفض الوصول غير المصرح",
          "الوصول إلى وظائف دور أعلى",
          "التحقق من ملكية المورد"
        ],
        0
      ]
    ]
  },
  {
    "id": 122,
    "title": "P22 — أمن رفع الملفات",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "اسم الملف ونوع MIME المرسل ليسا دليلاً موثوقاً. افحص الحجم والمحتوى وخزن الملف باسم يولده الخادم خارج مجلد النشر."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "اختبر ملفاً نصياً صغيراً في الذاكرة دون كتابة ملف حقيقي.\n\n```python\ndata=b\"training note\"\nprint(len(data)<=4096 and bool(data.decode(\"utf-8\")))\n```\n\nTrue في هذا المثال فقط؛ لا يعد فحص UTF-8 فحصاً للبرمجيات الضارة."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "مراجعة التدريب",
        "مفاهيم مراجعة معاد صياغتها؛ الشرح الأصلي الكامل غير مدمج بعد."
      ],
      [
        "المفاهيم الأساسية",
        "Size Limit: تقييد حجم الملف المرفوع\nAllowlist: تحديد أنواع الملفات المقبولة\nFile Signature: فحص البنية أو التوقيع الفعلي للملف\nPrivate Storage: تخزين الملفات خارج المجلد العام\nGenerated Filename: توليد اسم تخزين مستقل عن اسم العميل\nMalware Scan: فحص المحتوى بحثاً عن برمجيات ضارة\nAuthorization: التحقق من إذن رفع الملف أو تنزيله\nQuarantine: عزل الملف قبل إتاحته\nContent-Disposition: تحديد طريقة عرض الملف أو تنزيله\nQuota: تقييد إجمالي مساحة التخزين للمستخدم"
      ],
      [
        "التحقق من الملفات",
        "نقبل نص UTF-8 فقط بحد 4096 بايت ونحسب SHA-256. لا نحفظ الملف ولا نفحصه بمضاد فيروسات."
      ],
      [
        "المختبر البرمجي",
        "شغل المثال محلياً في Termux باستخدام Python 3. البيانات اصطناعية.",
        "python - <<'PY'\nfrom pathlib import PurePath\nfrom hashlib import sha256\n\ndef validate(name, mime, data):\n    if not isinstance(name, str) or PurePath(name).suffix.lower() != '.txt' or mime != 'text/plain':\n        raise ValueError('File type')\n    if not isinstance(data, bytes) or not 1 <= len(data) <= 4096:\n        raise ValueError('File size')\n    text = data.decode('utf-8')\n    if any(ord(c)<32 and c not in '\\r\\n\\t' for c in text):\n        raise ValueError('Control character')\n    return sha256(data).hexdigest()\n\nif __name__ == '__main__':\n    print(validate('note.txt', 'text/plain', b'Training'))\nPY"
      ],
      [
        "النتيجة والواجب",
        "بصمة SHA-256 من 64 خانة\nاختبر امتداداً مرفوضاً وملفاً كبيراً ومحرفاً غير مسموح."
      ],
      [
        "فهم رفع الملفات بالتفصيل",
        "الامتداد وحده غير كاف؛ تحقق من المحتوى والحجم والتخزين الخاص."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "جرب ملفا نصيا سليما وملفا يتجاوز الحد في المختبر؛ تحقق من رفض الثاني وعدم نشر الملفات مباشرة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ Size Limit؟",
        [
          "عزل الملف قبل إتاحته",
          "تقييد حجم الملف المرفوع",
          "تخزين الملفات خارج المجلد العام"
        ],
        1
      ],
      [
        "ما المقصود بـ Allowlist؟",
        [
          "تحديد طريقة عرض الملف أو تنزيله",
          "توليد اسم تخزين مستقل عن اسم العميل",
          "تحديد أنواع الملفات المقبولة"
        ],
        2
      ],
      [
        "ما المقصود بـ File Signature؟",
        [
          "فحص البنية أو التوقيع الفعلي للملف",
          "فحص المحتوى بحثاً عن برمجيات ضارة",
          "تقييد إجمالي مساحة التخزين للمستخدم"
        ],
        0
      ],
      [
        "ما المقصود بـ Private Storage؟",
        [
          "التحقق من إذن رفع الملف أو تنزيله",
          "تخزين الملفات خارج المجلد العام",
          "تقييد حجم الملف المرفوع"
        ],
        1
      ],
      [
        "ما المقصود بـ Generated Filename؟",
        [
          "عزل الملف قبل إتاحته",
          "تحديد أنواع الملفات المقبولة",
          "توليد اسم تخزين مستقل عن اسم العميل"
        ],
        2
      ],
      [
        "ما المقصود بـ Malware Scan؟",
        [
          "فحص المحتوى بحثاً عن برمجيات ضارة",
          "تحديد طريقة عرض الملف أو تنزيله",
          "فحص البنية أو التوقيع الفعلي للملف"
        ],
        0
      ],
      [
        "ما المقصود بـ Authorization؟",
        [
          "تخزين الملفات خارج المجلد العام",
          "التحقق من إذن رفع الملف أو تنزيله",
          "تقييد إجمالي مساحة التخزين للمستخدم"
        ],
        1
      ],
      [
        "ما المقصود بـ Quarantine؟",
        [
          "تقييد حجم الملف المرفوع",
          "توليد اسم تخزين مستقل عن اسم العميل",
          "عزل الملف قبل إتاحته"
        ],
        2
      ],
      [
        "ما المقصود بـ Content-Disposition؟",
        [
          "تحديد طريقة عرض الملف أو تنزيله",
          "تحديد أنواع الملفات المقبولة",
          "فحص المحتوى بحثاً عن برمجيات ضارة"
        ],
        0
      ],
      [
        "ما المقصود بـ Quota؟",
        [
          "التحقق من إذن رفع الملف أو تنزيله",
          "تقييد إجمالي مساحة التخزين للمستخدم",
          "فحص البنية أو التوقيع الفعلي للملف"
        ],
        1
      ]
    ]
  },
  {
    "id": 123,
    "title": "P23 — أمن المسارات والملفات ومنع SSRF المتقدم",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "استخدم معرفات ثابتة بدلاً من مسارات يحددها المستخدم. وفي الاتصالات الصادرة تحقق من الوجهة الفعلية وسياسة الشبكة؛ قائمة الأسماء وحدها لا تمنع SSRF."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "اختبر معرفاً غير موجود في قائمة موارد تدريبية.\n\n```python\ndocs={\"guide\":\"guide.txt\"}\nprint(docs.get(\"unknown\", \"deny\"))\n```\n\ndeny؛ لا يتم فتح أي ملف أو إجراء اتصال خارجي."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "الاختبار الموسع — أمن المسارات والملفات ومنع SSRF المتقدم",
        "استخدم معرفات ثابتة للملفات، تحقق من المسار الفعلي وحدود المجلد، وقيّد الاتصالات الصادرة بقائمة وجهات معتمدة.\nالمحتوى السابق محفوظ كملحق؛ الاختبار الجديد يغطي موضوع التدريب الموسع."
      ],
      [
        "الهدف",
        "حاك عداد طلبات ضمن نافذة زمنية واحدة"
      ],
      [
        "التطبيق العملي",
        "انسخ الأمر إلى Termux. هذا نموذج محلي مستقل لا يتصل بأي موقع.",
        "python - <<'PY'\nlimit=3\nfor count in range(1,6):\n    print(200 if count<=limit else 429)\nPY"
      ],
      [
        "التحقق",
        "200 ثلاث مرات ثم 429 مرتين"
      ],
      [
        "المهمة",
        "غيّر إحدى القيم التجريبية وسجل النتيجة وقارنها بالمتوقع."
      ],
      [
        "مسارات الملفات وسياسة الاتصال",
        "استخدم معرف مستند ثابتاً بدلاً من مسار يختاره المستخدم. تحقق من المسار النهائي بعد resolve ومن وجود الملف. قائمة المزودين تعيد عنواناً ثابتاً فقط ولا تنفذ اتصالاً."
      ],
      [
        "المختبر البرمجي المحلي",
        "احفظ الكود في ملف Python وشغله محلياً باستخدام Termux.",
        "from pathlib import Path\n\nDOCUMENTS = {'help': 'help.txt', 'terms': 'terms.txt'}\nPROVIDERS = {'airline': 'https://airline.example/api'}\n\ndef document(root, key):\n    if not isinstance(key, str) or key not in DOCUMENTS:\n        return None\n    root = Path(root).resolve()\n    path = (root / DOCUMENTS[key]).resolve()\n    return path if path.is_relative_to(root) and path.is_file() else None\n\ndef provider(key):\n    return PROVIDERS.get(key) if isinstance(key, str) else None\n\nif __name__ == '__main__':\n    print(provider('airline'), provider('unknown'))\n"
      ],
      [
        "الواجب العملي والتحقق",
        "أنشئ ملف help.txt داخل مجلد مؤقت، ثم اختبر معرفاً معروفاً وآخر مجهولاً. تحقق من رفض المزود غير المعتمد."
      ],
      [
        "فهم حدود الملفات والاتصال بالتفصيل",
        "معرف ثابت للملف يقلل التعامل مع المسارات الحرة؛ الوجهات الصادرة تحتاج سياسة مستقلة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اختبر معرف مستند معروف وآخر غير معروف؛ تحقق من الرفض دون قراءة ملفات خارج مجلد المختبر.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ Path Traversal؟",
        [
          "تشفير الاتصال",
          "توزيع عناوين IP",
          "تجاوز حدود مسارات الملفات"
        ],
        2
      ],
      [
        "ما المقصود بـ SSRF؟",
        [
          "التحكم غير المصرح به في وجهة طلبات الخادم",
          "مشكلة كلمة المرور",
          "مشكلة الشاشة"
        ],
        0
      ],
      [
        "ما وظيفة Allowlist؟",
        [
          "إيقاف الإنترنت",
          "تحديد الموارد المسموح بها",
          "حذف الملفات"
        ],
        1
      ],
      [
        "ما وظيفة resolve في Python؟",
        [
          "تشفير الملف",
          "حذف المجلد",
          "تحديد المسار الفعلي"
        ],
        2
      ],
      [
        "ما معنى Outbound؟",
        [
          "الاتصال الصادر",
          "الاتصال الوارد",
          "التخزين"
        ],
        0
      ],
      [
        "أين تحفظ النسخ الاحتياطية الحساسة؟",
        [
          "صفحة تسجيل الدخول",
          "تخزين خاص محمي",
          "المجلد العام"
        ],
        1
      ],
      [
        "ما وظيفة Egress Filtering؟",
        [
          "زيادة مساحة التخزين",
          "تغيير الخط",
          "تقييد الاتصالات الصادرة"
        ],
        2
      ],
      [
        "هل يجب التحقق من إعادة توجيه الطلبات؟",
        [
          "نعم",
          "لا",
          "ليس ضرورياً"
        ],
        0
      ],
      [
        "هل قائمة الوجهات وحدها حماية إنتاجية متكاملة؟",
        [
          "دائماً",
          "لا",
          "نعم"
        ],
        1
      ],
      [
        "ما السياسة الافتراضية المناسبة للوجهات المجهولة؟",
        [
          "السماح",
          "التجاهل",
          "الرفض"
        ],
        2
      ]
    ],
    "legacyQuiz": [
      [
        "ماذا يعني 429؟",
        [
          "نجاح",
          "طلبات كثيرة",
          "ملف مفقود"
        ],
        1
      ],
      [
        "هل نجاح النموذج يثبت حماية موقع حقيقي؟",
        [
          "نعم",
          "لا، يلزم اختبار مصرح به للنظام الفعلي",
          "دائما"
        ],
        1
      ]
    ],
    "legacyTitle": "P23 — تحديد معدل الطلبات"
  },
  {
    "id": 124,
    "title": "P24 — أمن تنفيذ الأوامر والعمليات البرمجية",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "لا تحول مدخل المستخدم إلى أمر نظام. اربط معرف المهمة بوظيفة ثابتة، وحدد الصلاحيات والوقت والموارد."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "نفذ وظيفة حسابية ثابتة من قائمة وظائف مسموحة.\n\n```python\njobs={\"count\":lambda:len([1,2,3])}\nprint(jobs[\"count\"]())\n```\n\n3؛ لا يوجد shell أو تنفيذ لنص المستخدم."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "الاختبار الموسع — أمن تنفيذ الأوامر والعمليات البرمجية",
        "استخدم وظائف ثابتة ومعاملات محددة و shell=False وحدود زمنية وصلاحيات محدودة. لا يعد ذلك عزلاً كاملاً.\nالمحتوى السابق محفوظ كملحق؛ الاختبار الجديد يغطي موضوع التدريب الموسع."
      ],
      [
        "الهدف",
        "سجل القرار دون حفظ الرموز السرية"
      ],
      [
        "التطبيق العملي",
        "انسخ الأمر إلى Termux. هذا نموذج محلي مستقل لا يتصل بأي موقع.",
        "python - <<'PY'\nimport json\nevent={\"actor\":\"demo-A\",\"action\":\"read_booking\",\"status\":403}\nprint(json.dumps(event))\nPY"
      ],
      [
        "التحقق",
        "سجل JSON يتضمن 403"
      ],
      [
        "المهمة",
        "غيّر إحدى القيم التجريبية وسجل النتيجة وقارنها بالمتوقع."
      ],
      [
        "تشغيل العمليات بضوابط",
        "تربط قائمة السماح كل مهمة بكود ثابت لا يتحكم المستخدم فيه. shell=False يمنع تفسير وسيط عبر الصدفة، والمهلة تحد زمن الانتظار. لا يمثل ذلك عزلاً كاملاً للعمليات."
      ],
      [
        "المختبر البرمجي المحلي",
        "احفظ الكود في ملف Python وشغله محلياً باستخدام Termux.",
        "import subprocess\nimport sys\n\nJOBS = {'health': 'print(\"healthy\")', 'report': 'print(\"bookings: 15\")'}\n\ndef run_job(job):\n    if not isinstance(job, str) or job not in JOBS:\n        return 'denied'\n    try:\n        result = subprocess.run([sys.executable, '-c', JOBS[job]],\n                                shell=False, capture_output=True, text=True,\n                                timeout=3, check=True)\n        return result.stdout.strip()\n    except (subprocess.SubprocessError, OSError):\n        return 'failed'\n\nif __name__ == '__main__':\n    print(run_job('health'), run_job('unknown'))\n"
      ],
      [
        "الواجب العملي والتحقق",
        "شغل health ثم report ثم مهمة مجهولة. قارن النتائج وتحقق من رفض المهمة غير المعتمدة."
      ],
      [
        "فهم تشغيل العمليات بالتفصيل",
        "ربط المهمة بوظيفة ثابتة يقلل خطر تفسير مدخلات المستخدم كأوامر؛ المهلة ليست عزلا كاملا."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اختبر مهمة مسموحة ومعرفا غير معروف؛ تحقق من رفض الثاني وعدم تشغيل عملية جديدة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما المقصود بـ Command Injection؟",
        [
          "خلل يسمح بتنفيذ أوامر غير مقصودة",
          "خلل DNS",
          "خلل تصميم"
        ],
        0
      ],
      [
        "ما وظيفة PID؟",
        [
          "تشفير الملفات",
          "تعريف العملية",
          "تحديد كلمة المرور"
        ],
        1
      ],
      [
        "ما وظيفة STDOUT؟",
        [
          "حذف الملفات",
          "توزيع IP",
          "المخرجات القياسية"
        ],
        2
      ],
      [
        "ما وظيفة Timeout؟",
        [
          "تحديد مدة انتظار التنفيذ",
          "تغيير اسم البرنامج",
          "زيادة الصلاحيات"
        ],
        0
      ],
      [
        "ماذا يعني shell=False؟",
        [
          "إلغاء Python",
          "عدم استخدام مفسر Shell في الاستدعاء",
          "إيقاف الخادم"
        ],
        1
      ],
      [
        "ما الطريقة الأفضل لتحديد العمليات؟",
        [
          "إلغاء التحقق",
          "قبول جميع الأوامر",
          "قائمة وظائف مسموح بها"
        ],
        2
      ],
      [
        "هل يفضل تشغيل العامل بصلاحيات محدودة؟",
        [
          "نعم",
          "لا",
          "يجب تشغيله كمدير دائماً"
        ],
        0
      ],
      [
        "ما وظيفة Bandit؟",
        [
          "إدارة الراوتر",
          "تحليل أنماط المخاطر في كود Python",
          "إنشاء حسابات"
        ],
        1
      ],
      [
        "هل shell=False يكفي وحده لجميع الحالات؟",
        [
          "دائماً",
          "نعم",
          "لا"
        ],
        2
      ],
      [
        "ما وظيفة Job Queue؟",
        [
          "تنظيم المهام المنتظرة للتنفيذ",
          "تشفير الشبكة",
          "حذف السجلات"
        ],
        0
      ]
    ],
    "legacyQuiz": [
      [
        "ما الذي لا ينبغي تسجيله؟",
        [
          "الحالة",
          "نوع الحدث",
          "رمز المصادقة السري"
        ],
        2
      ],
      [
        "هل نجاح النموذج يثبت حماية موقع حقيقي؟",
        [
          "نعم",
          "لا، يلزم اختبار مصرح به للنظام الفعلي",
          "دائما"
        ],
        1
      ]
    ],
    "legacyTitle": "P24 — تسجيل أحداث API"
  },
  {
    "id": 125,
    "title": "P25 — المشروع المتكامل لأمن تطبيقات الويب وAPI",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "المشروع يجمع التحقق من الهوية والملكية والسعر المحسوب في الخادم ومنع تكرار الدفع. كل قاعدة تحتاج اختبار نجاح وفشل."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "احسب السعر بوحدة السنت من سعر ثابت وكمية مسموحة.\n\n```python\nprice_cents=25000\nquantity=2\nassert 1<=quantity<=4\nprint(price_cents*quantity)\n```\n\n50000 سنت؛ هذا حساب تدريبي وليس عملية دفع. اختبر أيضاً الملكية والتكرار في المختبر الأصلي."
      ],
      [
        "مراجعة وفحص الفهم",
        "توقع النتيجة قبل التنفيذ. ثم غيّر قيمة تدريبية واحدة وقارن النتيجة بالتوقع. اشرح ما الذي يثبته الاختبار وما الذي لا يثبته."
      ],
      [
        "الاختبار الموسع — المشروع المتكامل لأمن تطبيقات الويب وAPI",
        "تحقق من ملكية الحجز واحتسب السعر على الخادم واستخدم استعلامات معلّمة ومنع تكرار الدفع وسجل الأحداث.\nالمحتوى السابق محفوظ كملحق؛ الاختبار الجديد يغطي موضوع التدريب الموسع."
      ],
      [
        "الهدف",
        "اجمع اختبارات الملكية والصلاحية والمدخلات في نموذج واحد"
      ],
      [
        "التطبيق العملي",
        "انسخ الأمر إلى Termux. هذا نموذج محلي مستقل لا يتصل بأي موقع.",
        "python - <<'PY'\ndef check(user,owner,role,airport):\n    if not user: return 401\n    if user!=owner and role!=\"admin\": return 403\n    if airport not in {\"ADE\",\"JED\"}: return 400\n    return 200\ncases=[((None,\"A\",\"user\",\"ADE\"),401),((\"B\",\"A\",\"user\",\"ADE\"),403),((\"A\",\"A\",\"user\",\"XYZ\"),400),((\"A\",\"A\",\"user\",\"ADE\"),200)]\nfor args,expected in cases: assert check(*args)==expected\nprint(\"4/4 passed\")\nPY"
      ],
      [
        "التحقق",
        "4/4 passed"
      ],
      [
        "المهمة",
        "غيّر إحدى القيم التجريبية وسجل النتيجة وقارنها بالمتوقع."
      ],
      [
        "مشروع حجز محلي",
        "يحسب الخادم السعر بالسنتات ويستخدم معاملات SQLite. قراءة الحجز مشروطة بالمالك، والدفع الاصطناعي يتطلب دور المدير وMFA ويمنع التكرار. الهوية هنا مدخل تدريبي موثوق وليست مصادقة حقيقية."
      ],
      [
        "المختبر البرمجي المحلي",
        "احفظ الكود في ملف Python وشغله محلياً باستخدام Termux.",
        "import sqlite3\n\nclass BookingLab:\n    def __init__(self):\n        self.db = sqlite3.connect(':memory:')\n        self.db.execute('CREATE TABLE bookings (id INTEGER PRIMARY KEY, owner TEXT, total INTEGER, paid INTEGER DEFAULT 0)')\n    def book(self, owner, quantity):\n        if not isinstance(owner, str) or not owner or type(quantity) is not int or not 1 <= quantity <= 4:\n            return None\n        with self.db:\n            return self.db.execute('INSERT INTO bookings(owner,total) VALUES (?,?)', (owner, 25000 * quantity)).lastrowid\n    def read(self, owner, booking):\n        return self.db.execute('SELECT total,paid FROM bookings WHERE id=? AND owner=?', (booking, owner)).fetchone()\n    def pay(self, role, mfa, booking):\n        if role != 'admin' or mfa is not True:\n            return False\n        with self.db:\n            return self.db.execute('UPDATE bookings SET paid=1 WHERE id=? AND paid=0', (booking,)).rowcount == 1\n\nif __name__ == '__main__':\n    lab = BookingLab()\n    b = lab.book('customer_a', 2)\n    print(lab.read('customer_a', b), lab.read('customer_b', b))\n    lab.db.close()\n"
      ],
      [
        "الواجب العملي والتحقق",
        "أنشئ حجزاً بكمية 2 وتحقق من 50000 سنت. جرب القراءة بحساب آخر، والدفع دون MFA ثم الدفع مرتين."
      ],
      [
        "فهم تكامل الضوابط بالتفصيل",
        "صحة السعر والملكية وحالة الدفع قواعد منفصلة يجب أن تتكامل في المعاملة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اختبر حجزا صحيحا ثم تكرار طلب الدفع التجريبي؛ تحقق من عدم تسجيل دفعتين لنفس العملية.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "أين يجب احتساب سعر الحجز؟",
        [
          "واجهة العميل",
          "الخادم",
          "عنوان URL"
        ],
        1
      ],
      [
        "ما الحماية الأساسية من SQL Injection؟",
        [
          "إخفاء الصفحة",
          "تغيير المنفذ",
          "Parameterized Queries"
        ],
        2
      ],
      [
        "ما الحماية من BOLA؟",
        [
          "التحقق من ملكية المورد",
          "تغيير التصميم",
          "زيادة سرعة الخادم"
        ],
        0
      ],
      [
        "ما المقصود بالدفاع متعدد الطبقات؟",
        [
          "استخدام كلمة مرور واحدة",
          "استخدام ضوابط أمنية متعددة",
          "تعطيل السجلات"
        ],
        1
      ],
      [
        "ما وظيفة MFA؟",
        [
          "تخزين الملفات",
          "تشفير الصور",
          "التحقق باستخدام عوامل متعددة"
        ],
        2
      ],
      [
        "كيف نمنع تكرار الدفع؟",
        [
          "التحقق من الحالة وقيد UNIQUE",
          "حذف الحساب",
          "إخفاء السعر"
        ],
        0
      ],
      [
        "ما معنى HTTP 409؟",
        [
          "نجاح",
          "تعارض مع حالة المورد",
          "مصادقة مطلوبة"
        ],
        1
      ],
      [
        "ما وظيفة Audit Log؟",
        [
          "تغيير الأسعار",
          "تشفير الصور",
          "تسجيل الأحداث"
        ],
        2
      ],
      [
        "هل نجاح الاختبارات يثبت غياب جميع الثغرات؟",
        [
          "لا",
          "دائماً",
          "نعم"
        ],
        0
      ],
      [
        "ما وظيفة WAF؟",
        [
          "إدارة الملفات",
          "المساعدة في حماية تطبيقات الويب",
          "إصدار التذاكر"
        ],
        1
      ],
      [
        "ما الحماية المناسبة للملفات الحساسة؟",
        [
          "مجلد عام",
          "إرسالها للجميع",
          "تخزين خاص مع صلاحيات"
        ],
        2
      ],
      [
        "ما وظيفة Egress Filtering؟",
        [
          "تقييد الاتصالات الصادرة",
          "حساب الأسعار",
          "إدارة المستخدمين"
        ],
        0
      ],
      [
        "هل يجب التحقق من صلاحيات الإدارة على الخادم؟",
        [
          "لا",
          "نعم",
          "فقط في التطبيق"
        ],
        1
      ],
      [
        "ما وظيفة Bandit؟",
        [
          "فحص الراوتر",
          "توليد كلمات المرور",
          "تحليل مخاطر كود Python"
        ],
        2
      ],
      [
        "ماذا يحدث بعد إصلاح الثغرة؟",
        [
          "إعادة الاختبار والتحقق",
          "تجاهلها",
          "حذف التقرير"
        ],
        0
      ]
    ],
    "legacyQuiz": [
      [
        "ما معيار نجاح المراجعة؟",
        [
          "مطابقة النتائج المتوقعة",
          "إخفاء الفشل",
          "قبول كل الطلبات"
        ],
        0
      ],
      [
        "هل نجاح النموذج يثبت حماية موقع حقيقي؟",
        [
          "نعم",
          "لا، يلزم اختبار مصرح به للنظام الفعلي",
          "دائما"
        ],
        1
      ]
    ],
    "legacyTitle": "P25 — مشروع مراجعة أمن API"
  },
  {
    "id": 126,
    "title": "P26 — إنشاء مركز العمليات الأمنية SOC",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "مركز العمليات الأمنية فريق يراقب الأحداث ويقرر ما يستحق التحقيق. فشل تسجيل الدخول مرة واحدة ليس حادثاً مؤكداً."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\nevents=[(\"login_failed\",1),(\"audit_disabled\",3)]\nfor name,severity in events:\n    if severity>=3: print(name)\n```\n\nالنتيجة المتوقعة: audit_disabled\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الاختبار الموسع — إنشاء مركز العمليات الأمنية SOC",
        "اجمع الأحداث وصنفها وفرز التنبيهات ثم تحقق من الحوادث واحتوها ووثق المعالجة. لا تحفظ كلمات المرور أو OTP في السجلات.\nالمحتوى السابق محفوظ كملحق؛ الاختبار الجديد يغطي موضوع التدريب الموسع."
      ],
      [
        "الهدف",
        "حساب بصمة الدليل ومقارنة النسخة دون تعديل الأصل"
      ],
      [
        "التطبيق العملي",
        "نفذ النموذج المحلي باستخدام Python. البيانات اصطناعية ولا تتصل بأي نظام خارجي.",
        "python - <<'PY'\nimport hashlib\nevidence=b\"demo evidence\"\ncopy=bytes(evidence)\nassert hashlib.sha256(evidence).digest()==hashlib.sha256(copy).digest()\nprint(\"Integrity verified\")\nPY"
      ],
      [
        "التحقق",
        "Integrity verified"
      ],
      [
        "المهمة",
        "احفظ النتيجة في تقرير التدريب، وغيّر قيمة تجريبية واحدة ثم فسّر الفرق."
      ],
      [
        "فرز أحداث SOC",
        "صنف الأحداث وفق نوعها، ثم اجمع الأعداد حسب الشدة. تحول الأحداث المتوسطة والعالية والحرجة إلى قائمة تنبيهات للمراجعة، ولا يعني التنبيه إثبات حادث."
      ],
      [
        "المختبر البرمجي المحلي",
        "احفظ الكود في ملف Python وشغله محلياً باستخدام Termux.",
        "from collections import Counter\n\nLEVELS = {'LOGIN_SUCCESS':'INFO', 'LOGIN_FAILED':'LOW',\n          'ADMIN_ACCESS_DENIED':'MEDIUM', 'UNEXPECTED_ROLE_CHANGE':'HIGH',\n          'AUDIT_DISABLED':'CRITICAL'}\n\ndef analyze(events):\n    rows = [dict(event, severity=LEVELS.get(event['event'], 'UNCLASSIFIED')) for event in events]\n    return {'counts': dict(Counter(r['severity'] for r in rows)),\n            'alerts': [r for r in rows if r['severity'] in ('MEDIUM','HIGH','CRITICAL')]}\n\nif __name__ == '__main__':\n    print(analyze([{'event': e} for e in LEVELS]))\n"
      ],
      [
        "الواجب العملي والتحقق",
        "أضف LOGIN_FAILED وAUDIT_DISABLED وحدثاً مجهولاً. قارن العدادات والتنبيهات، وفسر لماذا يحتاج الحدث المجهول إلى مراجعة."
      ],
      [
        "فهم فرز التنبيهات بالتفصيل",
        "الحدث سجل، والتنبيه إشارة تستحق المراجعة، والحادث نتيجة تحقيق مدعومة بالأدلة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "صنف أحداث المختبر إلى عادي ومشتبه ومؤكد بحسب الدليل؛ سجل سبب كل تصنيف.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما معنى SOC؟",
        [
          "خادم DNS",
          "مركز العمليات الأمنية",
          "قاعدة بيانات"
        ],
        1
      ],
      [
        "ما وظيفة SIEM؟",
        [
          "إنشاء الحجوزات",
          "تشفير الصور",
          "تجميع وتحليل الأحداث"
        ],
        2
      ],
      [
        "ما وظيفة Tier 1؟",
        [
          "فرز التنبيهات والتحقق الأولي",
          "تطوير التطبيقات",
          "إدارة الأسعار"
        ],
        0
      ],
      [
        "ما وظيفة EDR؟",
        [
          "إدارة DNS",
          "مراقبة الأجهزة الطرفية",
          "إصدار التذاكر"
        ],
        1
      ],
      [
        "هل كل Event يعتبر Incident؟",
        [
          "نعم",
          "دائماً",
          "لا"
        ],
        2
      ],
      [
        "ما المقصود بـ MTTD؟",
        [
          "متوسط زمن الاكتشاف",
          "سرعة الشبكة",
          "حجم الذاكرة"
        ],
        0
      ],
      [
        "ما وظيفة Triage؟",
        [
          "حذف الأدلة",
          "الفرز وتحديد الأولوية",
          "إلغاء المراقبة"
        ],
        1
      ],
      [
        "ما وظيفة NDR؟",
        [
          "إدارة الملفات",
          "إنشاء كلمات المرور",
          "اكتشاف التهديدات عبر الشبكة"
        ],
        2
      ],
      [
        "ما وظيفة SOAR؟",
        [
          "تنسيق وأتمتة الاستجابة",
          "إدارة الصور",
          "توزيع IP"
        ],
        0
      ],
      [
        "هل تحفظ كلمات المرور في السجلات الأمنية؟",
        [
          "نعم",
          "لا",
          "دائماً"
        ],
        1
      ],
      [
        "ما المقصود بـ False Positive؟",
        [
          "حادث مؤكد",
          "نسخة احتياطية",
          "تنبيه إيجابي خاطئ"
        ],
        2
      ],
      [
        "ما المرحلة التي تهدف للحد من انتشار الحادث؟",
        [
          "Containment",
          "Reporting",
          "Discovery"
        ],
        0
      ],
      [
        "ما وظيفة Wazuh؟",
        [
          "حجز الفنادق",
          "المراقبة الأمنية",
          "إدارة الرحلات"
        ],
        1
      ],
      [
        "ما وظيفة Alert Backlog؟",
        [
          "قياس سرعة الإنترنت",
          "حساب الأسعار",
          "متابعة التنبيهات المتراكمة"
        ],
        2
      ],
      [
        "ماذا يجب فعله قبل إغلاق الحادث؟",
        [
          "التحقق من المعالجة وتوثيق النتائج",
          "تجاهل السبب",
          "حذف السجلات"
        ],
        0
      ]
    ],
    "legacyQuiz": [
      [
        "ما وظيفة البصمة؟",
        [
          "تشفير الدليل",
          "التحقق من سلامة البيانات",
          "لا علاقة له بالتدريب"
        ],
        1
      ],
      [
        "ما نوع البيانات المستخدمة؟",
        [
          "بيانات عملاء حقيقية",
          "بيانات من أجهزة الآخرين",
          "بيانات اصطناعية محلية"
        ],
        2
      ]
    ],
    "legacyTitle": "P26 — حفظ الأدلة الرقمية"
  },
  {
    "id": 127,
    "title": "P27 — تحليل السجلات والأحداث الأمنية",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "السجل وصف لحدث؛ اجمع الوقت والهوية والنتيجة. رتب الأحداث زمنياً قبل استنتاج العلاقة بينها."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\nevents=[(12,\"success\"),(10,\"failure\")]\nfor t,event in sorted(events): print(t,event)\n```\n\nالنتيجة المتوقعة: 10 failure ثم 12 success\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الشرح",
        "السجل دليل على نشاط مسجل وليس إثباتاً مستقلاً لهوية الفاعل. وحّد الوقت إلى UTC، واحفظ الأصل، وافصل السطور التالفة، ولا تسجل الأسرار."
      ],
      [
        "خريطة المفاهيم",
        "Logs → Parse → Normalize → Timeline"
      ],
      [
        "المختبر المحلي",
        "احفظ الكود في lab-examples ثم نفذ الاختبارات المرفقة. جميع البيانات اصطناعية.",
        "import json\nfrom datetime import datetime\n\ndef parse(lines):\n    events, errors = [], 0\n    for line in lines:\n        try:\n            e = json.loads(line)\n            t = datetime.fromisoformat(e['time'])\n            if t.tzinfo is None: raise ValueError()\n            events.append((t, e))\n        except (ValueError, KeyError, TypeError):\n            errors += 1\n    return [e for t,e in sorted(events,key=lambda x:x[0])], errors\n"
      ],
      [
        "الواجب",
        "راجع المدخلات والنتائج، اختبر الحالات السلبية، وسجل حدود المختبر."
      ],
      [
        "توحيد السجلات",
        "نقرأ JSONL سطراً سطراً ونرفض السجل الناقص أو الوقت بلا منطقة زمنية. نحول الوقت إلى UTC ونحتفظ بالحقول المسموح بها فقط. هذا ليس إخفاء هوية كاملاً."
      ],
      [
        "مختبر Python محلي",
        "احفظ الكود في ملف مستقل. لا يحتاج إلى اتصال خارجي.",
        "import json\nfrom datetime import datetime, timezone\n\ndef normalize(lines):\n    events, rejected = [], []\n    for number, line in enumerate(lines, 1):\n        try:\n            e = json.loads(line)\n            if not isinstance(e, dict): raise ValueError()\n            for key in ('time','user','event'):\n                if not isinstance(e.get(key), str) or not e[key].strip(): raise ValueError()\n            t = datetime.fromisoformat(e['time'])\n            if t.tzinfo is None: raise ValueError()\n            events.append(dict(time=t.astimezone(timezone.utc).isoformat(), user=e['user'], event=e['event']))\n        except (ValueError, TypeError, OverflowError):\n            rejected.append(number)\n    return sorted(events,key=lambda e:e['time']), rejected\n"
      ],
      [
        "واجب عملي والتحقق",
        "جرّب سجلاً بتوقيت +03:00 وسجلاً تالفاً، وتحقق من ترتيب الأحداث وأرقام الأسطر المرفوضة. لتشغيل الاختبارات من مجلد المشروع استخدم الأمر التالي.",
        "python -m unittest discover -s lab-examples -p test_v55.py -v"
      ],
      [
        "فهم زمن السجلات بالتفصيل",
        "توحيد المنطقة الزمنية يساعد على مقارنة المصادر؛ وقت الاستلام قد يختلف عن وقت الحدث."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "رتب سجلات اصطناعية غير مرتبة زمنيا؛ احتفظ بالوقت الأصلي وسجل أي وقت مفقود.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما صيغة الوقت المفضلة للربط؟",
        [
          "UTC",
          "وقت بلا منطقة"
        ],
        0
      ],
      [
        "ما صيغة JSONL؟",
        [
          "ملف صور",
          "كائن JSON لكل سطر"
        ],
        1
      ],
      [
        "كيف نتعامل مع سطر تالف؟",
        [
          "نسجله كخطأ تحليل",
          "نحذف الأصل"
        ],
        0
      ],
      [
        "ما وظيفة request ID؟",
        [
          "تشفير كلمة المرور",
          "ربط الطلب عبر الخدمات"
        ],
        1
      ],
      [
        "هل عنوان IP يثبت الهوية؟",
        [
          "لا",
          "نعم دائماً"
        ],
        0
      ],
      [
        "ما فائدة SHA-256 للأدلة؟",
        [
          "إخفاء المحتوى",
          "التحقق من سلامة المحتوى"
        ],
        1
      ],
      [
        "ما الذي يجب استبعاده من السجل؟",
        [
          "رموز OTP",
          "نوع الحدث"
        ],
        0
      ],
      [
        "ما وظيفة Timeline؟",
        [
          "حذف الأحداث",
          "ترتيب الأحداث زمنياً"
        ],
        1
      ],
      [
        "ما أثر اختلاف الساعة؟",
        [
          "تشويه ترتيب الأحداث",
          "زيادة دقة الربط"
        ],
        0
      ],
      [
        "كيف نحفظ الأصل؟",
        [
          "نكتب فوقه",
          "نسخة محمية دون تعديل"
        ],
        1
      ]
    ]
  },
  {
    "id": 128,
    "title": "P28 — بناء نظام SIEM",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "يجمع SIEM سجلات مصادر متعددة ويطبق قواعد ارتباط. تكرار الفشل قد يستحق تنبيهاً لكنه لا يثبت اختراقاً."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\nfrom collections import Counter\nusers=[\"ali\",\"ali\",\"ali\",\"sara\"]\nprint([u for u,n in Counter(users).items() if n>=3])\n```\n\nالنتيجة المتوقعة: ['ali']\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الشرح",
        "يجمع SIEM الأحداث ويربطها زمنياً. قاعدة المختبر تصدر تنبيهاً عند خمس محاولات فاشلة خلال 60 ثانية للحساب نفسه. التنبيه يحتاج إلى مراجعة بشرية."
      ],
      [
        "خريطة المفاهيم",
        "Collect → Normalize → Correlate → Alert"
      ],
      [
        "المختبر المحلي",
        "احفظ الكود في lab-examples ثم نفذ الاختبارات المرفقة. جميع البيانات اصطناعية.",
        "from collections import defaultdict, deque\n\ndef correlate(events):\n    windows = defaultdict(deque)\n    alerts = []\n    for t,user,event in sorted(events):\n        if event != 'LOGIN_FAILED': continue\n        q = windows[user]\n        while q and t-q[0]>60: q.popleft()\n        q.append(t)\n        if len(q)==5: alerts.append(user)\n    return alerts\n"
      ],
      [
        "الواجب",
        "راجع المدخلات والنتائج، اختبر الحالات السلبية، وسجل حدود المختبر."
      ],
      [
        "ربط الأحداث",
        "نجمع إخفاقات الدخول لكل مستخدم خلال 60 ثانية. خمس محاولات تولد تنبيهاً، والنجاح بعدها يولد تنبيهاً إضافياً. التنبيه ليس دليلاً قاطعاً على اختراق."
      ],
      [
        "مختبر Python محلي",
        "احفظ الكود في ملف مستقل. لا يحتاج إلى اتصال خارجي.",
        "from collections import defaultdict, deque\nfrom datetime import datetime\n\ndef correlate(events):\n    windows = defaultdict(deque)\n    alerts = []\n    for e in sorted(events,key=lambda e:datetime.fromisoformat(e['time'])):\n        t = datetime.fromisoformat(e['time']).timestamp()\n        q = windows[e['user']]\n        while q and t-q[0]>60: q.popleft()\n        if e['event']=='LOGIN_FAILED':\n            q.append(t)\n            if len(q)==5: alerts.append((e['user'],'REPEATED_FAILURES'))\n        elif e['event']=='LOGIN_SUCCESS':\n            if len(q)>=5: alerts.append((e['user'],'SUCCESS_AFTER_FAILURES'))\n            q.clear()\n        elif e['event']=='AUDIT_DISABLED':\n            alerts.append((e['user'],'AUDIT_DISABLED'))\n    return alerts\n"
      ],
      [
        "واجب عملي والتحقق",
        "أنشئ خمسة إخفاقات متتالية ثم نجاحاً، وقارن النتيجة بمحاولات موزعة بين مستخدمين. لتشغيل الاختبارات من مجلد المشروع استخدم الأمر التالي.",
        "python -m unittest discover -s lab-examples -p test_v55.py -v"
      ],
      [
        "فهم تجميع SIEM بالتفصيل",
        "التطبيع يحول حقول المصادر إلى بنية مشتركة، والارتباط يبحث عن نمط محدد."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن أحداثا متطابقة من مصدرين بعد التطبيع؛ تحقق من عدم مضاعفة التنبيه بسبب التكرار.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما وظيفة SIEM؟",
        [
          "ربط الأحداث",
          "تصميم الصور"
        ],
        0
      ],
      [
        "ما وظيفة normalization؟",
        [
          "حذف السجلات",
          "توحيد الحقول"
        ],
        1
      ],
      [
        "ما نافذة القاعدة التدريبية؟",
        [
          "60 ثانية",
          "24 ساعة"
        ],
        0
      ],
      [
        "ما حد المحاولات؟",
        [
          "100",
          "5"
        ],
        1
      ],
      [
        "ما مفتاح التجميع؟",
        [
          "الحساب",
          "لون الشاشة"
        ],
        0
      ],
      [
        "هل التنبيه حادث مؤكد؟",
        [
          "نعم دائماً",
          "لا"
        ],
        1
      ],
      [
        "ما وظيفة deduplication؟",
        [
          "تقليل التكرار",
          "زيادة التكرار"
        ],
        0
      ],
      [
        "ما أهمية الاحتفاظ بالسجلات؟",
        [
          "إخفاء الأخطاء",
          "دعم التحقيق"
        ],
        1
      ],
      [
        "ما وظيفة ingestion؟",
        [
          "استقبال البيانات",
          "إصدار التذاكر"
        ],
        0
      ],
      [
        "كيف نتحقق من القاعدة؟",
        [
          "تجاهل النتائج",
          "أحداث اصطناعية متوقعة"
        ],
        1
      ]
    ]
  },
  {
    "id": 129,
    "title": "P29 — هندسة قواعد اكتشاف التهديدات",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "قاعدة الاكتشاف شرط قابل للاختبار. قارن حالات سليمة ومشبوهة لتقليل الإنذارات الكاذبة."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\ndef detect(n): return n>=5\nassert not detect(4)\nassert detect(5)\nprint(\"OK\")\n```\n\nالنتيجة المتوقعة: OK\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الشرح",
        "تبدأ هندسة الاكتشاف بفرضية قابلة للاختبار. نحدد مصادر البيانات والشروط والنتيجة المتوقعة ونختبر حالات إيجابية وسلبية ونراجع الإنذارات الكاذبة."
      ],
      [
        "خريطة المفاهيم",
        "Hypothesis → Rule → Test → Tune"
      ],
      [
        "المختبر المحلي",
        "احفظ الكود في lab-examples ثم نفذ الاختبارات المرفقة. جميع البيانات اصطناعية.",
        "def detect(event):\n    return event == 'AUDIT_DISABLED'\n\ndef metrics(samples):\n    tp=fp=fn=0\n    for event, expected in samples:\n        actual=detect(event)\n        tp += actual and expected\n        fp += actual and not expected\n        fn += not actual and expected\n    return {'precision':tp/(tp+fp) if tp+fp else None,\n            'recall':tp/(tp+fn) if tp+fn else None}\n"
      ],
      [
        "الواجب",
        "راجع المدخلات والنتائج، اختبر الحالات السلبية، وسجل حدود المختبر."
      ],
      [
        "قياس دقة الاكتشاف",
        "TP اكتشاف صحيح، FP إنذار خاطئ، FN تهديد فائت، TN استبعاد صحيح. Precision = TP/(TP+FP)، Recall = TP/(TP+FN). عند انعدام المقام تكون النتيجة غير معرفة."
      ],
      [
        "مختبر Python محلي",
        "احفظ الكود في ملف مستقل. لا يحتاج إلى اتصال خارجي.",
        "def evaluate(samples):\n    counts = dict(tp=0,fp=0,fn=0,tn=0)\n    for event, expected in samples:\n        if type(expected) is not bool: raise ValueError('Boolean label required')\n        actual = event in ('AUDIT_DISABLED','UNEXPECTED_ROLE_CHANGE')\n        counts[('t' if actual==expected else 'f')+('p' if actual else 'n')] += 1\n    tp,fp,fn = (counts[k] for k in ('tp','fp','fn'))\n    return dict(counts,precision=tp/(tp+fp) if tp+fp else None,recall=tp/(tp+fn) if tp+fn else None)\n"
      ],
      [
        "واجب عملي والتحقق",
        "اختبر أربع عينات تمثل الحالات الأربع؛ توقع Precision وRecall بقيمة 0.5 لكل منهما. لتشغيل الاختبارات من مجلد المشروع استخدم الأمر التالي.",
        "python -m unittest discover -s lab-examples -p test_v55.py -v"
      ],
      [
        "فهم جودة الاكتشاف بالتفصيل",
        "الحساسية العالية قد تزيد الإنذارات الكاذبة؛ قس النتائج على بيانات سليمة ومشبوهة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "احسب عدد التنبيهات الصحيحة والخاطئة على عينة مصنفة؛ عدل القاعدة ثم أعد القياس.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما بداية تصميم القاعدة؟",
        [
          "فرضية قابلة للاختبار",
          "حذف البيانات"
        ],
        0
      ],
      [
        "ما True Positive؟",
        [
          "تنبيه خاطئ",
          "اكتشاف نشاط مستهدف صحيح"
        ],
        1
      ],
      [
        "ما False Positive؟",
        [
          "تنبيه لنشاط غير مستهدف",
          "حادث مؤكد"
        ],
        0
      ],
      [
        "ما False Negative؟",
        [
          "اكتشاف صحيح",
          "عدم اكتشاف نشاط مستهدف"
        ],
        1
      ],
      [
        "ما precision؟",
        [
          "TP / (TP + FP)",
          "TP / (TP + FN)"
        ],
        0
      ],
      [
        "ما recall؟",
        [
          "FP / TP",
          "TP / (TP + FN)"
        ],
        1
      ],
      [
        "ما وظيفة tuning؟",
        [
          "تحسين القاعدة",
          "تعطيل كل التنبيهات"
        ],
        0
      ],
      [
        "ما وظيفة Sigma؟",
        [
          "تشفير الملفات",
          "وصف قواعد اكتشاف السجلات"
        ],
        1
      ],
      [
        "ما أهمية اختبار سلبي؟",
        [
          "التحقق من عدم التنبيه الخاطئ",
          "زيادة عدد التنبيهات"
        ],
        0
      ],
      [
        "متى نعيد الاختبار؟",
        [
          "لا نعيده",
          "بعد تعديل القاعدة"
        ],
        1
      ]
    ]
  },
  {
    "id": 130,
    "title": "P30 — استخبارات التهديدات السيبرانية",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "مؤشر التهديد معلومة مثل عنوان IP أو بصمة ملف. لا يكفي التطابق وحده لإدانة جهاز؛ تحقق من المصدر والوقت."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\nknown={\"192.0.2.5\"}\nobserved={\"192.0.2.5\",\"192.0.2.8\"}\nprint(sorted(known & observed))\n```\n\nالنتيجة المتوقعة: ['192.0.2.5']\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الشرح",
        "استخبارات التهديدات تربط المؤشرات والسياق والمصدر والثقة والصلاحية الزمنية. تطابق مؤشر لا يثبت الاختراق. تستخدم الأمثلة نطاقات وعناوين محجوزة للتوثيق فقط."
      ],
      [
        "خريطة المفاهيم",
        "Collect → Assess → Match → Review"
      ],
      [
        "المختبر المحلي",
        "احفظ الكود في lab-examples ثم نفذ الاختبارات المرفقة. جميع البيانات اصطناعية.",
        "from datetime import date\n\ndef match(value, indicators, today):\n    return [i for i in indicators\n            if i['value']==value\n            and date.fromisoformat(i['expires'])>=today]\n"
      ],
      [
        "الواجب",
        "راجع المدخلات والنتائج، اختبر الحالات السلبية، وسجل حدود المختبر."
      ],
      [
        "مطابقة مؤشرات التهديد",
        "نطابق عنوان IP مع مؤشر اصطناعي غير منتهي الصلاحية، ونحتفظ بالمصدر والثقة. المطابقة وحدها لا تبرر حظر عنوان أو اتهام مستخدم."
      ],
      [
        "مختبر Python محلي",
        "احفظ الكود في ملف مستقل. لا يحتاج إلى اتصال خارجي.",
        "from datetime import date\nfrom ipaddress import ip_address\n\ndef match_ip(value, indicators, today):\n    try: address=ip_address(value)\n    except ValueError: return []\n    matches=[]\n    for i in indicators:\n        try:\n            if i['type']=='ip' and ip_address(i['value'])==address and date.fromisoformat(i['expires'])>=today:\n                matches.append({'value':str(address),'source':i['source'],'confidence':i['confidence']})\n        except (KeyError,ValueError,TypeError): continue\n    return matches\n"
      ],
      [
        "واجب عملي والتحقق",
        "استخدم 192.0.2.1 ومؤشراً منتهي الصلاحية ثم مؤشراً صالحاً؛ قارن النتائج. لتشغيل الاختبارات من مجلد المشروع استخدم الأمر التالي.",
        "python -m unittest discover -s lab-examples -p test_v55.py -v"
      ],
      [
        "فهم مؤشرات التهديد بالتفصيل",
        "المؤشر له مصدر وتاريخ وثقة وسياق؛ قد يتغير مالك عنوان الشبكة بمرور الوقت."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "راجع مؤشرا اصطناعيا قديما وآخر حديثا؛ لا تحظر جهازا اعتمادا على التطابق وحده.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما IOC؟",
        [
          "مؤشر اختراق محتمل",
          "كلمة مرور"
        ],
        0
      ],
      [
        "ما TTP؟",
        [
          "عنوان ملف",
          "تكتيكات وتقنيات وإجراءات"
        ],
        1
      ],
      [
        "ما أهمية الثقة؟",
        [
          "تقييم موثوقية المعلومة",
          "إثبات الهوية قطعاً"
        ],
        0
      ],
      [
        "ما STIX؟",
        [
          "نظام تشغيل",
          "صيغة تمثيل معلومات التهديد"
        ],
        1
      ],
      [
        "ما TAXII؟",
        [
          "بروتوكول تبادل معلومات التهديد",
          "خوارزمية تجزئة"
        ],
        0
      ],
      [
        "هل تطابق مؤشر يثبت حادثاً؟",
        [
          "نعم دائماً",
          "لا"
        ],
        1
      ],
      [
        "ما أهمية تاريخ انتهاء المؤشر؟",
        [
          "تجنب مؤشرات قديمة",
          "إخفاء المصدر"
        ],
        0
      ],
      [
        "ما ATT&CK؟",
        [
          "برنامج حجز",
          "قاعدة معرفة لسلوكيات الخصوم"
        ],
        1
      ],
      [
        "كيف نتعامل مع مصدر مجهول؟",
        [
          "نخفض الثقة ونراجع",
          "نثق به تلقائياً"
        ],
        0
      ],
      [
        "ما الإجراء بعد التطابق؟",
        [
          "حظر كل الشبكات",
          "التحقق من السياق"
        ],
        1
      ]
    ]
  },
  {
    "id": 131,
    "title": "P31 — البحث الاستباقي عن التهديدات",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "البحث الاستباقي يبدأ بفرضية قابلة للفحص، مثل نشاط إداري خارج النمط المعتاد. ابحث عن أدلة مؤيدة ومعارضة."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\nevents=[(\"admin\",2),(\"user\",12)]\nprint([e for e in events if e[0]==\"admin\" and e[1]<6])\n```\n\nالنتيجة المتوقعة: [('admin', 2)]\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الشرح",
        "Threat Hunting\nابدأ بفرضية قابلة للاختبار، مثل تغيير صلاحيات دون موافقة. اجمع سجلات الهوية والإدارة وحدد نافذة زمنية. قارن النتائج بالتغييرات المعتمدة؛ الاشتباه ليس إثباتاً."
      ],
      [
        "خريطة المفاهيم",
        "Hypothesis → Evidence → Correlation → Review"
      ],
      [
        "المختبر المحلي",
        "احفظ المثال في ملف Python وشغله ضمن بيئة تدريبية. لا يتصل بأي نظام خارجي.",
        "def hunt(events):\n    return [e for e in events if e.get('event') == 'ROLE_CHANGE' and e.get('approved') is False]\n"
      ],
      [
        "الواجب العملي",
        "اقرأ الكود وحدد المدخلات والمخرجات. اختبر حالة طبيعية وحالة مرفوضة. وثق النتائج والقيود. شغّل الاختبارات من مجلد lab-examples.",
        "python -m unittest -v test_p31_34"
      ],
      [
        "البحث الاستباقي — شرح متقدم",
        "ابدأ بفرضية: هل حدث تغيير صلاحيات دون موافقة؟ افحص السجل وقارن الموافقات. النتيجة مؤشر يحتاج تحقيقاً وليست إثبات اختراق."
      ],
      [
        "مختبر Python P31",
        "احفظ الكود في ملف p31_lab.py داخل مجلد التدريب المحلي.",
        "def hunt(events):\n    \"\"\"Return leads, not confirmed incidents.\"\"\"\n    return [dict(user=e['user'], reason='UNAPPROVED_ROLE_CHANGE')\n            for e in events if e.get('event') == 'ROLE_CHANGE'\n            and e.get('approved') is False and isinstance(e.get('user'), str)]\n"
      ],
      [
        "التطبيق والتحقق",
        "غيّر approved إلى True ثم احذف الحقل وقارن النتائج. نفّذ المثال من المجلد نفسه.",
        "from p31_lab import hunt\nprint(hunt([dict(event=\"ROLE_CHANGE\", approved=False, user=\"demo\")]))"
      ],
      [
        "فهم فرضية البحث بالتفصيل",
        "الفرضية تحدد السلوك المتوقع والدليل الذي قد ينفيه؛ البحث ليس تأكيدا مسبقا للشك."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "ابحث في سجلات المختبر عن نشاط إداري غير معتاد ثم راجع الأحداث الطبيعية التي تفسره.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "بداية البحث",
        [
          "إغلاق النظام",
          "فرضية",
          "حذف السجلات"
        ],
        1
      ],
      [
        "مصدر دليل تغيير الدور",
        [
          "حجم الخط",
          "لون الشاشة",
          "سجل الإدارة"
        ],
        2
      ],
      [
        "نتيجة مطابقة القاعدة",
        [
          "مرشح للتحقيق",
          "نسخة احتياطية",
          "إدانة مؤكدة"
        ],
        0
      ],
      [
        "Baseline",
        [
          "منفذ",
          "سلوك مرجعي",
          "كلمة مرور"
        ],
        1
      ],
      [
        "نطاق البحث",
        [
          "كل الإنترنت",
          "أي جهاز",
          "أنظمة مصرح بها"
        ],
        2
      ],
      [
        "ربط الأحداث",
        [
          "مقارنة الزمن والهوية",
          "تغيير السعر",
          "حذف الأحداث"
        ],
        0
      ],
      [
        "غياب النتائج",
        [
          "يثبت الأمان",
          "لا يثبت غياب التهديد",
          "يثبت الاختراق"
        ],
        1
      ],
      [
        "تغيير معتمد",
        [
          "احذفه",
          "صنفه حتماً حادثاً",
          "راجع سياق الموافقة"
        ],
        2
      ],
      [
        "مخرج البحث",
        [
          "أدلة واستنتاجات وحدود",
          "ملفات العملاء",
          "كلمات مرور"
        ],
        0
      ],
      [
        "تحسين الاكتشاف",
        [
          "تعطيل التدقيق",
          "اختبار قاعدة جديدة",
          "إخفاء التنبيه"
        ],
        1
      ]
    ]
  },
  {
    "id": 132,
    "title": "P32 — التحقيق الجنائي الرقمي للملفات",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "حفظ الدليل يعني منع تغييره وتوثيق مصدره. التجزئة تساعد في كشف التغيير لكنها لا تثبت وحدها مصدر الملف."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\nimport hashlib\na=b\"training evidence\"\nb=a+b\"!\"\nprint(hashlib.sha256(a).digest()==hashlib.sha256(b).digest())\n```\n\nالنتيجة المتوقعة: False\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الشرح",
        "File Forensics\nاحفظ الأصل واعمل على نسخة مصرح بها. سجل المصدر والتوقيت والحائز على الدليل. احسب SHA-256 قبل وبعد النقل. تطابق البصمة يثبت تطابق المحتوى بدرجة ثقة عالية ولا يثبت مصدره."
      ],
      [
        "خريطة المفاهيم",
        "Acquire → Hash → Preserve → Analyze → Report"
      ],
      [
        "المختبر المحلي",
        "احفظ المثال في ملف Python وشغله ضمن بيئة تدريبية. لا يتصل بأي نظام خارجي.",
        "import hashlib\nfrom pathlib import Path\n\ndef fingerprint(path):\n    with Path(path).open('rb') as f:\n        return hashlib.file_digest(f, 'sha256').hexdigest()\n"
      ],
      [
        "الواجب العملي",
        "اقرأ الكود وحدد المدخلات والمخرجات. اختبر حالة طبيعية وحالة مرفوضة. وثق النتائج والقيود. شغّل الاختبارات من مجلد lab-examples.",
        "python -m unittest -v test_p31_34"
      ],
      [
        "سلامة الأدلة — شرح متقدم",
        "احفظ الأصل دون تعديل واعمل على نسخة. بصمة SHA-256 تكشف اختلاف المحتوى، لكنها لا تثبت هوية منشئه. وثّق وقت الجمع ومصدره وسلسلة الحيازة."
      ],
      [
        "مختبر Python P32",
        "احفظ الكود في ملف p32_lab.py داخل مجلد التدريب المحلي.",
        "import hashlib\nfrom pathlib import Path\n\ndef fingerprint(path):\n    with Path(path).open('rb') as f:\n        return hashlib.file_digest(f, 'sha256').hexdigest()\n\ndef verify(path, expected):\n    return fingerprint(path) == expected\n"
      ],
      [
        "التطبيق والتحقق",
        "توقع True ثم False. استخدم ملفاً تدريبياً فقط وسجل البصمتين. نفّذ المثال من المجلد نفسه.",
        "from p32_lab import fingerprint, verify\nfrom pathlib import Path\np = Path(\"training-evidence.txt\")\np.write_text(\"demo\")\nh = fingerprint(p)\nprint(verify(p,h))\np.write_text(\"changed\")\nprint(verify(p,h))"
      ],
      [
        "فهم سلامة الأدلة بالتفصيل",
        "التجزئة تكشف اختلاف المحتوى، وسلسلة الحيازة توثق من تعامل مع الدليل ومتى."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "احسب بصمة نسخة تجريبية ثم عدل النسخة فقط وقارن البصمتين؛ احتفظ بالأصل دون تغيير.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "وظيفة SHA-256",
        [
          "تشفير قابل للعكس",
          "ضغط الملف",
          "بصمة المحتوى"
        ],
        2
      ],
      [
        "مكان التحليل",
        [
          "نسخة عمل",
          "الأصل دائماً",
          "ملف مجهول"
        ],
        0
      ],
      [
        "Chain of custody",
        [
          "عنوان IP",
          "سجل حيازة الدليل",
          "جدول أسعار"
        ],
        1
      ],
      [
        "اختلاف البصمة",
        [
          "تطابق مؤكد",
          "زيادة السرعة",
          "تغير المحتوى المحتمل"
        ],
        2
      ],
      [
        "وقت الدليل",
        [
          "سجل المنطقة الزمنية",
          "احذف الوقت",
          "غير الساعة"
        ],
        0
      ],
      [
        "الأصل",
        [
          "نشر عام",
          "حفظ محمي",
          "تعديل مباشر"
        ],
        1
      ],
      [
        "بيانات وصفية",
        [
          "إثبات مطلق",
          "كلمة مرور",
          "قرائن تحتاج تحققاً"
        ],
        2
      ],
      [
        "صلاحية الوصول",
        [
          "أقل صلاحية",
          "الجميع",
          "لا قيود"
        ],
        0
      ],
      [
        "التقرير",
        [
          "تخمين فقط",
          "خطوات وأدلة وحدود",
          "حذف النتائج"
        ],
        1
      ],
      [
        "تطابق البصمة",
        [
          "يثبت زمن الإنشاء",
          "يثبت هوية المنشئ",
          "لا يثبت هوية المنشئ"
        ],
        2
      ]
    ]
  },
  {
    "id": 133,
    "title": "P33 — التحقيق في الذاكرة والشبكات",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "الذاكرة قد تحتوي معلومات مؤقتة، وسجل الشبكة يصف الاتصالات. اربط المعرفات والأوقات ولا تفترض أن التطابق دليل قاطع."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\nprocesses={12:\"browser\",18:\"demo\"}\nconnections=[(18,\"192.0.2.9\")]\nfor pid,ip in connections: print(processes.get(pid),ip)\n```\n\nالنتيجة المتوقعة: demo 192.0.2.9\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الشرح",
        "Memory & Network Forensics\nالذاكرة متطايرة وقد تحتوي أسراراً. جمعها يتطلب إذناً وأداة مناسبة. اربط العمليات والاتصالات والتوقيت بسجلات النظام. المختبر يستخدم لقطة اصطناعية لا ذاكرة حقيقية ولا PCAP."
      ],
      [
        "خريطة المفاهيم",
        "Process snapshot → Network metadata → Correlation → Review"
      ],
      [
        "المختبر المحلي",
        "احفظ المثال في ملف Python وشغله ضمن بيئة تدريبية. لا يتصل بأي نظام خارجي.",
        "def review(snapshot):\n    return [p for p in snapshot if p.get('network') and p.get('approved') is False]\n"
      ],
      [
        "الواجب العملي",
        "اقرأ الكود وحدد المدخلات والمخرجات. اختبر حالة طبيعية وحالة مرفوضة. وثق النتائج والقيود. شغّل الاختبارات من مجلد lab-examples.",
        "python -m unittest -v test_p31_34"
      ],
      [
        "تحليل لقطة العمليات والاتصالات — شرح متقدم",
        "اربط معرف العملية PID بعنوان الوجهة. قارن بقائمة الوجهات المعتمدة. الاتصال غير المعروف يحتاج مراجعة ولا يثبت وجود برمجية خبيثة. هذه لقطة اصطناعية وليست تفريغ ذاكرة."
      ],
      [
        "مختبر Python P33",
        "احفظ الكود في ملف p33_lab.py داخل مجلد التدريب المحلي.",
        "from ipaddress import ip_address\n\ndef review(snapshot, approved_destinations):\n    leads = []\n    for row in snapshot:\n        try:\n            destination = str(ip_address(row['destination']))\n            pid = row['pid']\n            if type(pid) is not int or pid <= 0:\n                continue\n        except (KeyError, ValueError, TypeError):\n            continue\n        if destination not in approved_destinations:\n            leads.append({'pid': pid, 'destination': destination})\n    return leads\n"
      ],
      [
        "التطبيق والتحقق",
        "أضف الوجهة إلى القائمة المعتمدة ثم أعد الفحص. اختبر عنواناً غير صالح. نفّذ المثال من المجلد نفسه.",
        "from p33_lab import review\nprint(review([dict(pid=42,destination=\"192.0.2.1\")],set()))"
      ],
      [
        "فهم ربط الأدلة بالتفصيل",
        "معرف العملية قد يعاد استخدامه؛ اربطه بالوقت والجهاز والسياق قبل الاستنتاج."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن سجل اتصال وسجل عملية اصطناعيين؛ صنف العلاقة محتملة إذا غاب دليل الربط.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "RAM",
        [
          "ذاكرة متطايرة",
          "جدار حماية",
          "نسخة دائمة"
        ],
        0
      ],
      [
        "PCAP",
        [
          "كلمة مرور",
          "ملف التقاط حزم",
          "قاعدة أسعار"
        ],
        1
      ],
      [
        "PID",
        [
          "عنوان MAC",
          "منفذ ثابت",
          "معرف عملية"
        ],
        2
      ],
      [
        "اتصال غير معتاد",
        [
          "يحتاج تحققاً",
          "لا أهمية له",
          "اختراق مؤكد"
        ],
        0
      ],
      [
        "جمع الذاكرة",
        [
          "أي جهاز",
          "إذن وحماية الأدلة",
          "نشر المحتوى"
        ],
        1
      ],
      [
        "TLS",
        [
          "يخفي كل البيانات الوصفية",
          "يحذف السجلات",
          "يحمي محتوى الاتصال أثناء النقل"
        ],
        2
      ],
      [
        "ربط العملية بالاتصال",
        [
          "معرف العملية والتوقيت",
          "لون الواجهة",
          "اسم الملف فقط"
        ],
        0
      ],
      [
        "لقطة المختبر",
        [
          "حزم حقيقية",
          "بيانات اصطناعية",
          "ذاكرة الهاتف الحية"
        ],
        1
      ],
      [
        "البيانات الحساسة",
        [
          "نشرها",
          "إرسالها للجميع",
          "تقييد الوصول"
        ],
        2
      ],
      [
        "الاستنتاج",
        [
          "قرائن متعددة",
          "تخمين",
          "عنوان واحد يكفي"
        ],
        0
      ]
    ]
  },
  {
    "id": 134,
    "title": "P34 — الاستجابة للحوادث الأمنية",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "الاستجابة تبدأ بالتحقق وتحديد النطاق ثم الاحتواء والاستعادة. لا تحذف الأدلة أثناء معالجة الحادث."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\ntasks={\"verify\":True,\"preserve\":True,\"contain\":False}\nprint([k for k,v in tasks.items() if not v])\n```\n\nالنتيجة المتوقعة: ['contain']\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "الشرح",
        "Incident Response\nحدد الأولوية والنطاق، واجمع الأدلة، ثم احتو الحادث بإذن المسؤول. عالج السبب واستعد الخدمة تدريجياً وراقب عودة النشاط. وثق القرارات والدروس المستفادة."
      ],
      [
        "خريطة المفاهيم",
        "Triage → Investigate → Contain → Eradicate → Recover → Review"
      ],
      [
        "المختبر المحلي",
        "احفظ المثال في ملف Python وشغله ضمن بيئة تدريبية. لا يتصل بأي نظام خارجي.",
        "STAGES = ['triage', 'investigate', 'contain', 'eradicate', 'recover', 'review']\ndef advance(stage, approved):\n    if stage not in STAGES:\n        raise ValueError('unknown stage')\n    i = STAGES.index(stage)\n    return STAGES[min(i+1,len(STAGES)-1)] if approved else stage\n"
      ],
      [
        "الواجب العملي",
        "اقرأ الكود وحدد المدخلات والمخرجات. اختبر حالة طبيعية وحالة مرفوضة. وثق النتائج والقيود. شغّل الاختبارات من مجلد lab-examples.",
        "python -m unittest -v test_p31_34"
      ],
      [
        "إدارة الاستجابة للحوادث — شرح متقدم",
        "المراحل: الفرز والتحقيق والاحتواء والإزالة والاستعادة والمراجعة. احفظ الأدلة واطلب الموافقة قبل الانتقال في هذا النموذج. في الواقع قد يتطلب الاحتواء العاجل إجراءات متوازية وفق خطة المؤسسة."
      ],
      [
        "مختبر Python P34",
        "احفظ الكود في ملف p34_lab.py داخل مجلد التدريب المحلي.",
        "STAGES = ('triage', 'investigate', 'contain', 'eradicate', 'recover', 'review')\n\ndef advance(stage, approved, evidence_preserved):\n    if stage not in STAGES:\n        raise ValueError('unknown stage')\n    if approved is not True or evidence_preserved is not True:\n        return stage\n    return STAGES[min(STAGES.index(stage)+1, len(STAGES)-1)]\n"
      ],
      [
        "التطبيق والتحقق",
        "توقع investigate ثم contain. اختبر رفض الموافقة ونهاية دورة الحادث. نفّذ المثال من المجلد نفسه.",
        "from p34_lab import advance\nprint(advance(\"investigate\",True,False))\nprint(advance(\"investigate\",True,True))"
      ],
      [
        "فهم احتواء الحادث بالتفصيل",
        "الاحتواء يحد الضرر، والاستعادة تعيد الخدمة، وحفظ الأدلة يسبق الإجراءات المدمرة عند الإمكان."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "اكتب خطة لحساب تجريبي مشتبه به تشمل إلغاء الجلسات وحفظ السجل والتحقق بعد الاستعادة.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "Triage",
        [
          "حذف الأدلة",
          "فرز وتحديد الأولوية",
          "نشر البيانات"
        ],
        1
      ],
      [
        "Containment",
        [
          "زيادة الصلاحيات",
          "إخفاء الحادث",
          "الحد من الضرر"
        ],
        2
      ],
      [
        "Eradication",
        [
          "معالجة السبب",
          "حذف التقرير",
          "تجاهل السبب"
        ],
        0
      ],
      [
        "Recovery",
        [
          "إعادة تشغيل عشوائية",
          "استعادة آمنة",
          "تعطيل الحماية"
        ],
        1
      ],
      [
        "قبل الاحتواء",
        [
          "نشر الأسرار",
          "حذف كل شيء",
          "تقييم الأثر والموافقة"
        ],
        2
      ],
      [
        "الأدلة",
        [
          "حفظ وتوثيق",
          "تعديل",
          "إتلاف"
        ],
        0
      ],
      [
        "إلغاء جلسة مشبوهة",
        [
          "تشفير ملف",
          "إجراء احتواء محتمل",
          "نسخ احتياطي"
        ],
        1
      ],
      [
        "بعد الاستعادة",
        [
          "تجاهل التنبيهات",
          "إيقاف المراقبة",
          "مراقبة والتحقق"
        ],
        2
      ],
      [
        "Post incident review",
        [
          "دروس وتحسينات",
          "إلغاء المسؤولية",
          "حذف التاريخ"
        ],
        0
      ],
      [
        "محرك المختبر",
        [
          "يحذف حسابات",
          "يحاكي مراحل القرار",
          "يعزل خوادم حقيقية"
        ],
        1
      ]
    ]
  },
  {
    "id": 135,
    "title": "P35 — المشروع المتكامل للدفاع السيبراني",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "المشروع يجمع اكتشاف الحدث وحفظ الدليل والاستجابة والتقرير. سجل ما ثبت وما بقي غير مؤكد."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "شغل Python في Termux بعد تثبيته، ثم اكتب المثال في ملف تدريبي وشغله.\n\n```python\nchecks=[True,True,False]\nprint(sum(checks),len(checks))\n```\n\nالنتيجة المتوقعة: 2 3\nهذه بيانات اصطناعية وليست أدلة من حادث حقيقي."
      ],
      [
        "مراجعة وفحص الفهم",
        "غيّر قيمة واحدة في المثال، وتوقع النتيجة قبل التشغيل. اشرح سبب النتيجة وحدود الاستنتاج. ثم نفذ المختبر الأصلي أدناه."
      ],
      [
        "خريطة المفاهيم",
        "SOC → SIEM → Triage → Containment → Recovery"
      ],
      [
        "المراجعة النظرية",
        "ما أول خطوة عند وصول تنبيه؟ — التحقق من السياق\nما فائدة ربط الأحداث؟ — كشف العلاقات الزمنية\nما هدف الاحتواء؟ — الحد من انتشار الضرر\nكيف نحفظ سلامة الأدلة؟ — توثيق التجزئة\nمتى نعيد الخدمة؟ — بعد التحقق من سلامتها\nما معنى MTTD؟ — متوسط زمن الاكتشاف\nما وظيفة سجل الحادث؟ — توثيق القرارات والأوقات\nما التنبيه الكاذب؟ — تنبيه لنشاط غير ضار\nما هدف المراجعة اللاحقة؟ — تحسين الضوابط\nمتى نغلق الحادث؟ — بعد التحقق والتوثيق"
      ],
      [
        "الهدف",
        "جمع نتائج التحقيق الافتراضي في تقرير منظم"
      ],
      [
        "التطبيق العملي",
        "نفذ النموذج المحلي باستخدام Python. البيانات اصطناعية ولا تتصل بأي نظام خارجي.",
        "python - <<'PY'\nimport json\nreport={\"case\":\"DEMO-01\",\"evidence_verified\":True,\"status\":\"review\",\"actions\":[\"preserve\",\"investigate\",\"recover\"]}\nassert report[\"evidence_verified\"]\nprint(json.dumps(report,indent=2))\nPY"
      ],
      [
        "التحقق",
        "تقرير JSON يتضمن حالة التحقيق والإجراءات"
      ],
      [
        "المهمة",
        "احفظ النتيجة في تقرير التدريب، وغيّر قيمة تجريبية واحدة ثم فسّر الفرق."
      ],
      [
        "الدفاع المتكامل — شرح متقدم",
        "اربط التنبيه بالحادث وحفظ الأدلة والتحقق من الاستعادة. لا تغلق حادثا لم تكتمل ضوابطه."
      ],
      [
        "مختبر Python P35",
        "احفظ الكود في p35_lab.py داخل مجلد التدريب المحلي.",
        "def closure_ready(record):\n    required = ('triaged', 'evidence', 'contained', 'recovered', 'verified')\n    missing = [k for k in required if record.get(k) is not True]\n    return {'ready': not missing, 'missing': missing}\n"
      ],
      [
        "التطبيق والتحقق",
        "توقع ready=False وقائمة الضوابط الناقصة. أضف الضوابط تدريجيا ثم تحقق من الإغلاق.",
        "from p35_lab import closure_ready\nprint(closure_ready({\"triaged\": True}))"
      ],
      [
        "فهم مشروع الدفاع بالتفصيل",
        "النتيجة الجيدة تفرق بين الوقائع والفرضيات والإجراءات والآثار المتبقية."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "جهز خطا زمنيا لحادث اصطناعي واربط كل إجراء بدليل؛ سجل ما لم تستطع التحقق منه.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما أول خطوة عند وصول تنبيه؟",
        [
          "التحقق من السياق",
          "حذف السجلات"
        ],
        0
      ],
      [
        "ما فائدة ربط الأحداث؟",
        [
          "إلغاء التوقيت",
          "كشف العلاقات الزمنية"
        ],
        1
      ],
      [
        "ما هدف الاحتواء؟",
        [
          "الحد من انتشار الضرر",
          "إخفاء الأدلة"
        ],
        0
      ],
      [
        "كيف نحفظ سلامة الأدلة؟",
        [
          "تعديل الأصل",
          "توثيق التجزئة"
        ],
        1
      ],
      [
        "متى نعيد الخدمة؟",
        [
          "بعد التحقق من سلامتها",
          "قبل المعالجة"
        ],
        0
      ],
      [
        "ما معنى MTTD؟",
        [
          "عدد المستخدمين",
          "متوسط زمن الاكتشاف"
        ],
        1
      ],
      [
        "ما وظيفة سجل الحادث؟",
        [
          "توثيق القرارات والأوقات",
          "تخزين كلمات المرور"
        ],
        0
      ],
      [
        "ما التنبيه الكاذب؟",
        [
          "حادث مؤكد دائماً",
          "تنبيه لنشاط غير ضار"
        ],
        1
      ],
      [
        "ما هدف المراجعة اللاحقة؟",
        [
          "تحسين الضوابط",
          "إلغاء التقارير"
        ],
        0
      ],
      [
        "متى نغلق الحادث؟",
        [
          "عند أول تنبيه",
          "بعد التحقق والتوثيق"
        ],
        1
      ]
    ]
  },
  {
    "id": 136,
    "title": "P36 — أمن الشبكات وMikroTik",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "العزل يعني فصل حركة العملاء عن إدارة الراوتر. لا يكفي إنشاء اسم شبكة مختلف؛ يجب تطبيق قواعد وصول بين المناطق. مثال: عميل يريد فتح واجهة الإدارة، فيرفض الجدار الناري الطلب بينما يسمح بخدمة الإنترنت."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "افتح Termux. أنشئ ملفا جديدا باستخدام nano training.py ثم اكتب الكود واحفظه. شغله باستخدام python training.py.\n\n```python\nzones = {\"guest\": [\"internet\"], \"admin\": [\"internet\", \"management\"]}\nfor role in zones:\n    print(role, \"management\" in zones[role])\n```\n\nالنتيجة المتوقعة:\nguest False\nadmin True\nهذا نموذج منطقي محلي وليس فحصا لنظام حقيقي."
      ],
      [
        "تفسير النتيجة والتمرين",
        "اقرأ القيم في المثال. True تعني تحقق الشرط وFalse تعني عدم تحققه. غيّر شرطا واحدا وتوقع النتيجة قبل التشغيل. قارن الناتج بتوقعك، ثم انتقل إلى المختبر الأصلي."
      ],
      [
        "خريطة المفاهيم",
        "WAN → Firewall → VLAN → Hotspot"
      ],
      [
        "المراجعة النظرية",
        "ما وظيفة VLAN؟ — فصل الشبكات منطقياً\nأين نسمح بإدارة الراوتر؟ — شبكة الإدارة الموثوقة\nما وظيفة سلسلة input؟ — حماية الراوتر نفسه\nما وظيفة forward؟ — فلترة المرور العابر\nما فائدة النسخة الاحتياطية؟ — استعادة الإعدادات\nهل NAT بديل للجدار الناري؟ — لا\nما وظيفة DHCP؟ — توزيع إعدادات الشبكة\nكيف نعزل الضيوف؟ — سياسة فصل واضحة\nما أهمية تحديث RouterOS؟ — معالجة الثغرات\nأين نجرب قواعد جديدة؟ — مختبر معزول"
      ],
      [
        "الهدف",
        "اختبار سياسة منع الوصول بين شبكة العملاء والإدارة"
      ],
      [
        "التطبيق العملي",
        "نفذ النموذج باستخدام Python في مختبر محلي. جميع البيانات افتراضية.",
        "python - <<'PY'\nrules = {(\"guest\", \"internet\", 443), (\"admin\", \"management\", 22)}\ndef allowed(src, dst, port):\n    return (src, dst, port) in rules\nassert allowed(\"guest\", \"internet\", 443)\nassert not allowed(\"guest\", \"management\", 22)\nassert not allowed(\"guest\", \"internet\", 23)\nprint(\"3 policy checks passed\")\nPY"
      ],
      [
        "التحقق",
        "3 policy checks passed"
      ],
      [
        "المهمة",
        "أضف قاعدة محددة لخدمة تجريبية واختبر عدم السماح لبقية المنافذ."
      ],
      [
        "مراجعة سياسة MikroTik — شرح متقدم",
        "راجع سياسة افتراضية لعزل إدارة الراوتر عن WAN والضيوف. لا تغير إعدادات جهاز حقيقي؛ هذه ليست محاكاة RouterOS كاملة."
      ],
      [
        "مختبر Python P36",
        "احفظ الكود في p36_lab.py داخل مجلد التدريب المحلي.",
        "def access(source, service):\n    if source not in ('wan', 'guest', 'management', 'lan'):\n        return False\n    if service in ('winbox', 'ssh', 'api'):\n        return source == 'management'\n    return service == 'internet' and source in ('guest', 'lan', 'management')\n"
      ],
      [
        "التطبيق والتحقق",
        "توقع False ثم True. اختبر WAN وخدمة غير معروفة. راجع سياسة الإدارة قبل أي تعديل حقيقي.",
        "from p36_lab import access\nprint(access(\"guest\", \"winbox\"))\nprint(access(\"management\", \"winbox\"))"
      ],
      [
        "فهم عزل MikroTik بالتفصيل",
        "SSID ليس حدا أمنيا بذاته؛ فصل الشبكات وسياسة الوصول إلى الإدارة هما الأساس."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "راجع مخطط شبكة تجريبية وحدد مسار العميل إلى الإنترنت ومسار الإدارة؛ تحقق من منع وصول العملاء للإدارة دون تغيير راوتر الإنتاج.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما وظيفة VLAN؟",
        [
          "فصل الشبكات منطقياً",
          "زيادة مساحة القرص"
        ],
        0
      ],
      [
        "أين نسمح بإدارة الراوتر؟",
        [
          "كل الإنترنت",
          "شبكة الإدارة الموثوقة"
        ],
        1
      ],
      [
        "ما وظيفة سلسلة input؟",
        [
          "حماية الراوتر نفسه",
          "تشفير الملفات"
        ],
        0
      ],
      [
        "ما وظيفة forward؟",
        [
          "إنشاء كلمات المرور",
          "فلترة المرور العابر"
        ],
        1
      ],
      [
        "ما فائدة النسخة الاحتياطية؟",
        [
          "استعادة الإعدادات",
          "فتح المنافذ"
        ],
        0
      ],
      [
        "هل NAT بديل للجدار الناري؟",
        [
          "نعم دائماً",
          "لا"
        ],
        1
      ],
      [
        "ما وظيفة DHCP؟",
        [
          "توزيع إعدادات الشبكة",
          "فحص البرمجيات"
        ],
        0
      ],
      [
        "كيف نعزل الضيوف؟",
        [
          "منحهم الإدارة",
          "سياسة فصل واضحة"
        ],
        1
      ],
      [
        "ما أهمية تحديث RouterOS؟",
        [
          "معالجة الثغرات",
          "إلغاء المصادقة"
        ],
        0
      ],
      [
        "أين نجرب قواعد جديدة؟",
        [
          "راوتر إنتاج بلا نسخة",
          "مختبر معزول"
        ],
        1
      ]
    ]
  },
  {
    "id": 137,
    "title": "P37 — أمن الخوادم والحاويات",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "الحاوية تشارك نواة المضيف. تشغيلها بصلاحيات مرتفعة أو ربط ملفات المضيف الحساسة يزيد أثر الاختراق. استخدم مستخدما محدودا ونظام ملفات للقراءة فقط حيث يناسب التطبيق."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "افتح Termux. أنشئ ملفا جديدا باستخدام nano training.py ثم اكتب الكود واحفظه. شغله باستخدام python training.py.\n\n```python\nconfig = {\"privileged\": False, \"read_only\": True, \"uid\": 1000}\nprint(not config[\"privileged\"] and config[\"read_only\"] and config[\"uid\"] != 0)\n```\n\nالنتيجة المتوقعة:\nTrue\nهذا نموذج منطقي محلي وليس فحصا لنظام حقيقي."
      ],
      [
        "تفسير النتيجة والتمرين",
        "اقرأ القيم في المثال. True تعني تحقق الشرط وFalse تعني عدم تحققه. غيّر شرطا واحدا وتوقع النتيجة قبل التشغيل. قارن الناتج بتوقعك، ثم انتقل إلى المختبر الأصلي."
      ],
      [
        "خريطة المفاهيم",
        "Host → Runtime → Container → Application"
      ],
      [
        "المراجعة النظرية",
        "ما مبدأ أقل صلاحية؟ — منح المطلوب فقط\nلماذا نتجنب الحاوية privileged؟ — لتقليل صلاحيات المضيف\nما فائدة الصورة الموثوقة؟ — تقليل مخاطر سلسلة التوريد\nأين تحفظ الأسرار؟ — مخزن أسرار مناسب\nما فائدة نظام ملفات للقراءة فقط؟ — تقليل التعديلات\nما وظيفة حدود الموارد؟ — الحد من استنزاف الموارد\nما وظيفة فحص الصور؟ — كشف مكونات معرضة للخطر\nهل الحاوية آلة افتراضية كاملة؟ — لا\nكيف نحمي منفذ الإدارة؟ — تقييد الوصول\nكيف نتحقق من النسخ؟ — اختبار الاستعادة"
      ],
      [
        "الهدف",
        "تمييز إعدادات المصادقة والإدارة الآمنة"
      ],
      [
        "التطبيق العملي",
        "نفذ النموذج باستخدام Python في مختبر محلي. جميع البيانات افتراضية.",
        "python - <<'PY'\nconfig = {\"PasswordAuthentication\": \"no\", \"PermitRootLogin\": \"no\", \"PubkeyAuthentication\": \"yes\"}\nexpected = {\"PasswordAuthentication\": \"no\", \"PermitRootLogin\": \"no\", \"PubkeyAuthentication\": \"yes\"}\nfindings = [k for k,v in expected.items() if config.get(k) != v]\nassert not findings\nconfig[\"PermitRootLogin\"] = \"yes\"\nassert [k for k,v in expected.items() if config.get(k) != v] == [\"PermitRootLogin\"]\nprint(\"SSH configuration finding detected\")\nPY"
      ],
      [
        "التحقق",
        "SSH configuration finding detected"
      ],
      [
        "المهمة",
        "راجع نسخة افتراضية من الإعدادات دون تعديل خادم حقيقي. تحقق من الوصول البديل قبل أي تغيير فعلي."
      ],
      [
        "أمن الحاويات — شرح متقدم",
        "راجع إعدادات حاوية افتراضية: مستخدم غير root، نظام ملفات للقراءة فقط، منع privileged وتقييد الصلاحيات. هذه مراجعة بيانات وليست عزلا فعليا."
      ],
      [
        "مختبر Python P37",
        "احفظ الكود في p37_lab.py داخل مجلد التدريب المحلي.",
        "def review(config):\n    checks = {'non_root': config.get('non_root') is True,\n              'read_only': config.get('read_only') is True,\n              'not_privileged': config.get('privileged') is False,\n              'drop_all': config.get('drop_all') is True}\n    return [name for name, passed in checks.items() if not passed]\n"
      ],
      [
        "التطبيق والتحقق",
        "توقع read_only وdrop_all. أضف الضوابط الناقصة وأعد الفحص.",
        "from p37_lab import review\nprint(review({\"non_root\": True, \"privileged\": False}))"
      ],
      [
        "فهم الحاويات بالتفصيل",
        "الحاوية ليست آلة افتراضية كاملة؛ الصلاحيات والملفات المركبة تحدد أثر اختراقها."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "راجع إعداد حاوية تجريبية وحدد المستخدم والملفات المركبة والمنافذ؛ قارن إعدادا محدودا بآخر واسع الصلاحيات.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما مبدأ أقل صلاحية؟",
        [
          "منح المطلوب فقط",
          "منح root للجميع"
        ],
        0
      ],
      [
        "لماذا نتجنب الحاوية privileged؟",
        [
          "لتكبير الشاشة",
          "لتقليل صلاحيات المضيف"
        ],
        1
      ],
      [
        "ما فائدة الصورة الموثوقة؟",
        [
          "تقليل مخاطر سلسلة التوريد",
          "إلغاء التحديث"
        ],
        0
      ],
      [
        "أين تحفظ الأسرار؟",
        [
          "داخل الصورة العامة",
          "مخزن أسرار مناسب"
        ],
        1
      ],
      [
        "ما فائدة نظام ملفات للقراءة فقط؟",
        [
          "تقليل التعديلات",
          "فتح SSH"
        ],
        0
      ],
      [
        "ما وظيفة حدود الموارد؟",
        [
          "إلغاء السجلات",
          "الحد من استنزاف الموارد"
        ],
        1
      ],
      [
        "ما وظيفة فحص الصور؟",
        [
          "كشف مكونات معرضة للخطر",
          "ضمان عدم وجود أي ثغرة"
        ],
        0
      ],
      [
        "هل الحاوية آلة افتراضية كاملة؟",
        [
          "نعم دائماً",
          "لا"
        ],
        1
      ],
      [
        "كيف نحمي منفذ الإدارة؟",
        [
          "تقييد الوصول",
          "نشره للجميع"
        ],
        0
      ],
      [
        "كيف نتحقق من النسخ؟",
        [
          "عد الملفات فقط",
          "اختبار الاستعادة"
        ],
        1
      ]
    ]
  },
  {
    "id": 138,
    "title": "P38 — أمن الحوسبة السحابية وDevSecOps",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "DevSecOps يدمج فحوص الأمن في دورة التطوير. قبل النشر نفحص الاعتماديات والأسرار والاختبارات. فشل فحص إلزامي يمنع الإصدار حتى يراجع الفريق السبب."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "افتح Termux. أنشئ ملفا جديدا باستخدام nano training.py ثم اكتب الكود واحفظه. شغله باستخدام python training.py.\n\n```python\nchecks = {\"tests\": True, \"secrets\": False, \"dependencies\": True}\nprint(\"RELEASE\" if all(checks.values()) else \"BLOCK\")\n```\n\nالنتيجة المتوقعة:\nBLOCK\nهذا نموذج منطقي محلي وليس فحصا لنظام حقيقي."
      ],
      [
        "تفسير النتيجة والتمرين",
        "اقرأ القيم في المثال. True تعني تحقق الشرط وFalse تعني عدم تحققه. غيّر شرطا واحدا وتوقع النتيجة قبل التشغيل. قارن الناتج بتوقعك، ثم انتقل إلى المختبر الأصلي."
      ],
      [
        "خريطة المفاهيم",
        "Code → Scan → Build → Review → Deploy"
      ],
      [
        "المراجعة النظرية",
        "ما وظيفة SAST؟ — تحليل الشيفرة\nما وظيفة SCA؟ — فحص التبعيات\nما معنى IAM؟ — إدارة الهوية والوصول\nكيف نحمي مفاتيح API؟ — مخزن أسرار\nما هدف CI security gate؟ — منع نشر مخالف للسياسة\nما معنى المسؤولية المشتركة؟ — تقاسم واجبات الحماية\nما فائدة IaC review؟ — مراجعة إعدادات البنية\nكيف نحد من صلاحيات CI؟ — رموز محدودة وقصيرة العمر\nما فائدة سجل التدقيق؟ — تتبع التغييرات\nمتى نعيد الفحص؟ — بعد الإصلاح والتحديث"
      ],
      [
        "الهدف",
        "كشف إعدادات الحاويات عالية الخطورة"
      ],
      [
        "التطبيق العملي",
        "نفذ النموذج باستخدام Python في مختبر محلي. جميع البيانات افتراضية.",
        "python - <<'PY'\ndef audit(c):\n    return [k for k in (\"privileged\", \"root\", \"writable_root\") if c.get(k, True)]\nweak = dict(privileged=True, root=True, writable_root=True)\nstrong = dict(privileged=False, root=False, writable_root=False)\nassert len(audit(weak)) == 3\nassert audit(strong) == []\nprint(\"Container checks passed\")\nPY"
      ],
      [
        "التحقق",
        "Container checks passed"
      ],
      [
        "المهمة",
        "غيّر إعداداً واحداً وسجل التنبيه الناتج. هذه مراجعة نموذج بيانات وليست فحص Docker فعلياً."
      ],
      [
        "بوابة DevSecOps — شرح متقدم",
        "افصل فحص التبعيات والأسرار عن قرار النشر. غياب نتيجة الفحص لا يعني النجاح. هذه سياسة تدريبية لا تتصل بخدمة سحابية."
      ],
      [
        "مختبر Python P38",
        "احفظ الكود في p38_lab.py داخل مجلد التدريب المحلي.",
        "def release_allowed(results):\n    required = ('tests', 'dependencies', 'secrets', 'approval')\n    return all(results.get(k) == 'PASS' for k in required)\n"
      ],
      [
        "التطبيق والتحقق",
        "توقع False. أضف نتائج الفحوصات المطلوبة ثم جرب نتيجة FAIL.",
        "from p38_lab import release_allowed\nprint(release_allowed({\"tests\": \"PASS\"}))"
      ],
      [
        "فهم بوابة النشر بالتفصيل",
        "الفحص الآلي يكشف بعض المشكلات ولا يثبت سلامة التطبيق؛ قواعد القبول تحدد متى يتوقف النشر."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "راجع نتيجة فحص اعتماديات تجريبية وحدد ما يمنع النشر وما يحتاج مراجعة؛ أعد الفحص بعد التحديث.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما وظيفة SAST؟",
        [
          "تحليل الشيفرة",
          "توزيع IP"
        ],
        0
      ],
      [
        "ما وظيفة SCA؟",
        [
          "حذف النسخ",
          "فحص التبعيات"
        ],
        1
      ],
      [
        "ما معنى IAM؟",
        [
          "إدارة الهوية والوصول",
          "إدارة الشاشة"
        ],
        0
      ],
      [
        "كيف نحمي مفاتيح API؟",
        [
          "مستودع عام",
          "مخزن أسرار"
        ],
        1
      ],
      [
        "ما هدف CI security gate؟",
        [
          "منع نشر مخالف للسياسة",
          "تعطيل الاختبارات"
        ],
        0
      ],
      [
        "ما معنى المسؤولية المشتركة؟",
        [
          "المزود مسؤول عن كل شيء",
          "تقاسم واجبات الحماية"
        ],
        1
      ],
      [
        "ما فائدة IaC review؟",
        [
          "مراجعة إعدادات البنية",
          "إخفاء الإعدادات"
        ],
        0
      ],
      [
        "كيف نحد من صلاحيات CI؟",
        [
          "صلاحيات دائمة شاملة",
          "رموز محدودة وقصيرة العمر"
        ],
        1
      ],
      [
        "ما فائدة سجل التدقيق؟",
        [
          "تتبع التغييرات",
          "حفظ كلمات المرور"
        ],
        0
      ],
      [
        "متى نعيد الفحص؟",
        [
          "مرة واحدة فقط",
          "بعد الإصلاح والتحديث"
        ],
        1
      ]
    ]
  },
  {
    "id": 139,
    "title": "P39 — الهندسة الأمنية وZero Trust",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "Zero Trust لا يمنح الثقة لمجرد وجود الجهاز داخل الشبكة. يراجع النظام الهوية والصلاحية وحالة الجهاز لكل طلب حسب السياسة. مثال: موظف مصادق عليه لكن جهازه غير مطابق للسياسة."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "افتح Termux. أنشئ ملفا جديدا باستخدام nano training.py ثم اكتب الكود واحفظه. شغله باستخدام python training.py.\n\n```python\ndef allowed(identity, permission, compliant):\n    return identity and permission and compliant\nprint(allowed(True, True, False))\nprint(allowed(True, True, True))\n```\n\nالنتيجة المتوقعة:\nFalse\nTrue\nهذا نموذج منطقي محلي وليس فحصا لنظام حقيقي."
      ],
      [
        "تفسير النتيجة والتمرين",
        "اقرأ القيم في المثال. True تعني تحقق الشرط وFalse تعني عدم تحققه. غيّر شرطا واحدا وتوقع النتيجة قبل التشغيل. قارن الناتج بتوقعك، ثم انتقل إلى المختبر الأصلي."
      ],
      [
        "خريطة المفاهيم",
        "Identity → Policy → Resource → Audit"
      ],
      [
        "المراجعة النظرية",
        "ما مبدأ Zero Trust؟ — التحقق الصريح\nما معنى least privilege؟ — أقل صلاحية لازمة\nما فائدة MFA؟ — إضافة عامل تحقق\nما هدف التقسيم؟ — تقليل نطاق الضرر\nما وظيفة STRIDE؟ — نمذجة التهديدات\nما معنى default deny؟ — الرفض ما لم يسمح صراحة\nما فائدة تقييم الجهاز؟ — إدخال حالته في القرار\nهل VPN وحده يحقق Zero Trust؟ — لا\nما هدف الدفاع متعدد الطبقات؟ — تقليل الاعتماد على ضابط واحد\nمتى نراجع الصلاحيات؟ — دورياً وعند تغير الدور"
      ],
      [
        "الهدف",
        "تطبيق مبدأ أقل صلاحية على نموذج IAM"
      ],
      [
        "التطبيق العملي",
        "نفذ النموذج باستخدام Python في مختبر محلي. جميع البيانات افتراضية.",
        "python - <<'PY'\nrequired = {\"read:reports\"}\ngranted = {\"read:reports\", \"delete:reports\", \"write:users\"}\nexcess = granted - required\nassert len(excess) == 2\nprint(\"Excess permissions:\", sorted(excess))\ngranted = required.copy()\nassert granted == required\nprint(\"Least privilege verified\")\nPY"
      ],
      [
        "التحقق",
        "Excess permissions: ['delete:reports', 'write:users']\nLeast privilege verified"
      ],
      [
        "المهمة",
        "حدد صلاحيات وظيفة افتراضية أخرى واختبر الصلاحيات الزائدة والناقصة."
      ],
      [
        "Zero Trust — شرح متقدم",
        "لا تمنح الثقة لمجرد وجود الجهاز داخل الشبكة. تحقق من الهوية والجهاز والمصادقة متعددة العوامل ومستوى المخاطر والمؤسسة ونوع المورد. الرفض هو القرار الافتراضي. الحد 70 اختيار تدريبي وليس معياراً عالمياً."
      ],
      [
        "مختبر Python P39",
        "انسخ الكود إلى ملف محلي وشغله باستخدام Python. البيانات اصطناعية ولا تتصل بأي نظام حقيقي.",
        "\"\"\"Synthetic Zero Trust policy, not an authentication system.\"\"\"\ndef decide(identity, resource):\n    if not isinstance(identity, dict) or not isinstance(resource, dict):\n        return False\n    risk = identity.get('risk')\n    return (identity.get('authenticated') is True\n            and identity.get('managed_device') is True\n            and identity.get('mfa') is True\n            and type(risk) is int and 0 <= risk < 70\n            and identity.get('tenant') is not None\n            and identity.get('tenant') == resource.get('tenant')\n            and identity.get('role') in ('admin', 'analyst')\n            and resource.get('kind') == 'security_report')\n\nif __name__ == '__main__':\n    user = dict(authenticated=True, managed_device=True, mfa=True,\n                risk=10, tenant='lab', role='analyst')\n    print(decide(user, dict(tenant='lab', kind='security_report')))\n"
      ],
      [
        "التطبيق والتحقق",
        "غيّر مستوى المخاطر إلى 70 ثم أعده إلى 10. عطّل MFA وغيّر المؤسسة. فسّر سبب الرفض في كل حالة.",
        "python p39_lab.py"
      ],
      [
        "فهم الثقة الصفرية بالتفصيل",
        "وجود الجهاز داخل الشبكة لا يكفي؛ القرار يعتمد على الهوية والمورد والسياق والسياسة."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "قارن طلب موظف مصرح من جهاز موثوق بطلب من جهاز غير مستوف للشروط؛ وثق سبب القرار.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما مبدأ Zero Trust؟",
        [
          "التحقق الصريح",
          "الثقة بكل الشبكة الداخلية"
        ],
        0
      ],
      [
        "ما معنى least privilege؟",
        [
          "أعلى صلاحية ممكنة",
          "أقل صلاحية لازمة"
        ],
        1
      ],
      [
        "ما فائدة MFA؟",
        [
          "إضافة عامل تحقق",
          "إلغاء الهوية"
        ],
        0
      ],
      [
        "ما هدف التقسيم؟",
        [
          "دمج كل الشبكات",
          "تقليل نطاق الضرر"
        ],
        1
      ],
      [
        "ما وظيفة STRIDE؟",
        [
          "نمذجة التهديدات",
          "ضغط الملفات"
        ],
        0
      ],
      [
        "ما معنى default deny؟",
        [
          "السماح للجميع",
          "الرفض ما لم يسمح صراحة"
        ],
        1
      ],
      [
        "ما فائدة تقييم الجهاز؟",
        [
          "إدخال حالته في القرار",
          "إلغاء التحقق"
        ],
        0
      ],
      [
        "هل VPN وحده يحقق Zero Trust؟",
        [
          "نعم دائماً",
          "لا"
        ],
        1
      ],
      [
        "ما هدف الدفاع متعدد الطبقات؟",
        [
          "تقليل الاعتماد على ضابط واحد",
          "إلغاء الضوابط"
        ],
        0
      ],
      [
        "متى نراجع الصلاحيات؟",
        [
          "عند إنشاء الحساب فقط",
          "دورياً وعند تغير الدور"
        ],
        1
      ]
    ]
  },
  {
    "id": 140,
    "title": "P40 — المشروع الاحترافي النهائي الشامل",
    "reconstructed": true,
    "pages": [
      [
        "شرح المفهوم",
        "المشروع النهائي يجمع تحديد النطاق وتقييم المخاطر والإصلاح وإعادة الاختبار. لا يكفي نجاح اختبار واحد. يجب تسجيل النتائج الفاشلة والمخاطر المتبقية والتحقق من الاستعادة قبل التسليم."
      ],
      [
        "تطبيق محلي خطوة بخطوة",
        "افتح Termux. أنشئ ملفا جديدا باستخدام nano training.py ثم اكتب الكود واحفظه. شغله باستخدام python training.py.\n\n```python\nchecks = {\"access\": True, \"backup_restore\": False, \"logging\": True}\nfor name, passed in checks.items():\n    if not passed:\n        print(\"REVIEW:\", name)\nprint(\"READY\" if all(checks.values()) else \"NOT READY\")\n```\n\nالنتيجة المتوقعة:\nREVIEW: backup_restore\nNOT READY\nهذا نموذج منطقي محلي وليس فحصا لنظام حقيقي."
      ],
      [
        "تفسير النتيجة والتمرين",
        "اقرأ القيم في المثال. True تعني تحقق الشرط وFalse تعني عدم تحققه. غيّر شرطا واحدا وتوقع النتيجة قبل التشغيل. قارن الناتج بتوقعك، ثم انتقل إلى المختبر الأصلي."
      ],
      [
        "خريطة المفاهيم",
        "Scope → Assess → Fix → Retest → Report"
      ],
      [
        "المراجعة النظرية",
        "ما أول خطوة للمشروع؟ — تحديد النطاق والإذن\nكيف نرتب المخاطر؟ — حسب الأثر والاحتمال والسياق\nما الدليل المقبول؟ — دليل موثق قابل للتحقق\nكيف نتعامل مع بيانات العملاء؟ — نستخدم بيانات اصطناعية في المختبر\nمتى نعتبر الإصلاح مؤكداً؟ — بعد إعادة الاختبار\nما المخاطر المتبقية؟ — مخاطر لم تعالج بالكامل\nما هدف اختبار الاستعادة؟ — التحقق من قابلية التعافي\nما محتوى التقرير؟ — النطاق والأدلة والإصلاح والنتائج\nهل نجاح اختبار واحد يكفي؟ — لا\nما معيار التسليم؟ — نتائج موثقة وحدود واضحة"
      ],
      [
        "الهدف",
        "جمع نتائج المراجعة وتحديد الأولويات وإعادة الاختبار"
      ],
      [
        "التطبيق العملي",
        "نفذ النموذج باستخدام Python في مختبر محلي. جميع البيانات افتراضية.",
        "python - <<'PY'\nimport json\nfindings = [{\"id\":\"NET-01\",\"severity\":3,\"fixed\":True},{\"id\":\"IAM-01\",\"severity\":2,\"fixed\":False}]\nremaining = sorted((f for f in findings if not f[\"fixed\"]), key=lambda f: -f[\"severity\"])\nassert [f[\"id\"] for f in remaining] == [\"IAM-01\"]\nprint(json.dumps({\"total\":len(findings),\"remaining\":remaining}, indent=2))\nPY"
      ],
      [
        "التحقق",
        "{\n  \"total\": 2,\n  \"remaining\": [\n    {\n      \"id\": \"IAM-01\",\n      \"severity\": 2,\n      \"fixed\": false\n    }\n  ]\n}"
      ],
      [
        "المهمة",
        "اكتب تقريراً يتضمن النطاق والأدلة والأثر والإصلاح وإعادة الاختبار والمخاطر المتبقية."
      ],
      [
        "المشروع النهائي — شرح متقدم",
        "راجع نطاق الاختبار والصلاحيات والأسعار والسجلات والاستجابة والاستعادة. لا تعتبر الضابط ناجحاً دون دليل. هذا المختبر يراجع نتائج مدخلة يدوياً ولا ينفذ الفحوص بنفسه."
      ],
      [
        "مختبر Python P40",
        "انسخ الكود إلى ملف محلي وشغله باستخدام Python. البيانات اصطناعية ولا تتصل بأي نظام حقيقي.",
        "\"\"\"Final capstone evidence review; does not certify real security.\"\"\"\nimport json\nREQUIRED = ('scope', 'access', 'pricing', 'logs', 'response', 'restore')\n\ndef review(results):\n    if not isinstance(results, dict):\n        raise ValueError('Expected a dictionary')\n    missing = [k for k in REQUIRED if results.get(k) != 'PASS']\n    return {'passed': len(REQUIRED)-len(missing), 'total': len(REQUIRED),\n            'missing_or_failed': missing, 'ready_for_review': not missing}\n\nif __name__ == '__main__':\n    print(json.dumps(review(dict.fromkeys(REQUIRED, 'PASS')), indent=2))\n"
      ],
      [
        "التطبيق والتحقق",
        "شغّل المختبرات السابقة واحفظ نتائجها. أدخل PASS فقط للضوابط التي تحققت منها. جرّب FAIL للاستعادة ثم اكتب تقريراً يوضح الأدلة والحدود.",
        "python p40_lab.py"
      ],
      [
        "فهم المشروع النهائي بالتفصيل",
        "التقييم الشامل يجمع أدلة مستقلة لكل ضابط ويحدد المخاطر المتبقية."
      ],
      [
        "تطبيق للتحقق من الفهم",
        "أنشئ مصفوفة قبول للهوية والملكية والسجلات والاستعادة؛ لا تمنح نجاحا لاختبار لم ينفذ.\nدوّن النتيجة المتوقعة والنتيجة الفعلية. إذا اختلفتا فراجع إعدادات المختبر قبل الاستنتاج."
      ]
    ],
    "quiz": [
      [
        "ما أول خطوة للمشروع؟",
        [
          "تحديد النطاق والإذن",
          "فحص أي هدف"
        ],
        0
      ],
      [
        "كيف نرتب المخاطر؟",
        [
          "حسب الاسم",
          "حسب الأثر والاحتمال والسياق"
        ],
        1
      ],
      [
        "ما الدليل المقبول؟",
        [
          "دليل موثق قابل للتحقق",
          "تخمين"
        ],
        0
      ],
      [
        "كيف نتعامل مع بيانات العملاء؟",
        [
          "ننشرها",
          "نستخدم بيانات اصطناعية في المختبر"
        ],
        1
      ],
      [
        "متى نعتبر الإصلاح مؤكداً؟",
        [
          "بعد إعادة الاختبار",
          "بعد الوعد بالإصلاح"
        ],
        0
      ],
      [
        "ما المخاطر المتبقية؟",
        [
          "مخاطر غير موجودة",
          "مخاطر لم تعالج بالكامل"
        ],
        1
      ],
      [
        "ما هدف اختبار الاستعادة؟",
        [
          "التحقق من قابلية التعافي",
          "حذف النسخ"
        ],
        0
      ],
      [
        "ما محتوى التقرير؟",
        [
          "كلمات المرور",
          "النطاق والأدلة والإصلاح والنتائج"
        ],
        1
      ],
      [
        "هل نجاح اختبار واحد يكفي؟",
        [
          "لا",
          "نعم دائماً"
        ],
        0
      ],
      [
        "ما معيار التسليم؟",
        [
          "ادعاء الحماية المطلقة",
          "نتائج موثقة وحدود واضحة"
        ],
        1
      ]
    ]
  }
];
