import type { StoryLang } from '../../lib/types';

/**
 * Stories for learners: the same short moral tale at five levels (A1–C1), in French and in Korean.
 * The JSON files are made by tools/stories/build.py from the texts in tools/stories/src (words and glosses in tools/stories/lex);
 * they are loaded only when the stories section is opened.
 */
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
export type StoryLevel = (typeof LEVELS)[number];

export interface LexEntry {
  /** part of speech: v, n, nm, nf, adj, adv, prep, conj, pron, det, num, interj */
  p: string;
  ru: string;
  en: string;
  tr: string;
}
export interface Trio {
  ru: string;
  en: string;
  tr: string;
}

/** a piece of text: plain string (spaces, punctuation, names) or a word [shown text, lemma] */
export type FrToken = string | [surface: string, lemma: string];
/** Korean: a word (eojeol) with its morphemes [form, tag, dictionary key or '' for particles and endings] */
export type KoMorph = [form: string, tag: string, key: string];
export type KoToken = string | [surface: string, morphs: KoMorph[]];
export type Token = FrToken | KoToken;

export interface Story {
  id: number;
  title: string;
  tr: Trio;
  moral: Trio;
  levels: Record<StoryLevel, Token[][]>;
}
export interface StoryPack {
  lang: StoryLang;
  stories: Story[];
  lex: Record<string, LexEntry>;
  /** Korean grammar labels: 'form/TAG' */
  gram?: Record<string, Trio>;
  /**
   * exact forms of words (see tools/stories/forms.py). French: 'surface|lemma' -> [[tense, persons, Russian], ...] (persons '1s/3s', for the
   * past participle gender+number) or [kind, '', Russian] for nouns and adjectives; Korean: 'word|dictionary form of the first verb' -> KoForm.
   */
  forms?: Record<string, unknown>;
}
export interface KoForm {
  /** fin: a sentence ending, mod: before a noun, conn: joins clauses, nom: noun form (-기), stem */
  k: 'fin' | 'mod' | 'conn' | 'nom' | 'stem';
  t: 'past' | 'pres' | 'fut';
  s: string;
  h: 0 | 1;
  ru?: string;
}
export type FrRow = [kind: string, persons: string, ru: string];

const cache: Partial<Record<StoryLang, Promise<StoryPack>>> = {};

export function loadPack(lang: StoryLang): Promise<StoryPack> {
  if (!cache[lang]) {
    cache[lang] = (lang === 'fr' ? import('./fr.json') : import('./ko.json')).then((m) => (m.default ?? m) as unknown as StoryPack);
  }
  return cache[lang]!;
}

export const STORY_LANGS: { id: StoryLang; flag: string; native: string; speech: string }[] = [
  { id: 'ko', flag: '🇰🇷', native: '한국어', speech: 'ko-KR' },
  { id: 'fr', flag: '🇫🇷', native: 'Français', speech: 'fr-FR' },
];

/** dictionary forms (lemmas) of the words in a text */
export function lemmasOf(lang: StoryLang, text: Token[][]): Set<string> {
  const out = new Set<string>();
  for (const par of text)
    for (const t of par) {
      if (typeof t === 'string') continue;
      if (lang === 'fr') out.add(t[1] as string);
      else for (const m of t[1] as KoMorph[]) if (m[2]) out.add(m[2]);
    }
  return out;
}
