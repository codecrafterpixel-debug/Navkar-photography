// Navkar Photography Chatbot Configuration
// Update WhatsApp Numbers, Display Numbers, Studio Location, Package Prices, and Options here.

const CHATBOT_CONFIG = {
  PHOTOGRAPHER_NAME: "Navkar Photography",
  LOCATION: "Ahmedabad, Gujarat",
  STUDIO_ADDRESS: "8, Tarak Kunj Society, Nr. Vijaynagar Crossing Road, Naranpura, Ahmedabad",
  WHATSAPP_NUMBER: "917433067057",
  DISPLAY_NUMBER: "+91 74330 67057",
  SECONDARY_WHATSAPP_NUMBER: "919825698345",
  SECONDARY_DISPLAY_NUMBER: "+91 98256 98345",
  TIMEZONE: "Asia/Kolkata",

  // Packages display text
  PACKAGE_TEXT: "Wedding - Starting ₹25,000 | Pre-Wedding - Starting ₹15,000 | Religious Event - Starting ₹8,000 | Engagement / Reception - Starting ₹12,000 | Family / Other Event - Starting ₹8,000 | Final price depends on event details & requirements.",

  PACKAGES: [
    { name: "Wedding", price: "Starting ₹25,000" },
    { name: "Pre-Wedding", price: "Starting ₹15,000" },
    { name: "Religious Event", price: "Starting ₹8,000" },
    { name: "Engagement / Reception", price: "Starting ₹12,000" },
    { name: "Family / Other Event", price: "Starting ₹8,000" }
  ],

  // Event Types
  EVENT_TYPES: [
    { id: "wedding", label: { en: "📸 Wedding", hi: "📸 शादी (Wedding)", gu: "📸 લગ્ન (Wedding)" } },
    { id: "pre_wedding", label: { en: "💍 Pre-Wedding", hi: "💍 प्री-वेडिंग", gu: "💍 પ્રી-વેડિંગ" } },
    { id: "religious", label: { en: "🙏 Religious Event", hi: "🙏 धार्मिक कार्यक्रम", gu: "🙏 ધાર્મિક પ્રસંગ" } },
    { id: "engagement_reception", label: { en: "✨ Engagement / Reception", hi: "✨ सगाई / रिसेप्शन", gu: "✨ સગાઈ / રિસેપ્શન" } },
    { id: "birthday_family", label: { en: "🎂 Birthday / Family Event", hi: "🎂 जन्मदिन / पारिवारिक कार्यक्रम", gu: "🎂 જન્મદિવસ / કૌટુંબિક પ્રસંગ" } },
    { id: "other", label: { en: "🎉 Other Event", hi: "🎉 अन्य इवेंट", gu: "🎉 અન્ય પ્રસંગ" } }
  ],

  // Event Timings Options
  TIMING_OPTIONS: [
    { id: "morning", label: { en: "🌅 Morning (7 AM - 12 PM)", hi: "🌅 सुबह (7 AM - 12 PM)", gu: "🌅 સવાર (7 AM - 12 PM)" } },
    { id: "evening", label: { en: "🌇 Evening (4 PM - 8 PM)", hi: "🌇 शाम (4 PM - 8 PM)", gu: "🌇 સાંજ (4 PM - 8 PM)" } },
    { id: "full_day", label: { en: "📅 Full Day Event", hi: "📅 पूरा दिन (Full Day)", gu: "📅 આખો દિવસ (Full Day)" } }
  ],

  // Preferred Time to Connect / Discuss
  PREFERRED_TIME_OPTIONS: [
    { id: "pref_morning", label: { en: "🌤 Morning (10 AM - 1 PM)", hi: "🌤 सुबह (10 AM - 1 PM)", gu: "🌤 સવાર (10 AM - 1 PM)" } },
    { id: "pref_afternoon", label: { en: "☀️ Afternoon (1 PM - 5 PM)", hi: "☀️ दोपहर (1 PM - 5 PM)", gu: "☀️ બપોર (1 PM - 5 PM)" } },
    { id: "pref_evening", label: { en: "🌆 Evening (5 PM - 8 PM)", hi: "🌆 शाम (5 PM - 8 PM)", gu: "🌆 સાંજ (5 PM - 8 PM)" } },
    { id: "pref_anytime", label: { en: "🕒 Anytime", hi: "🕒 कभी भी", gu: "🕒 ગમે ત્યારે" } }
  ],

  // Preferred Budget Options
  BUDGET_OPTIONS: [
    { id: "10k_25k", label: "₹10,000 - ₹25,000" },
    { id: "25k_50k", label: "₹25,000 - ₹50,000" },
    { id: "50k_100k", label: "₹50,000 - ₹1,00,000" },
    { id: "100k_plus", label: "₹1,00,000+" },
    { id: "discuss", label: { en: "💬 Discuss on Call", hi: "💬 कॉल पर बात करें", gu: "💬 કોલ પર વાત કરો" } }
  ],

  // Storage Keys
  STORAGE_KEYS: {
    BOOKINGS: "navkar_admin_bookings",
    LEGACY_BOOKINGS: "karan_admin_bookings",
    WAITING_LIST: "navkar_admin_waiting_list",
    LEGACY_WAITING_LIST: "karan_admin_waiting_list"
  }
};

// Global exports for both module and non-module environments
if (typeof window !== "undefined") {
  window.CHATBOT_CONFIG = CHATBOT_CONFIG;
  window.WHATSAPP_NUMBER = CHATBOT_CONFIG.WHATSAPP_NUMBER;
  window.DISPLAY_NUMBER = CHATBOT_CONFIG.DISPLAY_NUMBER;
  window.SECONDARY_WHATSAPP_NUMBER = CHATBOT_CONFIG.SECONDARY_WHATSAPP_NUMBER;
  window.SECONDARY_DISPLAY_NUMBER = CHATBOT_CONFIG.SECONDARY_DISPLAY_NUMBER;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CHATBOT_CONFIG;
}
