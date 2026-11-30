import { CheckCircle2, Package, Bike } from 'lucide-react';
import { formatINR } from '@/lib/i18n';
import type { CartLine } from '@/components/CartLines';

type Props = {
  orderId: string;
  etaMinutes: number;
  total: number;
  lines: CartLine[];
  labels: {
    orderConfirmed: string;
    preparing: string;
    total: string;
    sampleAddress: string;
    deliverTo: string;
  };
};

export default function ConfirmationScreen({ orderId, etaMinutes, total, lines, labels }: Props) {
  return (
    <div className="flex flex-col items-center gap-6 px-4 pb-16 pt-12 text-center">
      <div className="grid h-24 w-24 place-items-center rounded-full bg-emerald-100">
        <CheckCircle2 size={56} className="text-emerald-600" />
      </div>
      <div>
        <h1 className="text-3xl font-extrabold text-neutral-900">{labels.orderConfirmed}</h1>
        <p className="mt-2 text-lg text-neutral-600">{labels.preparing}</p>
      </div>

      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-5 text-left">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <span className="text-sm font-semibold text-neutral-500">Order ID</span>
          <span className="font-mono text-base font-bold text-neutral-900">{orderId}</span>
        </div>
        <div className="flex items-center justify-between border-b border-neutral-100 py-3">
          <span className="text-sm font-semibold text-neutral-500">{labels.total}</span>
          <span className="text-base font-extrabold tabular-nums text-neutral-900">{formatINR(total)}</span>
        </div>
        <div className="flex items-center gap-2 py-3">
          <Bike size={18} className="text-emerald-600" />
          <span className="text-base font-semibold text-emerald-700">
            Arriving in ~{etaMinutes} minutes
          </span>
        </div>
        <ul className="divide-y divide-neutral-100 border-t border-neutral-100 pt-1">
          {lines.map((l) => (
            <li key={l.productId} className="flex items-center gap-2 py-2 text-base text-neutral-700">
              <span>{l.emoji}</span>
              <span className="flex-1">{l.name} × {l.quantity}</span>
              <span className="tabular-nums font-semibold">{formatINR(l.unitPrice * l.quantity)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-2 text-sm text-neutral-500">
        <Package size={16} />
        <span>{labels.deliverTo}: {labels.sampleAddress}</span>
      </div>
    </div>
  );
}
