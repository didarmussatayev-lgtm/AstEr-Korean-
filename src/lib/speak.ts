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

/** reads a long text sentence by sentence (browsers cut long utterances); onEnd runs when it is finished or stopped */
let reading = 0;
export function speakText(text: string, lang: 'ko' | 'fr', rate = 0.8, onEnd?: () => void) {
  if (!canSpeak()) return;
  window.speechSynthesis.cancel();
  const mine = ++reading;
  const parts = text.split(/(?<=[.!?。？！])\s+|\n+/).map((x) => x.trim()).filter(Boolean);
  const v = voiceFor(lang);
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part);
    u.lang = lang === 'fr' ? 'fr-FR' : 'ko-KR';
    u.rate = rate;
    if (v) u.voice = v;
    {
      u.onend = () => {
        if (i === parts.length - 1 && mine === reading) onEnd?.();
      };
      u.onerror = () => {
        if (mine === reading) onEnd?.();
      };
    }
    window.speechSynthesis.speak(u);
  });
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
