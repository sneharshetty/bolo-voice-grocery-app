export type Product = {
  id: string;
  name: string;
  emoji: string;
  price: number; // in INR
  unit: string;
  keywords: string[]; // matched against lowercase tokens across English/Hindi/Kannada
  category: 'dairy' | 'bakery' | 'produce' | 'staples' | 'household' | 'beverages';
  inventory: number; // stock count; 0 = unavailable
  alternativeId?: string; // suggested when unavailable
};

const P = (p: Product) => p;

export const PRODUCTS: Product[] = [
  P({
    id: 'milk', name: 'Milk', emoji: '🥛', price: 66, unit: 'litre', category: 'dairy',
    keywords: ['milk', 'doodh', 'dudh', 'haalu', 'haalu', 'milkhu', 'मिल्क'],
    inventory: 12,
  }),
  P({
    id: 'bread', name: 'Bread', emoji: '🍞', price: 45, unit: 'packet', category: 'bakery',
    keywords: ['bread', 'paav', 'pav', 'braed', 'डबलरोटी', 'double roti'],
    inventory: 8,
  }),
  P({
    id: 'eggs', name: 'Eggs', emoji: '🥚', price: 90, unit: 'tray of 6', category: 'dairy',
    keywords: ['egg', 'eggs', 'ande', 'anda', 'muttai', 'मांडी', 'मुट्टाई'],
    inventory: 5,
  }),
  P({
    id: 'atta', name: 'Aashirvaad Atta', emoji: '🌾', price: 240, unit: '5 kg', category: 'staples',
    keywords: ['atta', 'aata', 'atta maavu', 'गेहूं', 'wheat flour', 'flour', 'godhuma'],
    inventory: 6,
  }),
  P({
    id: 'rice', name: 'Sona Masoori Rice', emoji: '🍚', price: 180, unit: '5 kg', category: 'staples',
    keywords: ['rice', 'chawal', 'akki', 'anne', 'bhaat', 'चावल', 'sona masoori'],
    inventory: 0, // out of stock -> triggers availability flow
    alternativeId: 'basmati',
  }),
  P({
    id: 'basmati', name: 'India Gate Basmati Rice', emoji: '🍛', price: 320, unit: '5 kg', category: 'staples',
    keywords: ['basmati', 'basmathi', 'long grain rice'],
    inventory: 4,
  }),
  P({
    id: 'onion', name: 'Onions', emoji: '🧅', price: 42, unit: 'kg', category: 'produce',
    keywords: ['onion', 'onions', 'pyaaz', 'pyaj', 'eerulli', 'ulli', 'प्याज', 'नीरुल्लि'],
    inventory: 10,
  }),
  P({
    id: 'tomato', name: 'Tomatoes', emoji: '🍅', price: 36, unit: 'kg', category: 'produce',
    keywords: ['tomato', 'tomatoes', 'tamatar', 'tomato kayi', 'टमाटर'],
    inventory: 14,
  }),
  P({
    id: 'potato', name: 'Potatoes', emoji: '🥔', price: 34, unit: 'kg', category: 'produce',
    keywords: ['potato', 'potatoes', 'aloo', 'aalu', 'batate', 'आलू', 'बटाटे'],
    inventory: 9,
  }),
  P({
    id: 'apple', name: 'Apples', emoji: '🍎', price: 160, unit: 'kg', category: 'produce',
    keywords: ['apple', 'apples', 'seb', 'sebu', 'appl', 'सेब'],
    inventory: 7,
  }),
  P({
    id: 'banana', name: 'Bananas', emoji: '🍌', price: 50, unit: 'dozen', category: 'produce',
    keywords: ['banana', 'bananas', 'kela', 'kele', 'balekayi', 'bale hannu', 'केला'],
    inventory: 11,
  }),
  P({
    id: 'oil', name: 'Fortune Sunflower Oil', emoji: '🌻', price: 150, unit: 'litre', category: 'staples',
    keywords: ['oil', 'tel', 'enna', 'sunflower oil', 'cooking oil', 'तेल'],
    inventory: 8,
  }),
  P({
    id: 'sugar', name: 'Sugar', emoji: '🧂', price: 52, unit: 'kg', category: 'staples',
    keywords: ['sugar', 'cheeni', 'chini', 'sakkarai', 'sakkare', 'शक्कर', 'चीनी'],
    inventory: 13,
  }),
  P({
    id: 'salt', name: 'Tata Salt', emoji: '🧂', price: 28, unit: 'kg', category: 'staples',
    keywords: ['salt', 'namak', 'uppu', 'नमक', 'उप्पु'],
    inventory: 15,
  }),
  P({
    id: 'tea', name: 'Tata Tea Gold', emoji: '🍵', price: 140, unit: '250 g', category: 'beverages',
    keywords: ['tea', 'chai', 'chaaha', 'chaha', 'tea powder', 'चाय', 'टी'],
    inventory: 6,
  }),
  P({
    id: 'coffee', name: 'Nescafe Classic Coffee', emoji: '☕', price: 185, unit: '50 g', category: 'beverages',
    keywords: ['coffee', 'kaapi', 'kapi', 'cafe coffee', 'कॉफी', 'कापी'],
    inventory: 5,
  }),
  P({
    id: 'biscuits', name: 'Parle-G Biscuits', emoji: '🍪', price: 10, unit: 'pack', category: 'bakery',
    keywords: ['biscuit', 'biscuits', 'parle g', 'parle', 'biskoot', 'बिस्कुट'],
    inventory: 20,
  }),
  P({
    id: 'curd', name: 'Amul Curd', emoji: '🍶', price: 35, unit: '400 g', category: 'dairy',
    keywords: ['curd', 'dahi', 'mosaru', 'yogurt', 'thayir', 'दही', 'मोसरु'],
    inventory: 7,
  }),
  P({
    id: 'paneer', name: 'Amul Paneer', emoji: '🧀', price: 95, unit: '200 g', category: 'dairy',
    keywords: ['paneer', 'panir', 'cottage cheese', 'cheese', 'पनीर'],
    inventory: 3,
  }),
  P({
    id: 'dal', name: 'Toor Dal', emoji: '🫘', price: 165, unit: 'kg', category: 'staples',
    keywords: ['dal', 'daal', 'toor', 'thogari', 'tur dal', 'arhar', 'pappu', 'दाल', 'तूर'],
    inventory: 6,
  }),
  P({
    id: 'masala', name: 'Everest Garam Masala', emoji: '🌶️', price: 78, unit: '100 g', category: 'staples',
    keywords: ['masala', 'garam masala', 'spice', 'spices', 'मसाला'],
    inventory: 9,
  }),
  P({
    id: 'detergent', name: 'Surf Excel Detergent', emoji: '🧺', price: 210, unit: 'kg', category: 'household',
    keywords: ['detergent', 'surf', 'washing powder', 'sabun', 'soap', 'surf excel'],
    inventory: 6,
  }),
  P({
    id: 'toothpaste', name: 'Colgate Toothpaste', emoji: '🪥', price: 99, unit: '150 g', category: 'household',
    keywords: ['toothpaste', 'tooth paste', 'colgate', 'manjan', 'टूथपेस्ट'],
    inventory: 8,
  }),
  P({
    id: 'water', name: 'Bisleri Water', emoji: '💧', price: 20, unit: '1 L bottle', category: 'beverages',
    keywords: ['water', 'bisleri', 'paani', 'pani', 'neeru', 'पानी', 'नीरु'],
    inventory: 18,
  }),
];

export const OUT_OF_STOCK_DEMO = 'rice'; // rice starts unavailable so the availability flow is demonstrable

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
