import type { Block, L } from '../../lib/types';
import { l } from '../helpers';

/** Textbook (student book, 课本) material added to a lesson: the texts with their recordings and the pronunciation recordings. */
export type TbLine = [who: 'A' | 'B' | 'C', hanzi: string, pinyin: string, ru: string, en: string];
export type TbWord = [hanzi: string, pinyin: string, ru: string, en: string];
export interface TbText {
  scene: L;
  /** track number inside the lesson: 1..4 → file tb-NN-k.mp3 */
  track: number;
  lines: TbLine[];
  words: TbWord[];
}
export interface TbPron {
  title: L;
  /** track number (5 and up) */
  track: number;
  /** word list shown under the player */
  words: string;
  note?: L;
}
export interface TbLesson {
  texts: TbText[];
  pron: TbPron[];
}

export const tbFile = (hsk: number, n: number, track: number) => `hsk/audio/h${hsk}/tb-${String(n).padStart(2, '0')}-${track}.mp3`;

/** theory sections for one lesson: «Text 1…4» and, at the end of the block, the pronunciation recordings */
export function tbSections(hsk: number, n: number, t: TbLesson): { title: L; blocks: Block[] }[] {
  const sections = t.texts.map((x, i) => ({
    title: l(`Текст ${i + 1} · ${x.scene.ru}`, `Text ${i + 1} · ${x.scene.en}`),
    blocks: [
      {
        type: 'script',
        title: l(`Слушаем текст ${i + 1}`, `Listen to text ${i + 1}`),
        audio: tbFile(hsk, n, x.track),
        lines: x.lines.map(([who, hz, py, ru, en]) => ({ who, ko: hz, py, tr: l(ru, en) })),
      } as Block,
      {
        type: 'table',
        head: [l('Слово', 'Word'), l('Пиньинь', 'Pinyin'), l('Значение', 'Meaning')],
        rows: x.words.map(([hz, py, ru, en]) => [hz, py, l(ru, en)]),
      } as Block,
    ],
  }));
  return sections;
}

export function tbPronSections(hsk: number, n: number, t: TbLesson): { title: L; blocks: Block[] }[] {
  return t.pron.map((p) => ({
    title: p.title,
    blocks: [
      ...(p.note ? [{ type: 'p', text: p.note } as Block] : []),
      { type: 'audio', src: tbFile(hsk, n, p.track), title: l(`Запись ${String(n).padStart(2, '0')}-${p.track}`, `Track ${String(n).padStart(2, '0')}-${p.track}`) } as Block,
      { type: 'p', text: l(p.words, p.words) } as Block,
    ],
  }));
}
