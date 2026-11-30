import { ArrowLeft, Mic, Trash2 } from 'lucide-react';
import CartLines from '@/components/CartLines';
import type { CartLine } from '@/components/CartLines';
import { formatINR } from '@/lib/i18n';

type Props = {
  lines: CartLine[];
  onInc: (productId: string) => void;
  onDec: (productId: string) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  onBack: () => void;
  onCheckout: () => void;
  listening: boolean;
  onMicTap: () => void;
  response: string | null;
  interim: string;
  labels: {
    yourCart: string;
    subtotal: string;
    delivery: string;
    total: string;
    checkout: string;
    keepShopping: string;
    voiceNote: string;
    cartEmpty: string;
  };
  subtotal: number;
  deliveryFee: number;
  total: number;
  cartTotalLabel: string;
  cartCount: number;
};

export default function CartScreen(props: Props) {
  const empty = props.lines.length === 0;
  const L = props.labels;

  return (
    <div className="flex flex-col gap-4 px-4 pb-40 pt-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={props.onBack}
          className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-700"
          aria-label="Back"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-extrabold text-neutral-900">{L.yourCart}</h1>
        <button
          type="button"
          onClick={props.onClear}
          className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-500"
          aria-label="Clear cart"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {empty ? (
        <p className="mx-auto mt-16 max-w-sm text-center text-lg text-neutral-500">{L.cartEmpty}</p>
      ) : (
        <CartLines lines={props.lines} onInc={props.onInc} onDec={props.onDec} onRemove={props.onRemove} />
      )}

      {props.response && (
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Bolo</p>
          <p className="mt-1 text-lg text-neutral-800">{props.response}</p>
        </div>
      )}
      {props.interim && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">You said</p>
          <p className="mt-1 text-lg text-neutral-800">{props.interim}</p>
        </div>
      )}

      {!empty && (
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex justify-between text-base text-neutral-600">
            <span>{L.subtotal}</span>
            <span className="tabular-nums">{formatINR(props.subtotal)}</span>
          </div>
          <div className="flex justify-between text-base text-neutral-600">
            <span>{L.delivery}</span>
            <span className="tabular-nums">{props.deliveryFee === 0 ? 'FREE' : formatINR(props.deliveryFee)}</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-neutral-200 pt-2 text-lg font-extrabold text-neutral-900">
            <span>{L.total}</span>
            <span className="tabular-nums">{formatINR(props.total)}</span>
          </div>
        </div>
      )}

      {/* Sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-neutral-200 bg-white/95 p-4 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <button
            type="button"
            onClick={props.onMicTap}
            aria-label="Add items by voice"
            className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-full text-white transition active:scale-95 ${
              props.listening ? 'bg-red-500' : 'bg-emerald-600'
            }`}
          >
            {props.listening && <span className="absolute inset-0 animate-ping rounded-full bg-red-400/40" aria-hidden />}
            <Mic size={24} />
          </button>
          <button
            type="button"
            onClick={props.onCheckout}
            disabled={empty}
            className="flex-1 rounded-2xl bg-emerald-600 py-4 text-lg font-bold text-white transition active:bg-emerald-700 disabled:opacity-40"
          >
            {props.cartCount > 0 ? `${L.checkout} · ${props.cartTotalLabel}` : L.checkout}
          </button>
        </div>
      </div>
    </div>
  );
}
