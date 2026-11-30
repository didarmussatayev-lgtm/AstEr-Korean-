import type { Exam, Lesson, L } from '../../lib/types';
import type { Block } from '../../lib/types';
import { scripts } from './scripts';
import { l } from '../helpers';
import { unit as u01 } from './u01';
import { unit as u02 } from './u02';
import { unit as u03 } from './u03';
import { unit as u04 } from './u04';
import { unit as u05 } from './u05';
import { unit as u06 } from './u06';
import { unit as u07 } from './u07';
import { unit as u08 } from './u08';
import { unit as u09 } from './u09';
import { unit as u10 } from './u10';
import { unit as u11 } from './u11';
import { unit as u12 } from './u12';
import { unit as u13 } from './u13';
import { unit as u14 } from './u14';
import { unit as u15 } from './u15';
import { unit as u16 } from './u16';
import { unit as u17 } from './u17';
import { unit as u18 } from './u18';
import { unit as u19 } from './u19';
import { unit as u20 } from './u20';

/**
 * "Korean by book": every unit of the textbook is a lesson with its own level number BOOK_BASE + n.
 * Unit 1 is open; unit n+1 opens only when the exam of unit n is passed with at least BOOK_PASS.
 *
 * To add a unit: create u01.ts (see README.md here) exporting `unit` and `exam`, and list it in `raw`.
 * Pictures and audio cut from the book go to public/book/uNN/ and are referenced as 'book/uNN/file.ext'.
 */
export const BOOK_BASE = 100;
export const BOOK_PASS = 0.9;

export interface BookUnit {
  /** unit number in the book */
  n: number;
  lesson: Omit<Lesson, 'level' | 'id'>;
  /** questions of the end-of-unit exam */
  exam: Exam['exercises'];
}

/** the textbook CD of unit n (public/book/uNN/): the dialogue and the «listen and repeat sentence by sentence» drill */
const unitFile = (n: number, name: 'dialogue' | 'drill') => `book/u${String(n).padStart(2, '0')}/${name}.mp3`;

/**
 * puts the dialogue recording with its text, and then the listen-and-repeat recording, right after the «listen» picture;
 * the text is shown below the recordings (the sentences are read aloud by text-to-speech as well)
 */
const withScript = (u: BookUnit): BookUnit => {
  const script = scripts[u.n];
  const blocks: Block[] = [];
  if (script && script.type === 'script') {
    blocks.push({ ...script, title: l('Слушаем диалог (запись из учебника)', 'Listen to the dialogue (textbook recording)'), audio: unitFile(u.n, 'dialogue') });
    blocks.push({
      type: 'audio',
      src: unitFile(u.n, 'drill'),
      title: l('Слушаем и повторяем по одному предложению', 'Listen and repeat one sentence at a time'),
      transcript: script.lines.map((x) => x.ko).join('\n'),
    });
  } else {
    blocks.push({ type: 'audio', src: unitFile(u.n, 'dialogue'), title: l('Слушаем диалог (запись из учебника)', 'Listen to the dialogue (textbook recording)') });
    blocks.push({ type: 'audio', src: unitFile(u.n, 'drill'), title: l('Слушаем и повторяем по одному предложению', 'Listen and repeat one sentence at a time') });
  }
  let placed = false;
  const theory = u.lesson.theory.map((sec) => {
    const at = sec.blocks.findIndex((b: Block) => b.type === 'img' && /\/listen\.webp$/.test(b.src));
    if (at < 0) return sec;
    placed = true;
    return { ...sec, blocks: [...sec.blocks.slice(0, at + 1), ...blocks, ...sec.blocks.slice(at + 1)] };
  });
  if (!placed) {
    const last = theory.length - 1;
    theory[last] = { ...theory[last], blocks: [...blocks, ...theory[last].blocks] };
  }
  return { ...u, lesson: { ...u.lesson, theory } };
};

const raw: BookUnit[] = [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10, u11, u12, u13, u14, u15, u16, u17, u18, u19, u20].map(withScript);

export const bookLevel = (n: number) => BOOK_BASE + n;
export const isBookLevel = (level: number) => level > BOOK_BASE && level < 1000;

export const bookLessons: Lesson[] = raw.map((u) => ({ ...u.lesson, id: `b${String(u.n).padStart(2, '0')}`, level: bookLevel(u.n) }));

const examTitle = (n: number): L => ({ ru: `Экзамен юнита ${n}`, en: `Unit ${n} exam` });

export const bookExams: Exam[] = raw.map((u) => ({
  id: `exam-l${bookLevel(u.n)}`,
  level: bookLevel(u.n),
  title: examTitle(u.n),
  exercises: u.exam,
  pass: BOOK_PASS,
}));

export const bookLevels = raw.map((u) => ({
  level: bookLevel(u.n),
  emoji: u.lesson.emoji,
  title: { ru: `Юнит ${u.n} · ${u.lesson.title.ru}`, en: `Unit ${u.n} · ${u.lesson.title.en}` },
  blurb: u.lesson.goal,
}));
