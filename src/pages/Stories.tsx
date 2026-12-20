import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n';
import { useProgress } from '../lib/progress';
import { today } from '../lib/srs';
import { STORY_LANGS, LEVELS, loadPack } from '../data/stories';
import type { StoryLevel, StoryPack } from '../data/stories';
import type { StoryLang } from '../lib/types';
import { dictWords, emptyStory, overlap, pick, pickNext, POS_LABEL } from '../lib/stories';
import { speakIn } from '../lib/speak';
import { Card } from '../components/ui';

const LANG_KEY = 'aster:stories:lang';

/** the stories section: one moral tale per day at the chosen level (A1–C1), and the personal dictionary of each language */
export default function Stories() {
  const { tx, lang: ui } = useI18n();
  const { p, storyUnlock, storyLevel, storyWord } = useProgress();
  const [lang, setLang] = useState<StoryLang>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'fr' ? 'fr' : 'ko';
    } catch {
      return 'ko';
    }
  });
  const [tab, setTab] = useState<'stories' | 'dict'>('stories');
  const [pack, setPack] = useState<StoryPack | null>(null);
  const st = p.stories?.[lang] ?? emptyStory();
  const level = (LEVELS as readonly string[]).includes(st.level) ? (st.level as StoryLevel) : 'A1';

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
    }
    setPack(null);
    let live = true;
    void loadPack(lang).then((x) => live && setPack(x));
    return () => {
      live = false;
    };
  }, [lang]);

  // one new story a day: the first one at the start, then the story with most words of the dictionary
  const checked = useRef<string>('');
  useEffect(() => {
    if (!pack || checked.current === `${lang}:${today()}`) return;
    checked.current = `${lang}:${today()}`;
    const ids = Object.keys(st.unlocked);
    const openedToday = Object.values(st.unlocked).some((d) => d === today());
    if (ids.length === 0 || !openedToday) {
      const next = pickNext(pack, st, level);
      if (next) storyUnlock(lang, next.id);
    }
  }, [pack, lang, st, level, storyUnlock]);

  const unlocked = useMemo(() => (pack ? pack.stories.filter((s) => st.unlocked[String(s.id)]) : []), [pack, st.unlocked]);
  const latest = [...unlocked].sort((a, b) => (st.unlocked[String(b.id)] > st.unlocked[String(a.id)] ? 1 : st.unlocked[String(b.id)] < st.unlocked[String(a.id)] ? -1 : b.id - a.id))[0];
  const words = dictWords(st);
  const left = pack ? pack.stories.length - unlocked.length : 0;

  return (
    <div className="stack">
      <div className="hero">
        <h1>📖 {tx({ ru: 'Рассказы', en: 'Stories', kk: 'Әңгімелер', tr: 'Hikâyeler' })}</h1>
        <p>
          {tx({
            ru: 'Один короткий поучительный рассказ в день, на твоём уровне. Нажми на слово — услышишь его и увидишь объяснение, а нужные слова добавь в свой словарь: следующий рассказ будет с ними.',
            en: 'One short moral tale a day, at your level. Tap a word to hear it and see its explanation, and add the words you need to your dictionary: the next story will use them.',
            tr: 'Her gün düzeyine uygun kısa bir öğretici hikâye. Bir sözcüğe dokun: sesini duy, açıklamasını gör, gerekenleri sözlüğüne ekle. Sonraki hikâye bu sözcükleri kullanır.',
          })}
        </p>
      </div>

      <div className="role-pick" role="group" aria-label="Language">
        {STORY_LANGS.map((l) => (
          <button type="button" key={l.id} className={lang === l.id ? 'active' : ''} onClick={() => setLang(l.id)}>
            {l.flag} {l.native}
          </button>
        ))}
      </div>

      <div className="level-pick" role="group" aria-label="Level">
        {LEVELS.map((v) => (
          <button type="button" key={v} className={level === v ? 'active' : ''} onClick={() => storyLevel(lang, v)}>
            {v}
          </button>
        ))}
      </div>

      <div className="tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'stories'} className={tab === 'stories' ? 'active' : ''} onClick={() => setTab('stories')}>
          {tx({ ru: 'Рассказы', en: 'Stories', kk: 'Әңгімелер', tr: 'Hikâyeler' })}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'dict'} className={tab === 'dict' ? 'active' : ''} onClick={() => setTab('dict')}>
          {tx({ ru: 'Мой словарь', en: 'My dictionary', kk: 'Менің сөздігім', tr: 'Sözlüğüm' })} ({words.length})
        </button>
      </div>

      {!pack && <p className="muted">…</p>}

      {pack && tab === 'stories' && (
        <>
          {latest && (
            <Card className="story-today">
              <span className="chip-new">
                {st.unlocked[String(latest.id)] === today()
                  ? tx({ ru: 'Сегодняшний рассказ', en: "Today's story", kk: 'Бүгінгі әңгіме', tr: 'Bugünün hikâyesi' })
                  : tx({ ru: 'Последний рассказ', en: 'Latest story', kk: 'Соңғы әңгіме', tr: 'Son hikâye' })}
              </span>
              <h2 className="ko">{latest.title}</h2>
              <p className="muted">{pick(latest.tr, ui)}</p>
              {overlap(pack, st, latest, level) > 0 && (
                <p className="muted">
                  {tx({ ru: 'Слов из твоего словаря в рассказе', en: 'Words from your dictionary in this story', tr: 'Bu hikâyedeki sözlüğünden sözcükler' })}: <b>{overlap(pack, st, latest, level)}</b>
                </p>
              )}
              <Link className="btn primary" to={`/stories/${lang}/${latest.id}`}>
                {st.read.includes(latest.id)
                  ? tx({ ru: 'Читать ещё раз', en: 'Read again', kk: 'Қайта оқу', tr: 'Tekrar oku' })
                  : tx({ ru: 'Читать', en: 'Read', kk: 'Оқу', tr: 'Oku' })}{' '}
                ({level})
              </Link>
            </Card>
          )}

          {unlocked.length > 1 && (
            <div className="stack">
              <h2>{tx({ ru: 'Прошлые рассказы', en: 'Earlier stories', kk: 'Бұрынғы әңгімелер', tr: 'Önceki hikâyeler' })}</h2>
              {unlocked
                .filter((s) => s.id !== latest?.id)
                .map((s) => (
                  <Link key={s.id} to={`/stories/${lang}/${s.id}`} className="node story-row">
                    <span className="emoji">{st.read.includes(s.id) ? '✓' : '📖'}</span>
                    <span>
                      <b className="ko">{s.title}</b>
                      <br />
                      <span className="muted">{pick(s.tr, ui)}</span>
                    </span>
                  </Link>
                ))}
            </div>
          )}

          <p className="muted">
            {left > 0
              ? tx({
                  ru: `Ещё ${left} рассказов в этой серии: по одному в день. Слова из словаря попадут в следующие рассказы.`,
                  en: `${left} more stories in this series, one a day. The words in your dictionary will appear in the next ones.`,
                  tr: `Bu seride ${left} hikâye daha var, günde bir tane. Sözlüğündeki sözcükler sonrakilerde yer alacak.`,
                })
              : tx({
                  ru: 'Ты открыл все рассказы этой серии. Новые рассказы — скоро. Пока перечитай их на следующем уровне.',
                  en: 'You have opened every story of this series. New stories are coming. For now, read them again at the next level.',
                  tr: 'Bu serideki tüm hikâyeleri açtın. Yenileri yakında. Şimdilik bir sonraki düzeyde yeniden oku.',
                })}
          </p>
        </>
      )}

      {pack && tab === 'dict' && (
        <div className="stack">
          {words.length === 0 && (
            <p className="muted">
              {tx({
                ru: 'Словарь пока пуст. Открой рассказ, нажми на незнакомое слово и добавь его.',
                en: 'Your dictionary is empty. Open a story, tap an unknown word and add it.',
                tr: 'Sözlüğün henüz boş. Bir hikâye aç, bilmediğin bir sözcüğe dokun ve ekle.',
              })}
            </p>
          )}
          {words.map((w) => {
            const e = pack.lex[w];
            return (
              <Card key={w} className="dict-row">
                <div>
                  <b className="ko big">{w}</b>{' '}
                  <button type="button" className="speak" aria-label="Listen" onClick={() => speakIn(w, lang)}>
                    🔊
                  </button>
                  <br />
                  <span>{e ? pick(e, ui) : ''}</span>
                  {e && <span className="muted"> · {pick(POS_LABEL[e.p] ?? POS_LABEL.n, ui)}</span>}
                </div>
                <button type="button" className="btn small bad" onClick={() => storyWord(lang, w, false)}>
                  {tx({ ru: 'Убрать', en: 'Remove', kk: 'Жою', tr: 'Kaldır' })}
                </button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
