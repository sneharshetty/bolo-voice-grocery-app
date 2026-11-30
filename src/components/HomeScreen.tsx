import { Mic, MicOff, Sparkles, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { LANG_LABEL, formatINR } from '@/lib/i18n';
import type { Lang } from '@/lib/parser';
import type { Product } from '@/data/products';

type Props = {
  lang: Lang;
  setLang: (l: Lang) => void;
  greeting: string;
  tagline: string;
  listenPrompt: string;
  listening: boolean;
  listeningLabel: string;
  tapToSpeakLabel: string;
  interim: string;
  response: string | null;
  micError: string | null;
  micUnsupportedLabel: string;
  supported: boolean;
  onMicTap: () => void;
  onTextSubmit: (text: string) => void;
  popular: Product[];
  popularLabel: string;
  cartCount: number;
  cartTotalLabel: string;
  onOpenCart: () => void;
  processing: boolean;
};

export default function HomeScreen(props: Props) {
  const [text, setText] = useState('');

  return (
    <div className="flex flex-col gap-6 px-4 pb-32 pt-8">
      <header className="text-center">
        <div className="mx-auto mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700">
          <Sparkles size={14} /> Bolo
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">{props.tagline}</h1>
        <p className="mt-2 text-lg text-neutral-600">{props.greeting}</p>
      </header>

      {/* Language selector */}
      <div className="flex justify-center gap-2" role="tablist" aria-label="Language">
        {(Object.keys(LANG_LABEL) as Lang[]).map((l) => (
          <button
            key={l}
            type="button"
            role="tab"
            aria-selected={props.lang === l}
            onClick={() => props.setLang(l)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              props.lang === l
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-white text-neutral-700 border border-neutral-200'
            }`}
          >
            {LANG_LABEL[l]}
          </button>
        ))}
      </div>

      {/* Mic button */}
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={props.onMicTap}
          disabled={props.processing}
          aria-label={props.listening ? props.listeningLabel : 'Start voice order'}
          className={`relative grid h-36 w-36 place-items-center rounded-full text-white transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-200 ${
            props.listening
              ? 'bg-red-500 shadow-xl shadow-red-200'
              : 'bg-emerald-600 shadow-xl shadow-emerald-200 hover:bg-emerald-700 active:scale-95'
          } ${props.processing ? 'opacity-60' : ''}`}
        >
          {props.listening && (
            <span className="absolute inset-0 animate-ping rounded-full bg-red-400/40" aria-hidden />
          )}
          {props.supported ? (
            <Mic size={56} strokeWidth={1.6} />
          ) : (
            <MicOff size={56} strokeWidth={1.6} />
          )}
        </button>
        <p className="text-base font-medium text-neutral-700">
          {props.listening ? props.listeningLabel : props.tapToSpeakLabel}
        </p>
        {!props.supported && (
          <p className="max-w-sm rounded-xl bg-amber-50 px-4 py-2 text-center text-sm text-amber-800">
            {props.micUnsupportedLabel}
          </p>
        )}
        {props.micError && (
          <p className="max-w-sm rounded-xl bg-red-50 px-4 py-2 text-center text-sm text-red-700">
            {props.micError}
          </p>
        )}
      </div>

      {/* Recognised speech / response */}
      {(props.interim || props.response) && (
        <div className="mx-auto w-full max-w-md space-y-3">
          {props.interim && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">You said</p>
              <p className="mt-1 text-lg text-neutral-800">{props.interim}</p>
            </div>
          )}
          {props.response && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Bolo</p>
              <p className="mt-1 text-lg text-neutral-800">{props.response}</p>
            </div>
          )}
        </div>
      )}

      {/* Instruction */}
      <p className="mx-auto max-w-md text-center text-base leading-relaxed text-neutral-500">
        {props.listenPrompt}
      </p>

      {/* Fallback text input */}
      {!props.supported && (
        <form
          className="mx-auto flex w-full max-w-md gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (text.trim()) {
              props.onTextSubmit(text.trim());
              setText('');
            }
          }}
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. one litre milk and two bread"
            className="flex-1 rounded-xl border border-neutral-300 px-4 py-3 text-base"
          />
          <button type="submit" className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white">
            Go
          </button>
        </form>
      )}

      {/* Popular products */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-neutral-900">{props.popularLabel}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {props.popular.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-neutral-200 bg-white p-3 transition hover:shadow-md"
            >
              <div className="text-3xl">{p.emoji}</div>
              <p className="mt-1 truncate text-sm font-semibold text-neutral-900">{p.name}</p>
              <p className="text-sm text-neutral-500">
                {formatINR(p.price)} / {p.unit}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Floating cart bar */}
      {props.cartCount > 0 && (
        <button
          type="button"
          onClick={props.onOpenCart}
          className="fixed inset-x-4 bottom-4 z-20 mx-auto flex max-w-md items-center justify-between rounded-2xl bg-emerald-600 px-5 py-4 text-white shadow-lg shadow-emerald-300/50 active:bg-emerald-700"
        >
          <span className="flex items-center gap-2 font-semibold">
            <ShoppingCart size={20} /> {props.cartCount} item{props.cartCount > 1 ? 's' : ''}
          </span>
          <span className="font-bold">{props.cartTotalLabel}</span>
        </button>
      )}
    </div>
  );
}
