import { PRODUCTS, getProduct } from '@/data/products';
import type { Product } from '@/data/products';

export type Lang = 'en-IN' | 'hi-IN' | 'kn-IN';

export type CartOp =
  | { kind: 'add'; productId: string; quantity: number; unit: string; productName: string }
  | { kind: 'remove'; productId: string; productName: string }
  | { kind: 'clear' }
  | { kind: 'confirm' }
  | { kind: 'unknown' };

// Number words across English, Hindi (translit + Devanagari), Kannada (translit)
const NUMBER_WORDS: Record<string, number> = {
  // English
  a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
  eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, dozen: 12, half: 0.5,
  couple: 2, few: 3,
  // Hindi transliteration
  ek: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chah: 6, cheh: 6,
  saat: 7, aath: 8, nau: 9, dus: 10, das: 10, barah: 12, aadha: 0.5,
  // Hindi Devanagari
  'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पांच': 5, 'छह': 6, 'सात': 7, 'आठ': 8,
  'नौ': 9, 'दस': 10, 'आधा': 0.5,
  // Kannada transliteration
  ondu: 1, eradu: 2, moonu: 3, mooru: 3, nalku: 4, nalu: 4,aidu: 5, aaru: 6,
  elu: 7, entu: 8, omdu: 9, hatu: 10, hattu: 10, hanu: 0.5,
  // Kannada Devanagari not typical; Kannada script numerals as words
  'ಒಂದು': 1, 'ಎರಡು': 2, 'ಮೂರು': 3, 'ನಾಲ್ಕು': 4, 'ಐದು': 5, 'ಆರು': 6, 'ಏಳು': 7, 'ಎಂಟು': 8, 'ಹತ್ತು': 10,
};

const UNIT_WORDS = [
  'litre', 'liter', 'litres', 'liters', 'l', 'kg', 'kilo', 'kilos', 'kgs',
  'gram', 'grams', 'g', 'packet', 'packets', 'pack', 'packs', 'packetu',
  'bottle', 'bottles', 'tray', 'trays', 'dozen', 'piece', 'pieces', 'pcs',
  'box', 'boxes', 'bag', 'bags',
];

// Hindi/Kannada filler words that indicate intent or connect phrases
const REMOVE_WORDS = ['remove', 'delete', 'take out', 'remove the', 'hatao', 'hata', 'nikalo',
  'hatado', 'kadu', 'kaddu', 'togo', 'togeyiri', 'बिना', 'हटाओ', 'निकालो', 'हटा'];
const CLEAR_WORDS = ['clear cart', 'empty cart', 'cancel order', 'sab hatao', 'ellaa togo'];
const ADD_WORDS = ['add', 'chahiye', 'chahie', 'chaiye', 'mangao', 'mangwao', 'beku', 'beku',
  'kodi', 'order', 'want', 'need', 'get me', 'buy', 'लाओ', 'चाहिए', 'बेकु', 'बेकू'];
const CONFIRM_WORDS = ['confirm', 'yes confirm', 'place order', 'confirm order', 'haan confirm',
  'ok confirm', 'done confirm', 'pakka'];

export type ParsedItem = { product: Product; quantity: number; verb: 'add' | 'remove' };

export type ParseResult = {
  ops: CartOp[];
  items: ParsedItem[];
  intent: 'add' | 'remove' | 'clear' | 'confirm' | 'unknown';
};

function normalise(text: string): string {
  return text.toLowerCase().replace(/[.,!?]/g, ' ').replace(/\s+/g, ' ').trim();
}

function findProductsInTokens(tokens: string[]): { index: number; product: Product }[] {
  const found: { index: number; product: Product }[] = [];
  for (let i = 0; i < tokens.length; i++) {
    // try 3-word, 2-word, 1-word phrases
    for (const span of [3, 2, 1]) {
      if (i + span > tokens.length) continue;
      const phrase = tokens.slice(i, i + span).join(' ');
      const match = PRODUCTS.find((p) =>
        p.keywords.some((kw) => {
          const normKw = normalise(kw);
          if (normKw.includes(' ')) return phrase === normKw;
          return span === 1 && tokens[i] === normKw;
        })
      );
      if (match) {
        found.push({ index: i, product: match });
        i += span - 1;
        break;
      }
    }
  }
  return found;
}

function quantityBefore(tokens: string[], productIndex: number): number {
  // Walk backwards from the product, skip unit words, collect numbers
  let qty = 0;
  let i = productIndex - 1;
  let multiplier = 1;
  while (i >= 0) {
    const t = tokens[i];
    if (UNIT_WORDS.includes(t)) { i--; continue; }
    const n = NUMBER_WORDS[t];
    if (n !== undefined) {
      if (t === 'dozen' || t === 'barah' || t === 'hatu') multiplier = n === 12 ? 1 : 1;
      qty = n + qty;
      i--;
      continue;
    }
    break;
  }
  return qty * multiplier || 1;
}

// handle "1/2 kg" and digits like "2", "1.5"
function numericQuantity(tokens: string[], productIndex: number): number {
  let i = productIndex - 1;
  while (i >= 0 && UNIT_WORDS.includes(tokens[i])) i--;
  const t = tokens[i];
  if (t && /^\d+(\.\d+)?$/.test(t)) return parseFloat(t);
  // fraction like "1/2"
  const frac = tokens[i];
  if (frac && /^\d+\/\d+$/.test(frac)) {
    const [a, b] = frac.split('/').map(Number);
    return a / b;
  }
  return 0;
}

export function parseCommand(input: string): ParseResult {
  const text = normalise(input);
  if (!text) return { ops: [], items: [], intent: 'unknown' };

  if (CLEAR_WORDS.some((w) => text.includes(w))) {
    return { ops: [{ kind: 'clear' }], items: [], intent: 'clear' };
  }

  if (CONFIRM_WORDS.some((w) => text.includes(w)) && text.split(' ').length <= 4) {
    return { ops: [{ kind: 'confirm' }], items: [], intent: 'confirm' };
  }

  const tokens = text.split(' ');
  const found = findProductsInTokens(tokens);

  if (found.length === 0) {
    // maybe it was a number-only or gibberish utterance
    return { ops: [{ kind: 'unknown' }], items: [], intent: 'unknown' };
  }

  const items: ParsedItem[] = [];
  const ops: CartOp[] = [];

  for (const f of found) {
    // Determine the verb for this item: look backwards and forwards for add/remove words
    const windowStart = Math.max(0, f.index - 6);
    const windowEnd = Math.min(tokens.length, f.index + 4);
    const window = tokens.slice(windowStart, windowEnd).join(' ');
    const isRemove = REMOVE_WORDS.some((w) => window.includes(w));
    const verb: 'add' | 'remove' = isRemove ? 'remove' : 'add';

    const numQty = numericQuantity(tokens, f.index);
    const wordQty = numQty > 0 ? numQty : quantityBefore(tokens, f.index);
    const quantity = Math.max(1, Math.round(wordQty));

    items.push({ product: f.product, quantity, verb });
    if (verb === 'add') {
      ops.push({ kind: 'add', productId: f.product.id, quantity, unit: f.product.unit, productName: f.product.name });
    } else {
      ops.push({ kind: 'remove', productId: f.product.id, productName: f.product.name });
    }
  }

  return { ops, items, intent: items[0]?.verb ?? 'unknown' };
}
