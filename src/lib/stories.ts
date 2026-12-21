import type { Lang, StoryLang, StoryState } from './types';
import type { FrRow, KoForm, Story, StoryLevel, StoryPack, Token, Trio } from '../data/stories';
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


// ---------------------------------------------------------------- exact forms of the words

const T = (ru: string, en: string, tr: string): Trio => ({ ru, en, tr });

export const FR_TENSE: Record<string, { name: Trio; hint: Trio }> = {
  pres: { name: T('настоящее время (présent)', 'present tense (présent)', 'şimdiki zaman (présent)'), hint: T('действие сейчас или всегда', 'happening now or in general', 'şu anda veya genel olarak olan eylem') },
  imp: { name: T('имперфект (imparfait) — прошедшее время', 'imperfect (imparfait) — past tense', 'imparfait — geçmiş zaman'), hint: T('длительное или повторяющееся действие в прошлом: «шёл», «делал каждый день»', 'a lasting or repeated action in the past: “was going”, “used to do”', 'geçmişte süren veya tekrarlanan eylem: “gidiyordu”, “yapardı”') },
  fut: { name: T('простое будущее (futur simple)', 'simple future (futur simple)', 'basit gelecek zaman (futur simple)'), hint: T('действие, которое будет', 'an action that will happen', 'olacak eylem') },
  ps: { name: T('простое прошедшее (passé simple) — книжное', 'simple past (passé simple) — literary', 'passé simple — yazı dili geçmiş zaman'), hint: T('в книгах вместо passé composé', 'used in books instead of the passé composé', 'kitaplarda passé composé yerine') },
  cond: { name: T('условное наклонение (conditionnel présent)', 'conditional (conditionnel présent)', 'koşul kipi (conditionnel présent)'), hint: T('«делал бы», «мог бы»', '“would do”, “could”', '“yapardı”, “yapabilirdi”') },
  subj: { name: T('сослагательное (subjonctif présent)', 'subjunctive (subjonctif présent)', 'dilek-şart kipi (subjonctif présent)'), hint: T('после «que»: желание, необходимость, сомнение', 'after “que”: wish, need, doubt', '“que”dan sonra: istek, gereklilik, şüphe') },
  subjimp: { name: T('сослагательное прошедшее (subjonctif imparfait)', 'imperfect subjunctive (subjonctif imparfait)', 'subjonctif imparfait'), hint: T('книжная форма', 'a literary form', 'yazı dili biçimi') },
  imper: { name: T('повелительное наклонение (impératif)', 'imperative (impératif)', 'emir kipi (impératif)'), hint: T('приказ, просьба, совет', 'a command, request or advice', 'emir, rica, tavsiye') },
  ppres: { name: T('причастие настоящего времени (participe présent)', 'present participle (participe présent)', 'şimdiki zaman ortacı (participe présent)'), hint: T('«делающий», а с en — «делая»', '“doing”; with en — “while doing”', '“yapan”; en ile — “yaparak”') },
  ppast: { name: T('причастие прошедшего времени (participe passé)', 'past participle (participe passé)', 'geçmiş zaman ortacı (participe passé)'), hint: T('с avoir/être образует прошедшее время, а один — «сделанный»', 'with avoir/être it forms past tenses; alone it means “done”', 'avoir/être ile geçmiş zaman yapar; tek başına “yapılmış” demektir') },
  inf: { name: T('инфинитив', 'infinitive', 'mastar'), hint: T('начальная форма глагола', 'the basic form of the verb', 'fiilin temel biçimi') },
};
export const FR_PERSON: Record<string, Trio> = {
  '1s': T('1-е лицо, ед. ч. (je)', '1st person singular (je)', '1. tekil kişi (je)'),
  '2s': T('2-е лицо, ед. ч. (tu)', '2nd person singular (tu)', '2. tekil kişi (tu)'),
  '3s': T('3-е лицо, ед. ч. (il, elle, on)', '3rd person singular (il, elle, on)', '3. tekil kişi (il, elle, on)'),
  '1p': T('1-е лицо, мн. ч. (nous)', '1st person plural (nous)', '1. çoğul kişi (nous)'),
  '2p': T('2-е лицо, мн. ч. (vous)', '2nd person plural (vous)', '2. çoğul kişi (vous)'),
  '3p': T('3-е лицо, мн. ч. (ils, elles)', '3rd person plural (ils, elles)', '3. çoğul kişi (ils, elles)'),
};
const FR_KIND: Record<string, Trio> = {
  npl: T('существительное во множественном числе', 'a plural noun', 'çoğul isim'),
  afem: T('прилагательное в женском роде', 'a feminine adjective', 'dişil sıfat'),
  apl: T('прилагательное во множественном числе', 'a plural adjective', 'çoğul sıfat'),
  afempl: T('прилагательное, женский род, множественное число', 'a feminine plural adjective', 'dişil çoğul sıfat'),
  amasc: T('прилагательное (форма перед гласной)', 'an adjective (form before a vowel)', 'sıfat (ünlüden önceki biçim)'),
};
const SUBJECT: Record<string, string> = { je: '1s', "j'": '1s', tu: '2s', il: '3s', elle: '3s', on: '3s', nous: '1p', vous: '2p', ils: '3p', elles: '3p' };
const CLITIC = new Set(['ne', 'me', 'te', 'se', 'le', 'y', 'en', 'lui', "n'", "m'", "t'", "s'", "l'"]);
const AUX_TENSE: Record<string, Trio> = {
  pres: T('passé composé — прошедшее время', 'passé composé — past tense', 'passé composé — geçmiş zaman'),
  imp: T('plus-que-parfait — действие раньше другого прошлого', 'plus-que-parfait — before another past action', 'plus-que-parfait — başka bir geçmiş eylemden önce'),
  cond: T('conditionnel passé — «сделал бы» (о прошлом)', 'conditionnel passé — “would have done”', 'conditionnel passé — “yapmış olurdu”'),
  fut: T('futur antérieur — «уже сделает»', 'futur antérieur — “will have done”', 'futur antérieur — “yapmış olacak”'),
  subj: T('subjonctif passé', 'subjunctive past (subjonctif passé)', 'subjonctif passé'),
  ps: T('passé antérieur — книжное', 'passé antérieur — literary', 'passé antérieur — yazı dili'),
};

export interface FormLine {
  title: string;
  detail?: string;
  /** exact translation of this form (Russian) */
  ru?: string;
}

const wordsOf = (par: Token[]) => par.map((t, i) => [t, i] as const).filter(([t]) => typeof t !== 'string');

/** the exact reading of a French word in its sentence: tense and person of a verb, number and gender of a noun or an adjective */
export function frenchForms(par: Token[], at: number, pack: StoryPack, lang: Lang): FormLine[] {
  const t = par[at];
  if (typeof t === 'string') return [];
  const forms = (pack.forms ?? {}) as Record<string, (FrRow | string[])[]>;
  const keyOf = (x: Token) => (typeof x === 'string' ? '' : `${(x[0] as string).toLowerCase().replace('’', "'")}|${x[1]}`);
  const rows = forms[keyOf(t)] as FrRow[] | undefined;
  if (!rows) return [];
  const words = wordsOf(par);
  const pos = words.findIndex(([, i]) => i === at);
  const before = words.slice(0, pos).map(([x]) => x);
  // the subject pronoun in front of the verb (je ne peux … → 1st person singular)
  let subject = '';
  let prevAux: Token | undefined;
  let afterQue = false;
  for (let i = before.length - 1, steps = 0; i >= 0 && steps < 4; i--, steps++) {
    const w = before[i];
    const surface = (w[0] as string).toLowerCase().replace('’', "'");
    if (SUBJECT[surface]) {
      subject = SUBJECT[surface];
      break;
    }
    if (surface === 'que' || surface === "qu'") afterQue = true;
    if (w[1] === 'avoir' || w[1] === 'être') {
      prevAux = w;
      break;
    }
    if (!CLITIC.has(surface) && !CLITIC.has(w[1] as string)) break;
  }
  const out: FormLine[] = [];
  const next = words[pos + 1]?.[0];

  // a past participle after avoir / être: the compound past (a bu, était arrivé)
  const pp = rows.find((r) => r[0] === 'ppast');
  if (pp && prevAux) {
    const auxRows = forms[keyOf(prevAux)] as FrRow[] | undefined;
    const auxTense = auxRows?.[0]?.[0] ?? 'pres';
    const label = AUX_TENSE[auxTense] ?? AUX_TENSE.pres;
    out.push({
      title: pick(label, lang),
      detail: `${prevAux[0]} + ${(t[0] as string)}`,
      ru: pp[2] || undefined,
    });
    return out;
  }
  // an auxiliary followed by its participle
  if ((t[1] === 'avoir' || t[1] === 'être') && next) {
    const nrows = forms[keyOf(next)] as FrRow[] | undefined;
    const npp = nrows?.find((r) => r[0] === 'ppast');
    if (npp) {
      const auxTense = rows[0]?.[0] ?? 'pres';
      out.push({
        title: pick(AUX_TENSE[auxTense] ?? AUX_TENSE.pres, lang),
        detail: `${t[0]} ${next[0]}`,
        ru: npp[2] || undefined,
      });
      return out;
    }
  }
  for (const r of rows) {
    const [kind, persons, ru] = r;
    if (FR_KIND[kind]) {
      out.push({ title: pick(FR_KIND[kind], lang), ru: ru || undefined });
      continue;
    }
    const info = FR_TENSE[kind];
    if (!info) continue;
    let plist = persons.split('/').filter(Boolean);
    if (subject && plist.length && kind !== 'ppast') {
      if (!plist.includes(subject)) continue; // this reading does not fit the subject in front
      plist = [subject];
    }
    if (!subject && kind === 'subj' && !afterQue && rows.length > 1) continue;
    if (subject && kind === 'imper') continue;
    out.push({
      title: pick(info.name, lang),
      detail: [plist.map((x) => pick(FR_PERSON[x] ?? { ru: x, en: x, tr: x }, lang)).join(' / '), pick(info.hint, lang)].filter(Boolean).join(' — '),
      ru: ru ? narrow(ru, plist, kind) : undefined,
    });
  }
  return out.length ? out : rows.length ? [{ title: pick(FR_TENSE[rows[0][0]]?.name ?? FR_TENSE.pres.name, lang) }] : [];
}

/** keeps only the Russian forms of the persons that fit (present tense: «могу (я); можешь (ты)» → «могу (я)») */
function narrow(ru: string, persons: string[], kind: string): string {
  if (kind !== 'pres' && kind !== 'fut') return ru;
  const tag: Record<string, string> = { '1s': 'я', '2s': 'ты', '3s': 'он/она', '1p': 'мы', '2p': 'вы', '3p': 'они' };
  const parts = ru.split('; ').filter((x) => persons.some((p) => x.includes(`(${tag[p]})`)));
  return parts.length ? parts.join('; ') : ru;
}

const KO_TENSE: Record<string, Trio> = {
  past: T('прошедшее время', 'past tense', 'geçmiş zaman'),
  pres: T('настоящее время', 'present tense', 'şimdiki zaman'),
  fut: T('будущее время / предположение', 'future tense / supposition', 'gelecek zaman / tahmin'),
};
const KO_KIND: Record<string, Trio> = {
  fin: T('конец предложения', 'sentence ending', 'cümle sonu'),
  mod: T('определение перед существительным («какой?»)', 'modifier before a noun (“which?”)', 'isimden önce sıfat-fiil'),
  conn: T('соединяет с продолжением предложения', 'joins a clause to the rest of the sentence', 'cümlenin devamına bağlar'),
  nom: T('глагол как существительное (-기)', 'the verb as a noun (-기)', 'fiil isim olarak (-기)'),
  stem: T('основа с суффиксами', 'a stem with suffixes', 'ek almış kök'),
};
const KO_STYLE: Record<string, Trio> = {
  polite: T('вежливый стиль (해요체)', 'polite style (해요체)', 'saygılı üslup (해요체)'),
  plain: T('нейтральный письменный стиль (-다)', 'plain written style (-다)', 'düz yazı üslubu (-다)'),
};

/** summary of a Korean word: tense, style, honorific and the exact Russian translation of the form */
export function koreanForm(pack: StoryPack, surface: string, head: string, lang: Lang): FormLine | null {
  const f = (pack.forms as Record<string, KoForm> | undefined)?.[`${surface}|${head}`];
  if (!f) return null;
  const parts = [pick(KO_TENSE[f.t], lang)];
  if (f.s && KO_STYLE[f.s]) parts.push(pick(KO_STYLE[f.s], lang));
  if (f.h) parts.push(lang === 'tr' ? 'saygı eki (-시-)' : lang === 'en' ? 'honorific (-시-)' : 'уважительная форма (-시-)');
  return { title: parts.join(', '), detail: pick(KO_KIND[f.k] ?? KO_KIND.stem, lang), ru: f.ru };
}
