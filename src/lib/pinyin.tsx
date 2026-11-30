import { useSyncExternalStore } from 'react';
import { useCourse } from './course';

/** Pinyin above the characters (ruby), shown in the Chinese course; can be switched off. The dictionary is loaded on first use. */
type Mod = typeof import('pinyin-pro');
let mod: Mod | null = null;
let loading: Promise<void> | null = null;
let version = 0;
const subs = new Set<() => void>();
const KEY = 'aster:pinyin';

const read = () => {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
};
let on = read();

const bump = () => {
  version += 1;
  subs.forEach((f) => f());
};
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
};
const snapshot = () => version;

function load() {
  if (!loading) {
    loading = import('pinyin-pro').then((m) => {
      mod = m;
      bump();
    });
  }
}

export function usePinyinOn(): [boolean, (v: boolean) => void] {
  useSyncExternalStore(subscribe, snapshot);
  return [
    on,
    (v) => {
      on = v;
      try {
        localStorage.setItem(KEY, v ? 'on' : 'off');
      } catch {
        /* ignore */
      }
      bump();
    },
  ];
}

const HAN = /[㐀-鿿]/;
const RUN = /([㐀-鿿]+)/;
const cache = new Map<string, string[]>();

function pinyinOf(run: string): string[] {
  let r = cache.get(run);
  if (!r) {
    r = mod!.pinyin(run, { type: 'array', toneType: 'symbol' });
    cache.set(run, r);
  }
  return r;
}

/** text with pinyin above every Chinese character; anything else is shown as it is */
export function Han({ text }: { text: string }) {
  const { course } = useCourse();
  useSyncExternalStore(subscribe, snapshot);
  if (course.id !== 'chinese' || !on || !HAN.test(text)) return <>{text}</>;
  load();
  if (!mod) return <>{text}</>;
  return (
    <>
      {text.split(RUN).map((part, i) => {
        if (!HAN.test(part)) return part;
        const py = pinyinOf(part);
        return [...part].map((ch, k) => (
          <ruby key={`${i}-${k}`}>
            {ch}
            <rt>{py[k] ?? ''}</rt>
          </ruby>
        ));
      })}
    </>
  );
}

export function PinyinToggle() {
  const { course } = useCourse();
  const [value, set] = usePinyinOn();
  if (course.id !== 'chinese') return null;
  return (
    <button type="button" className={`py-toggle ${value ? 'active' : ''}`} aria-pressed={value} aria-label="Pinyin" onClick={() => set(!value)}>
      拼
    </button>
  );
}
