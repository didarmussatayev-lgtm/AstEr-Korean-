import type { Exam, Lesson, L } from '../../lib/types';
import type { BookUnit } from '../book';
import { BOOK_PASS } from '../book';
import { hskLevel } from '../series';
import { trDict } from './tr-dict';
import { trDict1 } from './tr-dict1';
import { trDict2 } from './tr-dict2';
import { trDict3 } from './tr-dict3';
import { plainTr } from './plain-tr';
import { tb2 } from './tb2';
import { tbPronSections, tbSections } from './tb';
import { buildUnit } from './h1-build';
import { h1Specs } from './h1-specs';
import { h3Specs } from './h3-specs';
import { unit as h2_01 } from './h2-01';
import { unit as h2_02 } from './h2-02';
import { unit as h2_03 } from './h2-03';
import { unit as h2_04 } from './h2-04';
import { unit as h2_05 } from './h2-05';
import { unit as h2_06 } from './h2-06';
import { unit as h2_07 } from './h2-07';
import { unit as h2_08 } from './h2-08';
import { unit as h2_09 } from './h2-09';
import { unit as h2_10 } from './h2-10';
import { unit as h2_11 } from './h2-11';
import { unit as h2_12 } from './h2-12';
import { unit as h2_13 } from './h2-13';
import { unit as h2_14 } from './h2-14';
import { unit as h2_15 } from './h2-15';

/**
 * Chinese course: HSK lessons. HSK 2 follows the workbook «HSK标准教程 2 练习册» (15 lessons).
 * Lesson n of HSK k has level hskLevel(k, n); the next lesson opens after the exam of the previous one (BOOK_PASS).
 * Files: h2-NN.ts in this folder export `unit` (a BookUnit with n = lesson number) and are listed in `hsk2`.
 * Pictures from the workbook live in public/hsk/2/NN/ and are referenced as 'hsk/2/NN/file.webp'.
 */
/** adds `tr` (Turkish) to every {ru,en} text in a lesson/exam, looking it up by the English string */
function withTr<T>(x: T): T {
  if (Array.isArray(x)) return x.map(withTr) as unknown as T;
  if (x && typeof x === 'object' && Object.getPrototypeOf(x) === Object.prototype) {
    const o = x as Record<string, unknown>;
    if (typeof o.ru === 'string' && typeof o.en === 'string') return { ...o, tr: o.tr ?? (trDict[o.en] ?? trDict1[o.en] ?? trDict2[o.en] ?? trDict3[o.en]) } as T;
    return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, withTr(v)])) as T;
  }
  if (typeof x === 'string' && plainTr[x]) return { ru: x, ...plainTr[x] } as unknown as T;
  return x;
}

/**
 * HSK 2 follows the student book («HSK标准教程 2» 课本) first: the four texts of the lesson with their recordings and new words,
 * then the notes, exercises and characters (from the workbook), then the pronunciation recordings of the book.
 */
function withTextbook(u: BookUnit): BookUnit {
  const t = tb2[u.n];
  if (!t) return u;
  return { ...u, lesson: { ...u.lesson, theory: [...tbSections(2, u.n, t), ...u.lesson.theory, ...tbPronSections(2, u.n, t)] } };
}

const hsk2: BookUnit[] = [h2_01, h2_02, h2_03, h2_04, h2_05, h2_06, h2_07, h2_08, h2_09, h2_10, h2_11, h2_12, h2_13, h2_14, h2_15].map((u) => {
  const w = withTextbook(u);
  return { ...w, lesson: withTr(w.lesson), exam: withTr(w.exam) };
});

interface HskBook {
  hsk: number;
  units: BookUnit[];
}

/** HSK 1 follows the textbook «HSK标准教程 1»; the recordings sit inside the lessons, in the order of the book */
const hsk1: BookUnit[] = h1Specs.map((s) => {
  const u = buildUnit(s);
  return { ...u, lesson: withTr(u.lesson), exam: withTr(u.exam) };
});

/** HSK 3 follows the textbook «HSK标准教程 3»: texts with recordings, words and notes */
const hsk3: BookUnit[] = h3Specs.map((s) => {
  const u = buildUnit(s);
  return { ...u, lesson: withTr(u.lesson), exam: withTr(u.exam) };
});

const books: HskBook[] = [{ hsk: 1, units: hsk1 }, { hsk: 2, units: hsk2 }, { hsk: 3, units: hsk3 }];

const lessonId = (hsk: number, n: number) => `h${hsk}-${String(n).padStart(2, '0')}`;

export const hskLessons: Lesson[] = books.flatMap((b) =>
  b.units.map((u) => ({ ...u.lesson, id: lessonId(b.hsk, u.n), level: hskLevel(b.hsk, u.n) })),
);

const examTitle = (n: number): L => ({ ru: `Экзамен урока ${n}`, en: `Lesson ${n} exam`, tr: `${n}. ders sınavı` });

export const hskExams: Exam[] = books.flatMap((b) =>
  b.units.map((u) => ({
    id: `exam-l${hskLevel(b.hsk, u.n)}`,
    level: hskLevel(b.hsk, u.n),
    title: examTitle(u.n),
    exercises: u.exam,
    pass: BOOK_PASS,
  })),
);

export interface HskSection {
  hsk: number;
  title: L;
  blurb: L;
  levels: { level: number; emoji: string; title: L; blurb: L }[];
}

/** what the Chinese course home shows: one section per HSK level (an empty section is announced as "soon") */
export const hskSections: HskSection[] = [
  ...books.map((b) => ({
    hsk: b.hsk,
    title: { ru: `HSK ${b.hsk}`, en: `HSK ${b.hsk}` },
    blurb: b.hsk === 3
      ? {
          ru: 'По учебнику «HSK标准教程 3»: тексты с записями, слова и пояснения по порядку книги. Экзамен на 90% после каждого урока.',
          en: 'Following the «HSK Standard Course 3» textbook: texts with recordings, words and notes in the order of the book. A 90% exam after each lesson.',
        }
      : b.hsk === 1
      ? {
          ru: 'По учебнику «HSK标准教程 1»: тексты с записями, слова, пояснения, произношение и иероглифы — как в книге, по порядку. Экзамен на 90% после каждого урока.',
          en: 'Following the «HSK Standard Course 1» textbook: texts with recordings, words, notes, pronunciation and characters — in the order of the book. A 90% exam after each lesson.',
        }
      : {
          ru: 'По рабочей тетради «HSK标准教程 2»: 15 уроков, после каждого — экзамен на 90%.',
          en: 'Following the «HSK Standard Course 2» workbook: 15 lessons, each with a 90% exam.',
          tr: '«HSK标准教程 2» çalışma kitabına göre: 15 ders, her birinin ardından %90 geçme notlu sınav.',
        },
    levels: b.units.map((u) => ({
      level: hskLevel(b.hsk, u.n),
      emoji: u.lesson.emoji,
      title: { ru: `Урок ${u.n} · ${u.lesson.title.ru}`, en: `Lesson ${u.n} · ${u.lesson.title.en}`, tr: `Ders ${u.n} · ${u.lesson.title.tr ?? u.lesson.title.en}` },
      blurb: u.lesson.goal,
    })),
  })),
];

export const hskLevels = hskSections.flatMap((s) => s.levels);
