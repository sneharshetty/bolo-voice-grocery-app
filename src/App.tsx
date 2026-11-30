import { useCallback, useMemo, useRef, useState } from 'react';
import HomeScreen from '@/components/HomeScreen';
import CartScreen from '@/components/CartScreen';
import CheckoutScreen from '@/components/CheckoutScreen';
import ConfirmationScreen from '@/components/ConfirmationScreen';
import type { CartLine } from '@/components/CartLines';
import { PRODUCTS, getProduct } from '@/data/products';
import { parseCommand } from '@/lib/parser';
import type { Lang } from '@/lib/parser';
import { stringsFor, formatINR, SPEECH_LANG } from '@/lib/i18n';
import { useSpeechRecognition, useSpeechSynthesis } from '@/lib/speech';

type Screen = 'home' | 'cart' | 'checkout' | 'confirmation';

type PendingAlternative = { productId: string; alternativeId: string };

const POPULAR_IDS = ['milk', 'bread', 'eggs', 'apple', 'atta', 'banana'];

export default function App() {
  const [lang, setLang] = useState<Lang>('en-IN');
  const [screen, setScreen] = useState<Screen>('home');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [response, setResponse] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [pendingAlt, setPendingAlt] = useState<PendingAlternative | null>(null);
  const [order, setOrder] = useState<{ id: string; etaMinutes: number; lines: CartLine[]; total: number } | null>(null);
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);

  const t = useMemo(() => stringsFor(lang), [lang]);
  const { speak } = useSpeechSynthesis(SPEECH_LANG[lang]);

  const respond = useCallback(
    (text: string) => {
      setResponse(text);
      speak(text);
    },
    [speak]
  );

  const cartRef = useRef(cart);
  cartRef.current = cart;
  const screenRef = useRef(screen);
  screenRef.current = screen;

  const subtotal = useMemo(() => cart.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0), [cart]);
  const deliveryFee = subtotal === 0 || subtotal >= 199 ? 0 : 25;
  const total = subtotal + deliveryFee;
  const cartCount = cart.length; // distinct products
  const totalQuantity = cart.reduce((n, l) => n + l.quantity, 0);

  // ---------- cart mutations ----------
  const addToCart = useCallback((productId: string, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      if (existing) {
        return prev.map((l) => (l.productId === productId ? { ...l, quantity: l.quantity + quantity } : l));
      }
      const p = getProduct(productId);
      if (!p) return prev;
      return [
        ...prev,
        { productId: p.id, name: p.name, emoji: p.emoji, unitPrice: p.price, unit: p.unit, quantity },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  // ---------- command handling ----------
  const handleCommand = useCallback(
    (transcript: string) => {
      const result = parseCommand(transcript);
      const currentCart = cartRef.current;

      // Voice-driven alternative acceptance: "yes"/"haan"/"okay" while an alternative is pending
      if (pendingAlt) {
        const yes = /\b(yes|yeah|ok|okay|sure|haan|ha|add it|sari|howdu|hogli|add)\b/i.test(transcript);
        const no = /\b(no|nope|nahi|illa|beda|skip|don't|dont)\b/i.test(transcript);
        if (yes && !no) {
          const alt = getProduct(pendingAlt.alternativeId);
          setPendingAlt(null);
          if (alt && alt.inventory > 0) {
            addToCart(alt.id, 1);
            respond(t.addedAll([`${alt.name}`]));
          }
          return;
        }
        if (no) {
          setPendingAlt(null);
          respond(t.removed(getProduct(pendingAlt.productId)?.name ?? 'item'));
          return;
        }
        // fall through and parse normally if neither matched
      }

      if (result.intent === 'confirm') {
        if (screenRef.current === 'checkout' && currentCart.length > 0) {
          confirmOrder(true);
        } else {
          respond(t.confirmPrompt);
        }
        return;
      }

      if (result.intent === 'clear') {
        setCart([]);
        respond(t.cleared);
        return;
      }

      if (result.intent === 'unknown') {
        respond(t.notUnderstood);
        return;
      }

      const addedNames: string[] = [];
      const removedNames: string[] = [];
      let unavailableNotice: string | null = null;

      for (const item of result.items) {
        if (item.verb === 'remove') {
          const inCart = currentCart.some((l) => l.productId === item.product.id);
          if (inCart) {
            removeFromCart(item.product.id);
            removedNames.push(item.product.name);
          } else {
            respond(`${item.product.name}: ${t.cartEmpty}`);
          }
          continue;
        }

        if (item.product.inventory <= 0) {
          const alt = item.product.alternativeId ? getProduct(item.product.alternativeId) : undefined;
          if (alt && alt.inventory > 0) {
            setPendingAlt({ productId: item.product.id, alternativeId: alt.id });
            unavailableNotice = t.unavailable(item.product.name, alt.id, alt.name);
          } else {
            unavailableNotice = t.unavailable(item.product.name, null, '');
          }
          continue;
        }

        const capped = Math.min(item.quantity, item.product.inventory);
        addToCart(item.product.id, capped);
        addedNames.push(`${item.quantity} ${item.product.unit}${item.quantity > 1 ? 's' : ''} of ${item.product.name}`);
      }

      if (addedNames.length > 0) {
        respond(t.addedAll(addedNames));
      } else if (removedNames.length > 0) {
        respond(t.removed(removedNames.join(', ')));
      } else if (unavailableNotice) {
        respond(unavailableNotice);
      }
    },
    [addToCart, removeFromCart, respond, t, pendingAlt]
  );

  const confirmOrder = useCallback(
    (viaVoice = false) => {
      if (cartRef.current.length === 0) return;
      if (!viaVoice) {
        // Tapped the confirm button — still read out the total and require a second voice confirm
        respond(t.checkoutTotal(formatINR(totalRef.current)));
        setAwaitingConfirmation(true);
        return;
      }
      // voice confirmation path
      if (awaitingConfirmationRef.current || screenRef.current === 'checkout') {
        const id = `BL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
        const eta = 20 + Math.floor(Math.random() * 11);
        const lines = cartRef.current;
        const totalNow = totalRef.current;
        setOrder({ id, etaMinutes: eta, lines, total: totalNow });
        setCart([]);
        setAwaitingConfirmation(false);
        setScreen('confirmation');
        respond(t.orderPlaced(id, `${eta} minutes`));
      }
    },
    [respond, t]
  );

  const totalRef = useRef(total);
  totalRef.current = total;
  const awaitingConfirmationRef = useRef(awaitingConfirmation);
  awaitingConfirmationRef.current = awaitingConfirmation;

  // ---------- speech recognition wiring ----------
  const handleError = useCallback(
    (code: 'not-allowed' | 'unsupported' | 'no-speech' | 'network' | 'other') => {
      if (code === 'not-allowed') {
        setMicError(t.micDenied);
        respond(t.micDenied);
      } else if (code === 'no-speech') {
        setMicError(null);
      } else if (code === 'network') {
        setMicError('Network error during speech recognition. Please try again or type your order.');
      } else {
        setMicError(t.notUnderstood);
      }
    },
    [t, respond]
  );

  const { listening, interim, start, stop, supported } = useSpeechRecognition({
    lang: SPEECH_LANG[lang],
    onFinalTranscript: handleCommand,
    onError: handleError,
  });

  const handleMicTap = useCallback(() => {
    setMicError(null);
    if (listening) {
      stop();
      return;
    }
    // When checking out, prime Bolo to ask for confirmation the first time
    if (screenRef.current === 'checkout' && !awaitingConfirmationRef.current) {
      respond(t.checkoutTotal(formatINR(totalRef.current)));
      setAwaitingConfirmation(true);
    }
    start();
  }, [listening, stop, start, respond, t]);

  const handleTextSubmit = useCallback(
    (text: string) => {
      setMicError(null);
      handleCommand(text);
    },
    [handleCommand]
  );

  const popular = useMemo(
    () => POPULAR_IDS.map((id) => getProduct(id)).filter((p): p is NonNullable<typeof p> => Boolean(p)),
    []
  );

  const cartTotalLabel = formatINR(total);

  // ---------- screens ----------
  if (screen === 'confirmation' && order) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <div className="mx-auto max-w-lg">
          <ConfirmationScreen
            orderId={order.id}
            etaMinutes={order.etaMinutes}
            total={order.total}
            lines={order.lines}
            labels={{
              orderConfirmed: t.orderConfirmed,
              preparing: t.preparing,
              total: t.total,
              sampleAddress: t.sampleAddress,
              deliverTo: t.deliverTo,
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-lg">
        {screen === 'home' && (
          <HomeScreen
            lang={lang}
            setLang={(l) => {
              setLang(l);
              setResponse(null);
              setMicError(null);
            }}
            greeting={t.greeting}
            tagline={t.tagline}
            listenPrompt={t.listenPrompt}
            listening={listening}
            listeningLabel={t.listening}
            tapToSpeakLabel={t.tapToSpeak}
            processing={false}
            interim={interim}
            response={response}
            micError={micError}
            micUnsupportedLabel={t.micUnsupported}
            supported={supported}
            onMicTap={handleMicTap}
            onTextSubmit={handleTextSubmit}
            popular={popular}
            popularLabel={t.popular}
            cartCount={cartCount}
            cartTotalLabel={cartTotalLabel}
            onOpenCart={() => setScreen('cart')}
          />
        )}

        {screen === 'cart' && (
          <CartScreen
            lines={cart}
            onInc={(id) => addToCart(id, 1)}
            onDec={(id) => {
              const line = cartRef.current.find((l) => l.productId === id);
              if (line && line.quantity > 1) setCart((prev) => prev.map((l) => (l.productId === id ? { ...l, quantity: l.quantity - 1 } : l)));
            }}
            onRemove={removeFromCart}
            onClear={() => {
              setCart([]);
              respond(t.cleared);
            }}
            onBack={() => setScreen('home')}
            onCheckout={() => {
              setAwaitingConfirmation(true);
              setScreen('checkout');
              respond(t.checkoutTotal(formatINR(total)));
            }}
            listening={listening}
            onMicTap={handleMicTap}
            response={response}
            interim={interim}
            labels={{
              yourCart: t.yourCart,
              subtotal: t.subtotal,
              delivery: t.delivery,
              total: t.total,
              checkout: t.checkout,
              keepShopping: t.keepShopping,
              voiceNote: t.voiceNote,
              cartEmpty: t.cartEmpty,
            }}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            total={total}
            cartTotalLabel={cartTotalLabel}
            cartCount={cartCount}
          />
        )}

        {screen === 'checkout' && (
          <CheckoutScreen
            lines={cart}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            total={total}
            onBack={() => {
              setAwaitingConfirmation(false);
              setScreen('cart');
            }}
            onConfirm={() => confirmOrder(false)}
            listening={listening}
            onMicTap={handleMicTap}
            response={response}
            labels={{
              orderSummary: t.orderSummary,
              deliverTo: t.deliverTo,
              sampleAddress: t.sampleAddress,
              subtotal: t.subtotal,
              delivery: t.delivery,
              total: t.total,
              confirmOrder: t.confirmOrder,
              voiceNote: t.voiceNote,
            }}
          />
        )}
      </div>
    </div>
  );
}
