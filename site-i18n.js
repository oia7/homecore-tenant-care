(() => {
  const messages = {
    en: {
      "meta.title": "Homecore | Tenant Care",
      "meta.description": "Request maintenance, a property inspection, or a product from Homecore.",
      "nav.skip": "Skip to content",
      "nav.brand": "Homecore home",
      "nav.brandCaption": "TENANT CARE",
      "nav.main": "Main",
      "nav.footer": "Footer",
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.process": "How it works",
      "nav.contact": "Contact",
      "nav.whatsapp": "WhatsApp",
      "control.language": "العربية",
      "control.languageCode": "ar-SA",
      "control.darkMode": "Dark mode",
      "hero.eyebrow": "Tenant care portal",
      "hero.titleFirst": "A little help.",
      "hero.titleSecond": "A better home.",
      "hero.description": "From leaky taps to the right replacement part, Homecore helps you take care of the place you call home.",
      "hero.request": "Make a request",
      "services.eyebrow": "At your service",
      "services.title": "What can we help with?",
      "services.description": "Choose a request and try it with sample details.",
      "services.maintenanceTitle": "Maintenance",
      "services.maintenanceDescription": "Report a plumbing, electrical, or general repair in your building or apartment.",
      "services.maintenanceAction": "Request a repair",
      "services.inspectionTitle": "Inspection",
      "services.inspectionDescription": "Ask us to take a look when something seems off or you’re unsure what needs fixing.",
      "services.inspectionAction": "Request an inspection",
      "services.productTitle": "Product request",
      "services.productDescription": "Looking for a fitting, fixture, or spare part? Tell us what you need and share a photo.",
      "services.productAction": "Request a product",
      "process.eyebrow": "Explore the demo",
      "process.firstTitle": "Tell us what you need",
      "process.firstDescription": "Choose a service, enter your building and unit, and describe your request. You can add a photo.",
      "process.secondTitle": "Preview your request",
      "process.secondDescription": "Review your details and photo. Demo requests stay on this page.",
      "process.thirdTitle": "Contact the store",
      "process.thirdDescription": "Use the WhatsApp button to open a chat with Homecore.",
      "contact.title": "Prefer to chat?",
      "contact.description": "Reach the Homecore store directly on WhatsApp.",
      "contact.action": "Chat with Homecore",
      "contact.greeting": "Hello Homecore! I'm a tenant and would like some help.",
    },
    ar: {
      "meta.title": "هوم كور | خدمات المستأجرين",
      "meta.description": "اطلب الصيانة أو معاينة العقار أو أحد منتجات هوم كور.",
      "nav.skip": "انتقل إلى المحتوى",
      "nav.brand": "الصفحة الرئيسية لهوم كور",
      "nav.brandCaption": "خدمات المستأجرين",
      "nav.main": "التنقل الرئيسي",
      "nav.footer": "روابط أسفل الصفحة",
      "nav.home": "الرئيسية",
      "nav.services": "الخدمات",
      "nav.process": "كيف يعمل؟",
      "nav.contact": "تواصل معنا",
      "nav.whatsapp": "واتساب",
      "control.language": "English",
      "control.languageCode": "en",
      "control.darkMode": "الوضع الداكن",
      "hero.eyebrow": "بوابة خدمات المستأجرين",
      "hero.titleFirst": "مساعدة بسيطة.",
      "hero.titleSecond": "لمنزل أفضل.",
      "hero.description": "من إصلاح صنبور يسرّب الماء إلى العثور على قطعة الغيار المناسبة، يساعدك هوم كور في العناية بمنزلك.",
      "hero.request": "قدّم طلبًا",
      "services.eyebrow": "في خدمتك",
      "services.title": "كيف يمكننا مساعدتك؟",
      "services.description": "اختر نوع الطلب وجرّبه ببيانات تجريبية.",
      "services.maintenanceTitle": "الصيانة",
      "services.maintenanceDescription": "أبلغ عن مشكلة سباكة أو كهرباء أو أي إصلاح آخر في شقتك أو المبنى.",
      "services.maintenanceAction": "اطلب صيانة",
      "services.inspectionTitle": "المعاينة",
      "services.inspectionDescription": "اطلب زيارة لمعاينة المشكلة إذا لم يتضح لك ما يحتاج إلى إصلاح.",
      "services.inspectionAction": "اطلب معاينة",
      "services.productTitle": "طلب منتج",
      "services.productDescription": "تبحث عن وصلة أو أداة تركيب أو قطعة غيار؟ أخبرنا بما تحتاج إليه وأرفق صورة إن وجدت.",
      "services.productAction": "اطلب منتجًا",
      "process.eyebrow": "جرّب البوابة",
      "process.firstTitle": "أخبرنا بما تحتاج إليه",
      "process.firstDescription": "اختر الخدمة، وأدخل بيانات المبنى والوحدة، ثم اشرح طلبك. يمكنك إرفاق صورة.",
      "process.secondTitle": "عاين طلبك",
      "process.secondDescription": "راجع البيانات والصورة. تبقى الطلبات التجريبية على هذه الصفحة.",
      "process.thirdTitle": "تواصل مع المتجر",
      "process.thirdDescription": "استخدم زر واتساب لفتح محادثة مع هوم كور.",
      "contact.title": "تفضّل المحادثة؟",
      "contact.description": "تواصل مع متجر هوم كور مباشرة عبر واتساب.",
      "contact.action": "راسل هوم كور",
      "contact.greeting": "السلام عليكم، أنا أحد مستأجري المبنى وأحتاج إلى مساعدة من هوم كور.",
    },
  };

  const storageKey = "homecore-language";
  const requestMessages = window.homecoreRequestMessages ?? {};
  const languageToggle = document.querySelector("[data-language-toggle]");
  const translatedAttributes = {
    "data-i18n-content": "content",
    "data-i18n-description": "aria-description",
    "data-i18n-label": "aria-label",
    "data-i18n-lang": "lang",
    "data-i18n-placeholder": "placeholder",
    "data-i18n-alt": "alt",
  };
  let language = "en";

  function t(key) {
    return messages[language][key] ?? requestMessages[language]?.[key] ??
      messages.en[key] ?? requestMessages.en?.[key] ?? key;
  }

  function applyLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language === "ar" ? "ar-SA" : "en";
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    for (const element of document.querySelectorAll("[data-i18n]")) {
      element.textContent = t(element.dataset.i18n);
    }
    for (const [source, destination] of Object.entries(translatedAttributes)) {
      for (const element of document.querySelectorAll(`[${source}]`)) {
        element.setAttribute(destination, t(element.getAttribute(source)));
      }
    }

    const whatsapp = new URL("https://wa.me/966535076258");
    whatsapp.searchParams.set("text", t("contact.greeting"));
    for (const link of document.querySelectorAll("[data-store-whatsapp]")) {
      link.href = whatsapp.href;
    }

    document.dispatchEvent(new CustomEvent("homecore:language", { detail: { language } }));
  }

  try {
    if (localStorage.getItem(storageKey) === "ar") language = "ar";
  } catch {
    // Language selection still works if storage is unavailable.
  }

  window.homecore = { get language() { return language; }, t };
  applyLanguage(language);
  languageToggle.hidden = false;
  languageToggle.addEventListener("click", () => {
    applyLanguage(language === "en" ? "ar" : "en");
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The current page keeps its language even when storage is blocked.
    }
  });
})();
