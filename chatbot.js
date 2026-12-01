/**
 * Karan Photography - Intelligent Assistant Chatbot
 * Vanilla JavaScript implementation - lightweight, modular, and fast.
 */

(function () {
  "use strict";

  // Ensure config is loaded
  const CFG = window.CHATBOT_CONFIG || {
    PHOTOGRAPHER_NAME: "Karan Photography",
    LOCATION: "Ahmedabad, Gujarat",
    WHATSAPP_NUMBER: "916355859969",
    DISPLAY_NUMBER: "+91 6355 859 969",
    TIMEZONE: "Asia/Kolkata",
    BUFFER_HOURS: 1,
    PACKAGE_TEXT: "Wedding - Starting ₹25,000 | Pre-Wedding - Starting ₹15,000 | Baby Shoot - Starting ₹7,000 | Portfolio - Starting ₹5,000 | Event - Starting ₹8,000 | Final price shoot details par depend karse",
    STORAGE_KEYS: {
      AVAILABILITY: "karan_admin_availability",
      BOOKINGS: "karan_admin_bookings",
      WAITING_LIST: "karan_admin_waiting_list"
    },
    TIME_SLOTS: [
      { id: "morning", label: "🌅 Savare 7-10", start: "07:00", end: "10:00", startMinutes: 420, endMinutes: 600 },
      { id: "afternoon", label: "☀️ Bapore 12-3", start: "12:00", end: "15:00", startMinutes: 720, endMinutes: 900 },
      { id: "evening", label: "🌇 Sanje 4-7", start: "16:00", end: "19:00", startMinutes: 960, endMinutes: 1140 },
      { id: "night", label: "🌙 Raat 7-10", start: "19:00", end: "22:00", startMinutes: 1140, endMinutes: 1320 }
    ],
    SHOOT_TYPES: [
      { id: "wedding", label: "📸 Wedding" },
      { id: "pre_wedding", label: "💍 Pre-Wedding" },
      { id: "baby_family", label: "👶 Baby / Family" },
      { id: "portfolio_model", label: "💼 Portfolio / Model" },
      { id: "birthday_event", label: "🎂 Birthday / Event" },
      { id: "product_business", label: "🛍 Product / Business" }
    ],
    SHOOT_MODES: [
      { id: "indoor", label: "Indoor" },
      { id: "outdoor", label: "Outdoor" },
      { id: "studio", label: "Studio" }
    ],
    COVERAGE_OPTIONS: [
      { id: "photos_only", label: "📸 Photos Only" },
      { id: "photos_video", label: "🎥 Photos + Video" },
      { id: "video_only", label: "🎬 Video Only" }
    ],
    STYLE_OPTIONS: [
      { id: "cinematic", label: "Cinematic" },
      { id: "traditional", label: "Traditional" },
      { id: "candid", label: "Candid / Natural" },
      { id: "trendy_reels", label: "Reels / Trendy" }
    ],
    BUDGET_OPTIONS: [
      { id: "5k_10k", label: "5k-10k" },
      { id: "10k_25k", label: "10k-25k" },
      { id: "25k_50k", label: "25k-50k" },
      { id: "50k_plus", label: "50k+" }
    ]
  };

  // State Machine Step Constants
  const STEPS = {
    WELCOME: "WELCOME",
    SHOOT_MODE: "SHOOT_MODE",
    LOCATION: "LOCATION",
    COVERAGE: "COVERAGE",
    STYLE: "STYLE",
    BUDGET: "BUDGET",
    DATE: "DATE",
    TIME_SLOT: "TIME_SLOT",
    HOLD_CONFIRM: "HOLD_CONFIRM",
    LEAD_NAME: "LEAD_NAME",
    LEAD_MOBILE: "LEAD_MOBILE",
    WAITING_LIST_ASK: "WAITING_LIST_ASK",
    WAITING_LIST_NAME: "WAITING_LIST_NAME",
    WAITING_LIST_MOBILE: "WAITING_LIST_MOBILE",
    COMPLETED: "COMPLETED"
  };

  // Chat State Object
  const state = {
    isOpen: false,
    hasUnread: true,
    currentStep: STEPS.WELCOME,
    isTyping: false,
    userLead: {
      shootType: "",
      shootEnvironment: "",
      location: "",
      coverage: "",
      style: "",
      budget: "",
      date: "",
      formattedDate: "",
      selectedSlot: null,
      name: "",
      mobile: ""
    },
    waitingLead: {
      name: "",
      mobile: "",
      wantedDate: "",
      wantedTimeSlot: "",
      shootType: ""
    }
  };

  // DOM Elements cache
  let dom = {};

  // --------------------------------------------------------------------------
  // Utility: Date parsing, formatting and validation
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
      displayStr: `${day} ${MONTH_NAMES[month - 1]}`
    };
  }

  function getTodayInKolkata() {
    const now = new Date();
    // Approximate local day in IST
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

  function parseTimeToMinutes(timeStr) {
    if (!timeStr) return 0;
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + (m || 0);
  }

  function formatMinutesTo12Hour(minutes) {
    const hours24 = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const period = hours24 >= 12 ? "PM" : "AM";
    const hours12 = hours24 % 12 || 12;
    const minsStr = mins > 0 ? `:${String(mins).padStart(2, "0")}` : "";
    return `${hours12}${minsStr} ${period}`;
  }

  // --------------------------------------------------------------------------
  // Admin Panel Data Sync & Availability Logic
  // --------------------------------------------------------------------------

  function getAdminAvailability() {
    try {
      const data = localStorage.getItem(CFG.STORAGE_KEYS.AVAILABILITY);
      if (data) return JSON.parse(data);
      // Pre-seed default block matching Karan's test scenario
      const initialSeed = [
        {
          id: "BL-seed-1",
          date: "15-12-2026",
          startTime: "09:00",
          endTime: "11:00",
          title: "Wedding Shoot",
          isFullDay: false,
          autoBlocked: false,
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(CFG.STORAGE_KEYS.AVAILABILITY, JSON.stringify(initialSeed));
      return initialSeed;
    } catch (e) {
      console.warn("Could not read availability from localStorage", e);
      return [];
    }
  }

  function saveAdminAvailability(slots) {
    try {
      localStorage.setItem(CFG.STORAGE_KEYS.AVAILABILITY, JSON.stringify(slots));
    } catch (e) {
      console.warn("Could not save availability to localStorage", e);
    }
  }

  function getAdminBookings() {
    try {
      const data = localStorage.getItem(CFG.STORAGE_KEYS.BOOKINGS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveAdminBooking(booking) {
    try {
      const bookings = getAdminBookings();
      bookings.unshift(booking);
      localStorage.setItem(CFG.STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    } catch (e) {
      console.warn("Could not save booking", e);
    }
  }

  function getAdminWaitingList() {
    try {
      const data = localStorage.getItem(CFG.STORAGE_KEYS.WAITING_LIST);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveAdminWaitingList(lead) {
    try {
      const list = getAdminWaitingList();
      list.unshift(lead);
      localStorage.setItem(CFG.STORAGE_KEYS.WAITING_LIST, JSON.stringify(list));
    } catch (e) {
      console.warn("Could not save waiting list", e);
    }
  }

  /**
   * BUFFER TIME RULE:
   * Event busy interval = [eventStart, eventEnd + 1 Hour (60 minutes)]
   * Requested slot interval = [slotStart, slotEnd]
   * Overlap condition: Math.max(slotStart, eventStart) < Math.min(slotEnd, eventEndExtended)
   */
  function isSlotBusy(slot, blockedEvents) {
    const slotStart = slot.startMinutes;
    const slotEnd = slot.endMinutes;

    for (const evt of blockedEvents) {
      if (evt.isFullDay) {
        return { isBusy: true, event: evt };
      }
      const evtStart = parseTimeToMinutes(evt.startTime);
      const evtEnd = parseTimeToMinutes(evt.endTime);
      const evtEndWithBuffer = evtEnd + (CFG.BUFFER_HOURS * 60);

      // Check overlap
      const overlapStart = Math.max(slotStart, evtStart);
      const overlapEnd = Math.min(slotEnd, evtEndWithBuffer);

      if (overlapStart < overlapEnd) {
        return { isBusy: true, event: evt };
      }
    }
    return { isBusy: false, event: null };
  }

  /**
   * Get busy status for all 4 slots on a specific date (DD-MM-YYYY)
   */
  function checkDateAvailability(dateStandardStr) {
    const allBlocks = getAdminAvailability();
    const dateBlocks = allBlocks.filter((b) => b.date === dateStandardStr);

    const slotResults = CFG.TIME_SLOTS.map((slot) => {
      const check = isSlotBusy(slot, dateBlocks);
      return {
        slot,
        isBusy: check.isBusy,
        blockingEvent: check.event
      };
    });

    const freeSlots = slotResults.filter((r) => !r.isBusy).map((r) => r.slot);
    const busySlots = slotResults.filter((r) => r.isBusy);

    return {
      date: dateStandardStr,
      isFullDayBusy: freeSlots.length === 0,
      freeSlots,
      busySlots,
      slotResults
    };
  }

  /**
   * Find next 3 free dates within next 7-14 days
   */
  function findUpcomingFreeDates(startDateParsed) {
    const results = [];
    const baseDate = new Date(startDateParsed.dateObj.getTime());

    for (let i = 1; i <= 14 && results.length < 3; i++) {
      const nextDate = new Date(baseDate.getTime() + i * 24 * 3600000);
      const d = nextDate.getDate();
      const m = nextDate.getMonth() + 1;
      const y = nextDate.getFullYear();
      const std = `${String(d).padStart(2, "0")}-${String(m).padStart(2, "0")}-${y}`;
      const avail = checkDateAvailability(std);

      if (avail.freeSlots.length > 0) {
        results.push({
          dateStandard: std,
          displayDate: `${d} ${MONTH_NAMES[m - 1]}`,
          freeSlots: avail.freeSlots,
          isAllFree: avail.freeSlots.length === CFG.TIME_SLOTS.length
        });
      }
    }
    return results;
  }

  // --------------------------------------------------------------------------
  // UI Rendering & DOM Generation
  // --------------------------------------------------------------------------

  function initChatbotUI() {
    // Avoid double injection
    if (document.getElementById("kp-chatbot-root")) return;

    const root = document.createElement("div");
    root.id = "kp-chatbot-root";
    root.innerHTML = `
      <!-- Launcher Button -->
      <button class="kp-chat-launcher" id="kpChatLauncher" aria-label="Open Karan Photography Chat">
        <span class="kp-launcher-icon-chat">
          <i class="fa-solid fa-comments"></i>
        </span>
        <span class="kp-launcher-icon-close">
          <i class="fa-solid fa-xmark"></i>
        </span>
        <span class="kp-chat-unread-dot" id="kpUnreadDot"></span>
        <div class="kp-chat-launcher-tooltip">
          <span>Shoot enquiry? <b>Chat with Karan</b></span>
        </div>
      </button>

      <!-- Chat Window -->
      <div class="kp-chat-window" id="kpChatWindow" role="dialog" aria-modal="true" aria-label="Karan Photography AI Assistant">
        <!-- Header -->
        <div class="kp-chat-header">
          <div class="kp-chat-header-info">
            <div class="kp-chat-avatar-wrapper">
              <img src="Karan shah.webp" alt="Karan Photography" class="kp-chat-avatar-img" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
              <span class="kp-chat-avatar-fallback" style="display:none;"><i class="fa-solid fa-camera"></i></span>
              <span class="kp-chat-online-indicator" title="Online"></span>
            </div>
            <div class="kp-chat-title-group">
              <h3>${CFG.PHOTOGRAPHER_NAME}</h3>
              <div class="kp-chat-subtitle">
                <span class="kp-dot-mini"></span>
                <span>Typically replies in 1-2 hours</span>
              </div>
            </div>
          </div>
          <div class="kp-chat-header-actions">
            <button class="kp-chat-header-btn" id="kpRestartBtn" title="Restart Chat">
              <i class="fa-solid fa-rotate-right"></i>
            </button>
            <button class="kp-chat-header-btn" id="kpCloseBtn" title="Minimize Chat">
              <i class="fa-solid fa-minus"></i>
            </button>
          </div>
        </div>

        <!-- Always-Visible Quick Actions Bar (Item 6) -->
        <div class="kp-chat-persistent-bar">
          <button class="kp-chat-persistent-btn" id="kpBarPortfolio">
            <i class="fa-solid fa-images"></i> 📷 Portfolio Juvo
          </button>
          <button class="kp-chat-persistent-btn" id="kpBarPackage">
            <i class="fa-solid fa-tag"></i> 💰 Package Juvo
          </button>
          <a href="https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Karan, mane shoot mate vaat karvi chhe')}" target="_blank" rel="noopener" class="kp-chat-persistent-btn" id="kpBarWhatsApp">
            <i class="fa-brands fa-whatsapp"></i> 📞 Karan Sathe Vaat Karo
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
              <span class="kp-typing-label">Karan Photography is typing...</span>
              <div class="kp-typing-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        </div>

        <!-- Chat Footer & Input Form -->
        <div class="kp-chat-footer">
          <form class="kp-chat-input-form" id="kpInputForm">
            <input type="text" class="kp-chat-input" id="kpTextInput" placeholder="Type a message or answer..." autocomplete="off">
            <button type="submit" class="kp-chat-send-btn" id="kpSendBtn" title="Send message">
              <i class="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    `;

    document.body.appendChild(root);

    // Cache elements
    dom = {
      root,
      launcher: document.getElementById("kpChatLauncher"),
      window: document.getElementById("kpChatWindow"),
      unreadDot: document.getElementById("kpUnreadDot"),
      closeBtn: document.getElementById("kpCloseBtn"),
      restartBtn: document.getElementById("kpRestartBtn"),
      chatBody: document.getElementById("kpChatBody"),
      typingRow: document.getElementById("kpTypingRow"),
      inputForm: document.getElementById("kpInputForm"),
      textInput: document.getElementById("kpTextInput"),
      barPortfolio: document.getElementById("kpBarPortfolio"),
      barPackage: document.getElementById("kpBarPackage"),
      barWhatsApp: document.getElementById("kpBarWhatsApp")
    };

    attachEventListeners();
    startChatFlow();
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

    // Convert newlines to breaks
    const formattedHtml = escapeHtml(text).replace(/\n/g, "<br>");

    let buttonsHtml = "";
    if (quickButtons && quickButtons.length > 0) {
      buttonsHtml = `<div class="kp-chat-quick-replies">`;
      quickButtons.forEach((btn, index) => {
        const btnClass = btn.className || "kp-quick-btn";
        const btnUrl = btn.url ? `href="${btn.url}" target="_blank" rel="noopener"` : "";
        const tag = btn.url ? "a" : "button";
        buttonsHtml += `<${tag} ${btnUrl} class="${btnClass}" data-btn-index="${index}">${btn.label}</${tag}>`;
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

    // Attach click events to quick buttons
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

  /**
   * Human-like typing simulation for 800ms - 1200ms before reply
   */
  function botReply(text, quickButtons = [], delayMs = null) {
    showTyping();
    const duration = delayMs || (800 + Math.floor(Math.random() * 400));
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
    // Reset lead data
    state.userLead = {
      shootType: "",
      shootEnvironment: "",
      location: "",
      coverage: "",
      style: "",
      budget: "",
      date: "",
      formattedDate: "",
      selectedSlot: null,
      name: "",
      mobile: ""
    };
    state.waitingLead = {
      name: "",
      mobile: "",
      wantedDate: "",
      wantedTimeSlot: "",
      shootType: ""
    };

    state.currentStep = STEPS.WELCOME;

    // Clear previous message rows except the typing row and date badge
    const rows = dom.chatBody.querySelectorAll(".kp-message-row");
    rows.forEach((r) => r.remove());

    // Step 1 - Welcome
    const welcomeText = "Kem cho! 🙏 Hu Karan Photography no assistant chu. Shu shoot karavvu chhe?";
    const shootTypeButtons = CFG.SHOOT_TYPES.map((st) => ({
      label: st.label,
      onClick: () => handleShootTypeSelect(st)
    }));

    botReply(welcomeText, shootTypeButtons, 600);
  }

  // Step 1 handler
  function handleShootTypeSelect(st) {
    appendUserMessage(st.label);
    state.userLead.shootType = st.label;
    state.currentStep = STEPS.SHOOT_MODE;

    // Step 2 Question 1
    const qText = "Shoot kya karvu chhe? Indoor / Outdoor / Studio?";
    const modeButtons = CFG.SHOOT_MODES.map((m) => ({
      label: m.label,
      onClick: () => handleShootModeSelect(m)
    }));
    botReply(qText, modeButtons);
  }

  // Step 2.1 handler: Shoot Mode
  function handleShootModeSelect(m) {
    appendUserMessage(m.label);
    state.userLead.shootEnvironment = m.label;
    state.currentStep = STEPS.LOCATION;

    // Step 2 Question 2: Location
    const qText = "Location kya chhe? Ahmedabad ma kya?\n(Example: SG Highway, Maninagar, Bopal, etc.)";
    botReply(qText);
  }

  // Step 2.2 handler: Location
  function handleLocationInput(text) {
    appendUserMessage(text);
    state.userLead.location = text.trim();
    state.currentStep = STEPS.COVERAGE;

    // Step 2 Question 3: Coverage
    const qText = "Photos + Video banne joiye chhe ke fakt Photos?";
    const coverageButtons = CFG.COVERAGE_OPTIONS.map((c) => ({
      label: c.label,
      onClick: () => handleCoverageSelect(c)
    }));
    botReply(qText, coverageButtons);
  }

  // Step 2.3 handler: Coverage
  function handleCoverageSelect(c) {
    appendUserMessage(c.label);
    state.userLead.coverage = c.label;
    state.currentStep = STEPS.STYLE;

    // Step 2 Question 4: Style
    const qText = "Tamne kevi style gamse?";
    const styleButtons = CFG.STYLE_OPTIONS.map((s) => ({
      label: s.label,
      onClick: () => handleStyleSelect(s)
    }));
    botReply(qText, styleButtons);
  }

  // Step 2.4 handler: Style
  function handleStyleSelect(s) {
    appendUserMessage(s.label);
    state.userLead.style = s.label;
    state.currentStep = STEPS.BUDGET;

    // Step 2 Question 5: Budget
    const qText = "Tamara budget shu chhe?";
    const budgetButtons = CFG.BUDGET_OPTIONS.map((b) => ({
      label: b.label,
      onClick: () => handleBudgetSelect(b)
    }));
    botReply(qText, budgetButtons);
  }

  // Step 2.5 handler: Budget -> Proceeds to Step 3 (Date)
  function handleBudgetSelect(b) {
    appendUserMessage(b.label);
    state.userLead.budget = b.label;
    state.currentStep = STEPS.DATE;

    // Step 3: Date
    const qText = "Shoot ni date kya chhe? DD-MM-YYYY ma lakho - jevu ke 15-12-2026";
    botReply(qText);
  }

  // Step 3 handler: Date Input & Validation
  function handleDateInput(rawText) {
    appendUserMessage(rawText);
    const parsed = parseDDMMYYYY(rawText);

    if (!parsed) {
      botReply(
        "Aapeli date barabar nathi lagti 🙏 Krupya valid date DD-MM-YYYY format ma lakho - jevu ke 15-12-2026."
      );
      return;
    }

    if (isDateInPast(parsed)) {
      botReply(
        "Aa date to vitai gai chhe 🙏 Krupya aavti kaal ke aagaami date DD-MM-YYYY format ma lakho (e.g. 15-12-2026)."
      );
      return;
    }

    state.userLead.date = parsed.standardStr;
    state.userLead.formattedDate = parsed.displayStr;
    state.currentStep = STEPS.TIME_SLOT;

    // Ask Time Slot
    const qText = `${parsed.displayStr} na roj ketla vagye shoot karvu chhe?`;
    const slotButtons = CFG.TIME_SLOTS.map((slot) => ({
      label: slot.label,
      onClick: () => handleTimeSlotSelect(slot)
    }));
    botReply(qText, slotButtons);
  }

  // --------------------------------------------------------------------------
  // Step 4: Availability Check Logic
  // --------------------------------------------------------------------------

  function handleTimeSlotSelect(slot) {
    appendUserMessage(slot.label);
    state.userLead.selectedSlot = slot;

    const dateStr = state.userLead.date;
    const formattedDate = state.userLead.formattedDate;
    const avail = checkDateAvailability(dateStr);

    // Find requested slot status
    const requestedCheck = avail.slotResults.find((r) => r.slot.id === slot.id);

    // CASE 1: FREE
    if (!requestedCheck || !requestedCheck.isBusy) {
      state.currentStep = STEPS.HOLD_CONFIRM;
      const msg = `🎉 Perfect! ${formattedDate}, ${slot.label} vagye Karan FREE chhe! Shu hu aa slot tamara mate hold par mukhu?`;
      const buttons = [
        {
          label: "YES",
          className: "kp-quick-btn btn-confirm-yes",
          onClick: () => handleHoldResponse(true)
        },
        {
          label: "NO",
          className: "kp-quick-btn btn-confirm-no",
          onClick: () => handleHoldResponse(false)
        }
      ];
      botReply(msg, buttons);
      return;
    }

    // CASE 2: BUSY (Slot is blocked)
    const evt = requestedCheck.blockingEvent;
    let busyTimeDisplay = "time busy chhe";
    if (evt) {
      if (evt.isFullDay) {
        busyTimeDisplay = "akho divas";
      } else if (evt.startTime && evt.endTime) {
        const sMin = parseTimeToMinutes(evt.startTime);
        const eMin = parseTimeToMinutes(evt.endTime);
        busyTimeDisplay = `${formatMinutesTo12Hour(sMin)} - ${formatMinutesTo12Hour(eMin)}`;
      }
    }

    // Check other free slots on the SAME date
    if (avail.freeSlots.length > 0) {
      const freeListText = avail.freeSlots.map((s) => `✅ ${s.label}`).join("\n");
      const msg = `😔 Sorry, aa time par Karan nu ek shoot chhe (${busyTimeDisplay}).\n\nPan ${formattedDate} na roj aa time FREE chhe:\n${freeListText}\n\nAa mathi koi time pasand karso?`;

      const buttons = avail.freeSlots.map((freeSlot) => ({
        label: freeSlot.label,
        onClick: () => handleTimeSlotSelect(freeSlot)
      }));

      buttons.push({
        label: "Biji Date Try Karvi Chhe",
        className: "kp-quick-btn btn-confirm-no",
        onClick: () => askForAnotherDate()
      });

      botReply(msg, buttons);
      return;
    }

    // CASE 3: FULL DAY IS BUSY
    const upcomingDates = findUpcomingFreeDates(parseDDMMYYYY(dateStr));
    let msg = `😔 ${formattedDate} akho divas booked chhe.`;

    if (upcomingDates.length > 0) {
      const datesLines = upcomingDates
        .map((ud) => {
          const slotsStr = ud.isAllFree ? "Akho divas FREE" : ud.freeSlots.map((s) => s.label.replace(/^[^\s]+\s*/, "")).join(", ");
          return `✅ ${ud.displayDate} - ${slotsStr}`;
        })
        .join("\n");

      msg += `\n\nPan aagaami FREE dates aa chhe:\n${datesLines}\n\nAa mathi koi date pasand karso?`;

      const buttons = upcomingDates.map((ud) => ({
        label: `📅 ${ud.displayDate}`,
        onClick: () => {
          appendUserMessage(ud.displayDate);
          state.userLead.date = ud.dateStandard;
          state.userLead.formattedDate = ud.displayDate;
          state.currentStep = STEPS.TIME_SLOT;

          const slotQ = `${ud.displayDate} na roj ketla vagye shoot karvu chhe?`;
          const sBtns = ud.freeSlots.map((s) => ({
            label: s.label,
            onClick: () => handleTimeSlotSelect(s)
          }));
          botReply(slotQ, sBtns);
        }
      }));

      buttons.push({
        label: "Na, Waiting List Ma Muko",
        className: "kp-quick-btn btn-confirm-no",
        onClick: () => startWaitingListFlow()
      });

      botReply(msg, buttons);
    } else {
      // If no upcoming free dates found in window
      startWaitingListFlow();
    }
  }

  function askForAnotherDate() {
    state.currentStep = STEPS.DATE;
    botReply("Koi vandho nai, biji date / time try karvu chhe? Shoot ni navi date DD-MM-YYYY ma lakho:");
  }

  function handleHoldResponse(isYes) {
    if (isYes) {
      appendUserMessage("YES");
      state.currentStep = STEPS.LEAD_NAME;
      botReply("Super! Booking mate tamaru naam shu chhe?");
    } else {
      appendUserMessage("NO");
      startWaitingListFlow();
    }
  }

  // --------------------------------------------------------------------------
  // Step 5: Lead Capture & Auto-Block
  // --------------------------------------------------------------------------

  function handleLeadNameInput(nameText) {
    appendUserMessage(nameText);
    const cleaned = nameText.trim();
    if (cleaned.length < 2) {
      botReply("Krupya tamaru puru naam lakho (at least 2 letters):");
      return;
    }

    state.userLead.name = cleaned;
    state.currentStep = STEPS.LEAD_MOBILE;
    botReply("Mobile number aapso?");
  }

  function handleLeadMobileInput(phoneText) {
    appendUserMessage(phoneText);
    const digitsOnly = phoneText.replace(/\D/g, "");
    // Standard Indian 10-digit check (may have 91 prefix)
    const validNumber = digitsOnly.length === 10 ? digitsOnly : (digitsOnly.length === 12 && digitsOnly.startsWith("91") ? digitsOnly.slice(2) : null);

    if (!validNumber || !/^[6-9]\d{9}$/.test(validNumber)) {
      botReply("Krupya valid 10-digit Indian mobile number lakho (e.g. 9876543210):");
      return;
    }

    state.userLead.mobile = validNumber;
    state.currentStep = STEPS.COMPLETED;

    // Create and save booking object
    const booking = {
      id: "BK-" + Date.now(),
      name: state.userLead.name,
      mobile: state.userLead.mobile,
      shootType: state.userLead.shootType,
      location: state.userLead.location,
      indoorOutdoor: state.userLead.shootEnvironment,
      photosVideo: state.userLead.coverage,
      style: state.userLead.style,
      budget: state.userLead.budget,
      date: state.userLead.date,
      timeSlot: state.userLead.selectedSlot ? state.userLead.selectedSlot.label : "",
      createdAt: new Date().toISOString()
    };

    saveAdminBooking(booking);

    // AUTO-BLOCK ON BOOKING:
    // Add that booking as a blocked slot in Availability so next user sees it busy
    if (state.userLead.selectedSlot) {
      const blockedSlot = {
        id: "AB-" + Date.now(),
        date: state.userLead.date,
        startTime: state.userLead.selectedSlot.start,
        endTime: state.userLead.selectedSlot.end,
        title: `Tentative Hold - ${booking.name}`,
        note: `Chatbot booking: ${booking.shootType} (${booking.location})`,
        isFullDay: false,
        autoBlocked: true,
        createdAt: new Date().toISOString()
      };
      const existingAvail = getAdminAvailability();
      existingAvail.push(blockedSlot);
      saveAdminAvailability(existingAvail);
    }

    // Confirmation Message
    const slotLabel = state.userLead.selectedSlot ? state.userLead.selectedSlot.label : "";
    const confirmMsg = `✅ Done! Tamari date ${state.userLead.formattedDate}, ${slotLabel} tentative hold par mukai gai chhe. Karan tamne 1-2 kalaak ma WhatsApp par contact karse. Thank you! 🙏`;

    // WhatsApp Message Link format specified in prompt
    const waText = `Hi Karan, mari booking: ${booking.name}, ${booking.shootType}, ${booking.date}, ${booking.timeSlot}, ${booking.location}`;
    const waUrl = `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

    const buttons = [
      {
        label: "📞 Karan ne WhatsApp Karo",
        className: "kp-quick-btn btn-whatsapp-action",
        url: waUrl
      },
      {
        label: "📷 Portfolio Juvo",
        className: "kp-quick-btn",
        onClick: () => openPortfolioSection()
      }
    ];

    botReply(confirmMsg, buttons);
  }

  // --------------------------------------------------------------------------
  // Step 6: Waiting List Flow
  // --------------------------------------------------------------------------

  function startWaitingListFlow() {
    state.currentStep = STEPS.WAITING_LIST_ASK;
    const msg = "Koi vandho nai, hu tamne Waiting List ma muki dau? Jo aa date khali thase to Karan tamne pehla call karse. Number aapso?";
    const buttons = [
      {
        label: "YES - Waiting List ma muko",
        className: "kp-quick-btn btn-confirm-yes",
        onClick: () => {
          appendUserMessage("YES - Waiting List ma muko");
          if (!state.userLead.name) {
            state.currentStep = STEPS.WAITING_LIST_NAME;
            botReply("Waiting list mate tamaru puru naam lakho:");
          } else if (!state.userLead.mobile) {
            state.waitingLead.name = state.userLead.name;
            state.currentStep = STEPS.WAITING_LIST_MOBILE;
            botReply("Mobile number aapso?");
          } else {
            finalizeWaitingList(state.userLead.name, state.userLead.mobile);
          }
        }
      },
      {
        label: "NO",
        className: "kp-quick-btn btn-confirm-no",
        onClick: () => {
          appendUserMessage("NO");
          state.currentStep = STEPS.COMPLETED;
          botReply(
            "Koi vandho nai! Tamne koi pan samaye kai puchhvu hoy to Karan sathe direct WhatsApp par vaat kari sako chho. 🙏",
            [
              {
                label: "📞 WhatsApp on " + CFG.DISPLAY_NUMBER,
                className: "kp-quick-btn btn-whatsapp-action",
                url: `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Karan, shoot enquiry mate vaat karvi chhe")}`
              }
            ]
          );
        }
      }
    ];
    botReply(msg, buttons);
  }

  function handleWaitingListNameInput(text) {
    appendUserMessage(text);
    const cleaned = text.trim();
    if (cleaned.length < 2) {
      botReply("Krupya valid naam lakho:");
      return;
    }
    state.waitingLead.name = cleaned;
    state.currentStep = STEPS.WAITING_LIST_MOBILE;
    botReply("Mobile number aapso?");
  }

  function handleWaitingListMobileInput(phoneText) {
    appendUserMessage(phoneText);
    const digitsOnly = phoneText.replace(/\D/g, "");
    const validNumber = digitsOnly.length === 10 ? digitsOnly : (digitsOnly.length === 12 && digitsOnly.startsWith("91") ? digitsOnly.slice(2) : null);

    if (!validNumber || !/^[6-9]\d{9}$/.test(validNumber)) {
      botReply("Krupya valid 10-digit mobile number lakho:");
      return;
    }

    state.waitingLead.mobile = validNumber;
    finalizeWaitingList(state.waitingLead.name, state.waitingLead.mobile);
  }

  function finalizeWaitingList(name, mobile) {
    state.currentStep = STEPS.COMPLETED;
    const targetDate = state.userLead.formattedDate || state.userLead.date || "requested date";

    const item = {
      id: "WL-" + Date.now(),
      name: name,
      mobile: mobile,
      wantedDate: state.userLead.date || "Flexible",
      wantedTimeSlot: state.userLead.selectedSlot ? state.userLead.selectedSlot.label : "Any Slot",
      shootType: state.userLead.shootType || "General Shoot",
      createdAt: new Date().toISOString()
    };

    saveAdminWaitingList(item);

    const msg = `✅ Done! Tamne Waiting List ma muki didha chhe. Jo ${targetDate} khali thase to Karan tamne pehla call karse. 🙏`;
    botReply(msg, [
      {
        label: "📞 WhatsApp Direct",
        className: "kp-quick-btn btn-whatsapp-action",
        url: `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Karan, mari waiting list enquiry: " + name + " for " + item.wantedDate)}`
      }
    ]);
  }

  // --------------------------------------------------------------------------
  // User Free Text Input Handler & Keyword Commands
  // --------------------------------------------------------------------------

  function handleUserTextInput(text) {
    if (!text || !text.trim() || state.isTyping) return;
    const raw = text.trim();
    const lower = raw.toLowerCase();

    // Global quick commands
    if (lower === "restart" || lower === "reset" || lower === "hi" || lower === "hello" || lower === "kem cho") {
      appendUserMessage(raw);
      startChatFlow();
      return;
    }

    if (lower.includes("price") || lower.includes("package") || lower.includes("rate") || lower.includes("cost") || lower.includes("bhav")) {
      appendUserMessage(raw);
      showPackageInfo();
      return;
    }

    if (lower.includes("portfolio") || lower.includes("gallery") || lower.includes("photo") || lower.includes("work")) {
      appendUserMessage(raw);
      openPortfolioSection();
      return;
    }

    if (lower.includes("human") || lower.includes("karan") || lower.includes("call") || lower.includes("phone") || lower.includes("talk")) {
      appendUserMessage(raw);
      botReply(
        "Karan sathe direct vaat karva mate WhatsApp par message karo:",
        [
          {
            label: "📞 WhatsApp Karan Direct",
            className: "kp-quick-btn btn-whatsapp-action",
            url: `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Karan, mane shoot mate vaat karvi chhe")}`
          }
        ]
      );
      return;
    }

    // Step-specific input routing
    switch (state.currentStep) {
      case STEPS.WELCOME:
        appendUserMessage(raw);
        state.userLead.shootType = raw;
        state.currentStep = STEPS.SHOOT_MODE;
        botReply("Shoot kya karvu chhe? Indoor / Outdoor / Studio?", CFG.SHOOT_MODES.map((m) => ({ label: m.label, onClick: () => handleShootModeSelect(m) })));
        break;

      case STEPS.SHOOT_MODE:
        handleShootModeSelect({ label: raw });
        break;

      case STEPS.LOCATION:
        handleLocationInput(raw);
        break;

      case STEPS.COVERAGE:
        handleCoverageSelect({ label: raw });
        break;

      case STEPS.STYLE:
        handleStyleSelect({ label: raw });
        break;

      case STEPS.BUDGET:
        handleBudgetSelect({ label: raw });
        break;

      case STEPS.DATE:
        handleDateInput(raw);
        break;

      case STEPS.TIME_SLOT:
        // Try to match a slot
        const matched = CFG.TIME_SLOTS.find((s) => s.label.toLowerCase().includes(lower) || s.id.toLowerCase().includes(lower));
        if (matched) {
          handleTimeSlotSelect(matched);
        } else {
          handleDateInput(raw);
        }
        break;

      case STEPS.HOLD_CONFIRM:
        if (lower.includes("yes") || lower.includes("ha") || lower.includes("haan") || lower.includes("sure")) {
          handleHoldResponse(true);
        } else {
          handleHoldResponse(false);
        }
        break;

      case STEPS.LEAD_NAME:
        handleLeadNameInput(raw);
        break;

      case STEPS.LEAD_MOBILE:
        handleLeadMobileInput(raw);
        break;

      case STEPS.WAITING_LIST_ASK:
        if (lower.includes("yes") || lower.includes("ha") || lower.includes("haan")) {
          state.currentStep = STEPS.WAITING_LIST_NAME;
          botReply("Waiting list mate tamaru puru naam lakho:");
        } else {
          state.currentStep = STEPS.COMPLETED;
          botReply("Koi vandho nai! Karan no contact: +91 6355 859 969 🙏");
        }
        break;

      case STEPS.WAITING_LIST_NAME:
        handleWaitingListNameInput(raw);
        break;

      case STEPS.WAITING_LIST_MOBILE:
        handleWaitingListMobileInput(raw);
        break;

      case STEPS.COMPLETED:
        appendUserMessage(raw);
        botReply("Thank you! Navu booking sharu karva mate 'Restart' par click karo:", [
          {
            label: "🔄 Restart Chat",
            className: "kp-quick-btn",
            onClick: () => startChatFlow()
          }
        ]);
        break;

      default:
        appendUserMessage(raw);
        botReply("Got it! Shoot mate tamare date fix karvi hoy to date lakho DD-MM-YYYY ma:");
        break;
    }
  }

  // --------------------------------------------------------------------------
  // Quick Actions Bar Actions (Item 6)
  // --------------------------------------------------------------------------

  function showPackageInfo() {
    botReply(
      `💰 Karan Photography Packages:\n\n${CFG.PACKAGE_TEXT}`,
      [
        {
          label: "📸 Shoot Book Karo",
          className: "kp-quick-btn",
          onClick: () => startChatFlow()
        },
        {
          label: "📞 WhatsApp par Puchho",
          className: "kp-quick-btn btn-whatsapp-action",
          url: `https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Karan, package quotation mate vaat karvi chhe")}`
        }
      ]
    );
  }

  function openPortfolioSection() {
    // If portfolio element exists on page, scroll to it
    const targets = ["#films", "#gallery", "#story", ".gallery", ".films"];
    let found = false;
    for (const selector of targets) {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        found = true;
        break;
      }
    }
    botReply(
      "📸 Tame website par portfolio gallery and films joi sako chho! Koi specific shoot style gamti hoy to amne janavjo.",
      [
        {
          label: "Explore Gallery Page",
          className: "kp-quick-btn",
          url: "gallery.html"
        },
        {
          label: "Explore Wedding Films",
          className: "kp-quick-btn",
          url: "films.html"
        }
      ]
    );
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

    // Form submit
    dom.inputForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const val = dom.textInput.value;
      if (val && val.trim()) {
        dom.textInput.value = "";
        handleUserTextInput(val);
      }
    });

    // Quick bar buttons
    dom.barPortfolio.addEventListener("click", openPortfolioSection);
    dom.barPackage.addEventListener("click", showPackageInfo);

    // Escape key to close
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.isOpen) {
        closeChatWindow();
      }
    });
  }

  // Auto initialize on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbotUI);
  } else {
    initChatbotUI();
  }

  // Export for testing / debugging
  window.KaranChatbot = {
    open: openChatWindow,
    close: closeChatWindow,
    restart: startChatFlow,
    checkAvailability: checkDateAvailability,
    getAdminAvailability: getAdminAvailability
  };
})();
