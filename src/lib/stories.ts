import type { Lang, StoryLang, StoryState } from './types';
import type { Story, StoryLevel, StoryPack, Trio } from '../data/stories';
import { lemmasOf } from '../data/stories';

export const emptyStory = (): StoryState => ({ dict: {}, unlocked: {}, read: [], level: 'A1' });

/** words of the personal dictionary (removed ones are skipped) */
export const dictWords = (st: StoryState | undefined): string[] =>
  Object.entries(st?.dict ?? {})
    .filter(([, e]) => !e.del)
    .sort((a, b) => b[1].t - a[1].t)
    .map(([w]) => w);

/**
 * The story that comes next: of the stories not opened yet, the one that contains most words of the personal dictionary
 * (at the chosen level); with no words, or a tie, the next one in the order of the book.
 */
export function pickNext(pack: StoryPack, st: StoryState, level: StoryLevel): Story | null {
  const words = new Set(dictWords(st));
  let best: Story | null = null;
  let bestScore = -1;
  for (const s of pack.stories) {
    if (st.unlocked[String(s.id)]) continue;
    const lem = lemmasOf(pack.lang, s.levels[level]);
    let score = 0;
    for (const w of words) if (lem.has(w)) score += 1;
    if (score > bestScore) {
      best = s;
      bestScore = score;
    }
  }
  return best;
}

/** how many words of the dictionary a story contains at a level */
export function overlap(pack: StoryPack, st: StoryState | undefined, story: Story, level: StoryLevel): number {
  const lem = lemmasOf(pack.lang, story.levels[level]);
  return dictWords(st).filter((w) => lem.has(w)).length;
}

/** text in the interface language; Kazakh falls back to Russian, Turkish to English */
export const pick = (t: Trio, lang: Lang): string => (lang === 'tr' ? t.tr || t.en : lang === 'en' ? t.en : t.ru);

export const POS_LABEL: Record<string, Trio> = {
  v: { ru: 'глагол', en: 'verb', tr: 'fiil' },
  n: { ru: 'существительное', en: 'noun', tr: 'isim' },
  nm: { ru: 'существительное (м. р.)', en: 'noun (masculine)', tr: 'isim (eril)' },
  nf: { ru: 'существительное (ж. р.)', en: 'noun (feminine)', tr: 'isim (dişil)' },
  adj: { ru: 'прилагательное', en: 'adjective', tr: 'sıfat' },
  adv: { ru: 'наречие', en: 'adverb', tr: 'zarf' },
  prep: { ru: 'предлог', en: 'preposition', tr: 'edat' },
  conj: { ru: 'союз', en: 'conjunction', tr: 'bağlaç' },
  pron: { ru: 'местоимение', en: 'pronoun', tr: 'zamir' },
  det: { ru: 'определитель', en: 'determiner', tr: 'belirteç' },
  num: { ru: 'числительное', en: 'numeral', tr: 'sayı' },
  interj: { ru: 'междометие', en: 'interjection', tr: 'ünlem' },
};

/** short explanation for a French word that is shown in another form than its dictionary form (peux → pouvoir) */
export function frenchFormNote(surface: string, lemma: string, pos: string, lang: Lang): string | null {
  const low = surface.toLowerCase().replace('’', "'");
  if (low === lemma) return null;
  if (low.endsWith("'")) {
    return lang === 'tr'
      ? `“${surface}” — “${lemma}” sözcüğünün kısaltılmış biçimi (ünlü önünde).`
      : lang === 'en'
        ? `“${surface}” is the shortened form of “${lemma}” (before a vowel).`
        : `«${surface}» — сокращённая форма слова «${lemma}» (перед гласной).`;
  }
  const kind = pos === 'v' ? 'v' : pos === 'adj' ? 'adj' : pos === 'nm' || pos === 'nf' || pos === 'n' ? 'n' : 'w';
  const ru = { v: 'форма глагола', adj: 'форма прилагательного', n: 'форма существительного', w: 'форма слова' }[kind];
  const en = { v: 'a form of the verb', adj: 'a form of the adjective', n: 'a form of the noun', w: 'a form of the word' }[kind];
  const tr = { v: 'fiilin bir biçimi', adj: 'sıfatın bir biçimi', n: 'ismin bir biçimi', w: 'sözcüğün bir biçimi' }[kind];
  const extra = {
    ru: pos === 'v' ? ' (лицо, число, время или причастие)' : pos === 'adj' ? ' (род и число)' : ' (число)',
    en: pos === 'v' ? ' (person, number, tense or participle)' : pos === 'adj' ? ' (gender and number)' : ' (number)',
    tr: pos === 'v' ? ' (kişi, sayı, zaman veya ortaç)' : pos === 'adj' ? ' (cinsiyet ve sayı)' : ' (sayı)',
  };
  return lang === 'tr'
    ? `“${surface}”, “${lemma}” sözcüğünün ${tr}${extra.tr}. Sözlük biçimi: ${lemma}.`
    : lang === 'en'
      ? `“${surface}” is ${en} “${lemma}”${extra.en}. Dictionary form: ${lemma}.`
      : `«${surface}» — ${ru} «${lemma}»${extra.ru}. Словарная форма: ${lemma}.`;
}

export type { StoryLang };
