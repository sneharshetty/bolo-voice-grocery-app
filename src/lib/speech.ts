import { useCallback, useEffect, useRef, useState } from 'react';

// Minimal typings for the Web Speech API (not in TS DOM lib for all versions)
type SpeechRecognitionAlternativeLike = { transcript: string; confidence: number };
type SpeechRecognitionResultLike = { 0: SpeechRecognitionAlternativeLike; isFinal: boolean; length: number };
type SpeechRecognitionEventLike = { resultIndex: number; results: { length: number; [i: number]: SpeechRecognitionResultLike } };
type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
};
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const speechRecognitionSupported = () =>
  typeof window !== 'undefined' && getRecognitionCtor() !== null;

type Options = {
  lang: string;
  onFinalTranscript: (text: string) => void;
  onError: (code: 'not-allowed' | 'unsupported' | 'no-speech' | 'network' | 'other') => void;
};

export function useSpeechRecognition({ lang, onFinalTranscript, onError }: Options) {
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState('');
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const finalCbRef = useRef(onFinalTranscript);
  const errCbRef = useRef(onError);
  const activeRef = useRef(false);

  finalCbRef.current = onFinalTranscript;
  errCbRef.current = onError;

  useEffect(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = lang;
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onstart = () => {
      activeRef.current = true;
      setListening(true);
    };
    rec.onresult = (e) => {
      let interimText = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) {
          finalCbRef.current(r[0].transcript.trim());
        } else {
          interimText += r[0].transcript;
        }
      }
      setInterim(interimText);
    };
    rec.onerror = (e) => {
      activeRef.current = false;
      setListening(false);
      setInterim('');
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') errCbRef.current('not-allowed');
      else if (e.error === 'no-speech') errCbRef.current('no-speech');
      else if (e.error === 'network') errCbRef.current('network');
      else errCbRef.current('other');
    };
    rec.onend = () => {
      activeRef.current = false;
      setListening(false);
      setInterim('');
    };

    recRef.current = rec;
    return () => {
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      rec.onstart = null;
      try { rec.abort(); } catch { /* already stopped */ }
    };
  }, [lang]);

  const start = useCallback(() => {
    if (!recRef.current || activeRef.current) return;
    setInterim('');
    try {
      recRef.current.start();
    } catch {
      // start() throws if already started — safe to ignore
    }
  }, []);

  const stop = useCallback(() => {
    if (!recRef.current || !activeRef.current) return;
    try {
      recRef.current.stop();
    } catch {
      // ignore
    }
  }, []);

  return { listening, interim, start, stop, supported: speechRecognitionSupported() };
}

export function useSpeechSynthesis(lang: string) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speak = useCallback(
    (text: string) => {
      if (!supported || !text) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = 0.95;
        utter.pitch = 1;
        const voices = window.speechSynthesis.getVoices();
        const match = voices.find((v) => v.lang === lang) ?? voices.find((v) => v.lang.startsWith(lang.split('-')[0]));
        if (match) utter.voice = match;
        window.speechSynthesis.speak(utter);
      } catch {
        // synthesis failure should never break the app
      }
    },
    [lang, supported]
  );

  const cancel = useCallback(() => {
    if (supported) window.speechSynthesis.cancel();
  }, [supported]);

  return { speak, cancel, supported };
}
