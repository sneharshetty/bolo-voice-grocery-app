import { ArrowLeft, CheckCircle2, MapPin, Mic } from 'lucide-react';
import { formatINR } from '@/lib/i18n';
import type { CartLine } from '@/components/CartLines';

type Props = {
  lines: CartLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  onBack: () => void;
  onConfirm: () => void;
  listening: boolean;
  onMicTap: () => void;
  response: string | null;
  labels: {
    orderSummary: string;
    deliverTo: string;
    sampleAddress: string;
    subtotal: string;
    delivery: string;
    total: string;
    confirmOrder: string;
    voiceNote: string;
  };
};

export default function CheckoutScreen(props: Props) {
  const L = props.labels;
  return (
    <div className="flex flex-col gap-4 px-4 pb-40 pt-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={props.onBack}
          className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-700"
          aria-label="Back"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-extrabold text-neutral-900">{L.orderSummary}</h1>
      </div>

      <ul className="divide-y divide-neutral-100 rounded-2xl border border-neutral-200 bg-white">
        {props.lines.map((line) => (
          <li key={line.productId} className="flex items-center gap-3 p-3">
            <span className="text-2xl">{line.emoji}</span>
            <span className="flex-1 text-base font-semibold text-neutral-900">
              {line.name}
              <span className="ml-2 text-sm font-normal text-neutral-500">× {line.quantity}</span>
            </span>
            <span className="text-base font-bold tabular-nums">{formatINR(line.unitPrice * line.quantity)}</span>
          </li>
        ))}
      </ul>

      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="flex justify-between text-base text-neutral-600">
          <span>{L.subtotal}</span>
          <span className="tabular-nums">{formatINR(props.subtotal)}</span>
        </div>
        <div className="flex justify-between text-base text-neutral-600">
          <span>{L.delivery}</span>
          <span className="tabular-nums">{props.deliveryFee === 0 ? 'FREE' : formatINR(props.deliveryFee)}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-neutral-200 pt-2 text-xl font-extrabold text-neutral-900">
          <span>{L.total}</span>
          <span className="tabular-nums">{formatINR(props.total)}</span>
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="flex items-start gap-2">
          <MapPin size={20} className="mt-0.5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-sm font-semibold text-neutral-500">{L.deliverTo}</p>
            <p className="text-base font-medium text-neutral-900">{L.sampleAddress}</p>
          </div>
        </div>
      </div>

      {props.response && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Bolo</p>
          <p className="mt-1 text-lg text-neutral-800">{props.response}</p>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-neutral-200 bg-white/95 p-4 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <button
            type="button"
            onClick={props.onMicTap}
            aria-label="Confirm by voice"
            className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-full text-white transition active:scale-95 ${
              props.listening ? 'bg-red-500' : 'bg-emerald-600'
            }`}
          >
            {props.listening && <span className="absolute inset-0 animate-ping rounded-full bg-red-400/40" aria-hidden />}
            <Mic size={24} />
          </button>
          <button
            type="button"
            onClick={props.onConfirm}
            className="flex-1 rounded-2xl bg-emerald-600 py-4 text-lg font-bold text-white transition active:bg-emerald-700"
          >
            <span className="flex items-center justify-center gap-2">
              <CheckCircle2 size={20} /> {L.confirmOrder} · {formatINR(props.total)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
