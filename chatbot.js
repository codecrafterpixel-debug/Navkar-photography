/**
 * Navkar Photography - Intelligent Assistant Chatbot
 * Vanilla JavaScript implementation - multi-language, lightweight, and modular.
 */

(function () {
  "use strict";

  const CFG = window.CHATBOT_CONFIG || {
    PHOTOGRAPHER_NAME: "Navkar Photography",
    LOCATION: "Ahmedabad, Gujarat",
    STUDIO_ADDRESS: "8, Tarak Kunj Society, Nr. Vijaynagar Crossing Road, Naranpura, Ahmedabad",
    WHATSAPP_NUMBER: "917433067057",
    DISPLAY_NUMBER: "+91 74330 67057",
    SECONDARY_WHATSAPP_NUMBER: "919825698345",
    SECONDARY_DISPLAY_NUMBER: "+91 98256 98345",
    TIMEZONE: "Asia/Kolkata",
    PACKAGE_TEXT: "Wedding - Starting ₹25,000 | Pre-Wedding - Starting ₹15,000 | Religious Event - Starting ₹8,000 | Engagement / Reception - Starting ₹12,000 | Family / Other Event - Starting ₹8,000 | Final price depends on event details & requirements.",
    STORAGE_KEYS: {
      BOOKINGS: "navkar_admin_bookings",
      LEGACY_BOOKINGS: "karan_admin_bookings"
    },
    EVENT_TYPES: [
      { id: "wedding", label: { en: "📸 Wedding", hi: "📸 शादी (Wedding)", gu: "📸 લગ્ન (Wedding)" } },
      { id: "pre_wedding", label: { en: "💍 Pre-Wedding", hi: "💍 प्री-वेडिंग", gu: "💍 પ્રી-વેડિંગ" } },
      { id: "religious", label: { en: "🙏 Religious Event", hi: "🙏 धार्मिक कार्यक्रम", gu: "🙏 ધાર્મિક પ્રસંગ" } },
      { id: "engagement_reception", label: { en: "✨ Engagement / Reception", hi: "✨ सगाई / रिसेप्शन", gu: "✨ સગાઈ / રિસેપ્શન" } },
      { id: "birthday_family", label: { en: "🎂 Birthday / Family Event", hi: "🎂 जन्मदिन / पारिवारिक कार्यक्रम", gu: "🎂 જન્મદિવસ / કૌટુંબિક પ્રસંગ" } },
      { id: "other", label: { en: "🎉 Other Event", hi: "🎉 अन्य इवेंट", gu: "🎉 અન્ય પ્રસંગ" } }
    ],
    TIMING_OPTIONS: [
      { id: "morning", label: { en: "🌅 Morning (7 AM - 12 PM)", hi: "🌅 सुबह (7 AM - 12 PM)", gu: "🌅 સવાર (7 AM - 12 PM)" } },
      { id: "evening", label: { en: "🌇 Evening (4 PM - 8 PM)", hi: "🌇 शाम (4 PM - 8 PM)", gu: "🌇 સાંજ (4 PM - 8 PM)" } },
      { id: "full_day", label: { en: "📅 Full Day Event", hi: "📅 पूरा दिन (Full Day)", gu: "📅 આખો દિવસ (Full Day)" } }
    ],
    PREFERRED_TIME_OPTIONS: [
      { id: "pref_morning", label: { en: "🌤 Morning (10 AM - 1 PM)", hi: "🌤 सुबह (10 AM - 1 PM)", gu: "🌤 સવાર (10 AM - 1 PM)" } },
      { id: "pref_afternoon", label: { en: "☀️ Afternoon (1 PM - 5 PM)", hi: "☀️ दोपहर (1 PM - 5 PM)", gu: "☀️ બપોર (1 PM - 5 PM)" } },
      { id: "pref_evening", label: { en: "🌆 Evening (5 PM - 8 PM)", hi: "🌆 शाम (5 PM - 8 PM)", gu: "🌆 સાંજ (5 PM - 8 PM)" } },
      { id: "pref_anytime", label: { en: "🕒 Anytime", hi: "🕒 कभी भी", gu: "🕒 ગમે ત્યારે" } }
    ],
    BUDGET_OPTIONS: [
      { id: "10k_25k", label: "₹10,000 - ₹25,000" },
      { id: "25k_50k", label: "₹25,000 - ₹50,000" },
      { id: "50k_100k", label: "₹50,000 - ₹1,00,000" },
      { id: "100k_plus", label: "₹1,00,000+" },
      { id: "discuss", label: { en: "💬 Discuss on Call", hi: "💬 कॉल पर बात करें", gu: "💬 કોલ પર વાત કરો" } }
    ]
  };

  // Multi-language dictionary
  const I18N = {
    en: {
      barPortfolio: "📷 Portfolio",
      barPackage: "💰 Packages",
      barLocation: "📍 Location",
      barWhatsApp: "📞 WhatsApp",
      inputPlaceholder: "Type a message or answer...",
      subtitle: "Typically replies in 1-2 hours",
      typing: "Navkar Photography is typing...",
      welcomeEvent: "Hello! 🙏 I am the Navkar Photography assistant.\nWhich event are you planning?",
      askDate: "Great choice! Please share your Event Date (DD-MM-YYYY, e.g. 15-12-2026):",
      invalidDate: "That date doesn't look valid 🙏 Please enter a valid date in DD-MM-YYYY format (e.g. 15-12-2026).",
      pastDate: "This date has already passed 🙏 Please enter an upcoming date in DD-MM-YYYY format (e.g. 15-12-2026).",
      askVenue: "Got it ({date})! What is the Event Venue / Location?\n(Example: SG Highway, Ahmedabad / Banquet / Temple / Outstation)",
      invalidVenue: "Please enter the Event Venue or City name:",
      askTimings: "What are the Event Timings?",
      askPreferredTime: "What is your Preferred Time for us to contact / discuss with you?",
      askBudget: "What is your Preferred Budget for this event?",
      askName: "Almost done! May I know your full name for this enquiry?",
      invalidName: "Please enter your full name (at least 2 letters):",
      askMobile: "Please share your WhatsApp / Mobile number so our team can contact you directly:",
      invalidMobile: "Please enter a valid 10-digit mobile number (e.g. 9876543210):",
      bookingSaved: "✅ Thank you, {name}! Your enquiry has been saved for {event} on {date}.\n\n📋 Summary:\n• Event: {event}\n• Date: {date}\n• Venue: {venue}\n• Timings: {timings}\n• Preferred Time: {preferredTime}\n• Preferred Budget: {budget}\n• Mobile: {mobile}\n\nOur Navkar Photography team will contact you on WhatsApp shortly! 🙏",
      waPrimaryBtn: "📞 WhatsApp {num}",
      waSecondaryBtn: "📞 WhatsApp {num2}",
      portfolioBtn: "📷 View Portfolio",
      locationInfo: "📍 Navkar Photography Studio Location:\n{address}\n\nWe cover Wedding & Religious events across Ahmedabad and outstation locations!",
      packageTitle: "💰 Navkar Photography Packages:\n\n{packages}",
      bookNowBtn: "📸 Start Booking Enquiry",
      askWaBtn: "📞 Ask on WhatsApp",
      portfolioInfo: "📸 You can explore our Wedding & Religious photography and films right here on our website!",
      exploreGallery: "Explore Gallery",
      exploreFilms: "Explore Films",
      humanInfo: "You can reach Navkar Photography directly on WhatsApp:",
      completedPrompt: "Thank you! Would you like to submit another enquiry or chat on WhatsApp?",
      restartBtn: "🔄 New Enquiry"
    },
    hi: {
      barPortfolio: "📷 पोर्टफोलियो",
      barPackage: "💰 पैकेज",
      barLocation: "📍 लोकेशन",
      barWhatsApp: "📞 व्हाट्सएप",
      inputPlaceholder: "अपना संदेश या उत्तर लिखें...",
      subtitle: "आमतौर पर 1-2 घंटे में जवाब मिलता है",
      typing: "Navkar Photography लिख रहे हैं...",
      welcomeEvent: "नमस्ते! 🙏 मैं Navkar Photography का असिस्टेंट हूँ।\nआपका कौन सा इवेंट है?",
      askDate: "बहुत बढ़िया! कृपया इवेंट की तारीख (DD-MM-YYYY, जैसे 15-12-2026) लिखें:",
      invalidDate: "तारीख सही नहीं लग रही है 🙏 कृपया DD-MM-YYYY फॉर्मेट में सही तारीख लिखें (जैसे 15-12-2026)।",
      pastDate: "यह तारीख बीत चुकी है 🙏 कृपया आने वाली तारीख DD-MM-YYYY फॉर्मेट में लिखें (जैसे 15-12-2026)।",
      askVenue: "ठीक है ({date})! इवेंट का वेन्यू / लोकेशन क्या है?\n(उदाहरण: SG Highway, Ahmedabad / हॉल / मंदिर / अन्य शहर)",
      invalidVenue: "कृपया इवेंट का वेन्यू या शहर का नाम लिखें:",
      askTimings: "इवेंट की टाइमिंग (Timings) क्या रहेगी?",
      askPreferredTime: "हम आपसे बात करने के लिए आपका पसंदीदा समय (Preferred Time) क्या रहेगा?",
      askBudget: "इस इवेंट के लिए आपका पसंदीदा बजट (Preferred Budget) क्या है?",
      askName: "लगभग हो गया! कृपया बुकिंग पूछताछ के लिए अपना पूरा नाम बताएं:",
      invalidName: "कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर):",
      askMobile: "कृपया अपना व्हाट्सएप / मोबाइल नंबर दें ताकि हमारी टीम आपसे सीधे संपर्क कर सके:",
      invalidMobile: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें (जैसे 9876543210):",
      bookingSaved: "✅ धन्यवाद, {name}! आपकी पूछताछ सेव हो गई है।\n\n📋 विवरण:\n• इवेंट: {event}\n• तारीख: {date}\n• वेन्यू: {venue}\n• टाइमिंग: {timings}\n• पसंदीदा समय: {preferredTime}\n• पसंदीदा बजट: {budget}\n• मोबाइल: {mobile}\n\nNavkar Photography की टीम जल्द ही आपसे व्हाट्सएप पर संपर्क करेगी! 🙏",
      waPrimaryBtn: "📞 WhatsApp {num}",
      waSecondaryBtn: "📞 WhatsApp {num2}",
      portfolioBtn: "📷 पोर्टफोलियो देखें",
      locationInfo: "📍 Navkar Photography स्टूडियो लोकेशन:\n{address}\n\nहम अहमदाबाद और बाहर के शहरों (Outstation) में भी वेडिंग और धार्मिक इवेंट कवर करते हैं!",
      packageTitle: "💰 Navkar Photography पैकेज:\n\n{packages}",
      bookNowBtn: "📸 नई बुकिंग पूछताछ",
      askWaBtn: "📞 व्हाट्सएप पर पूछें",
      portfolioInfo: "📸 आप हमारी वेबसाइट पर हमारे वेडिंग और धार्मिक फोटोग्राफी व फिल्म्स देख सकते हैं!",
      exploreGallery: "गैलरी देखें",
      exploreFilms: "वेडिंग फिल्म्स देखें",
      humanInfo: "Navkar Photography से सीधे व्हाट्सएप पर बात करने के लिए नीचे क्लिक करें:",
      completedPrompt: "धन्यवाद! क्या आप नई पूछताछ करना चाहते हैं या व्हाट्सएप पर बात करना चाहते हैं?",
      restartBtn: "🔄 नई पूछताछ शुरू करें"
    },
    gu: {
      barPortfolio: "📷 પોર્ટફોલિયો",
      barPackage: "💰 પેકેજ",
      barLocation: "📍 લોકેશન",
      barWhatsApp: "📞 વોટ્સએપ",
      inputPlaceholder: "તમારો જવાબ અથવા મેસેજ લખો...",
      subtitle: "સામાન્ય રીતે 1-2 કલાકમાં જવાબ મળે છે",
      typing: "Navkar Photography લખી રહ્યા છે...",
      welcomeEvent: "કેમ છો! 🙏 હું Navkar Photography નો આસિસ્ટન્ટ છું.\nતમારો કયો ઇવેન્ટ છે?",
      askDate: "ખૂબ સરસ! ઇવેન્ટની તારીખ (DD-MM-YYYY, જેમ કે 15-12-2026) લખો:",
      invalidDate: "તારીખ બરાબર નથી લાગતી 🙏 કૃપા કરીને DD-MM-YYYY ફોર્મેટમાં સાચી તારીખ લખો (જેમ કે 15-12-2026).",
      pastDate: "આ તારીખ વીતી ગઈ છે 🙏 કૃપા કરીને આવનારી તારીખ DD-MM-YYYY ફોર્મેટમાં લખો (જેમ કે 15-12-2026).",
      askVenue: "બરાબર ({date})! ઇવેન્ટનું વેન્યુ / લોકેશન ક્યાં છે?\n(ઉદાહરણ: SG Highway, Ahmedabad / પાર્ટી પ્લોટ / દેરાસર / બહારગામ)",
      invalidVenue: "કૃપા કરીને ઇવેન્ટનું વેન્યુ અથવા શહેરનું નામ લખો:",
      askTimings: "ઇવેન્ટનો સમય (Timings) શું રહેશે?",
      askPreferredTime: "અમે તમારો સંપર્ક કરી શકીએ તે માટે તમારો અનુકૂળ સમય (Preferred Time) કયો રહેશે?",
      askBudget: "આ ઇવેન્ટ માટે તમારું અંદાજિત બજેટ (Preferred Budget) શું છે?",
      askName: "બસ હવે છેલ્લી બે વિગત! તમારું પૂરું નામ જણાવશો?",
      invalidName: "કૃપા કરીને તમારું પૂરું નામ લખો (ઓછામાં ઓછા 2 અક્ષર):",
      askMobile: "તમારો વોટ્સએપ / મોબાઇલ નંબર આપશો જેથી અમારી ટીમ તમારો સીધો સંપર્ક કરી શકે?",
      invalidMobile: "કૃપા કરીને સાચો 10 અંકનો મોબાઇલ નંબર લખો (જેમ કે 9876543210):",
      bookingSaved: "✅ આભાર, {name}! તમારી ઇન્ક્વાયરી નોંધાઈ ગઈ છે.\n\n📋 વિગત:\n• ઇવેન્ટ: {event}\n• તારીખ: {date}\n• વેન્યુ: {venue}\n• ટાઇમિંગ: {timings}\n• અનુકૂળ સમય: {preferredTime}\n• બજેટ: {budget}\n• મોબાઇલ: {mobile}\n\nNavkar Photography ની ટીમ ટૂંક સમયમાં વોટ્સએપ પર તમારો સંપર્ક કરશે! 🙏",
      waPrimaryBtn: "📞 WhatsApp {num}",
      waSecondaryBtn: "📞 WhatsApp {num2}",
      portfolioBtn: "📷 પોર્ટફોલિયો જુઓ",
      locationInfo: "📍 Navkar Photography સ્ટુડિયો લોકેશન:\n{address}\n\nઅમે અમદાવાદ અને બહારગામ (Outstation) ના લગ્ન તથા ધાર્મિક પ્રસંગો કવર કરીએ છીએ!",
      packageTitle: "💰 Navkar Photography પેકેજ:\n\n{packages}",
      bookNowBtn: "📸 બુકિંગ ઇન્ક્વાયરી કરો",
      askWaBtn: "📞 વોટ્સએપ પર પૂછો",
      portfolioInfo: "📸 તમે અમારી વેબસાઇટ પર અમારી વેડિંગ અને ધાર્મિક ફોટોગ્રાફી તથા ફિલ્મ્સ જોઈ શકો છો!",
      exploreGallery: "ગેલેરી જુઓ",
      exploreFilms: "ફિલ્મ્સ જુઓ",
      humanInfo: "Navkar Photography સાથે સીધા વોટ્સએપ પર વાત કરવા માટે નીચે ક્લિક કરો:",
      completedPrompt: "આભાર! નવી ઇન્ક્વાયરી શરૂ કરવા અથવા વોટ્સએપ પર વાત કરવા નીચેના વિકલ્પ પસંદ કરો:",
      restartBtn: "🔄 નવી ઇન્ક્વાયરી"
    }
  };

  const LANGUAGES = [
    { code: "en", label: "🇬🇧 English" },
    { code: "hi", label: "🇮🇳 हिंदी (Hindi)" },
    { code: "gu", label: "🙏 ગુજરાતી (Gujarati)" }
  ];

  // State Machine Step Constants
  const STEPS = {
    LANGUAGE: "LANGUAGE",
    EVENT: "EVENT",
    DATE: "DATE",
    VENUE: "VENUE",
    TIMINGS: "TIMINGS",
    PREFERRED_TIME: "PREFERRED_TIME",
    BUDGET: "BUDGET",
    LEAD_NAME: "LEAD_NAME",
    LEAD_MOBILE: "LEAD_MOBILE",
    COMPLETED: "COMPLETED"
  };

  const state = {
    isOpen: false,
    hasUnread: true,
    lang: "en",
    currentStep: STEPS.LANGUAGE,
    isTyping: false,
    userLead: {
      event: "",
      date: "",
      formattedDate: "",
      venue: "",
      timings: "",
      preferredTime: "",
      budget: "",
      name: "",
      mobile: ""
    }
  };

  let dom = {};

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.en;
    let text = dict[key] || I18N.en[key] || "";
    Object.keys(vars).forEach((k) => {
      text = text.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]);
    });
    return text;
  }

  function getOptionLabel(opt) {
    if (!opt) return "";
    if (typeof opt.label === "string") return opt.label;
    return opt.label[state.lang] || opt.label.en || "";
  }

  function getBackendUrl() {
    if (typeof window.BACKEND_URL === "string") return window.BACKEND_URL;
    const h = window.location.hostname;
    const isLocal = !h || h === "localhost" || h === "127.0.0.1";
    return isLocal ? "https://navkar-photography.vercel.app" : "";
  }

  // --------------------------------------------------------------------------
  // Date Parsing & Validation
  // --------------------------------------------------------------------------

  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function parseDDMMYYYY(str) {
    if (!str || typeof str !== "string") return null;
    const parts = str.trim().split(/[-\/\.]/);
    if (parts.length !== 3) return null;
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);

    if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
    if (month < 1 || month > 12) return null;
    if (year < 2024 || year > 2040) return null;

    const daysInMonth = new Date(year, month, 0).getDate();
    if (day < 1 || day > daysInMonth) return null;

    return {
      day,
      month,
      year,
      standardStr: `${String(day).padStart(2, "0")}-${String(month).padStart(2, "0")}-${year}`,
      dateObj: new Date(year, month - 1, day, 0, 0, 0, 0),
      displayStr: `${day} ${MONTH_NAMES[month - 1]} ${year}`
    };
  }

  function getTodayInKolkata() {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const istOffset = 5.5 * 3600000;
    const istDate = new Date(utc + istOffset);
    istDate.setHours(0, 0, 0, 0);
    return istDate;
  }

  function isDateInPast(parsedDate) {
    const today = getTodayInKolkata();
    return parsedDate.dateObj.getTime() < today.getTime();
  }

  // --------------------------------------------------------------------------
  // Persistence (LocalStorage + Vercel Backend API)
  // --------------------------------------------------------------------------

  function getAdminBookings() {
    try {
      const key = (CFG.STORAGE_KEYS && CFG.STORAGE_KEYS.BOOKINGS) || "navkar_admin_bookings";
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveAdminBooking(booking) {
    try {
      const key = (CFG.STORAGE_KEYS && CFG.STORAGE_KEYS.BOOKINGS) || "navkar_admin_bookings";
      const bookings = getAdminBookings();
      bookings.unshift(booking);
      localStorage.setItem(key, JSON.stringify(bookings));
    } catch (e) {
      console.warn("Could not save booking locally", e);
    }

    // Best-effort sync to Vercel Neon DB
    try {
      const baseUrl = getBackendUrl();
      fetch(`${baseUrl}/api/chatbot-data?type=bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking)
      }).catch(() => {});
    } catch (e) {
      // Ignore network errors so UI never blocks
    }
  }

  // --------------------------------------------------------------------------
  // UI Rendering & DOM Generation
  // --------------------------------------------------------------------------

  function initChatbotUI() {
    if (document.getElementById("kp-chatbot-root")) return;

    const root = document.createElement("div");
    root.id = "kp-chatbot-root";
    root.innerHTML = `
      <!-- Launcher Button -->
      <button class="kp-chat-launcher" id="kpChatLauncher" aria-label="Open Navkar Photography Chat">
        <span class="kp-launcher-icon-chat">
          <i class="fa-solid fa-comments"></i>
        </span>
        <span class="kp-launcher-icon-close">
          <i class="fa-solid fa-xmark"></i>
        </span>
        <span class="kp-chat-unread-dot" id="kpUnreadDot"></span>
        <div class="kp-chat-launcher-tooltip">
          <span>Event enquiry? <b>Chat with Navkar</b></span>
        </div>
      </button>

      <!-- Chat Window -->
      <div class="kp-chat-window" id="kpChatWindow" role="dialog" aria-modal="true" aria-label="Navkar Photography AI Assistant">
        <!-- Header -->
        <div class="kp-chat-header">
          <div class="kp-chat-header-info">
            <div class="kp-chat-avatar-wrapper">
              <img src="navkar-logo-white.png" alt="Navkar Photography" class="kp-chat-avatar-img" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
              <span class="kp-chat-avatar-fallback" style="display:none;"><i class="fa-solid fa-camera"></i></span>
              <span class="kp-chat-online-indicator" title="Online"></span>
            </div>
            <div class="kp-chat-title-group">
              <h3>${CFG.PHOTOGRAPHER_NAME}</h3>
              <div class="kp-chat-subtitle">
                <span class="kp-dot-mini"></span>
                <span id="kpHeaderSubtitle">${t("subtitle")}</span>
              </div>
            </div>
          </div>
          <div class="kp-chat-header-actions">
            <button class="kp-chat-header-btn" id="kpLangBtn" title="Change Language">
              <i class="fa-solid fa-language"></i>
            </button>
            <button class="kp-chat-header-btn" id="kpRestartBtn" title="Restart Chat">
              <i class="fa-solid fa-rotate-right"></i>
            </button>
            <button class="kp-chat-header-btn" id="kpCloseBtn" title="Minimize Chat">
              <i class="fa-solid fa-minus"></i>
            </button>
          </div>
        </div>

        <!-- Always-Visible Quick Actions Bar -->
        <div class="kp-chat-persistent-bar">
          <button class="kp-chat-persistent-btn" id="kpBarPortfolio">
            ${t("barPortfolio")}
          </button>
          <button class="kp-chat-persistent-btn" id="kpBarPackage">
            ${t("barPackage")}
          </button>
          <button class="kp-chat-persistent-btn" id="kpBarLocation">
            ${t("barLocation")}
          </button>
          <a href="https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Navkar Photography, I would like to enquire about an event.")}" target="_blank" rel="noopener" class="kp-chat-persistent-btn" id="kpBarWhatsApp">
            ${t("barWhatsApp")}
          </a>
        </div>

        <!-- Chat Body Messages -->
        <div class="kp-chat-body" id="kpChatBody">
          <div class="kp-chat-date-badge">Today</div>
          <div class="kp-typing-indicator-row" id="kpTypingRow">
            <div class="kp-message-avatar">
              <i class="fa-solid fa-camera-retro"></i>
            </div>
            <div class="kp-typing-card">
              <span class="kp-typing-label" id="kpTypingLabel">${t("typing")}</span>
              <div class="kp-typing-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        </div>

        <!-- Chat Footer & Input Form -->
        <div class="kp-chat-footer">
          <form class="kp-chat-input-form" id="kpInputForm">
            <input type="text" class="kp-chat-input" id="kpTextInput" placeholder="${t("inputPlaceholder")}" autocomplete="off">
            <button type="submit" class="kp-chat-send-btn" id="kpSendBtn" title="Send message">
              <i class="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(root);

    dom = {
      root,
      launcher: document.getElementById("kpChatLauncher"),
      window: document.getElementById("kpChatWindow"),
      unreadDot: document.getElementById("kpUnreadDot"),
      langBtn: document.getElementById("kpLangBtn"),
      closeBtn: document.getElementById("kpCloseBtn"),
      restartBtn: document.getElementById("kpRestartBtn"),
      headerSubtitle: document.getElementById("kpHeaderSubtitle"),
      typingLabel: document.getElementById("kpTypingLabel"),
      chatBody: document.getElementById("kpChatBody"),
      typingRow: document.getElementById("kpTypingRow"),
      inputForm: document.getElementById("kpInputForm"),
      textInput: document.getElementById("kpTextInput"),
      barPortfolio: document.getElementById("kpBarPortfolio"),
      barPackage: document.getElementById("kpBarPackage"),
      barLocation: document.getElementById("kpBarLocation"),
      barWhatsApp: document.getElementById("kpBarWhatsApp")
    };

    attachEventListeners();
    startChatFlow();
  }

  function refreshStaticUITexts() {
    if (!dom.barPortfolio) return;
    dom.barPortfolio.textContent = t("barPortfolio");
    dom.barPackage.textContent = t("barPackage");
    dom.barLocation.textContent = t("barLocation");
    dom.barWhatsApp.textContent = t("barWhatsApp");
    dom.headerSubtitle.textContent = t("subtitle");
    dom.typingLabel.textContent = t("typing");
    dom.textInput.placeholder = t("inputPlaceholder");
  }

  // --------------------------------------------------------------------------
  // Message & Typing Helpers
  // --------------------------------------------------------------------------

  function getCurrentTimeStr() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
  }

  function appendUserMessage(text) {
    const row = document.createElement("div");
    row.className = "kp-message-row user";
    row.innerHTML = `
      <div class="kp-message-content">
        <div class="kp-message-bubble">${escapeHtml(text)}</div>
        <span class="kp-message-time">${getCurrentTimeStr()}</span>
      </div>
    `;
    dom.chatBody.insertBefore(row, dom.typingRow);
    scrollToBottom();
  }

  function appendBotMessage(text, quickButtons = [], customClass = "") {
    const row = document.createElement("div");
    row.className = `kp-message-row bot ${customClass}`;

    const formattedHtml = escapeHtml(text).replace(/\n/g, "<br>");

    let buttonsHtml = "";
    if (quickButtons && quickButtons.length > 0) {
      buttonsHtml = `<div class="kp-chat-quick-replies">`;
      quickButtons.forEach((btn, index) => {
        const btnClass = btn.className || "kp-quick-btn";
        const btnUrl = btn.url ? `href="${btn.url}" target="_blank" rel="noopener"` : "";
        const tag = btn.url ? "a" : "button";
        buttonsHtml += `<${tag} ${btnUrl} class="${btnClass}" data-btn-index="${index}">${escapeHtml(btn.label)}</${tag}>`;
      });
      buttonsHtml += `</div>`;
    }

    row.innerHTML = `
      <div class="kp-message-avatar">
        <i class="fa-solid fa-camera-retro"></i>
      </div>
      <div class="kp-message-content">
        <div class="kp-message-bubble">${formattedHtml}</div>
        ${buttonsHtml}
        <span class="kp-message-time">${getCurrentTimeStr()}</span>
      </div>
    `;

    if (quickButtons && quickButtons.length > 0) {
      const btnElements = row.querySelectorAll(".kp-quick-btn");
      btnElements.forEach((btnEl) => {
        btnEl.addEventListener("click", function (e) {
          const index = parseInt(this.getAttribute("data-btn-index"), 10);
          const btnData = quickButtons[index];
          if (btnData && typeof btnData.onClick === "function") {
            e.preventDefault();
            btnData.onClick();
          }
        });
      });
    }

    dom.chatBody.insertBefore(row, dom.typingRow);
    scrollToBottom();
  }

  function showTyping() {
    state.isTyping = true;
    dom.typingRow.classList.add("is-visible");
    scrollToBottom();
  }

  function hideTyping() {
    state.isTyping = false;
    dom.typingRow.classList.remove("is-visible");
  }

  function botReply(text, quickButtons = [], delayMs = null) {
    showTyping();
    const duration = delayMs || (650 + Math.floor(Math.random() * 350));
    setTimeout(() => {
      hideTyping();
      appendBotMessage(text, quickButtons);
    }, duration);
  }

  function scrollToBottom() {
    setTimeout(() => {
      dom.chatBody.scrollTop = dom.chatBody.scrollHeight;
    }, 50);
  }

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // --------------------------------------------------------------------------
  // Core Conversation Flow
  // --------------------------------------------------------------------------

  function startChatFlow() {
    state.userLead = {
      event: "",
      date: "",
      formattedDate: "",
      venue: "",
      timings: "",
      preferredTime: "",
      budget: "",
      name: "",
      mobile: ""
    };
    state.currentStep = STEPS.LANGUAGE;

    const rows = dom.chatBody.querySelectorAll(".kp-message-row");
    rows.forEach((r) => r.remove());

    promptLanguageSelection();
  }

  function promptLanguageSelection(isSwitchOnly = false) {
    if (!isSwitchOnly) {
      state.currentStep = STEPS.LANGUAGE;
    }
    state.isSwitchingLanguage = isSwitchOnly;
    const promptMsg =
      "Hello! 🙏 Welcome to Navkar Photography.\nPlease choose your preferred language:\n\nકેમ છો! હું Navkar Photography નો આસિસ્ટન્ટ છું — કૃપા કરીને ભાષા પસંદ કરો.";

    const langButtons = LANGUAGES.map((l) => ({
      label: l.label,
      onClick: () => handleLanguageSelect(l)
    }));

    botReply(promptMsg, langButtons, 500);
  }

  function handleLanguageSelect(langObj) {
    appendUserMessage(langObj.label);
    state.lang = langObj.code;
    refreshStaticUITexts();
    const wasSwitch = state.isSwitchingLanguage;
    state.isSwitchingLanguage = false;

    if (!wasSwitch || state.currentStep === STEPS.LANGUAGE || state.currentStep === STEPS.EVENT) {
      askEventStep();
      return;
    }

    // Re-prompt current step in the newly selected language
    switch (state.currentStep) {
      case STEPS.DATE:
        botReply(t("askDate"));
        break;
      case STEPS.VENUE:
        botReply(t("askVenue", { date: state.userLead.formattedDate || state.userLead.date }));
        break;
      case STEPS.TIMINGS:
        botReply(t("askTimings"), CFG.TIMING_OPTIONS.map((opt) => ({ label: getOptionLabel(opt), onClick: () => handleTimingsSelect(getOptionLabel(opt)) })));
        break;
      case STEPS.PREFERRED_TIME:
        botReply(t("askPreferredTime"), CFG.PREFERRED_TIME_OPTIONS.map((opt) => ({ label: getOptionLabel(opt), onClick: () => handlePreferredTimeSelect(getOptionLabel(opt)) })));
        break;
      case STEPS.BUDGET:
        botReply(t("askBudget"), CFG.BUDGET_OPTIONS.map((opt) => ({ label: getOptionLabel(opt), onClick: () => handleBudgetSelect(getOptionLabel(opt)) })));
        break;
      case STEPS.LEAD_NAME:
        botReply(t("askName"));
        break;
      case STEPS.LEAD_MOBILE:
        botReply(t("askMobile"));
        break;
      default:
        askEventStep();
        break;
    }
  }

  function askEventStep() {
    state.currentStep = STEPS.EVENT;
    const eventButtons = CFG.EVENT_TYPES.map((ev) => ({
      label: getOptionLabel(ev),
      onClick: () => handleEventSelect(getOptionLabel(ev))
    }));
    botReply(t("welcomeEvent"), eventButtons);
  }

  function handleEventSelect(eventLabel) {
    appendUserMessage(eventLabel);
    state.userLead.event = eventLabel.trim();
    state.currentStep = STEPS.DATE;
    botReply(t("askDate"));
  }

  function handleDateInput(rawText) {
    appendUserMessage(rawText);
    const parsed = parseDDMMYYYY(rawText);

    if (!parsed) {
      botReply(t("invalidDate"));
      return;
    }

    if (isDateInPast(parsed)) {
      botReply(t("pastDate"));
      return;
    }

    state.userLead.date = parsed.standardStr;
    state.userLead.formattedDate = parsed.displayStr;
    state.currentStep = STEPS.VENUE;

    botReply(t("askVenue", { date: parsed.displayStr }));
  }

  function handleVenueInput(rawText) {
    appendUserMessage(rawText);
    const cleaned = rawText.trim();
    if (cleaned.length < 2) {
      botReply(t("invalidVenue"));
      return;
    }

    state.userLead.venue = cleaned;
    state.currentStep = STEPS.TIMINGS;

    const timingButtons = CFG.TIMING_OPTIONS.map((opt) => ({
      label: getOptionLabel(opt),
      onClick: () => handleTimingsSelect(getOptionLabel(opt))
    }));
    botReply(t("askTimings"), timingButtons);
  }

  function handleTimingsSelect(timingsLabel) {
    appendUserMessage(timingsLabel);
    state.userLead.timings = timingsLabel.trim();
    state.currentStep = STEPS.PREFERRED_TIME;

    const prefButtons = CFG.PREFERRED_TIME_OPTIONS.map((opt) => ({
      label: getOptionLabel(opt),
      onClick: () => handlePreferredTimeSelect(getOptionLabel(opt))
    }));
    botReply(t("askPreferredTime"), prefButtons);
  }

  function handlePreferredTimeSelect(prefLabel) {
    appendUserMessage(prefLabel);
    state.userLead.preferredTime = prefLabel.trim();
    state.currentStep = STEPS.BUDGET;

    const budgetButtons = CFG.BUDGET_OPTIONS.map((opt) => ({
      label: getOptionLabel(opt),
      onClick: () => handleBudgetSelect(getOptionLabel(opt))
    }));
    botReply(t("askBudget"), budgetButtons);
  }

  function handleBudgetSelect(budgetLabel) {
    appendUserMessage(budgetLabel);
    state.userLead.budget = budgetLabel.trim();
    state.currentStep = STEPS.LEAD_NAME;
    botReply(t("askName"));
  }

  function handleLeadNameInput(nameText) {
    appendUserMessage(nameText);
    const cleaned = nameText.trim();
    if (cleaned.length < 2) {
      botReply(t("invalidName"));
      return;
    }

    state.userLead.name = cleaned;
    state.currentStep = STEPS.LEAD_MOBILE;
    botReply(t("askMobile"));
  }

  function normalizeClientPhone(rawPhone) {
    const trimmed = String(rawPhone || "").trim();
    const digitsOnly = trimmed.replace(/\D/g, "");

    // Indian 10-digit mobile
    if (digitsOnly.length === 10 && /^[6-9]\d{9}$/.test(digitsOnly)) {
      return { valid: true, display: digitsOnly, waDigits: `91${digitsOnly}` };
    }
    // Indian with 91 prefix
    if (digitsOnly.length === 12 && digitsOnly.startsWith("91") && /^[6-9]\d{9}$/.test(digitsOnly.slice(2))) {
      return { valid: true, display: digitsOnly.slice(2), waDigits: digitsOnly };
    }
    // Indian with leading 0
    if (digitsOnly.length === 11 && digitsOnly.startsWith("0") && /^[6-9]\d{9}$/.test(digitsOnly.slice(1))) {
      const num10 = digitsOnly.slice(1);
      return { valid: true, display: num10, waDigits: `91${num10}` };
    }
    // International number with + prefix (10 to 15 digits)
    if (trimmed.startsWith("+") && digitsOnly.length >= 10 && digitsOnly.length <= 15) {
      return { valid: true, display: `+${digitsOnly}`, waDigits: digitsOnly };
    }

    return { valid: false, display: "", waDigits: "" };
  }

  function handleLeadMobileInput(phoneText) {
    appendUserMessage(phoneText);
    const phone = normalizeClientPhone(phoneText);

    if (!phone.valid) {
      botReply(t("invalidMobile"));
      return;
    }

    state.userLead.mobile = phone.display;
    state.currentStep = STEPS.COMPLETED;

    const booking = {
      id: "BK-" + Date.now(),
      name: state.userLead.name,
      mobile: phone.display,
      waDigits: phone.waDigits,
      event: state.userLead.event,
      shootType: state.userLead.event,
      date: state.userLead.date,
      venue: state.userLead.venue,
      location: state.userLead.venue,
      timings: state.userLead.timings,
      timeSlot: state.userLead.timings,
      preferredTime: state.userLead.preferredTime,
      preferredBudget: state.userLead.budget,
      budget: state.userLead.budget,
      language: state.lang,
      createdAt: new Date().toISOString()
    };

    saveAdminBooking(booking);

    const confirmMsg = t("bookingSaved", {
      name: booking.name,
      event: booking.event,
      date: state.userLead.formattedDate || booking.date,
      venue: booking.venue,
      timings: booking.timings,
      preferredTime: booking.preferredTime,
      budget: booking.budget,
      mobile: booking.mobile
    });

    const waText = `Hello Navkar Photography! My enquiry details:\nName: ${booking.name}\nMobile: ${booking.mobile}\nEvent: ${booking.event}\nDate: ${booking.date}\nVenue: ${booking.venue}\nTimings: ${booking.timings}\nPreferred Time: ${booking.preferredTime}\nPreferred Budget: ${booking.budget}`;
    const waUrlPrimary = `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    const waUrlSecondary = `https://wa.me/${CFG.SECONDARY_WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

    const buttons = [
      {
        label: t("waPrimaryBtn", { num: CFG.DISPLAY_NUMBER }),
        className: "kp-quick-btn btn-whatsapp-action",
        url: waUrlPrimary
      },
      {
        label: t("waSecondaryBtn", { num2: CFG.SECONDARY_DISPLAY_NUMBER }),
        className: "kp-quick-btn btn-whatsapp-action",
        url: waUrlSecondary
      },
      {
        label: t("portfolioBtn"),
        className: "kp-quick-btn",
        onClick: () => openPortfolioSection()
      }
    ];

    botReply(confirmMsg, buttons);
  }

  // --------------------------------------------------------------------------
  // User Free Text Input Handler & Keyword Commands
  // --------------------------------------------------------------------------

  function handleUserTextInput(text) {
    if (!text || !text.trim() || state.isTyping) return;
    const raw = text.trim();
    const lower = raw.toLowerCase();

    // Global commands
    if (lower === "restart" || lower === "reset") {
      appendUserMessage(raw);
      startChatFlow();
      return;
    }

    if (lower === "language" || lower === "lang" || lower === "bhasha") {
      appendUserMessage(raw);
      promptLanguageSelection(false);
      return;
    }

    // Step-specific routing
    switch (state.currentStep) {
      case STEPS.LANGUAGE: {
        if (lower.includes("eng") || lower === "1") {
          handleLanguageSelect(LANGUAGES[0]);
        } else if (lower.includes("hin") || lower.includes("हि") || lower === "2") {
          handleLanguageSelect(LANGUAGES[1]);
        } else if (lower.includes("guj") || lower.includes("ગુ") || lower === "3") {
          handleLanguageSelect(LANGUAGES[2]);
        } else {
          appendUserMessage(raw);
          promptLanguageSelection(false);
        }
        break;
      }

      case STEPS.EVENT:
        if (handleGlobalKeywords(raw, lower)) return;
        handleEventSelect(raw);
        break;

      case STEPS.DATE:
        if (handleGlobalKeywords(raw, lower)) return;
        handleDateInput(raw);
        break;

      case STEPS.VENUE:
        if (handleGlobalKeywords(raw, lower)) return;
        handleVenueInput(raw);
        break;

      case STEPS.TIMINGS:
        if (handleGlobalKeywords(raw, lower)) return;
        handleTimingsSelect(raw);
        break;

      case STEPS.PREFERRED_TIME:
        if (handleGlobalKeywords(raw, lower)) return;
        handlePreferredTimeSelect(raw);
        break;

      case STEPS.BUDGET:
        if (handleGlobalKeywords(raw, lower)) return;
        handleBudgetSelect(raw);
        break;

      case STEPS.LEAD_NAME:
        handleLeadNameInput(raw);
        break;

      case STEPS.LEAD_MOBILE:
        handleLeadMobileInput(raw);
        break;

      case STEPS.COMPLETED:
        if (handleGlobalKeywords(raw, lower)) return;
        appendUserMessage(raw);
        botReply(t("completedPrompt"), [
          {
            label: t("restartBtn"),
            className: "kp-quick-btn",
            onClick: () => startChatFlow()
          },
          {
            label: t("waPrimaryBtn", { num: CFG.DISPLAY_NUMBER }),
            className: "kp-quick-btn btn-whatsapp-action",
            url: `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Navkar Photography, I would like to discuss my event.")}`
          }
        ]);
        break;

      default:
        appendUserMessage(raw);
        startChatFlow();
        break;
    }
  }

  function handleGlobalKeywords(raw, lower) {
    if (lower === "hi" || lower === "hello" || lower === "kem cho" || lower === "namaste") {
      appendUserMessage(raw);
      startChatFlow();
      return true;
    }

    if (lower.includes("price") || lower.includes("package") || lower.includes("rate") || lower.includes("cost") || lower.includes("bhav")) {
      appendUserMessage(raw);
      showPackageInfo();
      return true;
    }

    if (lower.includes("location") || lower.includes("address") || lower.includes("studio")) {
      appendUserMessage(raw);
      showLocationInfo();
      return true;
    }

    if (lower.includes("portfolio") || lower.includes("gallery") || lower.includes("work")) {
      appendUserMessage(raw);
      openPortfolioSection();
      return true;
    }

    if (lower.includes("human") || lower.includes("navkar") || lower.includes("karan") || lower.includes("jignesh") || lower.includes("call") || lower.includes("phone") || lower.includes("talk") || lower.includes("whatsapp")) {
      appendUserMessage(raw);
      botReply(t("humanInfo"), [
        {
          label: t("waPrimaryBtn", { num: CFG.DISPLAY_NUMBER }),
          className: "kp-quick-btn btn-whatsapp-action",
          url: `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Navkar Photography, I would like to discuss an event.")}`
        },
        {
          label: t("waSecondaryBtn", { num2: CFG.SECONDARY_DISPLAY_NUMBER }),
          className: "kp-quick-btn btn-whatsapp-action",
          url: `https://wa.me/${CFG.SECONDARY_WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Navkar Photography, I would like to discuss an event.")}`
        }
      ]);
      return true;
    }

    return false;
  }

  // --------------------------------------------------------------------------
  // Quick Actions Bar Handlers
  // --------------------------------------------------------------------------

  function showLocationInfo() {
    botReply(
      t("locationInfo", { address: CFG.STUDIO_ADDRESS || CFG.LOCATION }),
      [
        {
          label: t("bookNowBtn"),
          className: "kp-quick-btn",
          onClick: () => askEventStep()
        },
        {
          label: t("waPrimaryBtn", { num: CFG.DISPLAY_NUMBER }),
          className: "kp-quick-btn btn-whatsapp-action",
          url: `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Navkar Photography, I would like to visit or discuss a booking.")}`
        }
      ]
    );
  }

  function showPackageInfo() {
    botReply(
      t("packageTitle", { packages: CFG.PACKAGE_TEXT }),
      [
        {
          label: t("bookNowBtn"),
          className: "kp-quick-btn",
          onClick: () => askEventStep()
        },
        {
          label: t("askWaBtn"),
          className: "kp-quick-btn btn-whatsapp-action",
          url: `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Navkar Photography, I would like to know about packages & pricing.")}`
        }
      ]
    );
  }

  function openPortfolioSection() {
    const targets = ["#films", "#gallery", "#gallery-preview", "#story", ".gallery", ".films"];
    for (const selector of targets) {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      }
    }
    botReply(t("portfolioInfo"), [
      {
        label: t("exploreGallery"),
        className: "kp-quick-btn",
        url: "gallery.html"
      },
      {
        label: t("exploreFilms"),
        className: "kp-quick-btn",
        url: "films.html"
      }
    ]);
  }

  // --------------------------------------------------------------------------
  // Event Listeners & Window Toggle
  // --------------------------------------------------------------------------

  function openChatWindow() {
    state.isOpen = true;
    state.hasUnread = false;
    dom.window.classList.add("is-open");
    dom.launcher.classList.add("is-active");
    if (dom.unreadDot) dom.unreadDot.style.display = "none";
    setTimeout(() => {
      dom.textInput.focus();
    }, 300);
    scrollToBottom();
  }

  function closeChatWindow() {
    state.isOpen = false;
    dom.window.classList.remove("is-open");
    dom.launcher.classList.remove("is-active");
  }

  function toggleChatWindow() {
    if (state.isOpen) {
      closeChatWindow();
    } else {
      openChatWindow();
    }
  }

  function attachEventListeners() {
    dom.launcher.addEventListener("click", toggleChatWindow);
    dom.closeBtn.addEventListener("click", closeChatWindow);
    dom.restartBtn.addEventListener("click", () => {
      startChatFlow();
    });
    dom.langBtn.addEventListener("click", () => {
      promptLanguageSelection(state.currentStep !== STEPS.LANGUAGE);
    });

    dom.inputForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const val = dom.textInput.value;
      if (val && val.trim()) {
        dom.textInput.value = "";
        handleUserTextInput(val);
      }
    });

    dom.barPortfolio.addEventListener("click", openPortfolioSection);
    dom.barPackage.addEventListener("click", showPackageInfo);
    dom.barLocation.addEventListener("click", showLocationInfo);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.isOpen) {
        closeChatWindow();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbotUI);
  } else {
    initChatbotUI();
  }

  window.NavkarChatbot = {
    open: openChatWindow,
    close: closeChatWindow,
    restart: startChatFlow,
    setLanguage: function (code) {
      if (I18N[code]) {
        state.lang = code;
        refreshStaticUITexts();
      }
    },
    getBookings: getAdminBookings
  };
  window.KaranChatbot = window.NavkarChatbot;
})();
