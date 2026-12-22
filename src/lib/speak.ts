const cached: Record<string, SpeechSynthesisVoice | null | undefined> = {};

function voiceFor(lang: 'ko' | 'zh' | 'fr'): SpeechSynthesisVoice | null {
  if (cached[lang]) return cached[lang]!;
  const voices = window.speechSynthesis?.getVoices() ?? [];
  const pick =
    lang === 'zh'
      ? voices.find((v) => /^zh[-_]cn/i.test(v.lang)) ?? voices.find((v) => v.lang.toLowerCase().startsWith('zh'))
      : lang === 'fr'
        ? voices.find((v) => /^fr[-_]fr/i.test(v.lang)) ?? voices.find((v) => v.lang.toLowerCase().startsWith('fr'))
        : voices.find((v) => v.lang.toLowerCase().startsWith('ko'));
  cached[lang] = pick ?? null;
  return cached[lang]!;
}

/** Chinese text: has Han characters and no Hangul. */
export const isChinese = (text: string) => /[\u4e00-\u9fff]/.test(text) && !/[\uac00-\ud7a3]/.test(text);

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export function speak(text: string, rate = 0.85) {
  if (!canSpeak()) return;
  const u = new SpeechSynthesisUtterance(text);
  const zh = isChinese(text);
  u.lang = zh ? 'zh-CN' : 'ko-KR';
  u.rate = zh ? Math.min(rate, 0.8) : rate;
  const v = voiceFor(zh ? 'zh' : 'ko');
  if (v) u.voice = v;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

/** reads a text of the stories section aloud in the given language (browser voice) */
export function speakIn(text: string, lang: 'ko' | 'fr', rate = 0.85) {
  if (!canSpeak()) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'fr' ? 'fr-FR' : 'ko-KR';
  u.rate = rate;
  const v = voiceFor(lang);
  if (v) u.voice = v;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

/**
 * Reads a story sentence by sentence (browsers cut long utterances). It can be paused and continued from the same sentence,
 * so that a word or a sentence can be listened to in between. State changes are reported through onState.
 */
export type ReadState = 'idle' | 'playing' | 'paused';
const reader: { parts: string[]; i: number; lang: 'ko' | 'fr'; rate: number; gen: number; state: ReadState; onState?: (s: ReadState) => void } = {
  parts: [], i: 0, lang: 'ko', rate: 0.8, gen: 0, state: 'idle',
};

const setState = (s: ReadState) => {
  reader.state = s;
  reader.onState?.(s);
};

function readNext() {
  if (!canSpeak()) return;
  if (reader.i >= reader.parts.length) {
    reader.parts = [];
    reader.i = 0;
    setState('idle');
    return;
  }
  const mine = reader.gen;
  const u = new SpeechSynthesisUtterance(reader.parts[reader.i]);
  u.lang = reader.lang === 'fr' ? 'fr-FR' : 'ko-KR';
  u.rate = reader.rate;
  const v = voiceFor(reader.lang);
  if (v) u.voice = v;
  u.onend = () => {
    if (mine !== reader.gen) return;
    reader.i += 1;
    readNext();
  };
  u.onerror = () => {
    if (mine !== reader.gen) return;
    setState('idle');
  };
  window.speechSynthesis.speak(u);
}

export function storyPlay(text: string, lang: 'ko' | 'fr', rate = 0.8, onState?: (s: ReadState) => void) {
  if (!canSpeak()) return;
  window.speechSynthesis.cancel();
  reader.gen += 1;
  reader.parts = text.split(/(?<=[.!?。？！])\s+|\n+/).map((x) => x.trim()).filter(Boolean);
  reader.i = 0;
  reader.lang = lang;
  reader.rate = rate;
  reader.onState = onState;
  setState('playing');
  readNext();
}

/** stops at once and remembers the sentence: «continue» starts it again */
export function storyPause() {
  if (reader.state !== 'playing') return;
  reader.gen += 1;
  window.speechSynthesis.cancel();
  setState('paused');
}

export function storyResume() {
  if (reader.state !== 'paused') return;
  reader.gen += 1;
  window.speechSynthesis.cancel();
  setState('playing');
  readNext();
}

export function storyStop() {
  const had = reader.state !== 'idle';
  reader.gen += 1;
  reader.parts = [];
  reader.i = 0;
  if (canSpeak()) window.speechSynthesis.cancel();
  if (had) setState('idle');
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}

/** reads several lines one after another */
export function speakAll(lines: string[], rate = 0.85) {
  if (!canSpeak()) return;
  window.speechSynthesis.cancel();
  for (const text of lines) {
    const u = new SpeechSynthesisUtterance(text);
    const zh = isChinese(text);
    u.lang = zh ? 'zh-CN' : 'ko-KR';
    u.rate = zh ? Math.min(rate, 0.8) : rate;
    const v = voiceFor(zh ? 'zh' : 'ko');
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  }
}

if (canSpeak()) {
  window.speechSynthesis.onvoiceschanged = () => {
    delete cached.ko;
    delete cached.zh;
    delete cached.fr;
  };
}

/** URL of a file in public/ (works with the relative base of the build). */
export const media = (src: string) => (/^(https?:)?\/\//.test(src) || src.startsWith('/') ? src : `./${src}`);

let current: HTMLAudioElement | null = null;

/** Plays a recording when there is one, otherwise reads the text aloud. */
export function play(text: string, src?: string) {
  current?.pause();
  if (!src) return speak(text);
  if (canSpeak()) window.speechSynthesis.cancel();
  current = new Audio(media(src));
  current.play().catch(() => speak(text));
}
