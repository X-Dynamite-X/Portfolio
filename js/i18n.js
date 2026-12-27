/* =====================================================================
 *  Interface text (EN / AR), plus the Arabic version of js/data.js
 * ===================================================================== */

window.PORTFOLIO_I18N = {
  en: {
    dir: "ltr",
    langLabel: "العربية",
    docTitle: "Abd Al-Rahman Ahmad, Back-End Engineer & Technical Lead",
    skip: "Skip to services",
    nav: { build: "Services", work: "Work", experience: "Experience", skills: "Skills", contact: "Contact" },
    film: {
      pause: "Pause motion",
      play: "Play motion",
      chapters: "Chapters",
      names: ["Opening", "One million users", "SADD", "Laravel Dev", "ShopJo", "PsychAI"],
      details: "How it was built",
      visit: "Open the platform",
      source: "Source on GitHub",
    },
    hero: {
      name: "Abd Al-Rahman Ahmad",
      role: "Back-end engineer and technical lead, Amman",
      line: "I build what runs behind the screen: platforms, security systems and mobile apps, from the first line of code to the live server.",
      start: "Start a project",
      cv: "Download CV",
    },
    scale: {
      title: "1M+ registered users",
      line: "I led the technical direction for the four developers behind this e-commerce platform. One database takes the writes, another answers the reads.",
    },
    sadd: {
      title: "SADD",
      line: "A security platform that runs 15+ scanners against a website. An AI agent then removes the false alarms and writes the plan to fix what is real.",
    },
    ld: {
      title: "Laravel Dev",
      line: "My open-source desktop app for running projects on your own machine: local domains, a live SQL profiler, a database manager and deploys in one window.",
      alt: "Laravel Dev showing the requests and queries of a local shop project",
    },
    shop: {
      title: "ShopJo",
      line: "A marketplace for many vendors. The website and the Flutter app share one Laravel API, with live messaging and Google sign-in.",
    },
    psych: {
      title: "48 hours",
      line: "PsychAI, an Arabic mental-health chatbot. I led a team of three developers from idea to a working product at Salam Hack 2025.",
    },
    build: {
      title: "What I can build for you",
      ask: "Ask for this service",
      items: [
        { t: "Platforms and APIs", d: "SaaS products, marketplaces and admin systems, with roles, payments and multi-factor login.", k: "Laravel, Django, MySQL, Redis" },
        { t: "AI that does a job", d: "Agents that sort security findings, match candidates to roles, or read ID documents and pass the unsure ones to a person.", k: "Gemini, GPT-4o, OCR" },
        { t: "Mobile and web apps", d: "Flutter apps and fast storefronts that work properly in Arabic and in English.", k: "Flutter, Nuxt, Vue, Tailwind" },
        { t: "Security checks", d: "Scans of your site, code and open ports, and a report that says what to fix first.", k: "Nmap, Nuclei, Semgrep, OWASP" },
        { t: "Servers that keep up", d: "Slow queries fixed, scattered servers brought together, databases replicated, releases automated.", k: "Linux, Nginx, Docker, Cloudflare" },
      ],
    },
    work: {
      title: "Applications I have built",
      open: "Details",
      toolsTitle: "Tools I publish on GitHub",
      all: "All repositories",
      tools: {
        jarvis: "A desktop assistant in Arabic and English, with speech input and permissions for every tool it can use.",
        netdesk: "Remote desktop for local networks: a Flutter interface over a Rust core.",
        litebrowser: "A small browser for Linux and Windows, back to XP. Opens PDF and Word files in a tab.",
        qallib: "Typed with the wrong keyboard layout? One shortcut turns it into Arabic, or back into English.",
        portwatch: "Shows every listening port and the program behind it, and can block it in the firewall.",
      },
    },
    experience: { title: "Where I have worked" },
    skills: { title: "Skills", education: "Education", languages: "Languages", languagesValue: ["Arabic", "English"] },
    contact: {
      title: "Tell me what you want to build",
      pick: "I need",
      topics: ["a web platform", "a mobile app", "an AI agent", "a security check", "help with servers", "a technical lead"],
      subject: "Project:",
      message: "Hello Abd Al-Rahman, I saw your portfolio and I need {topic}. Can we talk about it?",
      note: "Your message, ready to send:",
      whatsapp: "Send on WhatsApp",
      telegram: "Send on Telegram",
      send: "Send by email",
      email: "Email",
      phone: "Phone",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Could not copy. Select the text instead.",
    },
    dialog: { close: "Close", challenge: "The problem", solution: "The approach", features: "What it does", tech: "Built with", modules: "Inside the app" },
  },
  ar: {
    dir: "rtl",
    langLabel: "English",
    docTitle: "عبد الرحمن احمد، مهندس أنظمة خلفية وقائد تقني",
    skip: "انتقل إلى الخدمات",
    nav: { build: "الخدمات", work: "الأعمال", experience: "الخبرة", skills: "المهارات", contact: "تواصل" },
    film: {
      pause: "إيقاف الحركة",
      play: "تشغيل الحركة",
      chapters: "المشاهد",
      names: ["البداية", "مليون مستخدم", "SADD", "Laravel Dev", "ShopJo", "PsychAI"],
      details: "كيف بُني",
      visit: "افتح المنصة",
      source: "الكود على GitHub",
    },
    hero: {
      name: "عبد الرحمن احمد",
      role: "مهندس أنظمة خلفية وقائد تقني، عمّان",
      line: "أبني ما يعمل خلف الشاشة: منصات وأنظمة أمنية وتطبيقات موبايل، من أول سطر كود حتى الخادم الحي.",
      start: "ابدأ مشروعك",
      cv: "تحميل السيرة الذاتية",
    },
    scale: {
      title: "أكثر من مليون مستخدم",
      line: "توليت القيادة التقنية لفريق من أربعة مطورين على هذه المنصة للتجارة الإلكترونية. قاعدة بيانات تستقبل الكتابة، وأخرى تجيب عن القراءة.",
    },
    sadd: {
      title: "SADD",
      line: "منصة أمنية تشغّل أكثر من 15 أداة فحص على الموقع، ثم يستبعد وكيل ذكاء اصطناعي الإنذارات الكاذبة ويكتب خطة لمعالجة الثغرات الحقيقية.",
    },
    ld: {
      title: "Laravel Dev",
      line: "تطبيقي المفتوح المصدر لتشغيل المشاريع على جهازك: نطاقات محلية، ومراقبة حية لاستعلامات SQL، ومدير قواعد بيانات، ونشر على الخوادم من نافذة واحدة.",
      alt: "تطبيق Laravel Dev بواجهته العربية يعرض إعدادات مشروع متجر محلي",
    },
    shop: {
      title: "ShopJo",
      line: "سوق إلكتروني متعدد البائعين. الموقع وتطبيق Flutter يعملان على Laravel API واحد، مع محادثات فورية وتسجيل دخول عبر Google.",
    },
    psych: {
      title: "48 ساعة",
      line: "PsychAI، مساعد دعم نفسي باللغة العربية. قدت فريقًا من ثلاثة مطورين من الفكرة إلى منتج يعمل في هاكاثون سلام 2025.",
    },
    build: {
      title: "ما الذي أبنيه لك",
      ask: "اطلب هذه الخدمة",
      items: [
        { t: "منصات وواجهات API", d: "منتجات SaaS وأسواق إلكترونية وأنظمة إدارة، مع صلاحيات ومدفوعات وتسجيل دخول متعدد العوامل.", k: "Laravel, Django, MySQL, Redis" },
        { t: "ذكاء اصطناعي يؤدي عملًا", d: "وكلاء يفرزون نتائج الفحص الأمني، أو يطابقون المرشحين مع الوظائف، أو يقرؤون الهويات ويحيلون الحالات غير المؤكدة إلى موظف.", k: "Gemini, GPT-4o, OCR" },
        { t: "تطبيقات موبايل وويب", d: "تطبيقات Flutter ومتاجر سريعة تعمل كما يجب بالعربية والإنجليزية.", k: "Flutter, Nuxt, Vue, Tailwind" },
        { t: "فحص أمني", d: "فحص لموقعك وكودك والمنافذ المفتوحة، وتقرير يوضح ما يجب إصلاحه أولًا.", k: "Nmap, Nuclei, Semgrep, OWASP" },
        { t: "خوادم تتحمل النمو", d: "تسريع الاستعلامات البطيئة، وتوحيد الخوادم المتفرقة، ونسخ قواعد البيانات، وأتمتة الإصدارات.", k: "Linux, Nginx, Docker, Cloudflare" },
      ],
    },
    work: {
      title: "تطبيقات قمت ببنائها",
      open: "التفاصيل",
      toolsTitle: "أدوات أنشرها على GitHub",
      all: "جميع المستودعات",
      tools: {
        jarvis: "مساعد لسطح المكتب بالعربية والإنجليزية، مع إدخال صوتي وصلاحيات لكل أداة يستخدمها.",
        netdesk: "تحكم بالأجهزة عن بُعد داخل الشبكة المحلية: واجهة Flutter فوق نواة Rust.",
        litebrowser: "متصفح صغير لأنظمة Linux و Windows حتى XP، ويفتح ملفات PDF و Word داخل تبويب.",
        qallib: "كتبت بلغة لوحة مفاتيح خاطئة؟ اختصار واحد يحوّل النص إلى العربية أو يعيده إلى الإنجليزية.",
        portwatch: "يعرض كل منفذ مفتوح والبرنامج الذي يستخدمه، ويمكنه حظره في جدار الحماية.",
      },
    },
    experience: { title: "أين عملت" },
    skills: { title: "المهارات", education: "التعليم", languages: "اللغات", languagesValue: ["العربية", "الإنجليزية"],
      groups: { "Back-End": "الأنظمة الخلفية", "Front-End & Mobile": "الواجهات والموبايل", "AI & Automation": "الذكاء الاصطناعي", Cybersecurity: "الأمن السيبراني", "DevOps & Cloud": "الخوادم والسحابة", "Databases & Systems": "قواعد البيانات", Leadership: "القيادة" } },
    contact: {
      title: "أخبرني ماذا تريد أن تبني",
      pick: "أحتاج إلى",
      topics: ["منصة ويب", "تطبيق موبايل", "وكيل ذكاء اصطناعي", "فحص أمني", "مساعدة في الخوادم", "قائد تقني"],
      subject: "مشروع:",
      message: "مرحبًا عبد الرحمن، اطلعت على أعمالك وأنا مهتم بهذه الخدمة: {topic}. هل يمكننا التحدث عن التفاصيل؟",
      note: "رسالتك جاهزة للإرسال:",
      whatsapp: "أرسل عبر WhatsApp",
      telegram: "أرسل عبر Telegram",
      send: "أرسل بالبريد",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      copy: "نسخ",
      copied: "تم النسخ",
      copyFailed: "تعذر النسخ. حدد النص وانسخه يدويًا.",
    },
    dialog: { close: "إغلاق", challenge: "المشكلة", solution: "الحل", features: "ماذا يقدم", tech: "التقنيات", modules: "داخل التطبيق" },
    data: {
      name: "عبد الرحمن احمد",
      shortName: "عبد الرحمن احمد",
      title: "مهندس برمجيات أنظمة خلفية وقائد تقني",
      location: "عمّان، الأردن",
      roles: [
        "مهندس برمجيات أنظمة خلفية",
        "قائد تقني · منصات +1M مستخدم",
        "مهندس معمارية Laravel و Django",
        "مطور تطبيقات Flutter",
        "مهندس وكلاء الذكاء الاصطناعي و DevOps",
      ],
      stats: [
        { value: 1, suffix: "M+", label: "مستخدم على المنصة التي قدت هندستها" },
        { value: 40, suffix: "%", label: "تسريع زمن استجابة واجهات API" },
        { value: 15, suffix: "+", label: "أداة فحص أمني معزولة بالحاويات" },
        { value: 89, suffix: "%", label: "المعدل التراكمي — أمن المعلومات والشبكات" },
      ],
      about: [
        "مهندس برمجيات متخصص في الأنظمة الخلفية وقائد تقني بخبرة عملية في توجيه الفرق الهندسية وإطلاق أنظمة إنتاجية عبر Laravel و Python/Django و Flutter و Vue/Nuxt.",
        "توليت القيادة التقنية لفريق من 4 مطورين على منصة تجارة إلكترونية تخدم أكثر من مليون مستخدم — شملت دمج الخوادم، وتطبيق نسخ MariaDB للقراءة والكتابة، وبناء أدوات رصد وفحص أمني مخصصة، إلى جانب تصميم خطوط OCR ذكية ووكلاء ذكاء اصطناعي بالاعتماد على Google Gemini و OpenAI.",
      ],
      aboutTags: [
        "عمّان، الأردن",
        "بكالوريوس أمن المعلومات والشبكات (89%)",
        "شهادة Google Python (92.5%)",
        "العربية والإنجليزية بطلاقة",
      ],
      education: [
        {
          badge: "درجة جامعية · فبراير 2023",
          title: "بكالوريوس في أمن المعلومات والشبكات",
          org: "جامعة البلقاء التطبيقية، الأردن",
          score: "المعدل 89%",
        },
        {
          badge: "شهادة مهنية · أبريل – يونيو 2022",
          title: "Crash Course on Python",
          org: "Google",
          score: "النتيجة 92.5%",
        },
      ],
      services: [
        {
          title: "معمارية الأنظمة الخلفية",
          text: "منصات SaaS متعددة المستأجرين، واجهات RESTful API، صلاحيات RBAC، مصادقة TOTP/MFA و JWT/Sanctum، طوابير Celery/Redis وكود PSR-4 نظيف.",
        },
        {
          title: "وكلاء الذكاء الاصطناعي والأمن",
          text: "وكلاء Gemini/OpenAI مستقلون، خطوط استخراج وتحقق OCR، ومنظومات فحص أمني DAST/SAST معزولة (Nmap، Nuclei، Semgrep، SQLMap).",
        },
        {
          title: "تطبيقات الموبايل والواجهات",
          text: "تطبيقات Flutter متعددة المنصات مع واجهات Nuxt.js و Vue.js و Tailwind CSS، ودعم كامل للواجهات العربية والإنجليزية ثنائية الاتجاه RTL/LTR.",
        },
        {
          title: "DevOps والتوسع والقيادة",
          text: "إدارة خوادم Linux و Nginx و Docker و CI/CD، نسخ MariaDB Master-Slave، شبكات Cloudflare Workers/Tunnels، وقيادة فرق تطوير.",
        },
      ],
      laravelDevTagline:
        "بيئة تطوير محلية متكاملة ولوحة تحكم DevOps لأنظمة Linux (مع وضع محمول لأنظمة macOS و Windows) — مستوحاة من Laravel Herd ومزودة بمدير قواعد بيانات بأسلوب Navicat، ومحلل SQL مباشر، ولوحة خوادم SSH، وتكاملات Cloudflare و GitHub، وخادم AI MCP.",
      laravelDevPlatforms: [
        "Linux (apt · pacman · dnf · zypper)",
        "macOS محمول (WKWebView)",
        "Windows محمول (Edge WebView2)",
      ],
      laravelDevModules: {
        sites: {
          label: "المواقع والمنصات المتعددة",
          summary: "شغّل مشاريع Laravel و Next.js و Nuxt و Vite و Node و Django جنباً إلى جنب بنطاقات .test معزولة وبدون إعداد Nginx يدوي.",
        },
        debug: {
          label: "المحلل المباشر والتنقيح",
          summary: "افحص كل طلب HTTP واستعلام SQL وأمر dump() وبريد إلكتروني واختبار برمجي من لوحة تنقيح موحدة.",
        },
        workspace: {
          label: "الكود و .env وآلة الزمن",
          summary: "استعرض بنية Laravel الداخلية، أدر الحزم والترجمات، عدّل ملفات البيئة بأمان، والتقط نقاط استعادة متكاملة للمشروع.",
        },
        database: {
          label: "مدير قواعد البيانات (Navicat)",
          summary: "عميل قواعد بيانات مكتبي متكامل لـ MySQL و MariaDB و PostgreSQL و SQLite — محلياً أو عبر نفق SSH.",
        },
        ssh: {
          label: "خوادم SSH والنشر التلقائي",
          summary: "أدر خوادم VPS البعيدة عبر SSH ControlMaster، ونفّذ نشر Zero-Downtime، وأتمت العمال والنسخ الاحتياطي.",
        },
        cloud: {
          label: "مراكز Cloudflare و GitHub",
          summary: "أدر منظومة Cloudflare وحسابات GitHub المتعددة وسجلات CI/CD والـ Workers والـ R2 من واجهة واحدة.",
        },
        ai: {
          label: "المعالج الذكي وخادم MCP",
          summary: "اربط Cursor أو Claude Desktop أو النماذج المحلية مباشرة ببيئة Laravel الحية للتشخيص وإصلاح الأعطال بأمان.",
        },
        ux: {
          label: "CLI وخزنة الأسرار والتجربة",
          summary: "تحكم كامل عبر Bash CLI وتطبيق مكتبي ثنائي اللغة مدعوم بالاختصارات وخزنة أسرار مشفرة.",
        },
      },
      projects: {
        sadd: {
          title: "SADD — منصة الأمن السيبراني والذكاء الاصطناعي",
          badge: "منصة SaaS إنتاجية · رؤية المستقبل",
          description:
            "منصة SaaS متعددة المستأجرين لإدارة الثغرات الآلية والفحص الأمني المدعوم بالذكاء الاصطناعي، مبنية بـ Django 5 و MariaDB مع مساحات عمل معزولة لكل مؤسسة.",
          features: [
            "محرك غير متزامن بـ Celery و Redis يدير أكثر من 15 أداة فحص (Nmap، Nuclei، Katana، HTTPX، TestSSL، TruffleHog، Semgrep، SQLMap) داخل حاويات معزولة",
            "وكيل ذكاء اصطناعي مستقل (Google Gemini) يحلل النتائج ويستبعد الإنذارات الكاذبة ويحسب CVSS ويكتب خطط المعالجة",
            "بث مباشر لحالة الفحص عبر Server-Sent Events (SSE) وإشعارات فورية عبر Firebase Cloud Messaging (FCM)",
            "صلاحيات RBAC من 5 مستويات، التحقق من ملكية النطاق عبر DNS TXT و HTTP، مصادقة TOTP MFA، سجل تدقيق موثق بـ SHA-256، وتقارير تنفيذية ثنائية اللغة",
          ],
          challenge: "تنسيق أكثر من 15 أداة فحص أمني متباينة بأمان لكل مؤسسة مع بث التقدم لحظياً وتنقية النتائج الخام إلى تقارير CVSS عملية.",
          solution: "مساحات عمل معزولة على مستوى قاعدة البيانات، طوابير Celery/Redis لحاويات معزولة، وكيل Gemini لتحليل الثغرات، وبث SSE مباشر.",
        },
        shopjo: {
          title: "ShopJo — سوق التجارة الإلكترونية متعدد البائعين",
          badge: "منصة ويب + تطبيق موبايل",
          description:
            "سوق إلكتروني متعدد البائعين بواجهة Nuxt.js على Cloudflare Workers، وخلفية Laravel API، وتطبيق موبايل مرافق بـ Flutter.",
          features: [
            "متجر Nuxt.js يعمل على Cloudflare Workers مع أنفاق Cloudflare Named Tunnels لنطاقات مستقرة",
            "تطبيق Flutter متعدد المنصات متصل بنفس واجهة Laravel REST API",
            "محادثات فورية عبر Laravel Reverb WebSockets مع دعم تعدد اللغات وتسجيل الدخول عبر Google OAuth",
          ],
          challenge: "تشغيل متجر سريع على الحافة عبر Cloudflare Workers مع توحيد الـ API لتطبيق Flutter والدردشة اللحظية.",
          solution: "نشر Nuxt.js على Workers وربطه بأنفاق Cloudflare مع ضبط OAuth وتوحيد قنوات Laravel Reverb.",
        },
        psychai: {
          title: "PsychAI — منصة الدعم النفسي بالذكاء الاصطناعي",
          badge: "هاكاثون سلام 2025 · قائد الفريق",
          description:
            "قيادة فريق من 3 مطورين خلال سباق هاكاثون لمدة 48 ساعة لتصميم وبناء وإطلاق مساعد دعم نفسي عربي يعمل بـ Google Gemini.",
          features: [
            "خلفية Laravel RESTful مع مصادقة متعددة العوامل (MFA) وتشفير AES لحماية البيانات الحساسة",
            "استجابة ذكاء اصطناعي في أقل من ثانيتين مع واجهة TailwindCSS ومراقبة أداء فورية",
            "تنسيق التكامل الكامل ونشر Docker CI/CD خلال 48 ساعة فقط",
          ],
          challenge: "إطلاق منتج متكامل وآمن باللغة العربية خلال 48 ساعة مع حماية خصوصية المحادثات الحساسة.",
          solution: "معمارية Laravel محصنة بـ MFA وتشفير AES مع تحسين استجابات Gemini تحت ثانيتين وأتمتة النشر بـ Docker.",
        },
        "talent-match": {
          title: "Talent Match Hub — منصة مطابقة المواهب",
          badge: "منصة مطابقة ذكية",
          description:
            "منصة داخلية لمطابقة المرشحين مع الوظائف مبنية بـ Laravel و OpenAI GPT-4o مع تقييم بصري تفاعلي.",
          features: [
            "تقييم ذكي لمدى ملاءمة المرشح للدور الوظيفي باستخدام OpenAI GPT-4o",
            "واجهة ثنائية اللغة (عربي/إنجليزي RTL/LTR) مصممة بـ Tailwind CSS v4",
            "مكوّن SVG تفاعلي مخصص 'Match Ring' لعرض نسبة التوافق بدقة",
          ],
          challenge: "تقديم تقييمات مهيكلة وقابلة للتفسير للمرشحين بالعربية والإنجليزية مع تمثيل بصري فوري.",
          solution: "قوالب تقييم دقيقة عبر GPT-4o داخل Laravel مع واجهة RTL/LTR ومكوّن SVG تفاعلي.",
        },
        "gov-ocr": {
          title: "نظام OCR والتحقق من الوثائق الحكومية",
          badge: "خط ذكاء مستندات فوري",
          description:
            "خط معالجة بلغة Python يستخرج بيانات البطاقات والوثائق الحكومية عبر OCR ويتحقق منها فورياً مع توجيه الحالات منخفضة الثقة للمراجعة البشرية.",
          features: [
            "استخراج الاسم ورقم الهوية وتاريخ الانتهاء من الوثائق الحكومية عبر OCR",
            "مطابقة فورية مع قاعدة البيانات واكتشاف الوثائق المنتهية تلقائياً",
            "تحويل الفحوصات منخفضة الثقة آلياً إلى طابور المراجعة البشرية",
          ],
          challenge: "أتمتة التحقق من الوثائق المصورة بدقة دون تمرير أخطاء قراءة أو بطاقات منتهية الصلاحية.",
          solution: "خط معالجة Python متعدد المراحل مع قواعد صلاحية صارمة وبوابة ثقة لتوجيه الحالات المشكوك بها للمراجعة.",
        },
        "enterprise-suite": {
          title: "حزمة أنظمة الويب المؤسسية",
          badge: "مشاريع مستعرضة على GitHub",
          description:
            "ثلاثة أنظمة متكاملة تبرز معمارية Laravel النظيفة، ولوحات تحكم Filament، والاتصال الفوري.",
          features: [
            "منصة مدونات تفاعلية — Laravel API منفصل + Vue.js SPA مع مصادقة وتعليقات متشعبة وبحث نصي شامل",
            "نظام الموارد البشرية والأقسام — لوحة إدارة Laravel بـ Filament مع صلاحيات حسب الدور",
            "نظام إدارة مدرسي — محادثات فورية خاصة بـ Laravel + Pusher محمية بـ Sanctum وصلاحيات دقيقة",
          ],
          challenge: "تجسيد أنماط معمارية قابلة للصيانة عبر تطبيقات النشر الإداري والمحادثة اللحظية.",
          solution: "بناء وحدات PSR-4 قياسية مع Sanctum و Filament و Vue.js وقنوات Pusher الآمنة.",
        },
      },
      experience: [
        {
          role: "مهندس برمجيات أنظمة خلفية وأمن سيبراني (دوام كامل)",
          company: "رؤية المستقبل (roayat al mostaqbal)",
          location: "الإمارات (عن بُعد)",
          period: "سبتمبر 2026 – الآن",
          highlight: "منصة SADD للأمن السيبراني",
          points: [
            "تصميم وبناء منصة SADD متعددة المستأجرين لإدارة الثغرات بـ Django 5 و MariaDB مع مساحات عمل معزولة و5 مستويات RBAC والتحقق من النطاقات عبر DNS TXT/HTTP.",
            "هندسة محرك فحص غير متزامن بـ Celery و Redis يدير +15 أداة أمنية (Nmap، Nuclei، Katana، HTTPX، TestSSL، TruffleHog، Semgrep، SQLMap) داخل حاويات معزولة.",
            "بناء وتدريب وكيل ذكاء اصطناعي (Google Gemini) لتحليل نتائج الفحص وإزالة الإنذارات الكاذبة وحساب CVSS وكتابة خطط المعالجة.",
            "تطوير بث SSE المباشر، وتنبيهات FCM، ومصادقة TOTP MFA، وسجلات تدقيق SHA-256، وتقارير PDF/Markdown ثنائية اللغة.",
          ],
        },
        {
          role: "مهندس برمجيات متكامل Full-Stack (دوام جزئي)",
          company: "رؤية المستقبل (roayat al mostaqbal)",
          location: "الإمارات (عن بُعد)",
          period: "أكتوبر 2025 – أغسطس 2026",
          highlight: "هندسة متعددة المجالات",
          points: [
            "تنفيذ مشاريع خلفية وأمامية عبر Laravel و Python/Django إلى جانب أتمتة DevOps ووكلاء الذكاء الاصطناعي وأعمال الأمن السيبراني على منصة الشركة.",
          ],
        },
        {
          role: "مهندس برمجيات متكامل — تركيز أنظمة خلفية",
          company: "CSC Beyond",
          location: "حضوري / هجين",
          period: "مايو 2025 – أغسطس 2026",
          highlight: "تحسين API بنسبة ~40% · تنبيهات <1 ثانية",
          points: [
            "ترحيل أكثر من 3 مشاريع Laravel قديمة إلى معايير PSR-4 و Eloquent و RESTful API الحديثة مما قلل الديون التقنية.",
            "نشر وصيانة تطبيقات إنتاجية على خوادم Linux مع إعداد Nginx وشهادات SSL والطوابير ومهام Cron لاستمرارية العمل دون توقف.",
            "بناء أنظمة مصادقة متعددة المستأجرين عبر Sanctum و JWT لأكثر من 5 أدوار، ولوحات تحكم لحظية بـ Pusher و FCM بزمن استجابة أقل من ثانية.",
            "دمج بوابات الدفع دون أخطاء حرجة بعد الإطلاق، وخفض زمن استجابة MySQL بنسبة ~40% عبر الفهرسة وتحسين الاستعلامات.",
          ],
        },
        {
          role: "مهندس برمجيات مستقل — الصيانة والدعم التقني (دوام جزئي)",
          company: "عمل حر مستقل",
          location: "عن بُعد",
          period: "مايو 2025 – الآن",
          highlight: "صيانة مستمرة دون توقف",
          points: [
            "تقديم دعم تقني يومي (~4 ساعات/يوم) يشمل مراجعة الأكواد وحل تعارضات الدمج وإصلاح أعطال الإنتاج الحية بتتبع جذري منهجي.",
            "إدارة استقرار خوادم العملاء وتوسيع الأنظمة القائمة بميزات جديدة دون التأثير على الأجزاء الأخرى عبر اختبارات التراجع.",
          ],
        },
        {
          role: "مهندس برمجيات مستقل ومستشار تقني",
          company: "قائد تقني · منصة تجارة إلكترونية",
          location: "عن بُعد",
          period: "فبراير 2023 – مايو 2025",
          highlight: "+1M مستخدم · قيادة فريق من 4 مطورين",
          points: [
            "العمل كقائد تقني مشرف على المعمارية وجودة الكود لفريق من 4 مطورين على منصة تجارة إلكترونية تضم أكثر من مليون مستخدم مسجل.",
            "توحيد البنية التحتية متعددة الخدمات على خادم موحد لخفض التكاليف الشهرية، وتطبيق نسخ MariaDB Master-Slave لفصل القراءة عن الكتابة.",
            "بناء نظام تتبع نشاط الخوادم من الصفر وأداة فحص ثغرات ومنافذ مفتوحة مخصصة مقترنة بطبقة تلخيص بالذكاء الاصطناعي لتنبيهات الإدارة.",
          ],
        },
      ],
    },
  },
};
