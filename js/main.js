/* =========================================================
   Zoha Hameed portfolio: behaviour
   1. Settings            5. Projects filter
   2. Urdu translations   6. Case studies and photo viewer
   3. Language and theme  7. Contact form
   4. Navigation, motion  8. ZohaBot
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. Settings ---------- */
  var EMAIL = 'zohahameed667@gmail.com';
  // To receive messages without the visitor's email app, create a free form at
  // https://formspree.io and paste its address here, e.g. 'https://formspree.io/f/abcdwxyz'.
  var FORM_ENDPOINT = '';

  var $ = function (s, root) { return (root || document).querySelector(s); };
  var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var URDU = false; // the site is English only; set to true to bring the Urdu version back
  var lang = URDU && store.get('zh-lang') === 'ur' ? 'ur' : 'en';
  function t(pair) { return pair[lang] || pair.en; }

  /* ---------- 2. Urdu translations (English is read from the page itself) ---------- */
  var UR = {
    'skip': 'مرکزی مواد پر جائیں',
    'logo': 'ضُحٰی حمید',
    'nav.home': 'ہوم', 'nav.education': 'تعلیم', 'nav.projects': 'پراجیکٹس', 'nav.skills': 'مہارتیں', 'nav.journey': 'سفر', 'nav.contact': 'رابطہ',
    'hero.badge': 'AI انٹرن شپ اور ملازمت کے لیے دستیاب',
    'hero.name': 'ضُحٰی حمید',
    'hero.tagline': 'AI انجینئر، جو خیالات کو کام کرنے والے ذہین نظاموں میں بدلتی ہے۔',
    'hero.intro': 'کیپیٹل یونیورسٹی آف سائنس اینڈ ٹیکنالوجی میں بی ایس آرٹیفیشل انٹیلیجنس کے آخری سال کی طالبہ۔ میں AI ایجنٹس، زبان کے ماڈلز اور سیکیورٹی ٹولز بناتی ہوں، اور ہر ایک کو ابتدائی خیال سے کام کرنے والی چیز تک لے جاتی ہوں۔',
    'chip.a': 'NUST NCRA میں AI انٹرن', 'chip.b': 'چانسلر آنر رول', 'chip.c': '9 پراجیکٹس مکمل',
    'hero.build': 'میں بناتی ہوں', 'hero.buildList': 'وائس ایجنٹس، AI ایجنٹس، زبان کے ٹولز اور سیکیورٹی ٹولز',
    'hero.viewProjects': 'پراجیکٹس دیکھیں', 'hero.cv': 'سی وی ڈاؤن لوڈ کریں', 'hero.email': 'ای میل',
    'hl.cgpa': 'CUST میں 106 کریڈٹ آورز پر CGPA',
    'hl.chancellor': 'چانسلرز آنر رول',
    'hl.chancellorSub': 'چار بار ملا، ہر بار 4.00 سمسٹر GPA پر',
    'hl.ncra': 'AI انٹرن شپ، جہاں میں نے ZaraCall بنایا',
    'about.eyebrow': 'میرے بارے میں', 'about.title': 'میں کون ہوں',
    'about.p1': 'میں راولپنڈی کی AI کی طالبہ ہوں اور مجھے ایسی چیزیں بنانا پسند ہے جو صرف نوٹ بک تک محدود نہ رہیں۔ اب تک میں نے اصل فون کالز سنبھالنے والا وائس ایجنٹ، پالیسی دستاویزات میں تضاد ڈھونڈنے والا چیکر، اور فشنگ صفحات اور ویب سائٹ کی کمزوریاں پکڑنے والے ٹولز بنائے ہیں۔',
    'about.p2': 'مجھے کسی پراجیکٹ کو ابتدائی خاکے سے مکمل پروڈکٹ تک لے جانا پسند ہے، اور میں سب سے زیادہ اُن مسائل سے سیکھتی ہوں جن کا کوئی تیار جواب نہیں ہوتا۔ اس وقت میں اپنے فائنل ایئر پراجیکٹ MendAgent پر کام کر رہی ہوں، جو ویب سائٹ کے مسائل ڈھونڈ کر ٹھیک کرنے والا AI ایجنٹ ہے۔',
    'edu.eyebrow': 'تعلیم', 'edu.title': 'میری تعلیم',
    'edu.date': 'ستمبر 2023 تا حال', 'edu.degree': 'بی ایس آرٹیفیشل انٹیلیجنس',
    'edu.uni': 'کیپیٹل یونیورسٹی آف سائنس اینڈ ٹیکنالوجی (CUST)، اسلام آباد',
    'edu.s1': '4.00 میں سے CGPA', 'edu.s2': 'مکمل 4.00 والے سمسٹر', 'edu.s3': 'حاصل کردہ کریڈٹ آورز',
    'edu.courses': 'مشین لرننگ، نیچرل لینگویج پروسیسنگ، اسپیچ پروسیسنگ اور کمپیوٹر وژن کے کورسز۔',
    'edu.honour': 'تعلیمی اعزاز', 'edu.chancellor': 'چانسلرز آنر رول', 'edu.chancellorSub': 'چار سمسٹر، ہر ایک میں 4.00 GPA',
    'edu.dean': 'ڈینز آنر رول', 'edu.deanSub': 'فال 2023 اور اسپرنگ 2026، 3.5 سے زیادہ GPA پر',
    'edu.recordTitle': 'تعلیمی ریکارڈ',
    'edu.sscLevel': 'میٹرک (SSC)', 'edu.sscSub': 'میٹرک، 91 فیصد',
    'edu.hsscLevel': 'انٹرمیڈیٹ (ایف ایس سی، ICS)', 'edu.hsscSub': 'فیڈرل بورڈ، 88 فیصد',
    'edu.bsLevel': 'یونیورسٹی (بی ایس AI)', 'edu.bsSub': 'CUST، چھ سمسٹر اور انٹرن شپ ٹرم',
    'pr.eyebrow': 'نمایاں پراجیکٹس', 'pr.title': 'میں نے کیا بنایا',
    'pr.intro': 'تین نمایاں پراجیکٹس، اور نیچے چھ مزید۔ کیس اسٹڈی کے لیے کارڈ کھولیں، یا مکمل رپورٹ پڑھیں۔',
    'pr.case': 'کیس اسٹڈی پڑھیں', 'pr.report': 'مکمل رپورٹ (PDF)', 'pr.more': 'مزید پراجیکٹس',
    'pr.zara': 'ایک وائس ایجنٹ جو فون پر اردو اور انگریزی میں حقیقی گفتگو کرتا ہے، کلائنٹ کی اپنی دستاویزات سے جواب دیتا ہے، اور جب جواب معلوم نہ ہو تو صاف بتا دیتا ہے۔ NUST NCRA میں چھ ہفتوں میں بنایا۔',
    'pr.mend': 'میموری سے لیس ایجنٹک اسکینر جو ویب سائٹ کے مسائل ڈھونڈتا ہے، محفوظ حل کا منصوبہ بناتا ہے، اور پچھلے واقعات یاد رکھتا ہے تاکہ اگلا مسئلہ جلدی حل ہو۔ دو ساتھیوں کے ساتھ جاری ہے۔',
    'pr.govTitle': 'گورننس چیکر',
    'pr.gov': 'یونیورسٹی کی پالیسی دستاویزات پڑھ کر وہ شقیں نشان زد کرتا ہے جو ایک دوسرے سے متصادم ہوں۔ اس میں Sentence-BERT، علامتی قواعد کا انجن اور BART-MNLI مل کر کام کرتے ہیں۔ 20 میں سے 18 معیاری ٹیسٹ کیس درست رہے۔',
    'tag.voice': 'وائس AI', 'tag.urduEng': 'اردو اور انگریزی', 'tag.internship': 'انٹرن شپ', 'tag.agents': 'AI ایجنٹس', 'tag.fyp': 'فائنل ایئر پراجیکٹ', 'tag.neuro': 'نیورو سمبولک AI', 'tag.team3': 'تین افراد کی ٹیم',
    'sk.eyebrow': 'مہارتیں', 'sk.title': 'میں کن چیزوں سے کام کرتی ہوں',
    'sk.g1': 'زبان اور آواز', 'sk.g2': 'کمپیوٹر وژن', 'sk.g3': 'پروگرامنگ', 'sk.g4': 'ٹولز',
    'sk.rag': 'دستاویزات سے تلاش', 'sk.imgcls': 'تصویری درجہ بندی',
    'jr.eyebrow': 'سفر', 'jr.title': 'اب تک کا تجربہ',
    'jr.d1': 'اکتوبر 2026 تا حال', 'jr.t1': 'فائنل ایئر پراجیکٹ: MendAgent',
    'jr.p1': 'CUST میں دو ساتھیوں کے ساتھ ویب سائٹس کے لیے میموری سے لیس ایجنٹک اسکینر بنا رہی ہوں۔',
    'jr.d2': 'جولائی تا اگست 2026', 'jr.t2': 'AI انٹرن، NUST NCRA',
    'jr.p2': 'نیشنل سینٹر آف روبوٹکس اینڈ آٹومیشن کی روبوٹ ڈیزائن اینڈ ڈیولپمنٹ لیب میں چھ ہفتے۔ ZaraCall، ایک دو لسانی AI کال سینٹر ایجنٹ، پہلی بریفنگ سے لے کر اصل ٹیلی فونی پر پہلی کامیاب AI فون کال تک ڈیزائن کیا اور بنایا۔',
    'jr.d3': 'جولائی 2025', 'jr.t3': 'پولیس رضاکار پروگرام، اسلام آباد',
    'jr.p3': 'CUST کے تعاون سے چھ دن اسلام آباد پولیس کے کام کا مشاہدہ: ٹریفک پولیس ہیڈکوارٹرز، ریسکیو 15 ایمرجنسی سینٹر، سیف سٹی کیمرہ نیٹ ورک اور مقامی تھانے۔',
    'ct.eyebrow': 'رابطہ', 'ct.title': 'بات کرتے ہیں',
    'ct.intro': 'میں انٹرن شپ، تحقیقی کام اور AI انجینئرنگ کی ملازمتوں کے لیے دستیاب ہوں۔ عموماً دو دن میں جواب دیتی ہوں۔',
    'ct.linkedin': 'لنکڈ اِن پروفائل', 'ct.github': 'گِٹ ہب پروفائل',
    'ct.name': 'آپ کا نام', 'ct.email': 'ای میل', 'ct.msg': 'پیغام', 'ct.send': 'پیغام بھیجیں',
    'ct.errName': 'اپنا نام لکھیں تاکہ مجھے معلوم ہو کون لکھ رہا ہے۔',
    'ct.errEmail': 'name@example.com جیسا ای میل لکھیں تاکہ میں جواب دے سکوں۔',
    'ct.errMsg': 'بھیجنے سے پہلے مختصر پیغام لکھیں۔',
    'ct.sentTitle': 'پیغام تیار ہے',
    'ct.sentText': 'آپ کی ای میل ایپ کھل گئی ہے اور پیغام اس میں لکھا ہوا ہے۔ وہاں بھیجیں کا بٹن دبائیں۔',
    'ct.again': 'ایک اور پیغام لکھیں',
    'ft.top': 'اوپر جائیں',
    'bot.status': 'اسی پورٹ فولیو سے جواب دیتا ہے', 'bot.inputLabel': 'اپنا سوال لکھیں', 'bot.bubble': 'کیا میں مدد کروں؟'
  };

  var TEXT = {
    themeLight: { en: 'Light', ur: 'لائٹ' },
    themePlum: { en: 'Plum', ur: 'جامنی' },
    toLightLabel: { en: 'Switch to light theme', ur: 'لائٹ تھیم پر جائیں' },
    toPlumLabel: { en: 'Switch to plum theme', ur: 'جامنی تھیم پر جائیں' },
    showing: { en: 'Showing {n} of {total} projects', ur: '{total} میں سے {n} پراجیکٹس دکھائے جا رہے ہیں' },
    report: { en: 'Full report (PDF)', ur: 'مکمل رپورٹ (PDF)' },
    problem: { en: 'The problem', ur: 'مسئلہ' },
    built: { en: 'What I built', ur: 'میں نے کیا بنایا' },
    result: { en: 'The result', ur: 'نتیجہ' },
    tools: { en: 'Tools', ur: 'ٹولز' },
    close: { en: 'Close', ur: 'بند کریں' },
    sentTitleLive: { en: 'Message sent', ur: 'پیغام بھیج دیا گیا' },
    sentTextLive: { en: 'Thank you. Your message is on its way and I will reply to your email soon.', ur: 'شکریہ۔ آپ کا پیغام پہنچ رہا ہے، میں جلد آپ کے ای میل پر جواب دوں گی۔' },
    sendFail: { en: 'The message could not be sent. Check your connection and try again, or email me directly.', ur: 'پیغام نہیں بھیجا جا سکا۔ اپنا کنکشن دیکھ کر دوبارہ کوشش کریں، یا براہِ راست ای میل کریں۔' },
    sending: { en: 'Sending…', ur: 'بھیجا جا رہا ہے…' },
    botPlaceholder: { en: 'Ask about projects, grades, contact', ur: 'پراجیکٹس، تعلیم یا رابطے کے بارے میں پوچھیں' }
  };

  /* ---------- 3. Language and theme ---------- */
  function applyLang(keepChat) {
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ur' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      var key = el.dataset.i18n;
      el.textContent = lang === 'ur' && UR[key] ? UR[key] : el.dataset.en;
    });
    var script = $('#heroScript');
    if (lang === 'ur') { script.textContent = 'Zoha Hameed'; script.lang = 'en'; script.dir = 'ltr'; script.classList.remove('ur-text'); }
    else { script.textContent = 'ضُحٰی حمید'; script.lang = 'ur'; script.dir = 'rtl'; script.classList.add('ur-text'); }
    var lb = $('#langBtnText');
    if (lang === 'ur') { lb.textContent = 'English'; lb.lang = 'en'; lb.classList.remove('ur-text'); lb.style.fontFamily = 'var(--font-body)'; }
    else { lb.textContent = 'اردو'; lb.lang = 'ur'; lb.classList.add('ur-text'); lb.style.fontFamily = ''; }
    $('#langBtn').setAttribute('aria-label', lang === 'ur' ? 'Switch language to English' : 'زبان اردو میں بدلیں');
    $('#botInput').placeholder = t(TEXT.botPlaceholder);
    updateThemeBtn();
    renderMore();
    botRelabel(keepChat);
    startTyping();
    updateMotionBtn();
    $('#toTop').setAttribute('aria-label', lang === 'ur' ? 'اوپر جائیں' : 'Back to top');
  }

  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'plum'; }
  function updateThemeBtn() {
    var isPlum = currentTheme() === 'plum';
    $('#themeBtnText').textContent = t(isPlum ? TEXT.themeLight : TEXT.themePlum);
    $('#themeBtn').setAttribute('aria-label', t(isPlum ? TEXT.toLightLabel : TEXT.toPlumLabel));
  }

  // keepChat: true when ZohaBot itself changes the language, so the conversation is not wiped.
  function setLang(next, keepChat) {
    lang = URDU && next === 'ur' ? 'ur' : 'en';
    store.set('zh-lang', lang);
    applyLang(keepChat);
  }
  function setTheme(next) {
    document.documentElement.setAttribute('data-theme', next === 'light' ? 'light' : 'plum');
    store.set('zh-theme', currentTheme());
    updateThemeBtn();
  }
  $('#langBtn').addEventListener('click', function () { setLang(lang === 'ur' ? 'en' : 'ur'); });
  $('#themeBtn').addEventListener('click', function () { setTheme(currentTheme() === 'plum' ? 'light' : 'plum'); });

  /* ---------- 4. Navigation and motion ---------- */
  var nav = $('#nav'), menuBtn = $('#menuBtn');
  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-link').forEach(function (a) { a.addEventListener('click', closeMenu); });

  window.addEventListener('scroll', function () {
    $('#header').classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  // Highlight the menu item for the section in view.
  var links = {};
  $$('.nav-link').forEach(function (a) { links[a.dataset.section] = a; });
  function setActive(id) {
    Object.keys(links).forEach(function (k) {
      var on = k === id;
      links[k].classList.toggle('active', on);
      if (on) links[k].setAttribute('aria-current', 'true'); else links[k].removeAttribute('aria-current');
    });
  }
  setActive('top');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id === 'about' ? 'top' : e.target.id); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    ['top', 'about', 'education', 'projects', 'skills', 'journey', 'contact'].forEach(function (id) {
      var el = document.getElementById(id); if (el) spy.observe(el);
    });
  }

  // Count-up numbers.
  function countUp(el) {
    var to = parseFloat(el.dataset.to), dec = parseInt(el.dataset.decimals, 10) || 0;
    if (reduceMotion) { el.textContent = to.toFixed(dec); return; }
    var start = null, dur = 1100;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step); else el.textContent = to.toFixed(dec);
    }
    requestAnimationFrame(step);
  }

  // Reveal sections as they scroll into view.
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        $$('.count', e.target).forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) {
      var sibs = el.parentElement ? $$(':scope > .reveal', el.parentElement) : [el];
      el.style.transitionDelay = (Math.max(sibs.indexOf(el), 0) % 4) * 90 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  $('#year').textContent = new Date().getFullYear();

  /* ---------- 5. Projects filter ---------- */
  var MORE = [
    { area: 'ai', title: 'Mood Mirror', cover: 'images/cover-moodmirror.jpg', pos: 'center top', alt: 'The Mood Mirror app detecting a happy mood', team: { en: 'Team of two', ur: 'دو افراد کی ٹیم' }, report: 'reports/Mood-Mirror-Report.pdf',
      line: { en: 'Detects emotion from text, voice, a photo or the camera, then suggests music and images to match. I built the emotion detection for every input type.', ur: 'متن، آواز، تصویر یا کیمرے سے جذبات پہچانتا ہے اور اُسی کے مطابق موسیقی اور تصاویر تجویز کرتا ہے۔ ہر قسم کے اِن پُٹ کے لیے جذبات کی شناخت میں نے بنائی۔' } },
    { area: 'ai', title: 'Review Sentiment Analysis', cover: 'images/cover-sentiment.jpg', pos: 'center 12%', alt: 'The sentiment analysis tool showing a positive result', team: { en: 'Team of three', ur: 'تین افراد کی ٹیم' }, report: 'reports/Review-Sentiment-Analysis-Report.pdf',
      line: { en: 'Fine-tuned DistilBERT to label Amazon food reviews as positive, negative or neutral, with a small web app to try it.', ur: 'DistilBERT کو فائن ٹیون کیا تاکہ ایمیزون کے فوڈ ریویوز کو مثبت، منفی یا غیر جانب دار قرار دے، ساتھ آزمانے کے لیے ایک چھوٹی ویب ایپ۔' } },
    { area: 'security', title: 'PhishGuard AI', cover: 'images/cover-phishguard.jpg', pos: 'right top', alt: 'The PhishGuard extension popup scoring a web page', team: { en: 'Version 2', ur: 'ورژن 2' }, report: 'reports/PhishGuard-AI-Report.pdf',
      line: { en: 'Chrome extension that scores a page for phishing from its text, address and HTML structure. 78 passing tests.', ur: 'کروم ایکسٹینشن جو صفحے کے متن، ایڈریس اور HTML ساخت سے فشنگ کا اسکور دیتی ہے۔ 78 ٹیسٹ کامیاب۔' } },
    { area: 'security', title: 'AegisWeb', cover: 'images/cover-aegisweb.jpg', pos: 'center', alt: 'The AegisWeb home screen', team: { en: 'Team of two', ur: 'دو افراد کی ٹیم' }, report: 'reports/AegisWeb-Report.pdf',
      line: { en: 'Web vulnerability scanner built on OWASP ZAP, with an AI helper that explains each finding in plain words.', ur: 'OWASP ZAP پر بنا ویب کمزوریوں کا اسکینر، جس کا AI مددگار ہر نتیجہ آسان الفاظ میں سمجھاتا ہے۔' } },
    { area: 'software', title: 'Graph Algorithm Hub', cover: 'images/cover-graphhub.jpg', pos: 'left top', alt: 'The Graph Algorithm Hub explaining breadth-first search', team: { en: 'Solo', ur: 'انفرادی' }, report: 'reports/Graph-Algorithm-Hub-Report.pdf',
      line: { en: 'Interactive tool for learning BFS, DFS, Dijkstra, UCS, A* and Best-First search, with step-by-step traversals and quizzes.', ur: 'BFS، DFS، Dijkstra، UCS، A* اور Best-First سرچ سیکھنے کا انٹرایکٹو ٹول، قدم بہ قدم ٹریورسل اور کوئزز کے ساتھ۔' } },
    { area: 'software', title: 'Shahi Dhaba', cover: 'images/cover-shahidhaba.jpg', pos: 'center', alt: 'The restaurant ordering site home page', team: { en: 'Team of three', ur: 'تین افراد کی ٹیم' }, report: 'reports/Shahi-Dhaba-Report.pdf',
      line: { en: 'Restaurant ordering system with a menu, cart and checkout, built with PHP and MySQL.', ur: 'ریسٹورنٹ آرڈرنگ سسٹم جس میں مینو، کارٹ اور چیک آؤٹ ہے، PHP اور MySQL سے بنایا۔' } }
  ];
  var AREAS = [
    { id: 'all', en: 'All', ur: 'سب' },
    { id: 'ai', en: 'AI', ur: 'AI' },
    { id: 'security', en: 'Security', ur: 'سیکیورٹی' },
    { id: 'software', en: 'Software', ur: 'سافٹ ویئر' }
  ];
  var activeArea = 'all';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function renderMore() {
    var filters = $('#filters'), grid = $('#moreGrid');
    filters.textContent = '';
    AREAS.forEach(function (a) {
      var b = el('button', 'filter', t(a));
      b.type = 'button';
      b.setAttribute('aria-pressed', String(a.id === activeArea));
      b.addEventListener('click', function () { activeArea = a.id; renderMore(); });
      filters.appendChild(b);
    });
    var shown = MORE.filter(function (p) { return activeArea === 'all' || p.area === activeArea; });
    grid.textContent = '';
    shown.forEach(function (p, i) {
      var outer = el('article', 'card more-card');
      outer.style.animationDelay = i * 60 + 'ms';
      var pic = el('img', 'more-img');
      pic.src = p.cover; pic.alt = p.alt; pic.loading = 'lazy';
      pic.style.objectPosition = p.pos;
      outer.appendChild(pic);
      var card = el('div', 'more-body');
      outer.appendChild(card);
      var tags = el('div', 'tags');
      var area = AREAS.filter(function (a) { return a.id === p.area; })[0];
      tags.appendChild(el('span', 'tag', t(area)));
      tags.appendChild(el('span', 'tag', t(p.team)));
      card.appendChild(tags);
      card.appendChild(el('h4', 'latin', p.title));
      card.appendChild(el('p', 'card-text', t(p.line)));
      var a = el('a', 'link-btn', t(TEXT.report));
      a.href = p.report; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', p.title + ': ' + t(TEXT.report));
      card.appendChild(a);
      grid.appendChild(outer);
    });
    $('#filterStatus').textContent = t(TEXT.showing).replace('{n}', shown.length).replace('{total}', MORE.length);
  }

  /* ---------- 6. Case studies and photo viewer ---------- */
  var CASES = {
    zaracall: {
      title: 'ZaraCall', report: 'reports/ZaraCall-Internship-Report.pdf',
      problem: { en: 'Call centres in Pakistan need agents who can move between Urdu and English in the same sentence. Scripted bots cannot do that, and a bot that guesses answers is worse than no bot.', ur: 'پاکستان کے کال سینٹرز کو ایسے ایجنٹ چاہییں جو ایک ہی جملے میں اردو اور انگریزی دونوں بول سکیں۔ لکھے ہوئے اسکرپٹ والے بوٹ یہ نہیں کر سکتے، اور اندازے سے جواب دینے والا بوٹ نہ ہونے سے بھی بدتر ہے۔' },
      built: { en: 'The full conversation pipeline: phone calls over SIP, Whisper speech recognition, a search engine I wrote for the client\'s documents with a confidence gate (answer, hedge, or admit it does not know), a language model for replies, and an Urdu pronunciation layer for numbers, dates and mixed-language words.', ur: 'گفتگو کی پوری پائپ لائن: SIP پر فون کالز، Whisper سے آواز کی شناخت، کلائنٹ کی دستاویزات کے لیے خود لکھا ہوا سرچ انجن جس میں اعتماد کی جانچ ہے (جواب دے، محتاط جواب دے، یا مان لے کہ معلوم نہیں)، جوابات کے لیے لینگویج ماڈل، اور اعداد، تاریخوں اور ملی جلی زبان کے الفاظ کے لیے اردو تلفظ کی تہہ۔' },
      result: { en: 'The first successful AI-driven phone call over real telephony at the lab, with interruption handling and automatic call closing, demonstrated to my supervisor in week six.', ur: 'لیب میں اصل ٹیلی فونی پر پہلی کامیاب AI فون کال، جس میں بات کاٹنے کو سنبھالنا اور کال خود بند کرنا شامل تھا۔ چھٹے ہفتے میں سپروائزر کے سامنے مظاہرہ کیا۔' },
      tools: 'Python, Telnyx (SIP), Whisper, ElevenLabs, WebSockets'
    },
    mendagent: {
      title: 'MendAgent',
      problem: { en: 'Websites develop faults and slowdowns that take time and expertise to find and fix, and small teams often notice only after users complain.', ur: 'ویب سائٹس میں خرابیاں اور سست روی پیدا ہوتی ہے جنہیں ڈھونڈنے اور ٹھیک کرنے میں وقت اور مہارت لگتی ہے، اور چھوٹی ٹیموں کو اکثر صارفین کی شکایت کے بعد ہی پتا چلتا ہے۔' },
      built: { en: 'A set of AI agents that detect and diagnose a fault, build a recovery plan from registered tools, check that plan with a safety validator, and hand over to a person when a fix would be unsafe. Verified past incidents are kept as memory, so small local models can reuse what worked.', ur: 'AI ایجنٹس کا مجموعہ جو خرابی پکڑتے اور اس کی تشخیص کرتے ہیں، رجسٹرڈ ٹولز سے بحالی کا منصوبہ بناتے ہیں، اسے سیفٹی ویلیڈیٹر سے جانچتے ہیں، اور جب حل غیر محفوظ ہو تو معاملہ انسان کے سپرد کر دیتے ہیں۔ تصدیق شدہ پچھلے واقعات میموری میں رہتے ہیں تاکہ چھوٹے مقامی ماڈل کامیاب حل دوبارہ استعمال کر سکیں۔' },
      result: { en: 'In progress. The first phase runs from October 2026 to January 2027, and the complete system is due in June 2027.', ur: 'کام جاری ہے۔ پہلا مرحلہ اکتوبر 2026 سے جنوری 2027 تک ہے، اور مکمل نظام جون 2027 میں متوقع ہے۔' },
      tools: 'Python, AI agents, Docker, local language models'
    },
    governance: {
      title: { en: 'Governance Consistency Checker', ur: 'گورننس کنسسٹنسی چیکر' }, report: 'reports/Governance-Consistency-Checker-Report.pdf',
      problem: { en: 'Universities keep hundreds of pages of regulations. Checking by hand whether one policy contradicts another, or quietly creates an exception to it, takes weeks.', ur: 'یونیورسٹیوں کے پاس ضوابط کے سینکڑوں صفحات ہوتے ہیں۔ ہاتھ سے یہ جانچنا کہ ایک پالیسی دوسری سے ٹکراتی ہے یا اس میں استثنا پیدا کرتی ہے، ہفتوں کا کام ہے۔' },
      built: { en: 'With two teammates: a 16-stage text pipeline that turns each clause into structured logic, then three checks working together: Sentence-BERT similarity, a symbolic rule engine, and BART-MNLI. It runs as a Flask web app with a knowledge graph.', ur: 'دو ساتھیوں کے ساتھ: 16 مراحل کی ٹیکسٹ پائپ لائن جو ہر شق کو منظم منطق میں بدلتی ہے، پھر تین جانچیں مل کر کام کرتی ہیں: Sentence-BERT مماثلت، علامتی قواعد کا انجن اور BART-MNLI۔ یہ نالج گراف کے ساتھ Flask ویب ایپ کے طور پر چلتا ہے۔' },
      result: { en: '18 of 20 gold-standard test cases correct, a weighted F1 score of 89.2%.', ur: '20 میں سے 18 معیاری ٹیسٹ کیس درست، وزنی F1 اسکور 89.2 فیصد۔' },
      tools: 'Python, spaCy, Sentence-BERT, BART-MNLI, Flask, RDF'
    }
  };

  var modal = $('#modal'), modalContent = $('#modalContent'), lastFocus = null;
  function openModal(build) {
    lastFocus = document.activeElement;
    modalContent.textContent = '';
    build(modalContent);
    $('#modalClose').setAttribute('aria-label', t(TEXT.close));
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
  }
  function closeModal() {
    if (typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
  }
  modal.addEventListener('close', function () { if (lastFocus && lastFocus.focus) lastFocus.focus(); });
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  function openCase(id) {
      var c = CASES[id];
      if (!c) return;
      openModal(function (box) {
        var title = el('h3', typeof c.title === 'string' ? 'latin' : '', typeof c.title === 'string' ? c.title : t(c.title));
        title.id = 'modalTitle';
        box.appendChild(title);
        [['problem', c.problem], ['built', c.built], ['result', c.result]].forEach(function (row) {
          box.appendChild(el('h4', '', t(TEXT[row[0]])));
          box.appendChild(el('p', '', t(row[1])));
        });
        box.appendChild(el('h4', '', t(TEXT.tools)));
        var tools = el('p', '', c.tools); tools.dir = 'ltr'; tools.style.fontFamily = 'var(--font-body)';
        box.appendChild(tools);
        if (c.report) {
          var actions = el('div', 'modal-actions');
          var a = el('a', 'btn btn-solid', t(TEXT.report));
          a.href = c.report; a.target = '_blank'; a.rel = 'noopener';
          actions.appendChild(a);
          box.appendChild(actions);
        }
      });
  }
  $$('[data-case]').forEach(function (btn) {
    btn.addEventListener('click', function () { openCase(btn.dataset.case); });
  });

  $$('.shot').forEach(function (btn) {
    var img = $('img', btn);
    btn.setAttribute('aria-label', 'View larger: ' + img.alt);
    btn.addEventListener('click', function () {
      openModal(function (box) {
        var big = el('img', 'modal-photo');
        big.src = btn.dataset.full; big.alt = img.alt;
        box.appendChild(big);
        var cap = el('p', 'modal-caption', img.alt); cap.id = 'modalTitle'; cap.dir = 'ltr';
        box.appendChild(cap);
      });
    });
  });

  /* ---------- 7. Contact form ---------- */
  var form = $('#contactForm'), success = $('#formSuccess');
  var fName = $('#fName'), fEmail = $('#fEmail'), fMsg = $('#fMsg'), sendBtn = $('#sendBtn');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, errEl, bad) {
    errEl.hidden = !bad;
    if (bad) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', errEl.id); }
    else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); }
    return bad;
  }
  function validate() {
    var badName = setError(fName, $('#errName'), !fName.value.trim());
    var badEmail = setError(fEmail, $('#errEmail'), !EMAIL_RE.test(fEmail.value.trim()));
    var badMsg = setError(fMsg, $('#errMsg'), !fMsg.value.trim());
    if (badName) fName.focus(); else if (badEmail) fEmail.focus(); else if (badMsg) fMsg.focus();
    return !(badName || badEmail || badMsg);
  }
  // Clear an error as soon as the visitor fixes that field.
  [[fName, 'errName'], [fEmail, 'errEmail'], [fMsg, 'errMsg']].forEach(function (p) {
    p[0].addEventListener('input', function () { if (!$('#' + p[1]).hidden) setError(p[0], $('#' + p[1]), false); });
  });
  fMsg.addEventListener('input', function () { $('#msgCount').textContent = fMsg.value.length; });

  function showSuccess(live) {
    form.hidden = true;
    success.hidden = false;
    if (live) {
      $('h3', success).textContent = t(TEXT.sentTitleLive);
      $('#sentText').textContent = t(TEXT.sentTextLive);
    }
    success.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;
    var data = { name: fName.value.trim(), email: fEmail.value.trim(), message: fMsg.value.trim() };
    if (FORM_ENDPOINT) {
      var label = sendBtn.textContent;
      sendBtn.disabled = true; sendBtn.textContent = t(TEXT.sending);
      fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error('send failed'); showSuccess(true); })
        .catch(function () { var er = $('#errMsg'); er.textContent = t(TEXT.sendFail); er.hidden = false; })
        .then(function () { sendBtn.disabled = false; sendBtn.textContent = label; });
    } else {
      var subject = 'Portfolio message from ' + data.name;
      var body = data.message + '\n\n' + data.name + '\n' + data.email;
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      showSuccess(false);
    }
  });
  $('#againBtn').addEventListener('click', function () {
    form.reset(); $('#msgCount').textContent = '0';
    success.hidden = true; form.hidden = false; fName.focus();
  });

  /* ---------- 8. ZohaBot ----------
     A built-in assistant with no server and no API key. It scores the visitor's question
     against a knowledge base (English, Urdu script and Roman Urdu keywords, with typo
     tolerance), remembers the last topic for follow-up questions, can carry out simple
     commands (change language or theme, jump to a section, open a case study), and
     replies in the language the question was asked in. */
  var bot = $('#bot'), panel = $('#botPanel'), log = $('#botLog'), chipsBox = $('#botChips');
  var launch = $('#botLaunch'), bubble = $('#botBubble'), botInput = $('#botInput');
  var greeted = false, lastTopic = null;

  var GRADES = 'Fall 2023: 3.96, Spring 2024: 4.00, Fall 2024: 4.00, Spring 2025: 4.00, Fall 2025: 4.00, Spring 2026: 3.96';

  // k: keywords ("word:weight", default weight 2; phrases with a space match as a whole).
  // u: Urdu-script fragments. a: answer. more: extra detail for "tell me more". next: follow-up buttons.
  var KB = [
    { id: 'greet', label: { en: 'Hello', ur: 'سلام' }, k: ['hello:3', 'hi:3', 'hey:3', 'salam:3', 'assalam:3', 'aoa:3', 'slam:3', 'good morning', 'good evening'], u: ['سلام', 'ہیلو'],
      a: { en: 'Wa alaikum assalam! I can tell you about Zoha\'s projects, education, internship and skills, or take you to any part of this page. What would you like to know?', ur: 'وعلیکم السلام! میں ضُحٰی کے پراجیکٹس، تعلیم، انٹرن شپ اور مہارتوں کے بارے میں بتا سکتا ہوں، یا آپ کو صفحے کے کسی بھی حصے تک لے جا سکتا ہوں۔ کیا جاننا چاہیں گے؟' },
      next: ['about', 'projects', 'education'] },
    { id: 'howareyou', k: ['how are you:4', 'kaise ho:4', 'kaisi ho:4', 'kya haal:4', 'whats up:3', 'how r u:4'], u: ['کیسے ہو', 'کیا حال'],
      a: { en: 'Running smoothly, thank you! Ready to answer questions about Zoha.', ur: 'بالکل ٹھیک، شکریہ! ضُحٰی کے بارے میں سوالوں کے لیے حاضر ہوں۔' }, next: ['about', 'projects', 'contact'] },
    { id: 'botwho', k: ['who are you:5', 'your name:4', 'are you ai:5', 'are you human:5', 'are you real:5', 'are you a bot:5', 'robot:3', 'chatbot:3', 'zohabot:4', 'tum kon:5', 'aap kon:5', 'ap kon:5', 'chatgpt:3'], u: ['تم کون', 'آپ کون', 'بوٹ'],
      a: { en: 'I\'m ZohaBot, the assistant built into this portfolio. I\'m not a live AI model: I match your question to facts on this site, so I never invent anything about Zoha.', ur: 'میں ZohaBot ہوں، اس پورٹ فولیو میں بنا ہوا اسسٹنٹ۔ میں کوئی لائیو AI ماڈل نہیں: آپ کے سوال کو اس سائٹ کے حقائق سے ملاتا ہوں، اس لیے ضُحٰی کے بارے میں کچھ بھی اپنی طرف سے نہیں گھڑتا۔' },
      next: ['help', 'about', 'site'] },
    { id: 'help', label: { en: 'What can you do?', ur: 'آپ کیا کر سکتے ہیں؟' }, k: ['help:3', 'what can you do:5', 'options:3', 'menu:2', 'madad:3', 'kya kar sakte:5', 'commands:3', 'guide:2'], u: ['مدد', 'کیا کر سکتے'],
      a: { en: 'You can ask me things like "what is her CGPA?", "tell me about ZaraCall", "does she know Python?" or "how do I contact her?". I also follow commands: "show in Urdu", "light mode", "go to projects" or "open the ZaraCall case study".', ur: 'آپ مجھ سے ایسے سوال پوچھ سکتے ہیں: "CGPA کتنا ہے؟"، "ZaraCall کے بارے میں بتائیں"، "کیا انہیں Python آتی ہے؟" یا "رابطہ کیسے کروں؟"۔ میں ہدایات بھی مانتا ہوں: "English mein dikhao"، "light mode"، "projects par jao" یا "ZaraCall case study kholo"۔' },
      next: ['projects', 'education', 'contact'] },
    { id: 'thanks', k: ['thank:3', 'thanks:3', 'thankyou:3', 'shukria:3', 'shukriya:3', 'jazak:3', 'great:1', 'nice:1', 'awesome:1'], u: ['شکریہ', 'جزاک'],
      a: { en: 'You\'re welcome! Ask me anything else whenever you like.', ur: 'خوشی ہوئی! جب چاہیں کچھ اور پوچھ لیں۔' }, next: ['projects', 'contact'] },
    { id: 'bye', k: ['bye:3', 'goodbye:3', 'see you:3', 'allah hafiz:4', 'khuda hafiz:4'], u: ['خدا حافظ', 'اللہ حافظ'],
      a: { en: 'Allah hafiz! If you would like to reach Zoha, her email is ' + EMAIL + '.', ur: 'اللہ حافظ! اگر ضُحٰی سے رابطہ کرنا ہو تو ان کا ای میل ' + EMAIL + ' ہے۔' } },

    { id: 'about', label: { en: 'About Zoha', ur: 'ضُحٰی کا تعارف' }, k: ['who is zoha:5', 'about zoha:4', 'about her:4', 'tell me about her:4', 'introduce:3', 'introduction:3', 'zoha kon:5', 'taaruf:3', 'bio:2', 'herself:2', 'summary:2', 'profile:2'], u: ['ضحی کون', 'ضُحٰی کون', 'تعارف', 'ضحی کے بارے', 'ضُحٰی کے بارے'],
      a: { en: 'Zoha Hameed is an AI engineer from Rawalpindi in the final year of BS Artificial Intelligence at CUST, with a 3.99 CGPA. She builds AI agents, language models and security tools.', ur: 'ضُحٰی حمید راولپنڈی کی AI انجینئر ہیں اور CUST میں بی ایس آرٹیفیشل انٹیلیجنس کے آخری سال میں ہیں، CGPA 3.99 ہے۔ وہ AI ایجنٹس، زبان کے ماڈلز اور سیکیورٹی ٹولز بناتی ہیں۔' },
      more: { en: 'Her best-known work is ZaraCall, a bilingual phone agent she built during a six-week internship at NUST NCRA. Her final-year project is MendAgent, and she has nine projects on this page.', ur: 'ان کا نمایاں کام ZaraCall ہے، ایک دو لسانی فون ایجنٹ جو انہوں نے NUST NCRA کی چھ ہفتے کی انٹرن شپ میں بنایا۔ ان کا فائنل ایئر پراجیکٹ MendAgent ہے، اور اس صفحے پر ان کے نو پراجیکٹس ہیں۔' },
      link: { href: '#about', en: 'Read her introduction', ur: 'تعارف پڑھیں' }, next: ['projects', 'education', 'strengths'] },
    { id: 'location', k: ['where is she from:5', 'where does she live:5', 'location:3', 'city:3', 'rawalpindi:3', 'pakistan:2', 'based:2', 'kahan se:4', 'kahan rehti:5', 'shehar:3', 'country:2'], u: ['کہاں سے', 'کہاں رہتی', 'شہر'],
      a: { en: 'She is based in Rawalpindi, Pakistan, and studies at CUST in Islamabad.', ur: 'وہ راولپنڈی، پاکستان میں رہتی ہیں اور اسلام آباد کی CUST میں پڑھتی ہیں۔' }, next: ['education', 'contact'] },
    { id: 'languages', k: ['languages she speaks:5', 'speak:3', 'spoken:3', 'bilingual:3', 'english:1', 'zaban:3', 'boli:2'], u: ['کون سی زبان', 'زبانیں'],
      a: { en: 'She speaks Urdu natively and English professionally, which is exactly why her voice projects handle both languages in one conversation.', ur: 'اردو ان کی مادری زبان ہے اور انگریزی پیشہ ورانہ سطح پر بولتی ہیں، اسی لیے ان کے وائس پراجیکٹس ایک ہی گفتگو میں دونوں زبانیں سنبھالتے ہیں۔' }, next: ['zaracall', 'skills'] },
    { id: 'personal', k: ['age:3', 'old:2', 'phone:3', 'number:1', 'mobile:3', 'whatsapp:3', 'address:3', 'married:3', 'salary:3', 'religion:3', 'birthday:3', 'family:2', 'umar:3', 'shadi:3', 'ghar:2'], u: ['عمر', 'فون نمبر', 'پتہ', 'شادی', 'تنخواہ'],
      a: { en: 'I only share Zoha\'s professional details. For anything else, the best way is to email her at ' + EMAIL + '.', ur: 'میں صرف ضُحٰی کی پیشہ ورانہ معلومات بتاتا ہوں۔ باقی باتوں کے لیے بہتر ہے کہ انہیں ' + EMAIL + ' پر ای میل کریں۔' }, next: ['contact', 'about'] },
    { id: 'hire', label: { en: 'Is she available?', ur: 'کیا وہ دستیاب ہیں؟' }, k: ['available:6', 'availability:6', 'hire:5', 'hiring:5', 'job:2', 'opportunity:3', 'opening:2', 'vacancy:3', 'recruit:3', 'looking for work:4', 'open to work:4', 'freelance:2', 'naukri:3', 'dastiyab:3'], u: ['دستیاب', 'ملازمت', 'نوکری'],
      a: { en: 'Yes. She is open to AI internships, research work and AI engineering roles, and usually replies to email within two days.', ur: 'جی ہاں۔ وہ AI انٹرن شپ، تحقیقی کام اور AI انجینئرنگ کی ملازمتوں کے لیے دستیاب ہیں اور عموماً دو دن میں ای میل کا جواب دیتی ہیں۔' },
      link: { href: '#contact', en: 'Contact her', ur: 'رابطہ کریں' }, next: ['strengths', 'cv', 'contact'] },
    { id: 'strengths', label: { en: 'Why hire her?', ur: 'انہیں کیوں چنیں؟' }, k: ['why hire:5', 'why should:3', 'strength:3', 'strengths:3', 'best at:3', 'good at:3', 'special:2', 'unique:2', 'stand out:3', 'achievement:3', 'achievements:3', 'khoobi:3', 'accomplish:3'], u: ['خوبی', 'کیوں', 'کامیابی'],
      a: { en: 'Three things stand out. A 3.99 CGPA with four perfect semesters. She took ZaraCall from a one-line brief to a working phone agent in six weeks. And she has nine projects across voice AI, AI agents and security.', ur: 'تین باتیں نمایاں ہیں۔ CGPA 3.99 اور چار مکمل 4.00 سمسٹر۔ ZaraCall کو ایک سطر کی بریفنگ سے چھ ہفتوں میں چلتے ہوئے فون ایجنٹ تک پہنچایا۔ اور وائس AI، AI ایجنٹس اور سیکیورٹی میں نو پراجیکٹس۔' },
      next: ['zaracall', 'honors', 'contact'] },
    { id: 'interests', k: ['interest:3', 'interests:3', 'interested:2', 'passion:3', 'focus:3', 'speciali:3', 'field:2', 'area:2', 'domain:2', 'research:2', 'shauq:3', 'dilchaspi:3'], u: ['دلچسپی', 'شوق', 'شعبہ'],
      a: { en: 'She works across three areas: voice and language AI (ZaraCall, Governance Checker), AI agents (MendAgent) and security (PhishGuard AI and AegisWeb).', ur: 'وہ تین شعبوں میں کام کرتی ہیں: آواز اور زبان کی AI (ZaraCall، Governance Checker)، AI ایجنٹس (MendAgent) اور سیکیورٹی (PhishGuard AI اور AegisWeb)۔' }, next: ['zaracall', 'mendagent', 'security'] },

    { id: 'education', label: { en: 'Education', ur: 'تعلیم' }, k: ['education:4', 'educat:3', 'study:3', 'studies:3', 'studied:3', 'studying:3', 'degree:3', 'qualification:3', 'academic:3', 'academics:3', 'taleem:4', 'parhai:4', 'bs:2'], u: ['تعلیم', 'پڑھائی', 'ڈگری'],
      a: { en: 'She is in the final year of BS Artificial Intelligence at CUST, Islamabad, with a 3.99 CGPA over 106 credit hours. Before that she scored 1000/1100 in SSC and 967/1100 in FSc (ICS, Federal Board).', ur: 'وہ اسلام آباد کی CUST میں بی ایس آرٹیفیشل انٹیلیجنس کے آخری سال میں ہیں، 106 کریڈٹ آورز پر CGPA 3.99 ہے۔ اس سے پہلے میٹرک میں 1000/1100 اور ایف ایس سی (ICS، فیڈرل بورڈ) میں 967/1100 نمبر لیے۔' },
      more: { en: 'Semester by semester: ' + GRADES + '. She earned the Chancellor\'s Honor Roll for each 4.00 semester and the Dean\'s Honor Roll for the others.', ur: 'سمسٹر وار: ' + GRADES + '۔ ہر 4.00 والے سمسٹر پر چانسلرز آنر رول اور باقی پر ڈینز آنر رول ملا۔' },
      link: { href: '#education', en: 'Go to education', ur: 'تعلیم پر جائیں' }, next: ['grades', 'honors', 'school'] },
    { id: 'cgpa', label: { en: 'CGPA', ur: 'CGPA' }, k: ['cgpa:5', 'gpa:4', 'grade:3', 'grades:3', 'marks:2', 'result:2', 'score:2', 'percentage:2', 'topper:3', 'number kitne:4', 'kitna gpa:5'], u: ['جی پی اے', 'نمبر', 'نتیجہ'],
      a: { en: 'Her CGPA is 3.99 out of 4.00 over 106 credit hours, with four semesters at a perfect 4.00.', ur: 'ان کا CGPA 106 کریڈٹ آورز پر 4.00 میں سے 3.99 ہے، اور چار سمسٹر مکمل 4.00 کے ساتھ۔' },
      more: { en: 'Semester by semester: ' + GRADES + '.', ur: 'سمسٹر وار: ' + GRADES + '۔' },
      link: { href: '#education', en: 'See the academic record', ur: 'تعلیمی ریکارڈ دیکھیں' }, next: ['grades', 'honors', 'school'] },
    { id: 'grades', label: { en: 'Each semester', ur: 'ہر سمسٹر' }, k: ['semester:4', 'semesters:4', 'each semester:5', 'semester wise:5', 'transcript:3', 'sgpa:4'], u: ['سمسٹر'],
      a: { en: 'Semester GPAs: ' + GRADES + '. That makes a 3.99 CGPA.', ur: 'سمسٹر GPA: ' + GRADES + '۔ مجموعی CGPA 3.99 بنتا ہے۔' }, link: { href: '#education', en: 'Go to education', ur: 'تعلیم پر جائیں' }, next: ['honors', 'school'] },
    { id: 'honors', label: { en: 'Honors', ur: 'اعزازات' }, k: ['honor:4', 'honour:4', 'honors:4', 'honours:4', 'award:4', 'awards:4', 'chancellor:5', 'dean:4', 'roll:2', 'medal:3', 'prize:3', 'certificate:2', 'certificates:2', 'aizaz:4', 'inaam:3'], u: ['اعزاز', 'انعام', 'آنر رول', 'سرٹیفکیٹ'],
      a: { en: 'She earned the Chancellor\'s Honor Roll four times, once for each 4.00 semester, and the Dean\'s Honor Roll in Fall 2023 and Spring 2026. A certificate is shown in the Education section.', ur: 'انہیں چار بار چانسلرز آنر رول ملا، ہر 4.00 سمسٹر پر ایک بار، اور فال 2023 اور اسپرنگ 2026 میں ڈینز آنر رول۔ ایک سرٹیفکیٹ تعلیم کے حصے میں موجود ہے۔' },
      link: { href: '#education', en: 'See the certificate', ur: 'سرٹیفکیٹ دیکھیں' }, next: ['cgpa', 'internship'] },
    { id: 'school', label: { en: 'School results', ur: 'اسکول کے نتائج' }, k: ['ssc:5', 'fsc:5', 'hssc:5', 'ics:4', 'matric:5', 'matriculation:5', 'intermediate:4', 'school:3', 'college:3', 'federal:3', 'board:3', 'inter:3'], u: ['میٹرک', 'انٹرمیڈیٹ', 'ایف ایس سی', 'اسکول', 'کالج', 'بورڈ'],
      a: { en: 'In SSC (matriculation) she scored 1000 out of 1100, about 91%. In FSc (ICS) from the Federal Board she scored 967 out of 1100, about 88%.', ur: 'میٹرک (SSC) میں انہوں نے 1100 میں سے 1000 نمبر لیے، تقریباً 91 فیصد۔ فیڈرل بورڈ سے ایف ایس سی (ICS) میں 1100 میں سے 967، تقریباً 88 فیصد۔' },
      link: { href: '#education', en: 'See the academic record', ur: 'تعلیمی ریکارڈ دیکھیں' }, next: ['cgpa', 'honors'] },
    { id: 'university', k: ['university:4', 'cust:4', 'capital university:5', 'campus:2', 'which uni:4', 'uni:3', 'jamia:3'], u: ['یونیورسٹی', 'جامعہ'],
      a: { en: 'She studies at Capital University of Science and Technology (CUST) in Islamabad, where she started BS Artificial Intelligence in September 2023.', ur: 'وہ اسلام آباد کی کیپیٹل یونیورسٹی آف سائنس اینڈ ٹیکنالوجی (CUST) میں پڑھتی ہیں، جہاں ستمبر 2023 میں بی ایس آرٹیفیشل انٹیلیجنس شروع کیا۔' }, link: { href: '#education', en: 'Go to education', ur: 'تعلیم پر جائیں' }, next: ['cgpa', 'graduation'] },
    { id: 'graduation', k: ['graduate:4', 'graduation:4', 'graduating:4', 'finish:2', 'complete:2', 'when will she:3', 'final year:2', 'pass out:4', 'kab mukammal:5'], u: ['کب مکمل', 'فارغ'],
      a: { en: 'She is in her final year now. Her final-year project runs until June 2027, so she expects to complete her degree in 2027.', ur: 'وہ اس وقت آخری سال میں ہیں۔ ان کا فائنل ایئر پراجیکٹ جون 2027 تک چلے گا، اس لیے ڈگری 2027 میں مکمل ہونے کی توقع ہے۔' }, next: ['mendagent', 'hire'] },
    { id: 'courses', k: ['course:3', 'courses:3', 'coursework:4', 'subject:3', 'subjects:3', 'classes:2', 'mazameen:4'], u: ['کورس', 'مضامین'],
      a: { en: 'Her coursework includes machine learning, deep learning, natural language processing, speech processing, computer vision, knowledge representation and reasoning, and information security.', ur: 'ان کے کورسز میں مشین لرننگ، ڈیپ لرننگ، نیچرل لینگویج پروسیسنگ، اسپیچ پروسیسنگ، کمپیوٹر وژن، نالج ریپریزنٹیشن اینڈ ریزننگ اور انفارمیشن سیکیورٹی شامل ہیں۔' }, next: ['skills', 'projects'] },

    { id: 'internship', label: { en: 'Internship', ur: 'انٹرن شپ' }, k: ['internship:5', 'intern:4', 'interned:4', 'nust:4', 'ncra:5', 'rddl:4', 'robotics:3', 'work experience:4', 'worked:2', 'training:2'], u: ['انٹرن', 'تجربہ کہاں'],
      a: { en: 'She interned for six weeks (13 July to 24 August 2026) at the Robot Design and Development Lab of NCRA, NUST. She designed and built ZaraCall there and made the lab\'s first successful AI-driven phone call over real telephony.', ur: 'انہوں نے NUST کے NCRA کی روبوٹ ڈیزائن اینڈ ڈیولپمنٹ لیب میں چھ ہفتے (13 جولائی تا 24 اگست 2026) انٹرن شپ کی۔ وہاں ZaraCall ڈیزائن کیا اور بنایا، اور لیب کی پہلی کامیاب AI فون کال اصل ٹیلی فونی پر کی۔' },
      more: { en: 'Her certificate from the project director notes that she built the full conversation pipeline, a custom retrieval engine, an Urdu pronunciation layer, and solved a difficult microphone echo problem.', ur: 'پراجیکٹ ڈائریکٹر کے سرٹیفکیٹ کے مطابق انہوں نے گفتگو کی پوری پائپ لائن، اپنا ریٹریول انجن اور اردو تلفظ کی تہہ بنائی، اور مائیکروفون ایکو کا مشکل مسئلہ حل کیا۔' },
      link: { href: '#journey', en: 'See the internship', ur: 'انٹرن شپ دیکھیں' }, next: ['zaracall', 'volunteer', 'skills'] },
    { id: 'experience', label: { en: 'Experience', ur: 'تجربہ' }, k: ['experience:4', 'journey:4', 'background:3', 'career:3', 'history:2', 'timeline:3', 'tajurba:4', 'safar:3'], u: ['تجربہ', 'سفر'],
      a: { en: 'Her journey so far: a police volunteer programme in July 2025, a six-week AI internship at NUST NCRA in summer 2026, and her final-year project MendAgent since October 2026.', ur: 'اب تک کا سفر: جولائی 2025 میں پولیس رضاکار پروگرام، 2026 کی گرمیوں میں NUST NCRA میں چھ ہفتے کی AI انٹرن شپ، اور اکتوبر 2026 سے فائنل ایئر پراجیکٹ MendAgent۔' },
      link: { href: '#journey', en: 'Go to journey', ur: 'سفر پر جائیں' }, next: ['internship', 'volunteer', 'mendagent'] },
    { id: 'volunteer', label: { en: 'Volunteering', ur: 'رضاکارانہ کام' }, k: ['volunteer:5', 'volunteering:5', 'police:5', 'itp:4', 'community:3', 'social work:4', 'rescue:3', 'safe city:4', 'razakar:4'], u: ['رضاکار', 'پولیس'],
      a: { en: 'In July 2025 she joined a six-day police volunteer programme arranged with CUST, visiting the traffic police headquarters, the Rescue 15 emergency centre, the Safe City camera network and local police stations in Islamabad.', ur: 'جولائی 2025 میں انہوں نے CUST کے تعاون سے چھ روزہ پولیس رضاکار پروگرام میں حصہ لیا، جس میں اسلام آباد کے ٹریفک پولیس ہیڈکوارٹرز، ریسکیو 15 ایمرجنسی سینٹر، سیف سٹی کیمرہ نیٹ ورک اور مقامی تھانوں کا دورہ شامل تھا۔' },
      link: { href: '#journey', en: 'See the photos', ur: 'تصاویر دیکھیں' }, next: ['internship', 'about'] },

    { id: 'projects', label: { en: 'Projects', ur: 'پراجیکٹس' }, k: ['project:4', 'projects:4', 'work:1', 'built:2', 'made:1', 'portfolio:2', 'how many projects:5', 'kaam:2', 'banaya:2', 'kitne project:5'], u: ['پراجیکٹ', 'کیا بنایا', 'کام'],
      a: { en: 'There are nine projects here. Featured: ZaraCall, MendAgent and the Governance Consistency Checker. Also: Mood Mirror, Review Sentiment Analysis, PhishGuard AI, AegisWeb, Graph Algorithm Hub and Shahi Dhaba. Ask me about any of them by name.', ur: 'یہاں نو پراجیکٹس ہیں۔ نمایاں: ZaraCall، MendAgent اور گورننس کنسسٹنسی چیکر۔ باقی: Mood Mirror، Review Sentiment Analysis، PhishGuard AI، AegisWeb، Graph Algorithm Hub اور Shahi Dhaba۔ کسی کا بھی نام لے کر پوچھیں۔' },
      link: { href: '#projects', en: 'Go to projects', ur: 'پراجیکٹس پر جائیں' }, next: ['zaracall', 'mendagent', 'governance'] },
    { id: 'best', k: ['best project:5', 'favourite:3', 'favorite:3', 'strongest:3', 'main project:5', 'top project:5', 'most impressive:5', 'proud:3', 'sab se acha:5'], u: ['بہترین', 'سب سے اچھا'],
      a: { en: 'ZaraCall is the strongest one: a real phone agent in Urdu and English, built in six weeks, with a certificate from NCRA confirming the first successful AI-driven call at the lab.', ur: 'سب سے مضبوط پراجیکٹ ZaraCall ہے: اردو اور انگریزی میں اصل فون ایجنٹ، چھ ہفتوں میں بنایا، اور NCRA کا سرٹیفکیٹ لیب میں پہلی کامیاب AI کال کی تصدیق کرتا ہے۔' },
      act: 'case:zaracall', next: ['zaracall', 'mendagent', 'governance'] },
    { id: 'zaracall', project: true, label: { en: 'ZaraCall', ur: 'ZaraCall' }, k: ['zaracall:6', 'zara:5', 'call center:4', 'call centre:4', 'voice agent:4', 'phone agent:4', 'voice:2', 'telephony:3', 'calling:2'], u: ['زارا', 'کال سینٹر', 'وائس'],
      a: { en: 'ZaraCall is a voice agent that holds a real phone conversation in Urdu and English, answers only from the client\'s documents, and admits when it does not know. Zoha built it in six weeks at NUST NCRA.', ur: 'ZaraCall ایک وائس ایجنٹ ہے جو فون پر اردو اور انگریزی میں حقیقی گفتگو کرتا ہے، صرف کلائنٹ کی دستاویزات سے جواب دیتا ہے، اور معلوم نہ ہو تو مان لیتا ہے۔ ضُحٰی نے اسے NUST NCRA میں چھ ہفتوں میں بنایا۔' },
      more: { en: 'Under the hood: calls over SIP with Telnyx, Whisper for speech recognition, a search engine she wrote herself with a confidence gate, a language model for replies, ElevenLabs for the voice, and an Urdu pronunciation layer for numbers, dates and mixed-language words.', ur: 'اندرونی ساخت: Telnyx کے ذریعے SIP کالز، آواز کی شناخت کے لیے Whisper، اعتماد کی جانچ والا خود لکھا ہوا سرچ انجن، جوابات کے لیے لینگویج ماڈل، آواز کے لیے ElevenLabs، اور اعداد، تاریخوں اور ملی جلی زبان کے الفاظ کے لیے اردو تلفظ کی تہہ۔' },
      report: 'reports/ZaraCall-Internship-Report.pdf', act: 'case:zaracall', next: ['internship', 'mendagent', 'skills'] },
    { id: 'mendagent', project: true, label: { en: 'MendAgent', ur: 'MendAgent' }, k: ['mendagent:6', 'mend:5', 'fyp:5', 'final year project:6', 'final-year:4', 'agent:2', 'agents:2', 'agentic:3', 'scanner:2', 'self healing:4'], u: ['فائنل ایئر', 'ایجنٹ'],
      a: { en: 'MendAgent is her final-year project: a memory-augmented agentic scanner that finds problems on a website, plans a safe fix, and remembers past incidents. She is building it with two teammates.', ur: 'MendAgent ان کا فائنل ایئر پراجیکٹ ہے: میموری سے لیس ایجنٹک اسکینر جو ویب سائٹ کے مسائل ڈھونڈتا ہے، محفوظ حل کا منصوبہ بناتا ہے، اور پچھلے واقعات یاد رکھتا ہے۔ وہ اسے دو ساتھیوں کے ساتھ بنا رہی ہیں۔' },
      more: { en: 'Its agents detect and diagnose a fault, build a recovery plan from registered tools, check the plan with a safety validator, and hand over to a person when a fix would be unsafe. The first phase ends in January 2027 and the full system is due in June 2027.', ur: 'اس کے ایجنٹس خرابی پکڑتے اور تشخیص کرتے ہیں، رجسٹرڈ ٹولز سے بحالی کا منصوبہ بناتے ہیں، سیفٹی ویلیڈیٹر سے جانچتے ہیں، اور غیر محفوظ حل کی صورت میں معاملہ انسان کے سپرد کرتے ہیں۔ پہلا مرحلہ جنوری 2027 میں ختم ہوگا اور مکمل نظام جون 2027 میں متوقع ہے۔' },
      act: 'case:mendagent', next: ['zaracall', 'governance', 'graduation'] },
    { id: 'governance', project: true, label: { en: 'Governance Checker', ur: 'گورننس چیکر' }, k: ['governance:6', 'consistency:5', 'checker:4', 'krr:5', 'knowledge representation:6', 'reasoning:3', 'policy:3', 'policies:3', 'contradiction:4', 'neuro:3', 'symbolic:4', 'regulations:3'], u: ['گورننس', 'پالیسی', 'ضوابط'],
      a: { en: 'The Governance Consistency Checker reads university policy documents and flags clauses that contradict or override each other. It got 18 of 20 gold-standard cases right (weighted F1 89.2%). Built by a team of three.', ur: 'گورننس کنسسٹنسی چیکر یونیورسٹی کی پالیسی دستاویزات پڑھ کر وہ شقیں نشان زد کرتا ہے جو ایک دوسرے سے متصادم ہوں۔ 20 میں سے 18 معیاری کیس درست رہے (وزنی F1 89.2 فیصد)۔ تین افراد کی ٹیم نے بنایا۔' },
      more: { en: 'A 16-stage text pipeline turns each clause into structured logic. Then Sentence-BERT similarity, a symbolic rule engine and BART-MNLI work together, inside a Flask web app with a knowledge graph.', ur: '16 مراحل کی ٹیکسٹ پائپ لائن ہر شق کو منظم منطق میں بدلتی ہے۔ پھر Sentence-BERT مماثلت، علامتی قواعد کا انجن اور BART-MNLI مل کر کام کرتے ہیں، نالج گراف والی Flask ویب ایپ کے اندر۔' },
      report: 'reports/Governance-Consistency-Checker-Report.pdf', act: 'case:governance', next: ['zaracall', 'sentiment', 'skills'] },
    { id: 'phishguard', project: true, label: { en: 'PhishGuard AI', ur: 'PhishGuard AI' }, k: ['phishguard:6', 'phish:5', 'phishing:5', 'chrome:3', 'extension:3', 'fishing:3', 'deep learning project:5'], u: ['فشنگ'],
      a: { en: 'PhishGuard AI is a Chrome extension with a FastAPI backend that scores a web page for phishing from its text, its address and its HTML structure. Version 2 grew the test suite from 23 to 78 passing tests, and ten well-known safe sites produced no false alarms.', ur: 'PhishGuard AI ایک کروم ایکسٹینشن ہے جس کا FastAPI بیک اینڈ صفحے کے متن، ایڈریس اور HTML ساخت سے فشنگ کا اسکور دیتا ہے۔ ورژن 2 میں ٹیسٹ 23 سے بڑھ کر 78 ہوئے، سب کامیاب، اور دس معروف محفوظ سائٹس پر کوئی غلط الارم نہیں آیا۔' },
      report: 'reports/PhishGuard-AI-Report.pdf', link: { href: '#projects', en: 'See it in projects', ur: 'پراجیکٹس میں دیکھیں' }, next: ['aegisweb', 'security', 'projects'] },
    { id: 'aegisweb', project: true, label: { en: 'AegisWeb', ur: 'AegisWeb' }, k: ['aegisweb:6', 'aegis:5', 'vulnerability:4', 'vulnerabilities:4', 'owasp:5', 'zap:4', 'pentest:3', 'infosec:4', 'information security:5', 'ethical hacking:4'], u: ['کمزوری'],
      a: { en: 'AegisWeb is a web vulnerability scanner built on OWASP ZAP with a Flask backend, plus an AI helper that explains each finding in plain words. Built by a team of two for Information Security.', ur: 'AegisWeb ویب کمزوریوں کا اسکینر ہے جو OWASP ZAP اور Flask بیک اینڈ پر بنا ہے، ساتھ AI مددگار ہر نتیجہ آسان الفاظ میں سمجھاتا ہے۔ دو افراد کی ٹیم نے انفارمیشن سیکیورٹی کے لیے بنایا۔' },
      report: 'reports/AegisWeb-Report.pdf', link: { href: '#projects', en: 'See it in projects', ur: 'پراجیکٹس میں دیکھیں' }, next: ['phishguard', 'security', 'projects'] },
    { id: 'security', label: { en: 'Security work', ur: 'سیکیورٹی کا کام' }, k: ['security:4', 'cybersecurity:5', 'cyber:4', 'hacking:3', 'secure:2', 'malware:3'], u: ['سیکیورٹی', 'سائبر'],
      a: { en: 'She has two security projects: PhishGuard AI, a Chrome extension that detects phishing pages, and AegisWeb, a vulnerability scanner built on OWASP ZAP.', ur: 'ان کے دو سیکیورٹی پراجیکٹس ہیں: PhishGuard AI، فشنگ صفحات پکڑنے والی کروم ایکسٹینشن، اور AegisWeb، OWASP ZAP پر بنا کمزوریوں کا اسکینر۔' },
      link: { href: '#projects', en: 'Go to projects', ur: 'پراجیکٹس پر جائیں' }, next: ['phishguard', 'aegisweb'] },
    { id: 'moodmirror', project: true, label: { en: 'Mood Mirror', ur: 'Mood Mirror' }, k: ['mood mirror:6', 'mood:5', 'mirror:4', 'emotion:5', 'emotions:5', 'feelings:3', 'spotify:3', 'jazbaat:4'], u: ['جذبات', 'موڈ'],
      a: { en: 'Mood Mirror detects emotion from text, voice, a photo or the camera, then suggests music and images to match. In a team of two, Zoha built the emotion detection for every input type and the main interface.', ur: 'Mood Mirror متن، آواز، تصویر یا کیمرے سے جذبات پہچانتا ہے اور اسی کے مطابق موسیقی اور تصاویر تجویز کرتا ہے۔ دو افراد کی ٹیم میں ضُحٰی نے ہر قسم کے اِن پُٹ کے لیے جذبات کی شناخت اور مرکزی انٹرفیس بنایا۔' },
      report: 'reports/Mood-Mirror-Report.pdf', link: { href: '#projects', en: 'See it in projects', ur: 'پراجیکٹس میں دیکھیں' }, next: ['sentiment', 'projects'] },
    { id: 'sentiment', project: true, label: { en: 'Sentiment Analysis', ur: 'سینٹیمنٹ اینالیسز' }, k: ['sentiment:6', 'review:3', 'reviews:3', 'amazon:4', 'distilbert:4', 'opinion:3'], u: ['ریویو', 'سینٹیمنٹ'],
      a: { en: 'Review Sentiment Analysis fine-tunes DistilBERT to label Amazon food reviews as positive, negative or neutral, with a small web app to try it. Built by a team of three.', ur: 'Review Sentiment Analysis میں DistilBERT کو فائن ٹیون کیا گیا تاکہ ایمیزون کے فوڈ ریویوز کو مثبت، منفی یا غیر جانب دار قرار دے، ساتھ آزمانے کے لیے چھوٹی ویب ایپ۔ تین افراد کی ٹیم نے بنایا۔' },
      report: 'reports/Review-Sentiment-Analysis-Report.pdf', link: { href: '#projects', en: 'See it in projects', ur: 'پراجیکٹس میں دیکھیں' }, next: ['moodmirror', 'governance'] },
    { id: 'graphhub', project: true, label: { en: 'Graph Algorithm Hub', ur: 'Graph Algorithm Hub' }, k: ['graph:5', 'algorithm:4', 'algorithms:4', 'bfs:4', 'dfs:4', 'dijkstra:5', 'data structure:5', 'data structures:5', 'dsa:4', 'pathfinding:4'], u: ['گراف', 'الگورتھم'],
      a: { en: 'Graph Algorithm Hub is an interactive tool for learning BFS, DFS, Dijkstra, UCS, A* and Best-First search, with notes, step-by-step traversals and quizzes. It is her solo Data Structures project.', ur: 'Graph Algorithm Hub، BFS، DFS، Dijkstra، UCS، A* اور Best-First سرچ سیکھنے کا انٹرایکٹو ٹول ہے، جس میں نوٹس، قدم بہ قدم ٹریورسل اور کوئزز ہیں۔ یہ ان کا ڈیٹا اسٹرکچرز کا انفرادی پراجیکٹ ہے۔' },
      report: 'reports/Graph-Algorithm-Hub-Report.pdf', link: { href: '#projects', en: 'See it in projects', ur: 'پراجیکٹس میں دیکھیں' }, next: ['shahidhaba', 'projects'] },
    { id: 'shahidhaba', project: true, label: { en: 'Shahi Dhaba', ur: 'Shahi Dhaba' }, k: ['shahi:5', 'dhaba:5', 'restaurant:5', 'database project:5', 'food ordering:5', 'ordering:3', 'mysql:3', 'php:3'], u: ['ڈھابہ', 'ریسٹورنٹ'],
      a: { en: 'Shahi Dhaba is a restaurant ordering system with a menu, cart and checkout, built with PHP and MySQL by a team of three for Database Systems.', ur: 'Shahi Dhaba ریسٹورنٹ آرڈرنگ سسٹم ہے جس میں مینو، کارٹ اور چیک آؤٹ ہے۔ تین افراد کی ٹیم نے ڈیٹا بیس سسٹمز کے لیے PHP اور MySQL سے بنایا۔' },
      report: 'reports/Shahi-Dhaba-Report.pdf', link: { href: '#projects', en: 'See it in projects', ur: 'پراجیکٹس میں دیکھیں' }, next: ['graphhub', 'projects'] },
    { id: 'reports', label: { en: 'Project reports', ur: 'پراجیکٹ رپورٹس' }, k: ['report:4', 'reports:4', 'documentation:3', 'document:2', 'pdf:3', 'paper:2', 'thesis:3', 'full report:6'], u: ['رپورٹ'],
      a: { en: 'Eight projects have a full report as a PDF. Open any project card and choose "Full report (PDF)", or name a project and I will give you its report link.', ur: 'آٹھ پراجیکٹس کی مکمل رپورٹ PDF میں موجود ہے۔ کوئی بھی پراجیکٹ کارڈ کھول کر "مکمل رپورٹ (PDF)" چنیں، یا پراجیکٹ کا نام بتائیں، میں اس کی رپورٹ کا لنک دے دوں گا۔' },
      link: { href: '#projects', en: 'Go to projects', ur: 'پراجیکٹس پر جائیں' }, next: ['zaracall', 'governance', 'phishguard'] },

    { id: 'skills', label: { en: 'Skills', ur: 'مہارتیں' }, k: ['skill:4', 'skills:4', 'tool:3', 'tools:3', 'tech:3', 'technology:3', 'technologies:3', 'stack:3', 'framework:3', 'frameworks:3', 'programming:3', 'coding:3', 'expertise:3', 'maharat:4', 'hunar:3'], u: ['مہارت', 'ہنر', 'ٹول'],
      a: { en: 'Her main tools: Python, HuggingFace models (Sentence-BERT, BART-MNLI, DistilBERT), Whisper for speech, OpenCV and CNNs for vision, and Flask or FastAPI for the web side. Ask "does she know …?" about any tool.', ur: 'ان کے اہم ٹولز: Python، HuggingFace کے ماڈل (Sentence-BERT، BART-MNLI، DistilBERT)، آواز کے لیے Whisper، وژن کے لیے OpenCV اور CNNs، اور ویب کے لیے Flask یا FastAPI۔ کسی بھی ٹول کے بارے میں پوچھیں: "کیا انہیں … آتا ہے؟"' },
      link: { href: '#skills', en: 'Go to skills', ur: 'مہارتوں پر جائیں' }, next: ['projects', 'courses'] },

    { id: 'contact', label: { en: 'Contact', ur: 'رابطہ' }, k: ['contact:4', 'reach:3', 'message:3', 'talk:2', 'connect:3', 'get in touch:5', 'rabta:4', 'baat:2', 'how can i:2'], u: ['رابطہ', 'پیغام', 'بات کرنی'],
      a: { en: 'Email is the fastest way: ' + EMAIL + '. You can also use the form on this page or message her on LinkedIn. She usually replies within two days.', ur: 'سب سے تیز طریقہ ای میل ہے: ' + EMAIL + '۔ آپ اسی صفحے کا فارم استعمال کر سکتے ہیں یا لنکڈ اِن پر پیغام بھیج سکتے ہیں۔ وہ عموماً دو دن میں جواب دیتی ہیں۔' },
      link: { href: '#contact', en: 'Go to the contact form', ur: 'رابطہ فارم پر جائیں' }, next: ['linkedin', 'cv', 'hire'] },
    { id: 'email', k: ['email:5', 'mail:4', 'gmail:4', 'e-mail:5'], u: ['ای میل', 'میل'],
      a: { en: 'Her email is ' + EMAIL + '.', ur: 'ان کا ای میل ' + EMAIL + ' ہے۔' }, link: { href: 'mailto:' + EMAIL, en: 'Write an email', ur: 'ای میل لکھیں' }, next: ['contact', 'linkedin'] },
    { id: 'linkedin', label: { en: 'LinkedIn', ur: 'لنکڈ اِن' }, k: ['linkedin:5', 'linked in:5', 'social:2'], u: ['لنکڈ'],
      a: { en: 'Here is her LinkedIn profile.', ur: 'یہ رہا ان کا لنکڈ اِن پروفائل۔' }, link: { href: 'https://linkedin.com/in/zoha-hameed-19b16b253', en: 'Open LinkedIn', ur: 'لنکڈ اِن کھولیں', external: true }, next: ['github', 'contact'] },
    { id: 'github', label: { en: 'GitHub', ur: 'گِٹ ہب' }, k: ['github:5', 'git hub:5', 'code:3', 'source:3', 'repo:4', 'repository:4', 'repositories:4'], u: ['گٹ ہب', 'کوڈ'],
      a: { en: 'Her code lives on GitHub under zohacust-debug.', ur: 'ان کا کوڈ گِٹ ہب پر zohacust-debug کے نام سے ہے۔' }, link: { href: 'https://github.com/zohacust-debug', en: 'Open GitHub', ur: 'گِٹ ہب کھولیں', external: true }, next: ['projects', 'linkedin'] },
    { id: 'cv', label: { en: 'Download CV', ur: 'سی وی' }, k: ['cv:5', 'resume:5', 'résumé:5', 'curriculum:4', 'download:2'], u: ['سی وی', 'ریزیومے'],
      a: { en: 'You can download her CV as a PDF here.', ur: 'آپ ان کی سی وی PDF میں یہاں سے ڈاؤن لوڈ کر سکتے ہیں۔' }, link: { href: 'files/Zoha-Hameed-CV.pdf', en: 'Download CV', ur: 'سی وی ڈاؤن لوڈ کریں', download: true }, next: ['contact', 'hire'] },

    { id: 'site', label: { en: 'About this site', ur: 'اس سائٹ کے بارے میں' }, k: ['website:4', 'site:3', 'this page:4', 'hci:5', 'design:2', 'how was this made:5', 'built with:3', 'who made you:5', 'who made this:5', 'who created:4', 'theme:2', 'usability:4'], u: ['ویب سائٹ', 'سائٹ', 'کس نے بنایا'],
      a: { en: 'This is Zoha\'s portfolio, made with plain HTML, CSS and JavaScript and hosted on GitHub Pages. It was designed around HCI principles: clear feedback, visible status, consistency, error prevention and help, with a light and a dark theme.', ur: 'یہ ضُحٰی کا پورٹ فولیو ہے، سادہ HTML، CSS اور JavaScript سے بنا اور گِٹ ہب پیجز پر ہوسٹ ہے۔ اسے HCI اصولوں پر ڈیزائن کیا گیا: واضح فیڈ بیک، نظر آنے والی حالت، یکسانیت، غلطی سے بچاؤ اور مدد، اردو اور انگریزی میں دو تھیمز کے ساتھ۔' }, next: ['help', 'about'] },

    URDU && { id: 'cmdUrdu', k: ['urdu:5', 'in urdu:6', 'urdu mein:6', 'urdu me:6', 'translate:3'], u: ['اردو میں', 'اردو کر'],
      a: { en: 'Done. The page is now in Urdu.', ur: 'ہو گیا۔ صفحہ اب اردو میں ہے۔' }, act: 'lang:ur' },
    URDU && { id: 'cmdEnglish', k: ['in english:6', 'english mein:6', 'english me:6', 'english version:6', 'switch to english:7', 'angrezi:5'], u: ['انگریزی میں', 'انگلش میں'],
      a: { en: 'Done. The page is now in English.', ur: 'ہو گیا۔ صفحہ اب انگریزی میں ہے۔' }, act: 'lang:en' },
    { id: 'cmdLight', k: ['light mode:7', 'light theme:7', 'white mode:6', 'bright:3', 'day mode:6', 'light:3'], u: ['لائٹ', 'روشن'],
      a: { en: 'Switched to the light theme.', ur: 'لائٹ تھیم لگا دی گئی۔' }, act: 'theme:light' },
    { id: 'cmdPlum', k: ['dark mode:7', 'dark theme:7', 'plum mode:7', 'plum theme:7', 'night mode:6', 'dark:3', 'plum:3', 'purple:3'], u: ['ڈارک', 'جامنی', 'گہر'],
      a: { en: 'Switched to the plum theme.', ur: 'جامنی تھیم لگا دی گئی۔' }, act: 'theme:plum' }
  ];

  // Tools she lists, and where each one was used. Lets the bot answer "does she know X?".
  var SKILLS = [
    { n: 'Python', k: ['python'], used: 'ZaraCall, MendAgent, the Governance Checker and most of her projects', usedUr: 'ZaraCall، MendAgent، گورننس چیکر اور ان کے بیشتر پراجیکٹس' },
    { n: 'Flask', k: ['flask'], used: 'the Governance Consistency Checker and AegisWeb', usedUr: 'گورننس کنسسٹنسی چیکر اور AegisWeb' },
    { n: 'FastAPI', k: ['fastapi', 'fast api'], used: 'PhishGuard AI', usedUr: 'PhishGuard AI' },
    { n: 'Whisper', k: ['whisper', 'speech to text', 'speech recognition', 'stt', 'asr'], used: 'ZaraCall', usedUr: 'ZaraCall' },
    { n: 'Sentence-BERT', k: ['sentence-bert', 'sentence bert', 'sbert', 'embeddings', 'bert'], used: 'the Governance Consistency Checker', usedUr: 'گورننس کنسسٹنسی چیکر' },
    { n: 'BART-MNLI', k: ['bart', 'mnli', 'nli'], used: 'the Governance Consistency Checker', usedUr: 'گورننس کنسسٹنسی چیکر' },
    { n: 'DistilBERT', k: ['distilbert', 'fine-tuning', 'fine tuning', 'finetuning'], used: 'Review Sentiment Analysis', usedUr: 'Review Sentiment Analysis' },
    { n: 'HuggingFace', k: ['huggingface', 'hugging face', 'transformers', 'transformer'], used: 'the Governance Checker, Sentiment Analysis and Mood Mirror', usedUr: 'گورننس چیکر، Sentiment Analysis اور Mood Mirror' },
    { n: 'spaCy', k: ['spacy', 'nlp', 'natural language'], used: 'the Governance Consistency Checker', usedUr: 'گورننس کنسسٹنسی چیکر' },
    { n: 'OpenCV', k: ['opencv', 'open cv', 'computer vision', 'cnn', 'cnns', 'image'], used: 'Mood Mirror', usedUr: 'Mood Mirror' },
    { n: 'Docker', k: ['docker', 'container'], used: 'MendAgent', usedUr: 'MendAgent' },
    { n: 'OWASP ZAP', k: ['owasp', 'zap'], used: 'AegisWeb', usedUr: 'AegisWeb' },
    { n: 'PHP', k: ['php'], used: 'Shahi Dhaba', usedUr: 'Shahi Dhaba' },
    { n: 'SQL and MySQL', k: ['sql', 'mysql', 'database'], used: 'Shahi Dhaba', usedUr: 'Shahi Dhaba' },
    { n: 'JavaScript', k: ['javascript', 'js', 'html', 'css', 'frontend', 'front-end', 'web development'], used: 'this website and the PhishGuard AI extension', usedUr: 'یہ ویب سائٹ اور PhishGuard AI ایکسٹینشن' },
    { n: 'C++', k: ['c++', 'cpp'], used: 'her programming coursework', usedUr: 'پروگرامنگ کے کورسز' },
    { n: 'Retrieval (RAG)', k: ['rag', 'retrieval', 'search engine', 'llm', 'language model', 'prompt'], used: 'ZaraCall, where she wrote the document search engine herself', usedUr: 'ZaraCall، جہاں دستاویزات کا سرچ انجن انہوں نے خود لکھا' },
    { n: 'Figma', k: ['figma', 'ui design', 'ux'], used: 'her HCI course designs', usedUr: 'HCI کورس کے ڈیزائن' },
    { n: 'Git', k: ['git', 'version control'], used: 'all of her projects', usedUr: 'ان کے تمام پراجیکٹس' },
    { n: 'Scikit-learn', k: ['scikit', 'sklearn', 'machine learning', 'ml'], used: 'her machine learning coursework', usedUr: 'مشین لرننگ کے کورسز' }
  ];

  var SECTIONS = [
    { id: 'top', k: ['home', 'top', 'start', 'beginning', 'shuru'], u: ['ہوم', 'شروع'], n: { en: 'the top', ur: 'شروع' } },
    { id: 'about', k: ['about'], u: ['تعارف'], n: { en: 'the introduction', ur: 'تعارف' } },
    { id: 'education', k: ['education', 'taleem'], u: ['تعلیم'], n: { en: 'Education', ur: 'تعلیم' } },
    { id: 'projects', k: ['projects', 'project'], u: ['پراجیکٹ'], n: { en: 'Projects', ur: 'پراجیکٹس' } },
    { id: 'skills', k: ['skills', 'skill', 'maharat'], u: ['مہارت'], n: { en: 'Skills', ur: 'مہارتیں' } },
    { id: 'journey', k: ['journey', 'experience', 'safar'], u: ['سفر', 'تجربہ'], n: { en: 'Journey', ur: 'سفر' } },
    { id: 'contact', k: ['contact', 'form', 'rabta'], u: ['رابطہ', 'فارم'], n: { en: 'Contact', ur: 'رابطہ' } }
  ];
  var GO_WORDS = ['go', 'goto', 'open', 'show', 'take', 'scroll', 'jump', 'navigate', 'dikhao', 'dikha', 'kholo', 'khol', 'jao', 'chalo', 'le'];
  var GO_URDU = ['دکھا', 'کھول', 'جاؤ', 'چلو', 'لے چل'];
  var MORE_WORDS = ['more', 'detail', 'details', 'elaborate', 'explain', 'further', 'aur', 'mazeed', 'tafseel', 'continue'];
  var MORE_URDU = ['مزید', 'تفصیل', 'اور بتا'];
  var ROMAN_URDU = ['kya', 'hai', 'hain', 'kahan', 'kaise', 'kaisa', 'kitna', 'kitne', 'kitni', 'batao', 'bataiye', 'bataen', 'uska', 'uski', 'unka', 'unki', 'mujhe', 'kaun', 'kon', 'kab', 'kyun', 'nahi', 'karti', 'hy', 'mein', 'dikhao', 'kholo', 'jao', 'aata', 'aati', 'janti'];

  var DEFAULT_CHIPS = ['projects', 'education', 'internship', 'skills', 'cv', 'contact'];
  var TXT = {
    greet: { en: 'Assalam o alaikum! I\'m ZohaBot. Ask me anything about Zoha: her projects, grades, internship, skills or how to reach her.', ur: 'السلام علیکم! میں ZohaBot ہوں۔ ضُحٰی کے بارے میں کچھ بھی پوچھیں: پراجیکٹس، نمبر، انٹرن شپ، مہارتیں یا رابطہ۔ آپ اردو، انگریزی یا رومن اردو میں لکھ سکتے ہیں۔' },
    fallback: { en: 'I don\'t have an answer for that on this site. Did you mean one of these? You can also email Zoha at ' + EMAIL + '.', ur: 'اس سوال کا جواب اس سائٹ پر میرے پاس نہیں۔ کیا آپ کا مطلب ان میں سے کچھ تھا؟ آپ ضُحٰی کو ' + EMAIL + ' پر ای میل بھی کر سکتے ہیں۔' },
    noMore: { en: 'That is everything I have on that. Is there something else you would like to know?', ur: 'اس بارے میں میرے پاس بس اتنا ہی ہے۔ کچھ اور جاننا چاہیں گے؟' },
    going: { en: 'Taking you to {x}.', ur: 'آپ کو {x} پر لے جا رہا ہوں۔' },
    reportLink: { en: 'Full report (PDF)', ur: 'مکمل رپورٹ (PDF)' },
    caseLink: { en: 'Open the case study', ur: 'کیس اسٹڈی کھولیں' },
    noReport: { en: 'That project does not have a report on this site yet.', ur: 'اس پراجیکٹ کی رپورٹ ابھی اس سائٹ پر نہیں ہے۔' },
    hereReport: { en: 'Here is the full report for {x}.', ur: 'یہ رہی {x} کی مکمل رپورٹ۔' },
    skillYes: { en: 'Yes. {n} is one of her tools, used in {u}.', ur: 'جی ہاں۔ {n} ان کے ٹولز میں شامل ہے۔ کہاں استعمال کیا: {u}۔' },
    skillNo: { en: 'That is not listed on this portfolio, so I can\'t confirm it. Her main tools are Python, HuggingFace models, Whisper, OpenCV, Flask and FastAPI.', ur: 'یہ اس پورٹ فولیو میں درج نہیں، اس لیے میں تصدیق نہیں کر سکتا۔ ان کے اہم ٹولز Python، HuggingFace کے ماڈل، Whisper، OpenCV، Flask اور FastAPI ہیں۔' },
    restart: { en: 'Start again', ur: 'دوبارہ شروع کریں' }
  };

  KB = KB.filter(Boolean);
  function kbGet(id) { for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i]; return null; }

  // --- Understanding the question ---
  function normalise(s) {
    return s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9+\-؀-ۿ\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  // Returns [strength, index of the matching word] so each word supports an entry only once.
  function wordScore(tokens, key) {
    var best = [0, -1];
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i], sc = 0;
      if (tk === key) sc = 1;
      else if (key.length >= 4 && tk.length >= 4 && (tk.indexOf(key) === 0 || (tk.length >= 5 && key.indexOf(tk) === 0))) sc = 0.85;
      else if (key.length >= 5 && tk.length >= 5 && editDistance(tk, key) <= 1) sc = 0.7;
      if (sc > best[0]) best = [sc, i];
    }
    return best;
  }
  function scoreEntry(entry, text, tokens, raw) {
    var total = 0, perWord = {};
    entry.k.forEach(function (item) {
      var parts = item.split(':'), key = parts[0], w = parts[1] ? parseFloat(parts[1]) : 2;
      if (key.indexOf(' ') !== -1) { if ((' ' + text + ' ').indexOf(' ' + key + ' ') !== -1) total += w; }
      else {
        var m = wordScore(tokens, key);
        if (m[0] > 0) perWord[m[1]] = Math.max(perWord[m[1]] || 0, w * m[0]);
      }
    });
    Object.keys(perWord).forEach(function (i) { total += perWord[i]; });
    (entry.u || []).forEach(function (frag) { if (raw.indexOf(frag) !== -1) total += 3; });
    return total;
  }
  function has(tokens, list) { return tokens.some(function (tk) { return list.indexOf(tk) !== -1; }); }
  function hasFrag(raw, list) { return list.some(function (f) { return raw.indexOf(f) !== -1; }); }
  function replyLang(raw, tokens) {
    if (/[؀-ۿ]/.test(raw)) return 'ur';
    var hits = tokens.filter(function (tk) { return ROMAN_URDU.indexOf(tk) !== -1; }).length;
    if (hits >= 1) return 'ur';
    return /[a-z]/.test(raw.toLowerCase()) ? 'en' : lang;
  }
  function findSkill(text, tokens) {
    for (var i = 0; i < SKILLS.length; i++) {
      for (var k = 0; k < SKILLS[i].k.length; k++) {
        var key = SKILLS[i].k[k];
        if (key.indexOf(' ') !== -1 || /[+\-]/.test(key)) { if (text.indexOf(key) !== -1) return SKILLS[i]; }
        else if (tokens.indexOf(key) !== -1) return SKILLS[i];
      }
    }
    return null;
  }

  // --- Building a reply ---
  // Returns { text, links: [...], chips: [...ids], act }
  function think(raw) {
    var text = normalise(raw), tokens = text.split(' ').filter(Boolean);
    var L = URDU ? replyLang(raw, tokens) : 'en';
    function tr(pair) { return pair[L] || pair.en; }

    var scored = KB.map(function (e) { return { e: e, s: scoreEntry(e, text, tokens, raw) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s; });
    var best = scored[0], second = scored[1];

    var wantsGo = has(tokens, GO_WORDS) || hasFrag(raw, GO_URDU);
    var wantsMore = has(tokens, MORE_WORDS) || hasFrag(raw, MORE_URDU);
    var wantsReport = has(tokens, ['report', 'reports', 'pdf']) || raw.indexOf('رپورٹ') !== -1;
    var wantsCase = text.indexOf('case study') !== -1 || text.indexOf('case') !== -1 || raw.indexOf('کیس') !== -1;
    var namedProject = scored.filter(function (x) { return x.e.project && x.s >= 3; })[0];
    var topicProject = namedProject ? namedProject.e : (lastTopic && lastTopic.project ? lastTopic : null);

    // 1. "open the ZaraCall case study" or "its report"
    if (topicProject && (wantsCase || wantsReport)) {
      lastTopic = topicProject;
      var name = tr(topicProject.label);
      if (wantsCase && topicProject.act && topicProject.act.indexOf('case:') === 0) {
        return { L: L, text: tr(topicProject.a), act: topicProject.act, links: [], chips: topicProject.next };
      }
      if (topicProject.report) return { L: L, text: tr(TXT.hereReport).replace('{x}', name), links: [{ href: topicProject.report, label: tr(TXT.reportLink), external: true }], chips: topicProject.next };
      return { L: L, text: tr(TXT.noReport), links: [], chips: topicProject.next };
    }

    // 2. "go to projects"
    if (wantsGo && !(best && best.e.act && best.e.act.indexOf('lang:') === 0)) {
      for (var i = 0; i < SECTIONS.length; i++) {
        var sec = SECTIONS[i];
        if (has(tokens, sec.k) || hasFrag(raw, sec.u)) {
          return { L: L, text: tr(TXT.going).replace('{x}', tr(sec.n)), act: 'go:' + sec.id, links: [], chips: DEFAULT_CHIPS };
        }
      }
    }

    // 3. "tell me more" about the last topic
    if (wantsMore && lastTopic && (!best || best.s < 4)) {
      if (lastTopic.more) {
        var extra = [];
        if (lastTopic.report) extra.push({ href: lastTopic.report, label: tr(TXT.reportLink), external: true });
        return { L: L, text: tr(lastTopic.more), links: extra, chips: lastTopic.next };
      }
      return { L: L, text: tr(TXT.noMore), links: [], chips: lastTopic.next || DEFAULT_CHIPS };
    }

    // 4. "does she know Python?"
    var skill = findSkill(text, tokens);
    var asksSkill = has(tokens, ['know', 'knows', 'use', 'uses', 'used', 'using', 'familiar', 'experience', 'aata', 'aati', 'janti', 'can', 'does', 'worked']) || raw.indexOf('آتا') !== -1 || raw.indexOf('آتی') !== -1 || raw.indexOf('جانتی') !== -1;
    if (skill && (!best || best.s < 4 || asksSkill) && !(namedProject && namedProject.s >= 5)) {
      lastTopic = kbGet('skills');
      return { L: L, text: tr(TXT.skillYes).replace('{n}', skill.n).replace('{u}', L === 'ur' ? skill.usedUr : skill.used), links: [{ href: '#skills', label: tr(kbGet('skills').link) }], chips: ['skills', 'projects'] };
    }
    if (!skill && asksSkill && has(tokens, ['know', 'knows', 'familiar', 'aata', 'aati', 'janti']) && (!best || best.s < 3)) {
      return { L: L, text: tr(TXT.skillNo), links: [{ href: '#skills', label: tr(kbGet('skills').link) }], chips: ['skills', 'projects'] };
    }

    // 5. Best matching topic, plus a second one when the question clearly covers two
    if (best && best.s >= 2) {
      var e = best.e;
      lastTopic = e;
      var out = tr(e.a), links = [];
      if (e.link) links.push({ href: e.link.href, label: tr(e.link), external: e.link.external, download: e.link.download });
      if (e.act && e.act.indexOf('case:') === 0) links.push({ caseId: e.act.slice(5), label: tr(TXT.caseLink) });
      if (e.report) links.push({ href: e.report, label: tr(TXT.reportLink), external: true });
      var act = e.act && e.act.indexOf('case:') !== 0 ? e.act : null;
      if (act && act.indexOf('lang:') === 0) { L = act.slice(5); out = tr(e.a); }
      var asksTwo = has(tokens, ['and', 'also', 'plus', 'aur']) || raw.indexOf(' اور ') !== -1;
      var isCommand = function (x) { return x.act && x.act.indexOf('case:') !== 0; };
      if (asksTwo && second && second.s >= 3.4 && !isCommand(second.e) && !isCommand(e)) {
        out += '\n\n' + tr(second.e.a);
      }
      return { L: L, text: out, links: links, chips: e.next || DEFAULT_CHIPS, act: act };
    }

    // 6. Nothing matched: suggest the closest topics
    var guesses = scored.slice(0, 3).map(function (x) { return x.e.id; }).filter(function (id) { return kbGet(id).label; });
    return { L: L, text: tr(TXT.fallback), links: [{ href: 'mailto:' + EMAIL, label: EMAIL }], chips: guesses.length ? guesses.concat(['help']) : ['help', 'projects', 'education', 'contact'] };
  }

  // --- Showing messages ---
  function addMsg(text, who, links, L) {
    var m = el('div', 'msg msg-' + who);
    if (L) { m.lang = L; m.dir = L === 'ur' ? 'rtl' : 'ltr'; if (L === 'ur') m.classList.add('ur-text'); else m.style.fontFamily = 'var(--font-body)'; }
    text.split('\n\n').forEach(function (para, i) {
      var p = el('span', 'msg-p', para);
      if (i) m.appendChild(document.createElement('br')), m.appendChild(document.createElement('br'));
      m.appendChild(p);
    });
    (links || []).forEach(function (lk) {
      var a;
      if (lk.caseId) {
        a = el('button', 'msg-link', lk.label); a.type = 'button';
        a.addEventListener('click', function () { openCase(lk.caseId); });
      } else {
        a = el('a', 'msg-link', lk.label); a.href = lk.href;
        if (lk.external) { a.target = '_blank'; a.rel = 'noopener'; }
        if (lk.download) a.setAttribute('download', '');
        a.addEventListener('click', function () { if (window.innerWidth < 700 && lk.href.charAt(0) === '#') closeBot(); });
      }
      m.appendChild(a);
    });
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }
  function runAct(act) {
    if (!act) return;
    var parts = act.split(':'), kind = parts[0], val = parts[1];
    if (kind === 'lang') setLang(val, true);
    else if (kind === 'theme') setTheme(val);
    else if (kind === 'case') openCase(val);
    else if (kind === 'go') {
      var target = document.getElementById(val);
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (window.innerWidth < 700) closeBot();
    }
  }
  function respond(reply) {
    var typing = el('div', 'msg msg-bot');
    var dots = el('span', 'typing');
    dots.appendChild(el('i')); dots.appendChild(el('i')); dots.appendChild(el('i'));
    typing.appendChild(dots);
    typing.setAttribute('aria-hidden', 'true');
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    var wait = reduceMotion ? 0 : Math.min(450 + reply.text.length * 6, 1400);
    setTimeout(function () {
      typing.remove();
      addMsg(reply.text, 'bot', reply.links, reply.L);
      speak(reply.text, reply.L);
      renderChips(reply.chips, reply.L);
      runAct(reply.act);
    }, wait);
  }
  function renderChips(ids, L) {
    chipsBox.textContent = '';
    (ids || DEFAULT_CHIPS).forEach(function (id) {
      var e = kbGet(id);
      if (!e || !e.label) return;
      var text = e.label[L || lang] || e.label.en;
      var b = el('button', 'bot-chip', text);
      b.type = 'button';
      b.addEventListener('click', function () {
        addMsg(text, 'user');
        lastTopic = e;
        var links = [];
        var LL = L || lang;
        if (e.link) links.push({ href: e.link.href, label: e.link[LL] || e.link.en, external: e.link.external, download: e.link.download });
        if (e.act && e.act.indexOf('case:') === 0) links.push({ caseId: e.act.slice(5), label: TXT.caseLink[LL] });
        if (e.report) links.push({ href: e.report, label: TXT.reportLink[LL], external: true });
        respond({ L: LL, text: e.a[LL] || e.a.en, links: links, chips: e.next || DEFAULT_CHIPS, act: e.act && e.act.indexOf('case:') !== 0 ? e.act : null });
      });
      chipsBox.appendChild(b);
    });
  }
  function startChat() {
    stopSpeaking();
    log.textContent = '';
    lastTopic = null;
    addMsg(t(TXT.greet), 'bot', null, lang);
    renderChips(DEFAULT_CHIPS, lang);
  }
  function botRelabel(keepChat) {
    if (greeted && !keepChat) startChat(); else if (!greeted) renderChips(DEFAULT_CHIPS, lang);
    launch.setAttribute('aria-label', lang === 'ur' ? 'ZohaBot سے بات کریں' : 'Open chat with ZohaBot');
    $('#botClose').setAttribute('aria-label', lang === 'ur' ? 'چیٹ بند کریں' : 'Close chat');
    $('#botReset').setAttribute('aria-label', t(TXT.restart));
    $('#botReset').title = t(TXT.restart);
  }
  function openBot() {
    panel.hidden = false;
    bot.classList.add('open');
    launch.setAttribute('aria-expanded', 'true');
    if (!greeted) { greeted = true; startChat(); }
    botInput.focus();
  }
  function closeBot() {
    stopSpeaking();
    if (listening && recog) { try { recog.abort(); } catch (e) {} }
    panel.hidden = true;
    bot.classList.remove('open');
    launch.setAttribute('aria-expanded', 'false');
    launch.focus();
  }
  launch.addEventListener('click', function () { if (panel.hidden) openBot(); else closeBot(); });
  bubble.addEventListener('click', openBot);
  // The greeting bubble steps aside after a while so it never covers the page for long.
  setTimeout(function () { bubble.hidden = true; }, 12000);
  $('#botClose').addEventListener('click', closeBot);
  $('#botReset').addEventListener('click', function () { startChat(); botInput.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden && !modal.open) closeBot();
  });
  $('#botForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var text = botInput.value.trim();
    if (!text) { botInput.focus(); return; }
    ask(text);
  });
  function ask(text) {
    addMsg(text, 'user');
    botInput.value = '';
    respond(think(text));
  }

  /* ---------- 8b. ZohaBot voice ----------
     Uses the browser's own Web Speech API, so there is still no server and no API key.
     The microphone turns a spoken question into text (Chrome, Edge and Safari), and the
     speaker switch reads each answer aloud. Both buttons stay hidden in a browser that
     cannot do them, and typing always keeps working. */
  var Recog = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = window.speechSynthesis || null;
  var voiceBtn = $('#botVoice'), micBtn = $('#botMic');
  var voicePref = store.get('zh-voice');           // 'on', 'off', or null when never chosen
  var voiceOn = !!synth && voicePref === 'on';
  var recog = null, listening = false;
  var VOICE_TXT = {
    blocked: 'The microphone is blocked for this site. Allow it from the icon in the address bar and try again, or type your question.',
    silent: 'I didn\'t hear anything. Press the microphone and ask again, or type your question.',
    failed: 'Voice input isn\'t working right now. Please type your question instead.'
  };

  function stopSpeaking() { if (synth) { try { synth.cancel(); } catch (e) {} } }
  function speak(text, L) {
    if (!synth || !voiceOn || !window.SpeechSynthesisUtterance) return;
    stopSpeaking();
    var u = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' '));
    u.lang = L === 'ur' ? 'ur-PK' : 'en-US';
    try { synth.speak(u); } catch (e) {}
  }
  function setVoice(on) {
    voiceOn = !!synth && on;
    voicePref = voiceOn ? 'on' : 'off';
    store.set('zh-voice', voicePref);
    if (!voiceOn) stopSpeaking();
    updateVoiceBtn();
  }
  function updateVoiceBtn() {
    voiceBtn.setAttribute('aria-pressed', String(voiceOn));
    voiceBtn.title = voiceOn ? 'Answers are read aloud. Press to mute.' : 'Read answers aloud';
  }
  if (synth && window.SpeechSynthesisUtterance) {
    voiceBtn.hidden = false;
    updateVoiceBtn();
    voiceBtn.addEventListener('click', function () { setVoice(!voiceOn); });
    window.addEventListener('pagehide', stopSpeaking);
  }

  function setListening(on) {
    listening = on;
    micBtn.classList.toggle('listening', on);
    micBtn.setAttribute('aria-pressed', String(on));
    micBtn.setAttribute('aria-label', on ? 'Stop listening' : 'Ask by voice');
    micBtn.title = on ? 'Listening. Press to stop.' : 'Ask by voice';
    botInput.placeholder = on ? 'Listening…' : t(TEXT.botPlaceholder);
  }
  if (Recog && !window.ZH_NO_MIC) {
    micBtn.hidden = false;
    micBtn.title = 'Ask by voice';
    micBtn.addEventListener('click', function () {
      if (listening) { try { recog.stop(); } catch (e) {} return; }
      stopSpeaking();
      var heard = '';
      recog = new Recog();
      recog.lang = lang === 'ur' ? 'ur-PK' : 'en-US';
      recog.interimResults = true;
      recog.maxAlternatives = 1;
      recog.onresult = function (e) {
        var said = '';
        for (var i = 0; i < e.results.length; i++) said += e.results[i][0].transcript;
        heard = said.trim();
        botInput.value = heard;                    // the visitor sees the words as they are recognised
      };
      recog.onerror = function (e) {
        if (e.error === 'aborted') return;
        var why = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? VOICE_TXT.blocked
          : e.error === 'no-speech' ? VOICE_TXT.silent : VOICE_TXT.failed;
        heard = '';
        botInput.value = '';
        addMsg(why, 'bot', null, 'en');
      };
      recog.onend = function () {
        setListening(false);
        if (!heard) return;
        if (voicePref === null) setVoice(true);    // a spoken question gets a spoken answer
        ask(heard.slice(0, 200));
      };
      try { recog.start(); setListening(true); }
      catch (err) { setListening(false); addMsg(VOICE_TXT.failed, 'bot', null, 'en'); }
    });
  }

  /* ---------- 9. Extra motion and micro-interactions ----------
     Each effect has a job: the bar shows reading progress, the typed line says what she
     builds, cards respond to the pointer, buttons confirm a click. All of it stops when
     the visitor pauses animations or their device asks for reduced motion. */
  var motionPaused = reduceMotion || store.get('zh-motion') === 'off';
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Reading progress bar and back-to-top button
  var progress = $('#progress'), toTop = $('#toTop');
  function onScrollExtras() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
    toTop.classList.toggle('show', window.scrollY > 700);
  }
  window.addEventListener('scroll', onScrollExtras, { passive: true });
  window.addEventListener('resize', onScrollExtras);
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
    $('.logo').focus();
  });

  // Typed line in the hero
  var ROLES = {
    en: ['voice agents that answer real calls', 'AI agents that fix websites', 'tools that read policy documents', 'detectors for phishing pages'],
    ur: ['اصل کالز کا جواب دینے والے وائس ایجنٹس', 'ویب سائٹس ٹھیک کرنے والے AI ایجنٹس', 'پالیسی دستاویزات پڑھنے والے ٹولز', 'فشنگ صفحات پکڑنے والے ٹولز']
  };
  var typedEl = $('#typed'), typeTimer = null;
  function startTyping() {
    clearTimeout(typeTimer);
    var words = ROLES[lang], w = 0, i = 0, deleting = false;
    if (motionPaused) { typedEl.textContent = words[0]; return; }
    typedEl.textContent = '';
    (function tick() {
      var word = words[w];
      i += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, i);
      var wait = deleting ? 28 : 55;
      if (!deleting && i === word.length) { deleting = true; wait = 1900; }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; wait = 350; }
      typeTimer = setTimeout(tick, wait);
    })();
  }

  // Cards tilt gently towards the pointer and carry a soft highlight
  var tilted = null;
  function resetTilt() { if (tilted) { tilted.style.transform = ''; tilted.classList.remove('tilting'); tilted = null; } }
  if (finePointer) {
    document.addEventListener('mousemove', function (e) {
      if (motionPaused) return;
      var card = e.target.closest ? e.target.closest('.project, .more-card') : null;
      if (card !== tilted) resetTilt();
      if (!card) return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      card.style.transform = 'perspective(900px) rotateX(' + ((0.5 - y) * 5).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 6).toFixed(2) + 'deg) translateY(-6px)';
      card.classList.add('tilting');
      tilted = card;
    });
    document.addEventListener('mouseleave', resetTilt);
  }

  // A ripple confirms a button press
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.btn, .filter, .bot-chip') : null;
    if (!btn || motionPaused) return;
    var r = btn.getBoundingClientRect(), dot = el('span', 'ripple');
    var size = Math.max(r.width, r.height);
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = (e.clientX - r.left - size / 2) + 'px';
    dot.style.top = (e.clientY - r.top - size / 2) + 'px';
    btn.appendChild(dot);
    setTimeout(function () { dot.remove(); }, 600);
  });

  // Moving strip of tools above the skills
  (function () {
    var tools = ['Python', 'HuggingFace', 'Sentence-BERT', 'BART-MNLI', 'DistilBERT', 'Whisper', 'OpenCV', 'Flask', 'FastAPI', 'spaCy', 'Docker', 'OWASP ZAP', 'SQL', 'JavaScript', 'Git', 'Figma'];
    var track = $('#marquee');
    for (var pass = 0; pass < 2; pass++) tools.forEach(function (name) { track.appendChild(el('span', '', name)); });
  })();

  // Pause or play all animations (the choice is remembered)
  var motionBtn = $('#motionBtn');
  function updateMotionBtn() {
    document.documentElement.setAttribute('data-motion', motionPaused ? 'off' : 'on');
    motionBtn.setAttribute('aria-pressed', String(motionPaused));
    motionBtn.textContent = motionPaused ? (lang === 'ur' ? 'اینیمیشن چلائیں' : 'Play animations') : (lang === 'ur' ? 'اینیمیشن روکیں' : 'Pause animations');
  }
  motionBtn.addEventListener('click', function () {
    motionPaused = !motionPaused;
    store.set('zh-motion', motionPaused ? 'off' : 'on');
    resetTilt();
    updateMotionBtn();
    startTyping();
  });

  /* ---------- Start ---------- */
  applyLang();
  onScrollExtras();

  // Show the CV button only when the CV file has been added to the "files" folder.
  var CV_URL = 'files/Zoha-Hameed-CV.pdf';
  function hideCv() {
    $$('[data-cv]').forEach(function (n) { n.hidden = true; });
    KB = KB.filter(function (e) { return e.id !== 'cv'; });
    DEFAULT_CHIPS = DEFAULT_CHIPS.filter(function (id) { return id !== 'cv'; });
    if (!greeted) renderChips(DEFAULT_CHIPS, lang);
  }
  if (window.fetch && location.protocol !== 'file:') {
    fetch(CV_URL, { method: 'HEAD' }).then(function (r) { if (!r.ok) hideCv(); }).catch(hideCv);
  } else { hideCv(); }
})();
