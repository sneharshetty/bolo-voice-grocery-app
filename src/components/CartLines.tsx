import { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatINR } from '@/lib/i18n';

export type CartLine = {
  productId: string;
  name: string;
  emoji: string;
  unitPrice: number;
  unit: string;
  quantity: number;
};

type Props = {
  lines: CartLine[];
  onInc: (productId: string) => void;
  onDec: (productId: string) => void;
  onRemove: (productId: string) => void;
};

export default function CartLines({ lines, onInc, onDec, onRemove }: Props) {
  const [animating, setAnimating] = useState<string | null>(null);

  if (lines.length === 0) return null;

  return (
    <ul className="space-y-3">
      {lines.map((line) => (
        <li
          key={line.productId}
          className={`flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3 transition ${
            animating === line.productId ? 'opacity-0 scale-95' : 'opacity-100'
          }`}
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-neutral-100 text-2xl">
            {line.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-neutral-900">{line.name}</p>
            <p className="text-sm text-neutral-500">
              {formatINR(line.unitPrice)} / {line.unit}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Decrease ${line.name}`}
              onClick={() => {
                if (line.quantity === 1) {
                  setAnimating(line.productId);
                  setTimeout(() => onRemove(line.productId), 180);
                } else {
                  onDec(line.productId);
                }
              }}
              className="grid h-9 w-9 place-items-center rounded-full border border-neutral-300 text-neutral-700 active:bg-neutral-100"
            >
              <Minus size={16} />
            </button>
            <span className="w-6 text-center text-base font-bold tabular-nums">{line.quantity}</span>
            <button
              type="button"
              aria-label={`Increase ${line.name}`}
              onClick={() => onInc(line.productId)}
              className="grid h-9 w-9 place-items-center rounded-full bg-emerald-600 text-white active:bg-emerald-700"
            >
              <Plus size={16} />
            </button>
          </div>
          <span className="w-16 shrink-0 text-right text-base font-bold tabular-nums text-neutral-900">
            {formatINR(line.unitPrice * line.quantity)}
          </span>
          <button
            type="button"
            aria-label={`Remove ${line.name}`}
            onClick={() => {
              setAnimating(line.productId);
              setTimeout(() => onRemove(line.productId), 180);
            }}
            className="ml-1 grid h-9 w-9 place-items-center rounded-full text-neutral-400 active:bg-red-50 active:text-red-600"
          >
            <Trash2 size={16} />
          </button>
        </li>
      ))}
    </ul>
  );
}
