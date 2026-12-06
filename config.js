// Navkar Photography Quick Configuration File
// Update WhatsApp Numbers, Studio Location, Package Prices, and Display Numbers here easily.

const WHATSAPP_NUMBER = "917433067057";
const DISPLAY_NUMBER = "+91 74330 67057";
const SECONDARY_WHATSAPP_NUMBER = "919825698345";
const SECONDARY_DISPLAY_NUMBER = "+91 98256 98345";
const STUDIO_LOCATION = "8, Tarak Kunj Society, Nr. Vijaynagar Crossing Road, Naranpura, Ahmedabad";

const PACKAGE_PRICES = {
  wedding: "Starting ₹25,000",
  preWedding: "Starting ₹15,000",
  religious: "Starting ₹8,000",
  engagement: "Starting ₹12,000",
  event: "Starting ₹8,000"
};

const PACKAGE_TEXT = "Wedding - Starting ₹25,000 | Pre-Wedding - Starting ₹15,000 | Religious Event - Starting ₹8,000 | Engagement / Reception - Starting ₹12,000 | Family / Other Event - Starting ₹8,000 | Final price depends on event details & requirements.";

// Link into window object for seamless compatibility
if (typeof window !== "undefined") {
  window.WHATSAPP_NUMBER = WHATSAPP_NUMBER;
  window.DISPLAY_NUMBER = DISPLAY_NUMBER;
  window.SECONDARY_WHATSAPP_NUMBER = SECONDARY_WHATSAPP_NUMBER;
  window.SECONDARY_DISPLAY_NUMBER = SECONDARY_DISPLAY_NUMBER;
  window.STUDIO_LOCATION = STUDIO_LOCATION;
  window.PACKAGE_PRICES = PACKAGE_PRICES;
  window.PACKAGE_TEXT = PACKAGE_TEXT;

  // Sync with CHATBOT_CONFIG if loaded
  if (window.CHATBOT_CONFIG) {
    window.CHATBOT_CONFIG.WHATSAPP_NUMBER = WHATSAPP_NUMBER;
    window.CHATBOT_CONFIG.DISPLAY_NUMBER = DISPLAY_NUMBER;
    window.CHATBOT_CONFIG.SECONDARY_WHATSAPP_NUMBER = SECONDARY_WHATSAPP_NUMBER;
    window.CHATBOT_CONFIG.SECONDARY_DISPLAY_NUMBER = SECONDARY_DISPLAY_NUMBER;
    window.CHATBOT_CONFIG.STUDIO_ADDRESS = STUDIO_LOCATION;
    window.CHATBOT_CONFIG.PACKAGE_TEXT = PACKAGE_TEXT;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    WHATSAPP_NUMBER,
    DISPLAY_NUMBER,
    SECONDARY_WHATSAPP_NUMBER,
    SECONDARY_DISPLAY_NUMBER,
    STUDIO_LOCATION,
    PACKAGE_PRICES,
    PACKAGE_TEXT
  };
}
