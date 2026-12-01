// Karan Photography Chatbot Configuration
// Karan can update WhatsApp Number, Display Number, Package Prices, and Messages here.

const CHATBOT_CONFIG = {
  PHOTOGRAPHER_NAME: "Karan Photography",
  LOCATION: "Ahmedabad, Gujarat",
  WHATSAPP_NUMBER: "916355859969",
  DISPLAY_NUMBER: "+91 6355 859 969",
  AVAILABILITY_SOURCE: "Admin Panel",
  TIMEZONE: "Asia/Kolkata",
  BUFFER_HOURS: 1, // 1 Hour Buffer Time after every event for travel

  // Packages display text
  PACKAGE_TEXT: "Wedding - Starting ₹25,000 | Pre-Wedding - Starting ₹15,000 | Baby Shoot - Starting ₹7,000 | Portfolio - Starting ₹5,000 | Event - Starting ₹8,000 | Final price shoot details par depend karse",

  PACKAGES: [
    { name: "Wedding", price: "Starting ₹25,000" },
    { name: "Pre-Wedding", price: "Starting ₹15,000" },
    { name: "Baby Shoot", price: "Starting ₹7,000" },
    { name: "Portfolio", price: "Starting ₹5,000" },
    { name: "Event", price: "Starting ₹8,000" }
  ],

  // Defined Time Slots (24-hour format)
  TIME_SLOTS: [
    { id: "morning", label: "🌅 Savare 7-10", start: "07:00", end: "10:00", startMinutes: 420, endMinutes: 600 },
    { id: "afternoon", label: "☀️ Bapore 12-3", start: "12:00", end: "15:00", startMinutes: 720, endMinutes: 900 },
    { id: "evening", label: "🌇 Sanje 4-7", start: "16:00", end: "19:00", startMinutes: 960, endMinutes: 1140 },
    { id: "night", label: "🌙 Raat 7-10", start: "19:00", end: "22:00", startMinutes: 1140, endMinutes: 1320 }
  ],

  // Shoot Types
  SHOOT_TYPES: [
    { id: "wedding", label: "📸 Wedding" },
    { id: "pre_wedding", label: "💍 Pre-Wedding" },
    { id: "baby_family", label: "👶 Baby / Family" },
    { id: "portfolio_model", label: "💼 Portfolio / Model" },
    { id: "birthday_event", label: "🎂 Birthday / Event" },
    { id: "product_business", label: "🛍 Product / Business" }
  ],

  // Shoot Modes (Indoor/Outdoor/Studio)
  SHOOT_MODES: [
    { id: "indoor", label: "Indoor" },
    { id: "outdoor", label: "Outdoor" },
    { id: "studio", label: "Studio" }
  ],

  // Coverage
  COVERAGE_OPTIONS: [
    { id: "photos_only", label: "📸 Photos Only" },
    { id: "photos_video", label: "🎥 Photos + Video" },
    { id: "video_only", label: "🎬 Video Only" }
  ],

  // Styles
  STYLE_OPTIONS: [
    { id: "cinematic", label: "Cinematic" },
    { id: "traditional", label: "Traditional" },
    { id: "candid", label: "Candid / Natural" },
    { id: "trendy_reels", label: "Reels / Trendy" }
  ],

  // Budget
  BUDGET_OPTIONS: [
    { id: "5k_10k", label: "5k-10k" },
    { id: "10k_25k", label: "10k-25k" },
    { id: "25k_50k", label: "25k-50k" },
    { id: "50k_plus", label: "50k+" }
  ],

  // Storage Keys
  STORAGE_KEYS: {
    AVAILABILITY: "karan_admin_availability",
    BOOKINGS: "karan_admin_bookings",
    WAITING_LIST: "karan_admin_waiting_list"
  }
};

// Global exports for both module and non-module environments
if (typeof window !== "undefined") {
  window.CHATBOT_CONFIG = CHATBOT_CONFIG;
  window.WHATSAPP_NUMBER = CHATBOT_CONFIG.WHATSAPP_NUMBER;
  window.DISPLAY_NUMBER = CHATBOT_CONFIG.DISPLAY_NUMBER;
  window.AVAILABILITY_SOURCE = CHATBOT_CONFIG.AVAILABILITY_SOURCE;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CHATBOT_CONFIG;
}
