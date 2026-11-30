import type { Lang } from '@/lib/parser';

type Strings = {
  tagline: string;
  greeting: string;
  listenPrompt: string;
  listening: string;
  processing: string;
  tapToSpeak: string;
  tapToStop: string;
  addedAll: (names: string[]) => string;
  removed: (name: string) => string;
  cleared: string;
  cartEmpty: string;
  unavailable: (name: string, alt: string | null, altName: string) => string;
  acceptAlt: string;
  rejectAlt: string;
  checkoutTotal: (total: string) => string;
  confirmPrompt: string;
  orderPlaced: (id: string, eta: string) => string;
  preparing: string;
  notUnderstood: string;
  micDenied: string;
  micUnsupported: string;
  popular: string;
  yourCart: string;
  subtotal: string;
  delivery: string;
  total: string;
  checkout: string;
  keepShopping: string;
  placeOrder: string;
  orderSummary: string;
  deliverTo: string;
  sampleAddress: string;
  confirmOrder: string;
  orderConfirmed: string;
  speakAddress: string;
  quantity: string;
  voiceNote: string;
  outOfStock: string;
  inStock: string;
};

const en: Strings = {
  tagline: "Just Say It. We'll Deliver It.",
  greeting: 'Hi! What would you like to order today?',
  listenPrompt: 'Tap the mic and speak naturally — for example, "I need one litre milk, two bread packets and six eggs."',
  listening: 'Listening…',
  processing: 'Thinking…',
  tapToSpeak: 'Tap to speak',
  tapToStop: 'Tap to stop',
  addedAll: (names) => `I've added ${names.join(', ')}. Would you like anything else?`,
  removed: (name) => `I've removed ${name} from your cart.`,
  cleared: 'Your cart is cleared.',
  cartEmpty: 'Your cart is empty. Just say what you need!',
  unavailable: (name, alt, altName) =>
    alt ? `Sorry, ${name} is out of stock. Would you like ${altName} instead?` : `Sorry, ${name} is out of stock right now.`,
  acceptAlt: 'Yes, add the alternative',
  rejectAlt: 'No, skip it',
  checkoutTotal: (total) => `Your total comes to ${total}. Shall I confirm the order?`,
  confirmPrompt: 'Say "confirm" to place your order.',
  orderPlaced: (id, eta) => `Order ${id} confirmed! It will arrive in about ${eta}.`,
  preparing: 'Preparing your order…',
  notUnderstood: "Sorry, I didn't catch that. Could you say it again?",
  micDenied: 'Microphone access was denied. Please allow it in your browser settings, or type your order below.',
  micUnsupported: 'Speech recognition is not supported in this browser. You can type your order instead.',
  popular: 'Popular right now',
  yourCart: 'Your Cart',
  subtotal: 'Subtotal',
  delivery: 'Delivery fee',
  total: 'Total',
  checkout: 'Proceed to checkout',
  keepShopping: 'Keep shopping',
  placeOrder: 'Confirm order',
  orderSummary: 'Order summary',
  deliverTo: 'Deliver to',
  sampleAddress: 'Flat 402, Sobha Jasmine, Whitefield, Bengaluru 560066',
  confirmOrder: 'Confirm order',
  orderConfirmed: 'Order confirmed',
  speakAddress: 'Speaking your total…',
  quantity: 'Qty',
  voiceNote: 'Add more items by voice',
  outOfStock: 'Out of stock',
  inStock: 'In stock',
};

const hi: Strings = {
  tagline: 'बस बोलिए। हम पहुंचा देंगे।',
  greeting: 'नमस्ते! आज आप क्या ऑर्डर करना चाहेंगे?',
  listenPrompt: 'माइक दबाएँ और स्वाभाविक रूप से बोलें — जैसे, "एक लीटर दूध और दो ब्रेड पैकेट चाहिए।"',
  listening: 'सुन रहा हूँ…',
  processing: 'सोच रहा हूँ…',
  tapToSpeak: 'बोलने के लिए दबाएँ',
  tapToStop: 'रोकने के लिए दबाएँ',
  addedAll: (names) => `मैंने ${names.join(', ')} जोड़ दिया। और कुछ चाहिए?`,
  removed: (name) => `मैंने ${name} कार्ट से हटा दिया।`,
  cleared: 'आपकी कार्ट खाली कर दी गई है।',
  cartEmpty: 'आपकी कार्ट खाली है। बस बताइए आपको क्या चाहिए!',
  unavailable: (name, alt, altName) =>
    alt ? `माफ़ कीजिए, ${name} स्टॉक में नहीं है। क्या आप ${altName} लेना चाहेंगे?` : `माफ़ कीजिए, ${name} अभी स्टॉक में नहीं है।`,
  acceptAlt: 'हाँ, विकल्प जोड़ें',
  rejectAlt: 'नहीं, छोड़ दें',
  checkoutTotal: (total) => `आपका कुल ${total} हुआ। क्या मैं ऑर्डर कन्फ़र्म करूँ?`,
  confirmPrompt: 'ऑर्डर देने के लिए "कन्फ़र्म" कहें।',
  orderPlaced: (id, eta) => `ऑर्डर ${id} कन्फ़र्म! यह लगभग ${eta} में पहुंच जाएगा।`,
  preparing: 'आपका ऑर्डर तैयार हो रहा है…',
  notUnderstood: 'माफ़ कीजिए, मैं समझ नहीं पाया। क्या आप दोबारा बोल सकते हैं?',
  micDenied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग में अनुमति दें, या नीचे टाइप करें।',
  micUnsupported: 'इस ब्राउज़र में वॉइस रिकग्निशन उपलब्ध नहीं है। आप टाइप करके ऑर्डर कर सकते हैं।',
  popular: 'अभी लोकप्रिय',
  yourCart: 'आपकी कार्ट',
  subtotal: 'उप-योग',
  delivery: 'डिलीवरी शुल्क',
  total: 'कुल',
  checkout: 'चेकआउट करें',
  keepShopping: 'और खरीदारी करें',
  placeOrder: 'ऑर्डर कन्फ़र्म करें',
  orderSummary: 'ऑर्डर सारांश',
  deliverTo: 'डिलीवरी पता',
  sampleAddress: 'फ्लैट 402, शोभा जैस्मीन, व्हाइटफील्ड, बेंगलुरु 560066',
  confirmOrder: 'ऑर्डर कन्फ़र्म करें',
  orderConfirmed: 'ऑर्डर कन्फ़र्म हो गया',
  speakAddress: 'आपका कुल बोल रहा हूँ…',
  quantity: 'मात्रा',
  voiceNote: 'बोलकर और चीज़ें जोड़ें',
  outOfStock: 'स्टॉक में नहीं',
  inStock: 'स्टॉक में',
};

const kn: Strings = {
  tagline: 'ಹೇಳಿ. ನಾವು ತಲುಪಿಸುತ್ತೇವೆ.',
  greeting: 'ನಮಸ್ಕಾರ! ಇಂದು ಏನು ಆರ್ಡರ್ ಮಾಡಬೇಕು?',
  listenPrompt: 'ಮೈಕ್ ಒತ್ತಿ ಮತ್ತು ಸಹಜವಾಗಿ ಮಾತನಾಡಿ — ಉದಾಹರಣೆಗೆ, "ಒಂದು ಲೀಟರ್ ಹಾಲು ಮತ್ತು ಎರಡು ಪ್ಯಾಕೆಟ್ ಬ್ರೆಡ್ ಬೇಕು."',
  listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ…',
  processing: 'ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ…',
  tapToSpeak: 'ಮಾತನಾಡಲು ಒತ್ತಿ',
  tapToStop: 'ನಿಲ್ಲಿಸಲು ಒತ್ತಿ',
  addedAll: (names) => `${names.join(', ')} ಸೇರಿಸಿದ್ದೇನೆ. ಇನ್ನೇನಾದರೂ ಬೇಕೇ?`,
  removed: (name) => `${name} ಅನ್ನು ಕಾರ್ಟ್‌ನಿಂದ ತೆಗೆದಿದ್ದೇನೆ.`,
  cleared: 'ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿ ಮಾಡಲಾಗಿದೆ.',
  cartEmpty: 'ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ. ಏನು ಬೇಕು ಎಂದು ಹೇಳಿ!',
  unavailable: (name, alt, altName) =>
    alt ? `ಕ್ಷಮಿಸಿ, ${name} ಸ್ಟಾಕ್‌ನಲ್ಲಿ ಇಲ್ಲ. ${altName} ಬೇಕೇ?` : `ಕ್ಷಮಿಸಿ, ${name} ಈಗ ಸ್ಟಾಕ್‌ನಲ್ಲಿ ಇಲ್ಲ.`,
  acceptAlt: 'ಹೌದು, ಪರ್ಯಾಯ ಸೇರಿಸಿ',
  rejectAlt: 'ಇಲ್ಲ, ಬೇಡ',
  checkoutTotal: (total) => `ಒಟ್ಟು ${total}. ಆರ್ಡರ್ ದೃಢೀಕರಿಸಬೇಕೇ?`,
  confirmPrompt: 'ಆರ್ಡರ್ ಮಾಡಲು "ಕನ್ಫರ್ಮ್" ಎಂದು ಹೇಳಿ.',
  orderPlaced: (id, eta) => `ಆರ್ಡರ್ ${id} ದೃಢೀಕೃತ! ಸುಮಾರು ${eta} ನಲ್ಲಿ ಬರುತ್ತದೆ.`,
  preparing: 'ನಿಮ್ಮ ಆರ್ಡರ್ ತಯಾರಾಗುತ್ತಿದೆ…',
  notUnderstood: 'ಕ್ಷಮಿಸಿ, ಅರ್ಥವಾಗಲಿಲ್ಲ. ಮತ್ತೊಮ್ಮೆ ಹೇಳಬಲ್ಲಿರಾ?',
  micDenied: 'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ, ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
  micUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ಟೈಪ್ ಮಾಡಿ ಆರ್ಡರ್ ಮಾಡಬಹುದು.',
  popular: 'ಈಗ ಜನಪ್ರಿಯ',
  yourCart: 'ನಿಮ್ಮ ಕಾರ್ಟ್',
  subtotal: 'ಉಪಮೊತ್ತ',
  delivery: 'ಡೆಲಿವರಿ ಶುಲ್ಕ',
  total: 'ಒಟ್ಟು',
  checkout: 'ಚೆಕ್ಔಟ್‌ಗೆ ಹೋಗಿ',
  keepShopping: 'ಖರೀದಿ ಮುಂದುವರಿಸಿ',
  placeOrder: 'ಆರ್ಡರ್ ದೃಢೀಕರಿಸಿ',
  orderSummary: 'ಆರ್ಡರ್ ಸಾರಾಂಶ',
  deliverTo: 'ವಿತರಣಾ ವಿಳಾಸ',
  sampleAddress: 'ಫ್ಲಾಟ್ 402, ಶೋಭಾ ಜಾಸ್ಮಿನ್, ವೈಟ್‌ಫೀಲ್ಡ್, ಬೆಂಗಳೂರು 560066',
  confirmOrder: 'ಆರ್ಡರ್ ದೃಢೀಕರಿಸಿ',
  orderConfirmed: 'ಆರ್ಡರ್ ದೃಢೀಕೃತವಾಗಿದೆ',
  speakAddress: 'ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಹೇಳುತ್ತಿದ್ದೇನೆ…',
  quantity: 'ಪ್ರಮಾಣ',
  voiceNote: 'ಧ್ವನಿಯಿಂದ ಇನ್ನಷ್ಟು ಸೇರಿಸಿ',
  outOfStock: 'ಸ್ಟಾಕ್ ಇಲ್ಲ',
  inStock: 'ಸ್ಟಾಕ್ ಇದೆ',
};

const STRINGS: Record<Lang, Strings> = { 'en-IN': en, 'hi-IN': hi, 'kn-IN': kn };

export function stringsFor(lang: Lang): Strings {
  return STRINGS[lang] ?? en;
}

export type { Strings };

export function formatINR(n: number): string {
  return `₹${n.toLocaleString('en-IN')}`;
}

// BCP-47 tags for the speech recognition / synthesis engines
export const SPEECH_LANG: Record<Lang, string> = {
  'en-IN': 'en-IN',
  'hi-IN': 'hi-IN',
  'kn-IN': 'kn-IN',
};

export const LANG_LABEL: Record<Lang, string> = {
  'en-IN': 'English',
  'hi-IN': 'हिंदी',
  'kn-IN': 'ಕನ್ನಡ',
};
