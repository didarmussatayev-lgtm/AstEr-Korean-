import type { Block, DialogueLine, Exercise, L, StorySentence, Vocab } from '../../lib/types';
import type { BookUnit } from '../book';
import type { PlanItem } from '../plan';
import { l } from '../helpers';
import { wb1 } from './h1-wb';

/**
 * HSK 1 lessons follow the textbook «HSK标准教程 1» page by page: warm-up → texts (each with its recording,
 * dialogue, new words) → notes → pinyin / characters → exercises. A lesson file exports a `spec`; this file turns it
 * into a lesson (theory sections, vocab, exercises, dialogue, story) and into the teaching plan.
 */
export type Line = [who: 'A' | 'B', hanzi: string, pinyin: string, ru: string, en: string];
export type Word = [hanzi: string, pinyin: string, ru: string, en: string];

export interface TextSpec {
  scene: L;
  /** recording of the text in the textbook, e.g. '03-1' (file public/hsk/audio/h1/tb-03-1.mp3) */
  audio: string;
  lines: Line[];
  words: Word[];
  /** exercises done right after this text */
  ex?: Exercise[];
}

export interface SectionSpec {
  title: L;
  blocks: Block[];
  /** exercises done right after this section */
  ex?: Exercise[];
}

export interface Spec {
  /** HSK level of the book (default 1) */
  hsk?: number;
  n: number;
  emoji: string;
  title: L;
  goal: L;
  texts: TextSpec[];
  /** notes (注释), pinyin (拼音) and characters (汉字) in the order of the textbook */
  sections: SectionSpec[];
  /** more exercises at the end of the lesson (e.g. from the workbook, with recordings) */
  practice?: Exercise[];
  exam: Exercise[];
}

export const tbAudio = (track: string, hsk = 1) => `hsk/audio/h${hsk}/tb-${track}.mp3`;
export const wbAudio = (track: string) => `hsk/audio/h1/wb-${track}.mp3`;

/** words met so far (all lessons built in order): used to gloss the story word by word */
const known = new Map<string, L>();

function segment(text: string, mine: Map<string, L>): { ko: string; gloss: L }[] {
  const dict = new Map([...known, ...mine]);
  const keys = [...dict.keys()].sort((a, b) => b.length - a.length);
  const out: { ko: string; gloss: L }[] = [];
  let i = 0;
  while (i < text.length) {
    const hit = keys.find((k) => text.startsWith(k, i));
    if (hit) {
      out.push({ ko: hit, gloss: dict.get(hit)! });
      i += hit.length;
    } else {
      const ch = text[i];
      out.push({ ko: ch, gloss: dict.get(ch) ?? l('—', '—') });
      i += 1;
    }
  }
  // glue punctuation to the word before it
  return out.reduce<{ ko: string; gloss: L }[]>((acc, p) => {
    if (/^[，。？！、：；,.?!]$/.test(p.ko) && acc.length) acc[acc.length - 1] = { ...acc[acc.length - 1], ko: acc[acc.length - 1].ko + p.ko };
    else acc.push(p);
    return acc;
  }, []);
}

export function layout(s: Spec) {
  const theory: { title: L; blocks: Block[] }[] = [];
  const vocab: Vocab[] = [];
  const exercises: Exercise[] = [];
  const plan: PlanItem[] = [];
  const mine = new Map<string, L>();

  const addEx = (ex: Exercise[] = []) => {
    const from = exercises.length;
    exercises.push(...ex);
    return ex.map((_, k) => from + k);
  };

  s.texts.forEach((t, i) => {
    const wordFrom = vocab.length;
    t.words.forEach(([hz, py, ru, en]) => {
      vocab.push({ ko: hz, roman: py, tr: l(ru, en) });
      mine.set(hz, l(ru, en));
    });
    const wordIdx = t.words.map((_, k) => wordFrom + k);
    theory.push({
      title: l(`Текст ${i + 1} · ${t.scene.ru}`, `Text ${i + 1} · ${t.scene.en}`),
      blocks: [
        {
          type: 'script',
          title: l(`Слушаем текст ${i + 1}`, `Listen to text ${i + 1}`),
          audio: tbAudio(t.audio, s.hsk),
          lines: t.lines.map(([who, hz, py, ru, en]) => ({ who, ko: hz, py, tr: l(ru, en) })),
        },
        {
          type: 'table',
          head: [l('Слово', 'Word'), l('Пиньинь', 'Pinyin'), l('Значение', 'Meaning')],
          rows: t.words.map(([hz, py, ru, en]) => [hz, py, l(ru, en)]),
        },
      ],
    });
    plan.push({ r: theory.length - 1 });
    for (let k = 0; k < wordIdx.length; k += 4) plan.push({ w: wordIdx.slice(k, k + 4) });
    const d = addEx(t.ex);
    if (d.length) plan.push({ d });
    if (i % 2 === 1) plan.push({ mix: true });
  });

  for (const sec of s.sections) {
    theory.push({ title: sec.title, blocks: sec.blocks });
    const d = addEx(sec.ex);
    plan.push(d.length ? { r: theory.length - 1, d } : { r: theory.length - 1 });
  }
  // workbook (练习册) listening: the recording with its script, then questions about it
  const wb = wb1[s.n];
  if (wb) {
    const nn = String(s.n).padStart(2, '0');
    const lines = [
      ...wb.p2.flatMap((d) => d.map(([who, zh, ru, en]) => ({ who: who as string, ko: zh, tr: l(ru, en) }))),
      ...wb.p3.map((q) => ({ who: '•', ko: q.zh, tr: l(q.ru, q.en) })),
    ];
    theory.push({
      title: l('Рабочая тетрадь · слушаем', 'Workbook · listening'),
      blocks: [
        { type: 'p', text: l('Послушай запись из рабочей тетради (диалоги и предложения) и читай текст под ней. Потом ответь на вопросы.', 'Listen to the recording from the workbook (dialogues and sentences) and follow the text below it. Then answer the questions.') },
        { type: 'script', title: l(`Запись ${nn}-1`, `Track ${nn}-1`), audio: wbAudio(`${nn}-1`), lines },
      ],
    });
    const qs: Exercise[] = wb.p3.map((q, i): Exercise => {
      const opts = q.a.map(([ru, en]) => l(ru, en));
      const at = i % 3;
      const order = [...opts.slice(1)];
      order.splice(at, 0, opts[0]);
      return { type: 'choice', prompt: l(q.q[0], q.q[1]), options: order, answer: at, passage: q.zh };
    });
    const d = addEx(qs);
    plan.push({ r: theory.length - 1, d });
  }
  plan.push({ mix: true });
  const rest = addEx(s.practice);
  if (rest.length) plan.push({ d: rest });

  // story: the lines of the lesson texts, glossed word by word
  const lines = s.texts.flatMap((t) => t.lines);
  const sentences: StorySentence[] = lines.slice(0, 10).map(([, hz, , ru, en]) => ({
    ko: hz,
    tr: l(ru, en),
    parts: segment(hz, mine),
  }));
  const dialogue: DialogueLine[] = lines.slice(0, 10).map(([who, hz, , ru, en]) => ({ who, ko: hz, tr: l(ru, en) }));
  return { theory, vocab, exercises, plan, dialogue, sentences, mine };
}

export function buildUnit(s: Spec): BookUnit {
  const { theory, vocab, exercises, dialogue, sentences, mine } = layout(s);
  mine.forEach((g, hz) => known.set(hz, g));
  return {
    n: s.n,
    lesson: {
      emoji: s.emoji,
      title: s.title,
      goal: s.goal,
      theory,
      vocab,
      exercises,
      dialogue: { title: l('Диалоги урока', 'Dialogues of the lesson'), lines: dialogue },
      story: { title: l('Читаем вместе', 'Reading together'), sentences },
    },
    exam: s.exam,
  };
}

export const buildPlan = (s: Spec): PlanItem[] => layout(s).plan;

/** plan index where part 2 of the lesson starts: right before the notes / pinyin / characters */
export function partAtOf(s: Spec): number {
  const { plan } = layout(s);
  const at = plan.findIndex((p) => 'r' in p && p.r >= s.texts.length);
  return at < 0 ? plan.length : at;
}
