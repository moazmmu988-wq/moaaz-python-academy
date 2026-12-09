const modules = [
 {title:"البداية مع Python",desc:"تعرّف على اللغة وشغّل أول برنامج لك.",lessons:[
  ["أول برنامج لك","Python لغة برمجة سهلة القراءة. نستخدم print() لعرض نص أو قيمة على الشاشة.","print('Hello, Python!')","الدالة print تعرض ما بداخل الأقواس.","اطبع اسمك بدل Hello, Python!","استخدم print ثم ضع اسمك بين علامتي اقتباس.","لا تنسَ الأقواس وعلامتي الاقتباس.","name"],
  ["التعليقات","التعليق ملاحظة للمبرمج ولا ينفّذها Python. يبدأ التعليق بعلامة #.","# This is a comment\nprint('I am learning Python')","السطر الذي يبدأ بـ # يتم تجاهله أثناء التشغيل.","أضف تعليقًا يبدأ بـ # ثم اطبع كلمة Ready.","ابدأ السطر بعلامة # ثم اكتب تعليقك.","التعليق لا يظهر في الناتج.","comment"],
  ["المتغيرات","المتغير اسم نخزّن تحته قيمة لاستخدامها لاحقًا. استخدم = للإسناد.","name = 'Moaz'\nprint(name)","أنشأنا متغيرًا اسمه name ثم طبعنا قيمته.","أنشئ متغيرًا اسمه city وضع فيه اسم مدينة، ثم اطبعه.","اكتب city = 'Cairo' ثم print(city).","اسم المتغير على اليسار والقيمة على اليمين.","city"],
  ["أنواع البيانات","أشهر الأنواع: str للنص، int للعدد الصحيح، float للعشري، وbool للقيم المنطقية.","name = 'Moaz'\nage = 15\nprice = 2.5\nis_ready = True\nprint(type(age))","type() تعرض نوع القيمة.","أنشئ متغيرًا اسمه score بقيمة عددية صحيحة واطبع نوعه باستخدام type().","استخدم type(score) داخل print.","العدد الصحيح ليس نصًا. لا تضعه بين اقتباسين.","type"],
  ["الإدخال من المستخدم","input() تنتظر المستخدم ليكتب قيمة. الناتج يكون نصًا دائمًا.","name = input('Your name: ')\nprint('Welcome', name)","جرّب التشغيل واكتب اسمًا في نافذة الإدخال إن ظهرت.","استخدم input لتخزين اسم المستخدم في متغير اسمه user ثم اطبعه.","user = input(...) ثم print(user).","input تعيد نصًا.","input"]
 ]},
 {title:"النصوص والأرقام",desc:"تعامل مع النصوص والحسابات والتحويلات.",lessons:[
  ["العمليات الحسابية","Python تدعم الجمع + والطرح - والضرب * والقسمة / والقسمة الصحيحة // وباقي القسمة %.","a = 12\nb = 5\nprint(a + b)\nprint(a // b)\nprint(a % b)","لاحظ أن // تعطي الجزء الصحيح من القسمة، و% تعطي الباقي.","اطبع ناتج ضرب 9 في 7.","استخدم علامة * داخل print.","علامة الضرب في Python هي النجمة.","multiply"],
  ["تحويل الأنواع","استخدم int() وfloat() وstr() لتحويل القيم بين الأنواع عند الحاجة.","age_text = '15'\nage = int(age_text)\nprint(age + 1)","لا يمكن جمع نص مع عدد قبل تحويل النص إلى عدد.","حوّل النص '25' إلى عدد صحيح في متغير number ثم اطبع number + 5.","number = int('25')","استخدم int للتحويل إلى عدد صحيح.","convert"],
  ["تنسيق النصوص","f-string طريقة واضحة لإدخال المتغيرات داخل النص. ابدأ النص بالحرف f واستخدم {variable}.","name = 'Moaz'\nprint(f'Hello {name}!')","الأقواس المعقوفة تستبدل باسم المتغير وقيمته.","أنشئ متغيرًا اسمه game وضع فيه Python، ثم اطبع جملة باستخدام f-string تذكر قيمة game.","اكتب f قبل علامة الاقتباس واستخدم {game}.","مثال: print(f'I like {game}').","fstring"],
  ["عمليات النصوص","يمكن دمج النصوص بـ + وتكرارها بـ *. وللنصوص دوال مثل upper وlower وstrip وreplace.","word = 'python'\nprint(word.upper())\nprint(word.replace('py', 'my'))","الدوال النصية لا تغيّر النص الأصلي غالبًا، بل تعيد نصًا جديدًا.","اجعل الكلمة 'hello' تظهر بأحرف كبيرة باستخدام upper().","استخدم 'hello'.upper() داخل print.","upper() تحول الأحرف الإنجليزية إلى كبيرة.","upper"]
 ]},
 {title:"الشروط واتخاذ القرار",desc:"اجعل برامجك تختار وتستجيب للمواقف.",lessons:[
  ["شرط if","تستخدم if لتنفيذ كود عند تحقق شرط. انتبه للمسافات البادئة بعد النقطتين : .","temperature = 25\nif temperature > 20:\n    print('Warm')","المقارنة > تعني أكبر من. جسم الشرط يكون مزاحًا للداخل.","اكتب شرطًا: إذا كان الرقم 10 أكبر من 5 اطبع 'Yes'.","if 10 > 5: ثم اطبع Yes في سطر داخلي.","لا تنس النقطتين والمسافة البادئة.","if"],
  ["else و elif","else تنفذ عند عدم تحقق if. وelif تختبر احتمالًا إضافيًا.","score = 72\nif score >= 90:\n    print('A')\nelif score >= 50:\n    print('Pass')\nelse:\n    print('Try again')","يتم فحص الشروط بالترتيب، وينفّذ أول فرع مناسب.","اكتب if وelse: إذا كان 3 يساوي 3 اطبع 'Match' وإلا اطبع 'No'.","استخدم == للمقارنة، وليس =.","علامة == تختبر التساوي.","else"],
  ["العوامل المنطقية","and تتطلب تحقق الشرطين، or يكفي شرط واحد، وnot تعكس القيمة المنطقية.","age = 18\nhas_ticket = True\nprint(age >= 18 and has_ticket)","يمكن تركيب أكثر من مقارنة في شرط واحد.","اطبع نتيجة تحقق 8 أكبر من 3 و 8 أصغر من 10 باستخدام and.","اكتب (8 > 3) and (8 < 10).","ضع المقارنتين حول and.","and"]
 ]},
 {title:"الحلقات والتكرار",desc:"نفّذ المهام المتكررة بكفاءة.",lessons:[
  ["حلقة for","for تمر على عناصر مجموعة أو نطاق. range(5) ينتج الأرقام من 0 إلى 4.","for number in range(5):\n    print(number)","كل دورة تعطي المتغير number قيمة مختلفة.","استخدم for مع range(1, 6) لطباعة الأرقام من 1 إلى 5.","for n in range(1, 6): ثم print(n).","نهاية range غير مشمولة.","for"],
  ["حلقة while","while تكرر الأوامر طالما الشرط صحيح. غيّر قيمة الشرط حتى لا تصبح الحلقة لا نهائية.","count = 1\nwhile count <= 3:\n    print(count)\n    count += 1","count += 1 اختصار لـ count = count + 1.","اكتب while تطبع 1 و2 و3 باستخدام متغير count.","ابدأ count = 1 واجعل الشرط count <= 3 وزد واحدًا كل مرة.","تأكد من زيادة العداد داخل الحلقة.","while"],
  ["break و continue","break تنهي الحلقة فورًا. continue تتجاوز بقية الدورة الحالية وتنتقل للتالية.","for n in range(6):\n    if n == 3:\n        continue\n    print(n)","لن يظهر الرقم 3 لأن continue تجاوزت الطباعة في تلك الدورة.","اطبع الأرقام من 0 إلى 4 مع تخطي الرقم 2 باستخدام continue.","ضع if n == 2 ثم continue داخل الحلقة.","continue يجب أن تكون داخل الحلقة.","continue"]
 ]},
 {title:"هياكل البيانات",desc:"نظّم البيانات في قوائم وقواميس ومجموعات.",lessons:[
  ["القوائم Lists","القائمة تخزّن عدة عناصر بترتيب. الفهرسة تبدأ من صفر. استخدم append للإضافة.","fruits = ['apple', 'banana']\nfruits.append('orange')\nprint(fruits[0])","يمكن تعديل القائمة وإضافة وحذف العناصر.","أنشئ قائمة اسمها colors فيها red وblue ثم أضف green باستخدام append.","colors = ['red', 'blue'] ثم colors.append('green').","append تضيف عنصرًا في نهاية القائمة.","list"],
  ["Tuples و Sets","tuple مجموعة مرتبة لا تتغير بعد إنشائها. set تحتفظ بعناصر فريدة دون تكرار.","point = (3, 4)\nunique = {1, 2, 2, 3}\nprint(unique)","ستلاحظ أن الرقم 2 يظهر مرة واحدة فقط في set.","أنشئ set اسمها numbers تحتوي 1 و1 و2 واطبعها.","numbers = {1, 1, 2} ثم print(numbers).","الأقواس المعقوفة تنشئ set عند وجود عناصر.","set"],
  ["القواميس Dictionaries","القاموس يخزن بيانات على شكل مفتاح وقيمة. اقرأ القيمة باستخدام المفتاح.","player = {'name': 'Moaz', 'score': 10}\nprint(player['score'])","المفتاح هنا score والقيمة المرتبطة به 10.","أنشئ قاموسًا اسمه phone يحتوي مفتاح brand وقيمة Samsung ثم اطبع phone['brand'].","phone = {'brand': 'Samsung'}","استخدم المفتاح بين أقواس مربعة.","dict"],
  ["التعامل مع العناصر","استخدم len لمعرفة الطول، in لاختبار وجود عنصر، وdel أو pop للحذف.","items = ['pen', 'book', 'bag']\nprint(len(items))\nprint('book' in items)","len تعيد عدد العناصر، وin تعيد True أو False.","أنشئ قائمة من ثلاثة أرقام واطبع عدد عناصرها باستخدام len().","print(len([2, 4, 6]))","ضع القائمة داخل len.","len"]
 ]},
 {title:"الدوال وتنظيم الكود",desc:"قسّم برامجك إلى أجزاء قابلة لإعادة الاستخدام.",lessons:[
  ["إنشاء دالة","تبدأ الدالة بكلمة def ثم اسمها وأقواس ونقطتين. استدعها باسمها مع الأقواس.","def greet():\n    print('Welcome!')\ngreet()","تعريف الدالة لا يشغّلها، الاستدعاء هو الذي يشغّلها.","أنشئ دالة اسمها say_hi تطبع Hi ثم استدعها.","def say_hi(): ثم print('Hi') واستدع say_hi().","لا تنسَ استدعاء الدالة بعد تعريفها.","def"],
  ["المعاملات والقيم","المعاملات تستقبل معلومات. return تعيد نتيجة إلى المكان الذي استدعى الدالة.","def add(a, b):\n    return a + b\nprint(add(4, 6))","return تعيد القيمة ويمكن تخزينها أو طباعتها.","أنشئ دالة square تستقبل n وتعيد n * n ثم اطبع square(5).","def square(n): return n * n","استخدم return وليس print داخل الدالة.","return"],
  ["النطاق والقيم الافتراضية","المتغير المحلي داخل الدالة يختلف عن المتغير العام. يمكن إعطاء معامل قيمة افتراضية.","def welcome(name='friend'):\n    print(f'Hello {name}')\nwelcome()","إذا لم تمرر name ستستخدم الدالة القيمة friend.","أنشئ دالة greet باسم افتراضي 'Moaz' وتطبع الاسم باستخدام f-string.","def greet(name='Moaz'): ثم print(f'Hello {name}') ثم استدعها.","القيمة الافتراضية تأتي بعد = في تعريف المعامل.","scope"]
 ]},
 {title:"الملفات والأخطاء",desc:"احفظ البيانات وتعامل مع المشكلات بأمان.",lessons:[
  ["قراءة وكتابة الملفات","open تفتح ملفًا. استخدم with لإغلاقه تلقائيًا. أوضاع شائعة: 'r' قراءة و'w' كتابة و'a' إضافة.","with open('notes.txt', 'w') as file:\n    file.write('My first note')\nprint('Saved')","بيئة المتصفح قد تحتفظ بالملف داخل نظام الملفات الافتراضي المؤقت للمحرك.","استخدم open مع وضع 'w' واكتب النص 'Hello file' في ملف اسمه hello.txt.","with open('hello.txt', 'w') as f: ثم f.write('Hello file').","استخدم with open ثم write.","file"],
  ["معالجة الأخطاء","try يشغّل كودًا قد يسبب خطأ، وexcept يتعامل مع الخطأ بدل توقف البرنامج.","try:\n    number = int('abc')\nexcept ValueError:\n    print('Please enter a number')","هنا تم التعامل مع خطأ تحويل النص إلى عدد.","اكتب try لتحويل 'hello' إلى int، وتعامل مع ValueError بطباعة 'Error'.","except ValueError: ثم print('Error').","اسم الخطأ ValueError.","try"],
  ["التحقق من المدخلات","تحقق من بيانات المستخدم قبل استخدامها، واعرض رسالة واضحة عند الإدخال غير المناسب.","text = '42'\nif text.isdigit():\n    print(int(text) + 1)\nelse:\n    print('Digits only')","isdigit تختبر هل النص يحتوي أرقامًا فقط.","تحقق أن النص '123' أرقام فقط باستخدام isdigit() واطبع النتيجة.","print('123'.isdigit())","استدعِ isdigit على النص.","validate"]
 ]},
 {title:"البرمجة الكائنية OOP",desc:"نمذج الأشياء باستخدام Classes وObjects.",lessons:[
  ["Classes و Objects","class قالب لإنشاء كائنات. __init__ تجهّز بيانات الكائن، وself تشير للكائن الحالي.","class Dog:\n    def __init__(self, name):\n        self.name = name\npet = Dog('Max')\nprint(pet.name)","Dog فئة، وpet كائن منها يحمل الاسم Max.","أنشئ class باسم Car وفي __init__ خزّن brand في self.brand. أنشئ سيارة واطبع العلامة.","class Car: ثم def __init__(self, brand): ثم self.brand = brand.","تذكّر self كأول معامل في دوال الكائن.","class"],
  ["الخصائص والطرق","الخاصية بيانات داخل الكائن، والطريقة دالة معرفة داخل class.","class Counter:\n    def __init__(self):\n        self.value = 0\n    def increase(self):\n        self.value += 1\nc = Counter()\nc.increase()\nprint(c.value)","استدعاء increase يغيّر حالة الكائن.","أنشئ class Lamp بها method اسمها turn_on تطبع 'On' ثم استدعها.","عرّف def turn_on(self): داخل class Lamp.","الطريقة تأخذ self.","method"],
  ["الوراثة","تسمح class جديدة باستخدام خصائص وطرق class أخرى، ويمكنها إضافة سلوك جديد.","class Animal:\n    def speak(self):\n        print('Sound')\nclass Cat(Animal):\n    pass\nCat().speak()","Cat ورثت method speak من Animal.","أنشئ class Child ترث من Parent، واجعل Parent تحتوي method اسمها hello تطبع Hello.","class Child(Parent):","اسم الفئة الأب يوضع بين الأقواس.","inherit"]
 ]},
 {title:"المكتبات والوحدات",desc:"استخدم أدوات Python الجاهزة ونظّم مشاريعك.",lessons:[
  ["import","الوحدات Modules ملفات أو مكتبات توفر وظائف جاهزة. استخدم import لاستيرادها.","import math\nprint(math.sqrt(81))","math مكتبة رياضية مدمجة، وsqrt تحسب الجذر التربيعي.","استورد random واستخدم random.randint(1, 6) لطباعة رقم عشوائي.","import random ثم print(random.randint(1, 6)).","randint تأخذ أصغر وأكبر قيمة.","import"],
  ["إنشاء وحدة خاصة","يمكن وضع دوالك في ملف واستيرادها من ملف آخر. هذا المثال توضيحي لأن المحرر يعمل داخل المتصفح.","# في ملف helpers.py\ndef double(n):\n    return n * 2\n\n# في ملف آخر\nprint(double(5))","في مشروع متعدد الملفات ضع الدالة في helpers.py ثم استوردها باستخدام from helpers import double.","اكتب دالة double(n) تعيد n * 2 ثم اطبع ناتج double(8).","def double(n): return n * 2","ركز على الدالة وreturn.","module"],
  ["مكتبات خارجية","يمكن تثبيت مكتبات من PyPI باستخدام pip في بيئة Python مناسبة. في المتصفح دعم الحزم محدود ويختلف حسب المكتبة.","# مثال أمر في الطرفية:\n# pip install package_name\n\n# ثم في Python:\nimport json\nprint(json.dumps({'ok': True}))","بعض الحزم تحتاج ملفات نظام أو اتصالًا خاصًا ولا تعمل داخل المتصفح.","استخدم مكتبة json لتحويل قاموس {'name': 'Moaz'} إلى نص JSON واطبعه.","import json ثم json.dumps(...)","dumps تحول كائن Python إلى نص JSON.","pip"]
 ]},
 {title:"البيانات و JSON",desc:"تبادل البيانات والتعامل مع التواريخ والأنماط.",lessons:[
  ["JSON","JSON تنسيق نصي شائع لتبادل البيانات. مكتبة json تحوّل بين نص JSON وكائنات Python.","import json\ndata = {'name': 'Moaz', 'active': True}\ntext = json.dumps(data)\nprint(text)","في JSON تُكتب القيم المنطقية true وfalse بأحرف صغيرة داخل النص.","حوّل قاموسًا فيه مفتاح age وقيمة 15 إلى JSON باستخدام json.dumps.","json.dumps({'age': 15})","لا تنس استيراد json.","json"],
  ["التواريخ","مكتبة datetime توفر أنواعًا للتاريخ والوقت. استخدم date.today لمعرفة تاريخ اليوم.","from datetime import date\ntoday = date.today()\nprint(today.year)","today تعيد تاريخ اليوم، وyear خاصية السنة.","استورد date من datetime واطبع السنة الحالية.","print(date.today().year)","استخدم from datetime import date.","datetime"],
  ["التعبيرات النمطية","re تبحث عن أنماط داخل النصوص، مثل التأكد من شكل رمز أو استخراج أجزاء.","import re\ntext = 'Order 123'\nmatch = re.search(r'\\d+', text)\nprint(match.group())","\\d تعني رقمًا واحدًا، و+ تعني تكرارًا مرة أو أكثر.","استخدم re.findall مع النمط r'\\d+' لاستخراج الأرقام من النص 'A12 B34'.","re.findall(r'\\d+', 'A12 B34')","findall تعيد قائمة بكل التطابقات.","regex"]
 ]},
 {title:"البرمجة المتقدمة",desc:"استكشف Iterators وGenerators وDecorators.",lessons:[
  ["List Comprehension","طريقة مختصرة لإنشاء قائمة من عناصر قابلة للتكرار مع إمكانية إضافة شرط.","squares = [n * n for n in range(5)]\nprint(squares)","التعبير يمر على كل n وينشئ مربعها.","أنشئ قائمة باسم evens تحتوي الأعداد الزوجية من 0 إلى 8 باستخدام comprehension.","[n for n in range(9) if n % 2 == 0]","استخدم if داخل أقواس القائمة.","comprehension"],
  ["Generators","المولد ينتج القيم واحدة تلو الأخرى باستخدام yield بدل إنشاء القائمة كاملة مرة واحدة.","def count_up():\n    yield 1\n    yield 2\nfor value in count_up():\n    print(value)","yield توقف الدالة مؤقتًا وتحفظ حالتها لاستكمالها لاحقًا.","أنشئ generator اسمه values ينتج 10 ثم 20 باستخدام yield.","def values(): ثم yield 10 ثم yield 20.","استخدم yield مرتين.","yield"],
  ["Decorators","Decorator دالة تستقبل دالة وتعيد دالة أخرى لتضيف سلوكًا حولها.","def announce(func):\n    def wrapper():\n        print('Start')\n        func()\n    return wrapper\n@announce\ndef task():\n    print('Working')\ntask()","الرمز @ يطبّق decorator على الدالة التالية.","اكتب decorator بسيطًا اسمه loud يطبع Before ثم ينفذ الدالة الأصلية.","استخدم دالة داخلية wrapper تستدعي func.","الـ decorator يعيد الدالة الداخلية.","decorator"],
  ["Lambda و Map و Filter","lambda تنشئ دالة صغيرة مجهولة. map تطبق دالة على العناصر وfilter تختار العناصر المطابقة.","nums = [1, 2, 3, 4]\nprint(list(map(lambda n: n * 2, nums)))","map يعيد iterable، لذلك استخدمنا list لعرض النتائج.","استخدم filter وlambda لاختيار الأرقام الأكبر من 2 من [1,2,3,4].","list(filter(lambda n: n > 2, [1,2,3,4]))","حوّل نتيجة filter إلى list.","lambda"]
 ]},
 {title:"قواعد البيانات وواجهات API",desc:"اربط تطبيقاتك بالبيانات والخدمات.",lessons:[
  ["SQLite","SQLite قاعدة بيانات محلية. مكتبة sqlite3 مدمجة في Python. أنشئ اتصالًا وجدولًا ونفّذ استعلامًا.","import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE tasks (name TEXT)')\nconn.execute('INSERT INTO tasks VALUES (?)', ('Learn Python',))\nprint(conn.execute('SELECT name FROM tasks').fetchone()[0])","استخدم ? بدل دمج مدخل المستخدم داخل SQL لتقليل مخاطر الحقن.","اتصل بقاعدة :memory: وأنشئ جدول notes يحتوي عمود title من نوع TEXT.","conn.execute('CREATE TABLE notes (title TEXT)')","استخدم sqlite3.connect ثم execute.","sqlite"],
  ["HTTP و APIs","API تسمح لتطبيقك بطلب بيانات من خدمة أخرى عبر HTTP. في هذا المحرك قد يكون الاتصال الخارجي غير متاح.","# مثال توضيحي باستخدام مكتبة requests:\n# import requests\n# response = requests.get('https://example.com')\n# print(response.status_code)\nprint('An API connects apps')","لا تضع كلمات مرور أو مفاتيح سرية داخل كود منشور للعامة.","اطبع العبارة API connects apps باستخدام print.","استخدم print مع النص المطلوب.","هذه المهمة تركز على فهم معنى API.","api"],
  ["العمل مع CSV","CSV تنسيق جدولي نصي. مكتبة csv المدمجة تقرأ وتكتب صفوفًا.","import csv\nfrom io import StringIO\nsource = StringIO('name,score\\nMoaz,95')\nrows = list(csv.DictReader(source))\nprint(rows[0]['name'])","DictReader يحوّل كل صف إلى قاموس مفاتيحه أسماء الأعمدة.","استخدم csv.DictReader لقراءة النص 'city\\nCairo' واطبع قيمة city.","أنشئ StringIO ثم DictReader.","استورد StringIO من io.","csv"]
 ]},
 {title:"الاختبار وتصحيح الأخطاء",desc:"اكتب كودًا موثوقًا وافهم رسائل الخطأ.",lessons:[
  ["Assertions","assert تتحقق من شرط. إذا كان الشرط خطأ ترفع AssertionError.","def add(a, b):\n    return a + b\nassert add(2, 3) == 5\nprint('All good')","الاختبار يثبت أن الدالة أعادت النتيجة المتوقعة.","اكتب assert للتحقق أن 4 * 3 تساوي 12.","assert 4 * 3 == 12","assert ثم الشرط.","assert"],
  ["اختبارات unittest","unittest إطار مدمج لتنظيم اختبارات وحدات الكود.","import unittest\nclass TestMath(unittest.TestCase):\n    def test_add(self):\n        self.assertEqual(2 + 3, 5)\nsuite = unittest.TestLoader().loadTestsFromTestCase(TestMath)\nunittest.TextTestRunner().run(suite)","اختبارات الوحدات تفحص أجزاء صغيرة من البرنامج بشكل مستقل.","استخدم assertEqual للتحقق أن 'py'.upper() تساوي 'PY'.","self.assertEqual('py'.upper(), 'PY') داخل test method.","تعرّف على شكل الاختبار، وشغّله في المحرر.","unittest"],
  ["قراءة Traceback","Traceback يوضح تسلسل الاستدعاءات ومكان الخطأ ونوعه. اقرأ آخر سطر أولًا غالبًا لفهم نوع الخطأ.","try:\n    print(10 / 0)\nexcept ZeroDivisionError as error:\n    print(type(error).__name__)","القسمة على صفر ترفع ZeroDivisionError.","التقط ZeroDivisionError عند محاولة 5 / 0 واطبع 'Caught'.","try ثم except ZeroDivisionError.","اكتب المعالجة بدل ترك الخطأ يوقف البرنامج.","traceback"]
 ]},
 {title:"بناء التطبيقات",desc:"ابدأ مشاريع واجهات وأدوات قابلة للاستخدام.",lessons:[
  ["مبادئ الواجهة الرسومية","الواجهة الرسومية تتكون من نافذة وعناصر مثل الأزرار والنصوص. مكتبات مثل Tkinter وKivy تساعدك على بنائها.","# مثال Tkinter لبيئة سطح المكتب:\n# import tkinter as tk\n# root = tk.Tk()\n# root.title('My App')\n# tk.Label(root, text='Hello!').pack()\n# root.mainloop()\nprint('GUI concept loaded')","Tkinter متاحة عادة في Python المكتبي، لكنها ليست مضمونة داخل Pyodide أو أندرويد.","اطبع اسم تطبيقك 'My First App' ثم جرّب تغيير النص بنفسك.","print('My First App')","المهمة هنا تدريب على النص الذي ستعرضه الواجهة.","gui"],
  ["Kivy للتطبيقات","Kivy إطار Python لبناء واجهات متعددة المنصات، ومنها Android. بناء APK يحتاج إعداد بيئة بناء مناسبة مثل Buildozer على Linux.","# شكل توضيحي لفكرة Kivy:\n# from kivy.app import App\n# from kivy.uix.label import Label\n# class MyApp(App):\n#     def build(self):\n#         return Label(text='Hello Moaz')\nprint('Kivy app plan')","هذا المثال معلق لأنه يحتاج تثبيت Kivy وبيئة تشغيل خارج المتصفح.","اطبع 'Hello Moaz' ثم اشرح لنفسك أي جزء سيظهر للمستخدم في واجهة التطبيق.","print('Hello Moaz')","شغّل الكود وتأكد من ظهور النص.","kivy"],
  ["مشروع: آلة حاسبة","اجمع الإدخال والتحويل والعمليات الحسابية والدوال في برنامج واحد.","def calculate(a, operator, b):\n    if operator == '+': return a + b\n    if operator == '-': return a - b\n    if operator == '*': return a * b\n    if operator == '/' and b != 0: return a / b\n    return 'Invalid operation'\nprint(calculate(8, '*', 3))","هذه نواة حاسبة. يمكنك توسيعها لتقرأ input وتتحقق من المدخلات.","أكمل الدالة لتدعم الجمع والطرح والضرب. شغّل calculate(7, '+', 5) وتأكد أن الناتج 12.","استخدم if operator == '+' ثم return a + b.","ابدأ بعملية الجمع ثم أضف بقية العمليات.","calculator"],
  ["مشروع: مدير مهام","مشروع يجمع القوائم والدوال والملفات. أضف مهمة واعرض القائمة واحفظها.","tasks = []\ndef add_task(task):\n    tasks.append(task)\nadd_task('Practice Python')\nprint(tasks)","هذه بداية مدير مهام في الذاكرة. أضف الحفظ إلى ملف في مرحلة لاحقة.","أنشئ قائمة tasks، وأضف إليها 'Build an app' ثم اطبع أول عنصر.","tasks = []; tasks.append('Build an app')","استخدم append للإضافة.","tasks"]
 ]}
];

const projects=[
 {emoji:"🧮",title:"آلة حاسبة",level:"مبتدئ",desc:"حاسبة تدعم العمليات الأساسية وتتحقق من المدخلات.",steps:["أنشئ دالة calculate","أضف الجمع والطرح والضرب والقسمة","تعامل مع القسمة على صفر","اختبر نتائج مختلفة"]},
 {emoji:"📝",title:"مدير مهام",level:"مبتدئ",desc:"برنامج لإضافة المهام وعرضها وحذفها وحفظها.",steps:["استخدم قائمة لتخزين المهام","أنشئ دالة للإضافة والحذف","احفظ المهام في ملف","أضف قائمة أوامر للمستخدم"]},
 {emoji:"🎮",title:"لعبة تخمين رقم",level:"متوسط",desc:"لعبة تختار رقمًا عشوائيًا وتطلب من اللاعب تخمينه.",steps:["استورد random","استخدم input لتحصل على التخمين","استخدم if لتوجيه اللاعب","كرر المحاولة بعدد محدود"]},
 {emoji:"📒",title:"دفتر ملاحظات",level:"متوسط",desc:"احفظ الملاحظات في ملف نصي واسترجعها عند الحاجة.",steps:["اكتب دالة إضافة ملاحظة","استخدم وضع append","اقرأ الملف واعرض محتواه","تعامل مع غياب الملف"]},
 {emoji:"📊",title:"محلل درجات",level:"متوسط",desc:"احسب المتوسط وأعلى وأقل درجة من مجموعة بيانات.",steps:["اجمع الدرجات في قائمة","استخدم sum وlen","استخدم max وmin","اعرض تقريرًا منسقًا"]},
 {emoji:"🗃️",title:"قاعدة بيانات مصغّرة",level:"متقدم",desc:"نظّم سجلات بسيطة باستخدام SQLite واستعلامات SQL.",steps:["أنشئ اتصال SQLite","أنشئ جدولًا","أضف واقرأ السجلات","استخدم معاملات آمنة"]}
];
const glossary=[
 ["print()","عرض قيمة أو نص في نافذة الإخراج."],["input()","استقبال نص يكتبه المستخدم."],["variable","متغير يخزّن قيمة باسم."],["if / elif / else","تنفيذ مسارات مختلفة حسب الشروط."],["for / while","تكرار تنفيذ مجموعة أوامر."],["list","قائمة مرتبة قابلة للتعديل."],["tuple","مجموعة مرتبة غير قابلة للتعديل."],["dict","بيانات على شكل مفتاح وقيمة."],["set","مجموعة عناصر فريدة."],["function","كتلة كود قابلة لإعادة الاستخدام."],["return","إرجاع نتيجة من الدالة."],["class","قالب لإنشاء الكائنات."],["object","نسخة من class."],["module","ملف Python يمكن استيراده."],["exception","حدث خطأ أثناء تنفيذ البرنامج."],["iterator","كائن يمكن المرور على عناصره."],["generator","مولّد ينتج القيم عند الحاجة."],["decorator","أداة تضيف سلوكًا إلى دالة أو class."],["API","واجهة تسمح للتطبيقات بالتواصل."],["SQL","لغة للتعامل مع قواعد البيانات."]];

let progress=loadProgress(), current={m:0,l:0}, pyodide=null, isRunning=false;
const $=id=>document.getElementById(id);
function loadProgress(){try{return JSON.parse(localStorage.getItem('moaazPyProgress'))||{done:[],xp:0,badges:[]}}catch{return {done:[],xp:0,badges:[]}}}
function saveProgress(){localStorage.setItem('moaazPyProgress',JSON.stringify(progress));}
function key(m,l){return `${m}-${l}`}
function totalLessons(){return modules.reduce((n,m)=>n+m.lessons.length,0)}
function isDone(m,l){return progress.done.includes(key(m,l))}
function completed(){return progress.done.length}
function updateStats(){
 $('totalXP').textContent=progress.xp+' XP';$('sideXP').textContent=progress.xp+' XP';
 $('completedCount').textContent=completed();$('progressPercent').textContent=Math.round(completed()/totalLessons()*100)+'%';
 $('badgeCount').textContent=progress.badges.length;$('sideBadges').textContent=progress.badges.length;
 $('levelPill').textContent='Lv. '+(1+Math.floor(progress.xp/250));
}
function renderNav(){
 $('courseNav').innerHTML=modules.map((m,i)=>`<button class="nav-item ${i===current.m?'active':''} ${m.lessons.every((_,j)=>isDone(i,j))?'done':''}" data-module="${i}"><span class="nav-num">${String(i+1).padStart(2,'0')}</span><span>${m.title}</span></button>`).join('');
 document.querySelectorAll('[data-module]').forEach(b=>b.onclick=()=>openModule(+b.dataset.module));
}
function renderModules(){
 $('moduleGrid').innerHTML=modules.map((m,i)=>{
  const done=m.lessons.filter((_,j)=>isDone(i,j)).length, pct=Math.round(done/m.lessons.length*100);
  return `<article class="module-card" data-open-module="${i}"><div class="module-top"><span class="module-number">MODULE ${String(i+1).padStart(2,'0')}</span><span class="muted">${done}/${m.lessons.length}</span></div><h3>${m.title}</h3><p>${m.desc}</p><div class="module-progress"><span style="width:${pct}%"></span></div><div class="module-foot"><span>${pct}% مكتمل</span><span>${m.lessons.length} دروس ←</span></div></article>`;
 }).join('');
 document.querySelectorAll('[data-open-module]').forEach(c=>c.onclick=()=>openModule(+c.dataset.openModule));
}
function showView(name,label){document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));$(name).classList.add('active');$('crumb').textContent=label;window.scrollTo({top:0,behavior:'smooth'});$('sidebar').classList.remove('open')}
function openModule(m){current={m,l:0};renderNav();loadLesson();showView('lessonView',modules[m].title)}
function loadLesson(){
 const lesson=modules[current.m].lessons[current.l];
 $('lessonModule').textContent=`المرحلة ${current.m+1} · ${modules[current.m].title}`;
 $('lessonNumber').textContent=`الدرس ${current.l+1} من ${modules[current.m].lessons.length}`;
 $('lessonTitle').textContent=lesson[0];$('lessonIntro').textContent=lesson[1];
 $('lessonTheory').textContent=lesson[1];$('lessonExample').textContent=lesson[2];$('exampleExplanation').textContent=lesson[3];
 $('challengeTitle').textContent=lesson[4];$('challengeText').textContent=lesson[5];$('hintText').textContent=lesson[6];$('hintText').classList.add('hidden');
 $('codeEditor').value=lesson[2].split('\n').filter(x=>!x.trim().startsWith('#')).join('\n')||"print('Start here')";
 $('output').textContent='اضغط «تشغيل الكود» عشان تشوف النتيجة هنا.';$('output').classList.remove('error');
 $('checkMessage').textContent=isDone(current.m,current.l)?'✓ أنجزت هذا الدرس من قبل. يمكنك التدرب مرة أخرى.':'كمّل المهمة ثم اضغط «تحقق من الحل».';
 $('checkMessage').className='check-message'+(isDone(current.m,current.l)?' success':'');
 $('nextLesson').disabled=!isDone(current.m,current.l);$('prevLesson').disabled=current.m===0&&current.l===0;
 updateLineNumbers();renderNav();
}
function next(){
 if(current.l<modules[current.m].lessons.length-1)current.l++;
 else if(current.m<modules.length-1){current.m++;current.l=0}
 else {showToast('أكملت كل دروس المنهج! برافو 🎉');return}
 loadLesson();
}
function previous(){if(current.l>0)current.l--;else if(current.m>0){current.m--;current.l=modules[current.m].lessons.length-1}loadLesson()}
function updateLineNumbers(){const n=$('codeEditor').value.split('\n').length;$('lineNumbers').textContent=Array.from({length:n},(_,i)=>i+1).join('\n')}
function showToast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
async function initPython(){
 if(pyodide)return pyodide;
 $('runtimeStatus').textContent='جاري تحميل Python...';
 try{pyodide=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'});$('runtimeStatus').textContent='Python جاهز';$('runtimeStatus').classList.add('ready');return pyodide}
 catch(e){$('runtimeStatus').textContent='تعذّر تحميل المحرك';throw new Error('لم أستطع تحميل محرك Python. تأكد من اتصال الإنترنت ثم أعد المحاولة.')}
}
async function runCode(){
 if(isRunning)return;isRunning=true;$('runCode').disabled=true;$('runCode').textContent='⏳ جاري التشغيل';$('output').classList.remove('error');
 try{
  const py=await initPython();let code=$('codeEditor').value;
  // Capture Python stdout/stderr for a simple in-page console.
  py.setStdout({batched:s=>{window.__pyOut=(window.__pyOut||'')+s}});
  py.setStderr({batched:s=>{window.__pyErr=(window.__pyErr||'')+s}});
  window.__pyOut='';window.__pyErr='';
  let result=await py.runPythonAsync(code);
  let out=window.__pyOut||'';if(result!==undefined&&result!==null){const repr=String(result);if(repr!=='None'&&out.trim()==='')out=repr}
  $('output').textContent=out||'تم تشغيل الكود بنجاح، لكن لم يتم طباعة أي نتيجة.';
  if(window.__pyErr){$('output').textContent+='\\n'+window.__pyErr;$('output').classList.add('error')}
  $('runTime').textContent='تم التنفيذ';
 }catch(e){$('output').textContent=String(e);$('output').classList.add('error');$('runTime').textContent='حدث خطأ'}
 finally{$('runCode').disabled=false;$('runCode').textContent='▶ تشغيل الكود';isRunning=false}
}
function checkChallenge(){
 const code=$('codeEditor').value, lesson=modules[current.m].lessons[current.l], id=lesson[7];
 let ok=false;
 try{
  switch(id){
   case 'name':ok=/print\s*\(/.test(code)&&/moaz|معاذ/i.test(code);break;
   case 'comment':ok=/#.+/.test(code)&&/print\s*\(/.test(code);break;
   case 'city':ok=/city\s*=/.test(code)&&/print\s*\(\s*city\s*\)/.test(code);break;
   case 'type':ok=/score\s*=/.test(code)&&/type\s*\(\s*score\s*\)/.test(code);break;
   case 'input':ok=/user\s*=\s*input\s*\(/.test(code)&&/print\s*\(\s*user\s*\)/.test(code);break;
   case 'multiply':ok=/9\s*\*\s*7|7\s*\*\s*9/.test(code);break;
   case 'convert':ok=/number\s*=\s*int\s*\(\s*['"]25['"]\s*\)/.test(code)&&/number\s*\+\s*5/.test(code);break;
   case 'fstring':ok=/game\s*=/.test(code)&&/f['"]/.test(code)&&/\{game\}/.test(code);break;
   case 'upper':ok=/upper\s*\(/.test(code);break;
   case 'if':ok=/if\s+10\s*>\s*5\s*:/.test(code)&&/Yes/.test(code);break;
   case 'else':ok=/if/.test(code)&&/else\s*:/.test(code)&&/==/.test(code);break;
   case 'and':ok=/and/.test(code)&&/8\s*>\s*3/.test(code)&&/8\s*<\s*10/.test(code);break;
   case 'for':ok=/for\s+\w+\s+in\s+range\s*\(\s*1\s*,\s*6\s*\)/.test(code)&&/print/.test(code);break;
   case 'while':ok=/while/.test(code)&&/count\s*\+=\s*1|count\s*=\s*count\s*\+\s*1/.test(code);break;
   case 'continue':ok=/continue/.test(code)&&/n\s*==\s*2/.test(code);break;
   case 'list':ok=/colors\s*=/.test(code)&&/append\s*\(\s*['"]green['"]\s*\)/.test(code);break;
   case 'set':ok=/numbers\s*=\s*\{/.test(code)&&/print\s*\(\s*numbers\s*\)/.test(code);break;
   case 'dict':ok=/phone\s*=/.test(code)&&/brand/.test(code)&&/phone\s*\[\s*['"]brand['"]\s*\]/.test(code);break;
   case 'len':ok=/len\s*\(/.test(code);break;
   case 'def':ok=/def\s+say_hi\s*\(/.test(code)&&/say_hi\s*\(\s*\)/.test(code);break;
   case 'return':ok=/def\s+square\s*\(/.test(code)&&/return\s+n\s*\*\s*n/.test(code)&&/square\s*\(\s*5\s*\)/.test(code);break;
   case 'scope':ok=/def\s+greet\s*\(\s*name\s*=\s*['"]Moaz['"]/.test(code)&&/greet\s*\(/.test(code);break;
   case 'file':ok=/open\s*\(\s*['"]hello\.txt['"]\s*,\s*['"]w['"]/.test(code)&&/write\s*\(\s*['"]Hello file['"]/.test(code);break;
   case 'try':ok=/try\s*:/.test(code)&&/except\s+ValueError/.test(code)&&/Error/.test(code);break;
   case 'validate':ok=/isdigit\s*\(/.test(code);break;
   case 'class':ok=/class\s+Car/.test(code)&&/self\.brand\s*=/.test(code);break;
   case 'method':ok=/class\s+Lamp/.test(code)&&/def\s+turn_on\s*\(\s*self/.test(code)&&/turn_on\s*\(/.test(code);break;
   case 'inherit':ok=/class\s+Child\s*\(\s*Parent\s*\)/.test(code);break;
   case 'import':ok=/import\s+random/.test(code)&&/randint\s*\(\s*1\s*,\s*6\s*\)/.test(code);break;
   case 'module':ok=/def\s+double/.test(code)&&/return\s+n\s*\*\s*2/.test(code)&&/double\s*\(\s*8\s*\)/.test(code);break;
   case 'pip':ok=/import\s+json/.test(code)&&/json\.dumps/.test(code);break;
   case 'json':ok=/import\s+json/.test(code)&&/json\.dumps/.test(code);break;
   case 'datetime':ok=/from\s+datetime\s+import\s+date/.test(code)&&/date\.today\(\)\.year/.test(code);break;
   case 'regex':ok=/re\.findall/.test(code)&&/\\d\+/.test(code);break;
   case 'comprehension':ok=/\[.*for.*in.*range.*if/.test(code);break;
   case 'yield':ok=/def\s+values/.test(code)&&/yield\s+10/.test(code)&&/yield\s+20/.test(code);break;
   case 'decorator':ok=/def\s+loud/.test(code)&&/def\s+wrapper/.test(code)&&/func\s*\(/.test(code);break;
   case 'lambda':ok=/filter\s*\(/.test(code)&&/lambda/.test(code);break;
   case 'sqlite':ok=/sqlite3\.connect/.test(code)&&/CREATE TABLE notes/.test(code);break;
   case 'api':ok=/print\s*\(\s*['"]API connects apps['"]\s*\)/.test(code);break;
   case 'csv':ok=/csv\.DictReader/.test(code)&&/StringIO/.test(code);break;
   case 'assert':ok=/assert\s+4\s*\*\s*3\s*==\s*12/.test(code);break;
   case 'unittest':ok=/assertEqual/.test(code)&&/upper/.test(code);break;
   case 'traceback':ok=/except\s+ZeroDivisionError/.test(code)&&/Caught/.test(code);break;
   case 'gui':ok=/print\s*\(\s*['"]My First App['"]\s*\)/.test(code);break;
   case 'kivy':ok=/print\s*\(\s*['"]Hello Moaz['"]\s*\)/.test(code);break;
   case 'calculator':ok=/def\s+calculate/.test(code)&&/return\s+a\s*\+\s*b/.test(code)&&/calculate\s*\(\s*7\s*,\s*['"]\+['"]\s*,\s*5\s*\)/.test(code);break;
   case 'tasks':ok=/tasks\s*=\s*\[?\s*\]?/.test(code)&&/append\s*\(\s*['"]Build an app['"]/.test(code)&&/print/.test(code);break;
  }
 }catch{}
 if(ok){
  if(!isDone(current.m,current.l)){progress.done.push(key(current.m,current.l));progress.xp+=50;
   if(progress.done.length===1)progress.badges.push('أول خطوة');
   if(progress.done.length===10)progress.badges.push('عشرة دروس');
   if(progress.done.length===totalLessons())progress.badges.push('سيد Python');
   saveProgress();updateStats();renderModules();
  }
  $('checkMessage').textContent='ممتاز! المهمة اتنفذت حسب شروط التحدي. +50 XP 🎉';$('checkMessage').className='check-message success';$('nextLesson').disabled=false;renderNav();showToast('تم اجتياز التحدي! +50 XP');
 }else{$('checkMessage').textContent='لسه فيه حاجة ناقصة. راجع المطلوب والتلميح، وشغّل الكود للتأكد من النتيجة.';$('checkMessage').className='check-message fail'}
}
function renderProjects(){$('projectGrid').innerHTML=projects.map(p=>`<article class="project-card"><div class="project-emoji">${p.emoji}</div><span class="tag">${p.level}</span><h3>${p.title}</h3><p>${p.desc}</p><b style="font-size:10px">خطوات البناء</b><ul>${p.steps.map(s=>`<li>${s}</li>`).join('')}</ul><button class="project-start" data-project="${p.title}">ابدأ المشروع ←</button></article>`).join('');document.querySelectorAll('.project-start').forEach(b=>b.onclick=()=>{showToast('ابدأ بتنفيذ الخطوة الأولى في محرر الدروس!');openModule(13)})}
function renderGlossary(){$('glossaryList').innerHTML=glossary.map(([a,b])=>`<article class="glossary-item"><b>${a}</b><p>${b}</p></article>`).join('')}
$('continueBtn').onclick=()=>{let found=false;for(let m=0;m<modules.length&&!found;m++)for(let l=0;l<modules[m].lessons.length;l++)if(!isDone(m,l)){current={m,l};found=true;break}loadLesson();showView('lessonView','متابعة التعلم')};
$('nextLesson').onclick=next;$('prevLesson').onclick=previous;$('runCode').onclick=runCode;$('checkChallenge').onclick=checkChallenge;
$('resetCode').onclick=()=>{loadLesson();showToast('رجعنا كود المثال')};
$('hintBtn').onclick=()=>$('hintText').classList.toggle('hidden');
$('codeEditor').addEventListener('input',updateLineNumbers);
$('codeEditor').addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();let s=e.target.selectionStart,end=e.target.selectionEnd,v=e.target.value;e.target.value=v.substring(0,s)+'    '+v.substring(end);e.target.selectionStart=e.target.selectionEnd=s+4;updateLineNumbers()}});
$('resetProgress').onclick=()=>{if(confirm('متأكد إنك عايز تمسح كل تقدمك ونقاطك؟')){progress={done:[],xp:0,badges:[]};saveProgress();updateStats();renderModules();loadLesson();showToast('تمت إعادة ضبط التقدم')}};
$('menuBtn').onclick=()=>$('sidebar').classList.toggle('open');
$('themeToggle').onclick=()=>document.body.classList.toggle('light');
$('projectsView').addEventListener('click',e=>{if(e.target.matches('[data-project]'))showToast('المشروع جاهز للتنفيذ بعد الدروس الأساسية')});
renderNav();renderModules();renderProjects();renderGlossary();updateStats();loadLesson();
