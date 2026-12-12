(function () {
  const PHONE_DISPLAY = "052 352 9594";
  const PHONE_TEL = "tel:+971523529594";
  const WA_BASE = "https://wa.me/971523529594";

  const SERVICES_DATA = {
    en: {
      "sewage-tank": {
        badge: "Deep Sanitation",
        response: "24/7 Emergency & Scheduled",
        title: "Sewage, Lift Station & Septic Tank Full Deep Cleaning",
        desc: "Heavy sludge, hardened grease caps, and hydrogen sulfide buildup destroy submersible pumps and trigger severe foul-odor backups. Our confined-space PPE crew pumps out waste completely, scrapes every wall and floor, pressure-washes, and restores pumps and float switches.",
        list: [
          "Vacuum tanker dewatering & complete sludge extraction",
          "Confined-space PPE entry with gas monitoring & ventilation",
          "High-pressure wall, ladder, chain & floor washdown",
          "Float switch, guide-rail & pump intake descaling + sanitization"
        ],
        img: "assets/images/septic-chamber-before-after.jpg",
        target: "Villas, Towers, Camps",
        outcome: "Zero Sludge & Odor-Free",
        selectVal: "Sewage / Septic Tank Full Deep Cleaning"
      },
      "gutter-tank": {
        badge: "Stormwater & Sumps",
        response: "Pre-Rain & Flood Ready",
        title: "Gutter, Stormwater & Basement Sump Tank Cleaning",
        desc: "Sandstorms, leaves, oil residue, and silt choke basement dewatering pits and parking-deck gutter tanks across Dubai. We extract heavy sediment and flush inlet channels so pumps operate reliably during heavy rain or washdowns.",
        list: [
          "Heavy sand, silt & debris vacuum removal from deep sumps",
          "Basement car-park trench & storm gutter channel flushing",
          "Submersible sump pump strainer & check-valve cleaning",
          "Before & after handover inspection photos for FM teams"
        ],
        img: "assets/images/tank-inspection-clean.jpg",
        target: "Basements, Malls, Villas",
        outcome: "Flood-Ready Drainage",
        selectVal: "Gutter & Stormwater Tank Deep Cleaning"
      },
      "hydro-jetting": {
        badge: "Up to 4,000 PSI",
        response: "60–90 Min Dubai Dispatch",
        title: "Hydro High-Pressure Water Jetting for Drainline Blockages",
        desc: "Stop paying for temporary snaking that only pokes a small hole in grease clogs. Our truck-mounted hydro jetters drive rear-propelled nozzles down main lines, kitchen stacks, and villa garden drains—scouring 100% of pipe walls clean.",
        list: [
          "Clears solidified kitchen grease, FOG, soap scum & sand silt",
          "Specialized root-cutting & rotary nozzles for tree roots",
          "Non-invasive no-dig clearing under driveways & villa lawns",
          "Safe for PVC, HDPE, cast iron & vitrified clay pipes"
        ],
        img: "assets/images/drainpipe-before-after.jpg",
        target: "Main Lines & Kitchens",
        outcome: "100% Full-Bore Flow",
        selectVal: "Hydro High-Pressure Water Jetting (Drainlines)"
      },
      "grease-cctv": {
        badge: "Commercial & Diagnostics",
        response: "Same-Day Service",
        title: "Commercial Grease Trap Pumping & CCTV Drain Surveys",
        desc: "Restaurants, hotels, and cloud kitchens rely on scheduled grease trap pump-outs and HD pipe camera diagnostics to eliminate recurring backups, municipal fines, and unexpected kitchen downtime.",
        list: [
          "Full grease trap pumping, baffle scraping & line hydro-flush",
          "HD CCTV drain camera survey to locate cracks, dips & roots",
          "Zero-guesswork AED quotation before any repair work",
          "Flexible monthly or quarterly AMC preventive packages"
        ],
        img: "assets/images/hydro-jetting-nozzle-diagram.jpg",
        target: "Restaurants & Hotels",
        outcome: "Compliant & Backup-Free",
        selectVal: "Commercial Grease Trap Cleaning & Pumping"
      }
    },
    ar: {
      "sewage-tank": {
        badge: "تعقيم عميق",
        response: "طوارئ 24/7 ومواعيد مجدولة",
        title: "تنظيف عميق شامل لخزانات الصرف الصحي ومحطات الرفع",
        desc: "تراكم الحمأة والدهون المتصلبة يتلف المضخات الغاطسة ويسبب الروائح الكريهة والفيضانات. يقوم فريقنا المجهز بمعدات السلامة PPE بشفط المخلفات بالكامل وغسيل الجدران والمضخات والعوامات.",
        list: [
          "شفط كامل للمياه العادمة والحمأة عبر صهاريج مخصصة",
          "دخول آمن للأماكن المغلقة مع فحص الغازات والتهوية",
          "غسيل بالضغط العالي للجدران والسلالم والسلاسل والأرضيات",
          "تنظيف العوامات والمضخات وإزالة الروائح والتعقيم"
        ],
        img: "assets/images/septic-chamber-before-after.jpg",
        target: "الفلل والأبراج والمجمعات",
        outcome: "نظافة كاملة بدون روائح",
        selectVal: "Sewage / Septic Tank Full Deep Cleaning"
      },
      "gutter-tank": {
        badge: "مياه الأمطار والمصارف",
        response: "جاهزية للفيضانات والأمطار",
        title: "تنظيف خزانات الأمطار ومصارف مواقف السيارات والقبو",
        desc: "تتسبب الرمال والأتربة وبقايا الزيوت في انسداد خزانات تصريف القبو ومصارف الأمطار. نزيل الرواسب الثقيلة ونغسل القنوات لضمان كفاءة المضخات.",
        list: [
          "شفط الرمال والطمي والرواسب الثقيلة من الآبار العميقة",
          "غسيل قنوات تصريف مواقف السيارات ومصارف الأمطار",
          "تنظيف مصافي المضخات الغاطسة وصمامات عدم الرجوع",
          "تسليم صور قبل وبعد لفرق إدارة المرافق"
        ],
        img: "assets/images/tank-inspection-clean.jpg",
        target: "الأقبية والمولات والفلل",
        outcome: "تصريف آمن ضد السيول",
        selectVal: "Gutter & Stormwater Tank Deep Cleaning"
      },
      "hydro-jetting": {
        badge: "حتى 4,000 PSI",
        response: "وصول 60–90 دقيقة بدبي",
        title: "تسليك خطوط الصرف بالضغط المائي العالي",
        desc: "تخلص من الحلول المؤقتة. أجهزة الضغط المائي العالي تدفع فوهات دوارة داخل الخطوط الرئيسية والمطابخ وحدائق الفلل لتنظيف جدار الأنبوب بالكامل.",
        list: [
          "إزالة الدهون المتصلبة وبقايا الصابون والرمال بالكامل",
          "رؤوس خاصة لقطع جذور الأشجار دون إتلاف الأنابيب",
          "تسليك بدون تكسير أو حفر أسفل الحدائق والممرات",
          "آمن لأنابيب PVC و HDPE والحديد الزهر"
        ],
        img: "assets/images/drainpipe-before-after.jpg",
        target: "الخطوط الرئيسية والمطابخ",
        outcome: "تدفق كامل 100%",
        selectVal: "Hydro High-Pressure Water Jetting (Drainlines)"
      },
      "grease-cctv": {
        badge: "تجاري وفحص كاميرا",
        response: "خدمة في نفس اليوم",
        title: "تنظيف مصائد الدهون وفحص الأنابيب بكاميرا CCTV",
        desc: "تعتمد المطاعم والفنادق على الشفط الدوري لمصائد الدهون وفحص الكاميرا عالي الدقة لمنع الانسدادات المفاجئة ومخالفات البلدية.",
        list: [
          "شفط مصائد الدهون وكشط الحواجز وغسيل الخطوط بالضغط",
          "فحص كاميرا CCTV لتحديد الشروخ والجذور بدقة",
          "تقرير واضح وعرض سعر بالدرهم قبل أي إصلاح",
          "باقات صيانة دورية شهرية أو ربع سنوية"
        ],
        img: "assets/images/hydro-jetting-nozzle-diagram.jpg",
        target: "المطاعم والفنادق",
        outcome: "امتثال كامل بدون توقف",
        selectVal: "Commercial Grease Trap Cleaning & Pumping"
      }
    },
    hi: {
      "sewage-tank": {
        badge: "डीप सैनिटाइजेशन",
        response: "24/7 इमरजेंसी और शेड्यूल्ड",
        title: "सीवेज, लिफ्ट स्टेशन और सेप्टिक टैंक फुल डीप क्लीनिंग",
        desc: "जमी हुई गाद, कठोर ग्रीस और गैस सबमर्सिबल पंपों को खराब करती है और दुर्गंध फैलाती है। हमारी प्रमाणित PPE टीम पूरा कचरा निकालकर दीवारें, फ्लोट स्विच और पंप साफ करती है।",
        list: [
          "वैक्यूम टैंकर द्वारा गंदे पानी और गाद की पूरी निकासी",
          "गैस मॉनिटर और वेंटिलेशन के साथ सुरक्षित कन्फाइंड-स्पेस एंट्री",
          "दीवारों, सीढ़ियों, चेन और फर्श की हाई-प्रेशर धुलाई",
          "फ्लोट स्विच, पंप इनटेक सफाई और सैनिटाइजेशन"
        ],
        img: "assets/images/septic-chamber-before-after.jpg",
        target: "विला, टावर, कैंप",
        outcome: "जीरो गाद और दुर्गंध-मुक्त",
        selectVal: "Sewage / Septic Tank Full Deep Cleaning"
      },
      "gutter-tank": {
        badge: "स्टॉर्मवॉटर और सम्प",
        response: "मानसून और फ्लड रेडी",
        title: "गटर, स्टॉर्मवॉटर और बेसमेंट सम्प टैंक सफाई",
        desc: "रेत, पत्ते, तेल और सिल्ट बेसमेंट डिवॉटरिंग पिट और पार्किंग गटर टैंकों को जाम करते हैं। हम भारी तलछट निकालकर इनलेट चैनलों को पूरी तरह फ्लश करते हैं।",
        list: [
          "गहरे सम्प से भारी रेत, सिल्ट और मलबे की वैक्यूम निकासी",
          "बेसमेंट कार-पार्क ट्रेंच और स्टॉर्म गटर चैनल फ्लशिंग",
          "सबमर्सिबल पंप स्ट्रेनर और चेक-वाल्व की सफाई",
          "FM टीमों के लिए पहले और बाद की निरीक्षण फोटो"
        ],
        img: "assets/images/tank-inspection-clean.jpg",
        target: "बेसमेंट, मॉल, विला",
        outcome: "बाढ़-रोधी ड्रेनेज",
        selectVal: "Gutter & Stormwater Tank Deep Cleaning"
      },
      "hydro-jetting": {
        badge: "4,000 PSI तक",
        response: "60–90 मिनट दुबई पहुंच",
        title: "ड्रेनलाइन ब्लॉकेज के लिए हाई-प्रेशर हाइड्रो जेटिंग",
        desc: "अस्थायी स्नेकिंग से बचें। हमारे ट्रक-माउंटेड हाइड्रो जेटर मेन लाइन, किचन स्टैक और विला ड्रेन की 100% दीवारों को साफ करते हैं।",
        list: [
          "जमी हुई किचन ग्रीस, FOG, साबुन स्केल और रेत की सफाई",
          "पेड़ की जड़ों के लिए विशेष रूट-कटिंग रोटरी नोज़ल",
          "ड्राइववे और लॉन खोदे बिना सुरक्षित नो-डिग क्लीयरिंग",
          "PVC, HDPE, कास्ट आयरन और क्ले पाइपों के लिए सुरक्षित"
        ],
        img: "assets/images/drainpipe-before-after.jpg",
        target: "मेन लाइन और किचन",
        outcome: "100% फुल-बोर फ्लो",
        selectVal: "Hydro High-Pressure Water Jetting (Drainlines)"
      },
      "grease-cctv": {
        badge: "कमर्शियल और डायग्नोस्टिक्स",
        response: "सेम-डे सर्विस",
        title: "कमर्शियल ग्रीस ट्रैप पंपिंग और CCTV ड्रेन सर्वे",
        desc: "रेस्टोरेंट, होटल और क्लाउड किचन म्युनिसिपैलिटी जुर्माने और बैकअप से बचने के लिए नियमित ग्रीस ट्रैप पंपिंग और HD कैमरा जांच पर भरोसा करते हैं।",
        list: [
          "पूर्ण ग्रीस ट्रैप पंपिंग, बैफल स्क्रैपिंग और हाइड्रो-फ्लश",
          "दरारें और जड़ें खोजने के लिए HD CCTV ड्रेन कैमरा सर्वे",
          "मरम्मत से पहले स्पष्ट AED कोटेशन",
          "मासिक या त्रैमासिक AMC रखरखाव पैकेज"
        ],
        img: "assets/images/hydro-jetting-nozzle-diagram.jpg",
        target: "रेस्टोरेंट और होटल",
        outcome: "नियमानुसार और सुचारू",
        selectVal: "Commercial Grease Trap Cleaning & Pumping"
      }
    }
  };

  function getLang() {
    const saved = localStorage.getItem("hf_lang");
    return window.HF_I18N && window.HF_I18N[saved] ? saved : "en";
  }

  function currentPageName() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.replace(/\.html$/, "") || "index";
  }

  function renderSharedChrome() {
    const page = currentPageName();
    const headerHost = document.getElementById("siteHeader");
    const footerHost = document.getElementById("siteFooter");

    if (headerHost) {
      headerHost.className = "site-header";
      headerHost.innerHTML = `
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="HydroFlow Dubai Home">
            <span class="brand-badge neu-convex">
              <svg viewBox="0 0 24 24" aria-hidden="true" class="icon">
                <path d="M12 2.5C12 2.5 5 10.2 5 15a7 7 0 0 0 14 0c0-4.8-7-12.5-7-12.5zm0 16.5a4 4 0 0 1-4-4c0-1.6 1.5-4.3 4-7.5 2.5 3.2 4 5.9 4 7.5a4 4 0 0 1-4 4z" fill="currentColor"/>
              </svg>
            </span>
            <span class="brand-text">
              <strong>HYDROFLOW</strong>
              <small data-i18n="brand_sub">DUBAI • TANKS &amp; JETTING</small>
            </span>
          </a>

          <nav class="main-nav" aria-label="Primary Navigation">
            <div class="nav-item">
              <a href="index.html" class="nav-link ${page === "index" ? "active" : ""}" data-i18n="nav_home">Home</a>
            </div>
            <div class="nav-item">
              <a href="hydro-jetting.html" class="nav-link ${page === "hydro-jetting" ? "active" : ""}" data-i18n="nav_hydro">Hydro Jetting</a>
            </div>
            <div class="nav-item has-dropdown">
              <a href="services.html" class="nav-link ${page === "services" ? "active" : ""}">
                <span data-i18n="nav_services">Services</span> <span class="caret">▾</span>
              </a>
              <div class="dropdown-menu">
                <a href="services.html#septic-tank" class="dropdown-item" data-i18n="dd_septic">Sewage &amp; Septic Tank Cleaning</a>
                <a href="services.html#gutter-tank" class="dropdown-item" data-i18n="dd_gutter">Gutter &amp; Stormwater Tank Cleaning</a>
                <a href="hydro-jetting.html" class="dropdown-item" data-i18n="dd_jetting">Hydro High-Pressure Jetting</a>
                <a href="services.html#blocked-drain" class="dropdown-item" data-i18n="dd_blocked">Blocked Drain &amp; Sewer Cleaning</a>
                <a href="services.html#grease-trap" class="dropdown-item" data-i18n="dd_grease">Grease Trap Pumping</a>
                <a href="services.html#cctv-survey" class="dropdown-item" data-i18n="dd_cctv">CCTV Drain Survey</a>
                <a href="services.html" class="dropdown-item" data-i18n="dd_all_svc">All Services Overview</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="industries.html" class="nav-link ${page === "industries" ? "active" : ""}" data-i18n="nav_industries">Industries</a>
            </div>
            <div class="nav-item">
              <a href="gallery.html" class="nav-link ${page === "gallery" ? "active" : ""}" data-i18n="nav_gallery">Gallery</a>
            </div>
            <div class="nav-item has-dropdown">
              <a href="areas.html" class="nav-link ${page === "areas" ? "active" : ""}">
                <span data-i18n="nav_areas">Areas We Serve</span> <span class="caret">▾</span>
              </a>
              <div class="dropdown-menu">
                <a href="areas.html#al-quoz" class="dropdown-item" data-i18n="dd_al_quoz">Al Quoz</a>
                <a href="areas.html#dubai-marina" class="dropdown-item" data-i18n="dd_marina">Dubai Marina</a>
                <a href="areas.html#business-bay" class="dropdown-item" data-i18n="dd_business">Business Bay</a>
                <a href="areas.html#downtown" class="dropdown-item" data-i18n="dd_downtown">Downtown Dubai</a>
                <a href="areas.html#jumeirah" class="dropdown-item" data-i18n="dd_jumeirah">Jumeirah &amp; Palm</a>
                <a href="areas.html#ranches" class="dropdown-item" data-i18n="dd_ranches">Arabian Ranches</a>
                <a href="areas.html#jebel-ali" class="dropdown-item" data-i18n="dd_jebel">Jebel Ali &amp; DIP</a>
                <a href="areas.html" class="dropdown-item" data-i18n="dd_all_areas">All Dubai Areas</a>
              </div>
            </div>
            <div class="nav-item">
              <a href="contact.html" class="nav-link ${page === "contact" ? "active" : ""}" data-i18n="nav_contact">Contact</a>
            </div>
          </nav>

          <div class="header-actions">
            <div class="lang-switch" role="group" aria-label="Language Selector">
              <button type="button" class="lang-btn" data-lang="en">EN</button>
              <button type="button" class="lang-btn" data-lang="ar">العربية</button>
              <button type="button" class="lang-btn" data-lang="hi">हिन्दी</button>
            </div>
            <a href="${PHONE_TEL}" class="neu-btn neu-btn-primary header-call">
              <svg viewBox="0 0 24 24" aria-hidden="true" class="icon-sm">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.56 3.6.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.56 3.6a1 1 0 0 1-.25 1l-2.2 2.2z" fill="currentColor"/>
              </svg>
              <span>${PHONE_DISPLAY}</span>
            </a>
            <button type="button" class="neu-icon-btn nav-toggle" id="navToggle" aria-label="Toggle Menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        <div class="mobile-drawer" id="mobileDrawer" hidden>
          <a href="index.html" class="drawer-link ${page === "index" ? "active" : ""}" data-i18n="nav_home">Home</a>
          <a href="hydro-jetting.html" class="drawer-link ${page === "hydro-jetting" ? "active" : ""}" data-i18n="nav_hydro">Hydro Jetting</a>
          <a href="services.html" class="drawer-link ${page === "services" ? "active" : ""}" data-i18n="nav_services">Services</a>
          <a href="industries.html" class="drawer-link ${page === "industries" ? "active" : ""}" data-i18n="nav_industries">Industries</a>
          <a href="gallery.html" class="drawer-link ${page === "gallery" ? "active" : ""}" data-i18n="nav_gallery">Gallery</a>
          <a href="areas.html" class="drawer-link ${page === "areas" ? "active" : ""}" data-i18n="nav_areas">Areas We Serve</a>
          <a href="contact.html" class="drawer-link ${page === "contact" ? "active" : ""}" data-i18n="nav_contact">Contact</a>
          <div class="drawer-ctas">
            <a href="${PHONE_TEL}" class="neu-btn neu-btn-primary" data-i18n="cta_call">Call ${PHONE_DISPLAY}</a>
            <a href="${WA_BASE}" target="_blank" rel="noopener" class="neu-btn neu-btn-whatsapp" data-i18n="cta_whatsapp">WhatsApp Team</a>
          </div>
        </div>
      `;
    }

    if (footerHost) {
      footerHost.className = "site-footer";
      footerHost.innerHTML = `
        <div class="container">
          <div class="footer-panel neu-card">
            <div class="footer-grid">
              <div class="footer-col">
                <a href="index.html" class="brand" style="margin-bottom:0.85rem;">
                  <span class="brand-badge neu-convex">
                    <svg viewBox="0 0 24 24" aria-hidden="true" class="icon">
                      <path d="M12 2.5C12 2.5 5 10.2 5 15a7 7 0 0 0 14 0c0-4.8-7-12.5-7-12.5z" fill="currentColor"/>
                    </svg>
                  </span>
                  <span class="brand-text">
                    <strong>HYDROFLOW DUBAI</strong>
                    <small data-i18n="brand_sub">DUBAI • TANKS &amp; JETTING</small>
                  </span>
                </a>
                <p data-i18n="ft_desc">Commercial and residential sewage, septic &amp; gutter tank deep cleaning and high-pressure hydro water jetting across Dubai.</p>
                <div class="footer-badges">
                  <span>100% PPE</span>
                  <span>4,000 PSI Jetting</span>
                  <span>24/7 Dispatch</span>
                </div>
              </div>

              <div class="footer-col">
                <h4 data-i18n="ft_nav">Navigation</h4>
                <ul class="footer-list">
                  <li><a href="index.html" data-i18n="nav_home">Home</a></li>
                  <li><a href="hydro-jetting.html" data-i18n="nav_hydro">Hydro Jetting</a></li>
                  <li><a href="services.html" data-i18n="nav_services">Services</a></li>
                  <li><a href="industries.html" data-i18n="nav_industries">Industries</a></li>
                  <li><a href="gallery.html" data-i18n="nav_gallery">Gallery</a></li>
                  <li><a href="areas.html" data-i18n="nav_areas">Areas We Serve</a></li>
                  <li><a href="contact.html" data-i18n="nav_contact">Contact</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4 data-i18n="ft_svc">Core Services</h4>
                <ul class="footer-list">
                  <li><a href="services.html#septic-tank" data-i18n="dd_septic">Sewage &amp; Septic Tank Cleaning</a></li>
                  <li><a href="services.html#gutter-tank" data-i18n="dd_gutter">Gutter &amp; Stormwater Tank Cleaning</a></li>
                  <li><a href="hydro-jetting.html" data-i18n="dd_jetting">Hydro High-Pressure Jetting</a></li>
                  <li><a href="services.html#blocked-drain" data-i18n="dd_blocked">Blocked Drain &amp; Sewer Cleaning</a></li>
                  <li><a href="services.html#grease-trap" data-i18n="dd_grease">Grease Trap Pumping</a></li>
                  <li><a href="services.html#cctv-survey" data-i18n="dd_cctv">CCTV Drain Survey</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4 data-i18n="ft_ops">24/7 Dispatch Desk</h4>
                <a href="${PHONE_TEL}" class="footer-phone">${PHONE_DISPLAY}</a>
                <p data-i18n="hotline_loc" style="margin-bottom:0.85rem;">Al Quoz Industrial Area 3, Dubai, UAE</p>
                <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
                  <a href="${PHONE_TEL}" class="neu-btn neu-btn-primary" data-i18n="cta_call">Call 052 352 9594</a>
                  <a href="${WA_BASE}" target="_blank" rel="noopener" class="neu-btn neu-btn-whatsapp" data-i18n="cta_whatsapp">WhatsApp Team</a>
                </div>
              </div>
            </div>

            <div class="footer-bottom">
              <span data-i18n="ft_copy">© 2026 HydroFlow Dubai. All Rights Reserved.</span>
              <span data-i18n="ft_sub">Sewage &amp; Septic Tank Deep Cleaning • Hydro High-Pressure Jetting</span>
            </div>
          </div>
        </div>
      `;
    }
  }

  let currentServiceKey = "sewage-tank";

  function applyLanguage(lang) {
    const dict = (window.HF_I18N && window.HF_I18N[lang]) || window.HF_I18N.en;
    localStorage.setItem("hf_lang", lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    renderServicePanel(currentServiceKey, lang);
  }

  function renderServicePanel(serviceKey, lang) {
    const panel = document.getElementById("servicePanel");
    if (!panel) return;
    currentServiceKey = serviceKey;
    const langSet = SERVICES_DATA[lang] || SERVICES_DATA.en;
    const svc = langSet[serviceKey];
    if (!svc) return;

    const badge = document.getElementById("svcBadge");
    const response = document.getElementById("svcResponse");
    const title = document.getElementById("svcTitle");
    const desc = document.getElementById("svcDesc");
    const list = document.getElementById("svcList");
    const img = document.getElementById("svcImage");
    const target = document.getElementById("svcSpecTarget");
    const outcome = document.getElementById("svcSpecOutcome");
    const quoteBtn = document.getElementById("svcQuoteBtn");

    if (badge) badge.textContent = svc.badge;
    if (response) response.textContent = svc.response;
    if (title) title.textContent = svc.title;
    if (desc) desc.textContent = svc.desc;
    if (img) img.src = svc.img;
    if (target) target.textContent = svc.target;
    if (outcome) outcome.textContent = svc.outcome;
    if (quoteBtn) quoteBtn.dataset.preselect = svc.selectVal;
    if (list) list.innerHTML = svc.list.map((item) => `<li>${item}</li>`).join("");
  }

  function initHeaderAndLang() {
    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        drawer.hidden = open;
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          toggle.setAttribute("aria-expanded", "false");
          drawer.hidden = true;
        });
      });
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });
  }

  function initServiceTabs() {
    const tabs = document.querySelectorAll(".service-tab");
    if (!tabs.length) return;
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderServicePanel(tab.dataset.service, getLang());
      });
    });

    const quoteBtn = document.getElementById("svcQuoteBtn");
    if (quoteBtn) {
      quoteBtn.addEventListener("click", () => {
        const svcSelect = document.getElementById("fService");
        if (svcSelect && quoteBtn.dataset.preselect) {
          svcSelect.value = quoteBtn.dataset.preselect;
        }
      });
    }
  }

  function initGalleryAndLightbox() {
    document.querySelectorAll(".gallery-filters [data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        document.querySelectorAll(".gallery-filters [data-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll("#galleryGrid .gallery-card").forEach((card) => {
          card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
      });
    });

    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    const lbImg = document.getElementById("lightboxImg");
    const lbTitle = document.getElementById("lightboxTitle");
    const lbDesc = document.getElementById("lightboxDesc");

    const close = () => {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    };

    document.querySelectorAll(".gallery-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lbImg.src = trigger.dataset.img;
        lbImg.alt = trigger.dataset.title;
        lbTitle.textContent = trigger.dataset.title;
        lbDesc.textContent = trigger.dataset.desc;
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });

    document.getElementById("lightboxClose")?.addEventListener("click", close);
    document.getElementById("lightboxBackdrop")?.addEventListener("click", close);
    document.getElementById("lightboxQuoteLink")?.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) close();
    });
  }

  function initStrictDispatchForm() {
    const form = document.getElementById("dispatchForm");
    if (!form) return;

    const statusBox = document.getElementById("dispatchStatus");
    const waBriefBtn = document.getElementById("waBriefBtn");
    const fields = {
      name: document.getElementById("fName"),
      company: document.getElementById("fCompany"),
      phone: document.getElementById("fPhone"),
      email: document.getElementById("fEmail"),
      service: document.getElementById("fService"),
      facility: document.getElementById("fFacility"),
      area: document.getElementById("fArea"),
      priority: document.getElementById("fPriority"),
      details: document.getElementById("fDetails")
    };

    function buildWhatsAppUrl(ticketId) {
      const msg = [
        ticketId
          ? `HydroFlow Dubai — Dispatch Ticket ${ticketId}`
          : "HydroFlow Dubai — Official Service Dispatch Request",
        `• Service: ${fields.service.value}`,
        `• Facility: ${fields.facility.value}`,
        `• Dubai Area: ${fields.area.value}`,
        `• Priority: ${fields.priority.value}`,
        fields.name.value.trim() ? `• Contact: ${fields.name.value.trim()}` : null,
        fields.company.value.trim() ? `• Property/Company: ${fields.company.value.trim()}` : null,
        fields.phone.value.trim() ? `• Phone: ${fields.phone.value.trim()}` : null,
        fields.email?.value.trim() ? `• Email: ${fields.email.value.trim()}` : null,
        fields.details.value.trim() ? `• Scope: ${fields.details.value.trim()}` : null
      ].filter(Boolean).join("\n");
      return `${WA_BASE}?text=${encodeURIComponent(msg)}`;
    }

    function syncWhatsAppHref(ticketId) {
      const url = buildWhatsAppUrl(ticketId);
      if (waBriefBtn) waBriefBtn.href = url;
      return url;
    }

    function validateDispatchFields() {
      const lang = getLang();
      let firstInvalid = null;

      const phoneDigits = fields.phone.value.replace(/\D/g, "");
      if (fields.name.value.trim().length < 2) {
        fields.name.classList.add("invalid");
        firstInvalid = firstInvalid || fields.name;
      }
      if (phoneDigits.length < 8) {
        fields.phone.classList.add("invalid");
        firstInvalid = firstInvalid || fields.phone;
      }
      if (fields.details.value.trim().length < 10) {
        fields.details.classList.add("invalid");
        firstInvalid = firstInvalid || fields.details;
      }

      if (firstInvalid) {
        statusBox.hidden = false;
        statusBox.className = "dispatch-status error";
        statusBox.textContent =
          lang === "ar"
            ? "يرجى إدخال الاسم الكامل، رقم هاتف صحيح (8 أرقام على الأقل)، ووصف المشكلة (10 أحرف على الأقل)."
            : lang === "hi"
              ? "कृपया पूरा नाम, मान्य मोबाइल नंबर (कम से कम 8 अंक) और कार्य विवरण (कम से कम 10 अक्षर) भरें।"
              : "Action Required: Enter a valid Full Name, UAE Mobile Number (min 8 digits), and Technical Scope (min 10 characters).";
        firstInvalid.focus();
        return false;
      }
      return true;
    }

    function processDispatchAndOpenWhatsApp(openWindow) {
      if (!validateDispatchFields()) return null;

      const lang = getLang();
      const ticketId = `HF-DXB-${Math.floor(1000 + Math.random() * 9000)}`;
      const waUrl = syncWhatsAppHref(ticketId);

      statusBox.hidden = false;
      statusBox.className = "dispatch-status success";
      statusBox.innerHTML = "";

      const summary = document.createElement("div");
      summary.textContent =
        lang === "ar"
          ? `تم تسجيل طلب التنفيذ رقم ${ticketId} (${fields.service.value} - ${fields.area.value}). جاري فتح واتساب لإرسال التفاصيل إلى ${PHONE_DISPLAY}...`
          : lang === "hi"
            ? `डिस्पैच टिकट ${ticketId} तैयार है (${fields.service.value} - ${fields.area.value})। ${PHONE_DISPLAY} पर विवरण भेजने के लिए WhatsApp खुल रहा है...`
            : `Dispatch Ticket ${ticketId} Ready — ${fields.service.value} (${fields.area.value} | ${fields.priority.value}). Opening WhatsApp to send your brief to ${PHONE_DISPLAY}.`;

      const fallbackLink = document.createElement("a");
      fallbackLink.href = waUrl;
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noopener";
      fallbackLink.className = "neu-btn neu-btn-whatsapp";
      fallbackLink.style.marginTop = "0.75rem";
      fallbackLink.textContent =
        lang === "ar"
          ? "إرسال عبر واتساب الآن ←"
          : lang === "hi"
            ? "अभी WhatsApp पर भेजें →"
            : "Open WhatsApp Dispatch Chat →";

      statusBox.appendChild(summary);
      statusBox.appendChild(fallbackLink);

      if (openWindow) {
        window.open(waUrl, "_blank", "noopener");
      }
      return waUrl;
    }

    Object.values(fields).forEach((el) => {
      if (!el) return;
      el.addEventListener("input", () => {
        el.classList.remove("invalid");
        syncWhatsAppHref();
      });
      el.addEventListener("change", () => syncWhatsAppHref());
    });
    syncWhatsAppHref();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      processDispatchAndOpenWhatsApp(true);
    });

    if (waBriefBtn) {
      waBriefBtn.addEventListener("click", (e) => {
        e.preventDefault();
        processDispatchAndOpenWhatsApp(true);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderSharedChrome();
    initHeaderAndLang();
    initServiceTabs();
    initGalleryAndLightbox();
    initStrictDispatchForm();
    applyLanguage(getLang());
  });
})();
