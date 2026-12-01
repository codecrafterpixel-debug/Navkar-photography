// Karan Photography Quick Configuration File
// Karan can change WhatsApp Number, Package Prices, and Display Number here easily.

const WHATSAPP_NUMBER = "916355859969";
const DISPLAY_NUMBER = "+91 6355 859 969";
const AVAILABILITY_SOURCE = "Admin Panel";

const PACKAGE_PRICES = {
  wedding: "Starting ₹25,000",
  preWedding: "Starting ₹15,000",
  baby: "Starting ₹7,000",
  portfolio: "Starting ₹5,000",
  event: "Starting ₹8,000"
};

const PACKAGE_TEXT = "Wedding - Starting ₹25,000 | Pre-Wedding - Starting ₹15,000 | Baby Shoot - Starting ₹7,000 | Portfolio - Starting ₹5,000 | Event - Starting ₹8,000 | Final price shoot details par depend karse";

// Link into window object for seamless compatibility
if (typeof window !== "undefined") {
  window.WHATSAPP_NUMBER = WHATSAPP_NUMBER;
  window.DISPLAY_NUMBER = DISPLAY_NUMBER;
  window.AVAILABILITY_SOURCE = AVAILABILITY_SOURCE;
  window.PACKAGE_PRICES = PACKAGE_PRICES;
  window.PACKAGE_TEXT = PACKAGE_TEXT;

  // Sync with CHATBOT_CONFIG if loaded
  if (window.CHATBOT_CONFIG) {
    window.CHATBOT_CONFIG.WHATSAPP_NUMBER = WHATSAPP_NUMBER;
    window.CHATBOT_CONFIG.DISPLAY_NUMBER = DISPLAY_NUMBER;
    window.CHATBOT_CONFIG.AVAILABILITY_SOURCE = AVAILABILITY_SOURCE;
    window.CHATBOT_CONFIG.PACKAGE_TEXT = PACKAGE_TEXT;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    WHATSAPP_NUMBER,
    DISPLAY_NUMBER,
    AVAILABILITY_SOURCE,
    PACKAGE_PRICES,
    PACKAGE_TEXT
  };
}
