import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useI18n } from '../lib/i18n';
import { useProgress } from '../lib/progress';
import { LEVELS, loadPack } from '../data/stories';
import type { KoMorph, LexEntry, StoryLevel, StoryPack, Token } from '../data/stories';
import type { StoryLang } from '../lib/types';
import { dictWords, emptyStory, frenchFormNote, pick, POS_LABEL } from '../lib/stories';
import { canSpeak, speakIn, speakText, stopSpeaking } from '../lib/speak';
import { Card } from '../components/ui';

type Sel = ({ kind: 'fr'; surface: string; lemma: string } | { kind: 'ko'; surface: string; morphs: KoMorph[] }) & { at: string };

const HAN_SUFFIX = { ru: '-하다: делает слово глаголом или прилагательным', en: '-하다: makes the word a verb or adjective', tr: '-하다: sözcüğü fiil veya sıfat yapar' };

/** reading one story: tap a word to hear it, see the explanation and add it to the personal dictionary */
export default function StoryReader() {
  const { lang: langParam, id } = useParams();
  const lang: StoryLang = langParam === 'fr' ? 'fr' : 'ko';
  const nav = useNavigate();
  const { tx, lang: ui } = useI18n();
  const { p, storyWord, storyRead, storyLevel } = useProgress();
  const [pack, setPack] = useState<StoryPack | null>(null);
  const [sel, setSel] = useState<Sel | null>(null);
  const [playing, setPlaying] = useState(false);
  const st = p.stories?.[lang] ?? emptyStory();
  const level = (LEVELS as readonly string[]).includes(st.level) ? (st.level as StoryLevel) : 'A1';

  useEffect(() => {
    let live = true;
    void loadPack(lang).then((x) => live && setPack(x));
    return () => {
      live = false;
    };
  }, [lang]);
  useEffect(() => {
    setSel(null);
    stopSpeaking();
    setPlaying(false);
  }, [level, id]);
  // leaving the page stops the reading
  useEffect(() => () => stopSpeaking(), []);

  const story = pack?.stories.find((s) => String(s.id) === id);
  const words = useMemo(() => new Set(dictWords(st)), [st]);
  const text = story?.levels[level] ?? [];

  if (pack && (!story || !st.unlocked[String(story.id)])) {
    // a story that has not come yet is not available
    setTimeout(() => nav('/stories', { replace: true }), 0);
    return null;
  }
  if (!pack || !story) return <p className="muted">…</p>;

  const isIn = (t: Token) => {
    if (typeof t === 'string') return false;
    return lang === 'fr' ? words.has(t[1] as string) : (t[1] as KoMorph[]).some((m) => m[2] && words.has(m[2]));
  };
  const plain = text.map((par) => par.map((t) => (typeof t === 'string' ? t : t[0])).join('')).join('\n');
  const read = st.read.includes(story.id);

  const lexLine = (e: LexEntry | undefined) => (e ? pick(e, ui) : '—');
  const posLine = (e: LexEntry | undefined) => (e ? pick(POS_LABEL[e.p] ?? POS_LABEL.n, ui) : '');

  const addButton = (lemma: string) => {
    const has = words.has(lemma);
    return (
      <button type="button" className={`btn small ${has ? 'good' : 'primary'}`} onClick={() => storyWord(lang, lemma, !has)}>
        {has
          ? tx({ ru: '✓ В словаре — убрать', en: '✓ In dictionary — remove', kk: '✓ Сөздікте — жою', tr: '✓ Sözlükte — kaldır' })
          : tx({ ru: '+ В мой словарь', en: '+ Add to my dictionary', kk: '+ Сөздікке қосу', tr: '+ Sözlüğüme ekle' })}
      </button>
    );
  };

  const sheet = () => {
    if (!sel) return null;
    return (
      <div className="word-sheet" role="dialog" aria-label="Word">
        <button type="button" className="word-sheet-x" aria-label="Close" onClick={() => setSel(null)}>
          ×
        </button>
        <div className="word-sheet-head">
          <b className="ko big">{sel.surface}</b>
          <button type="button" className="speak" aria-label="Listen" onClick={() => speakIn(sel.surface, lang)}>
            🔊
          </button>
        </div>
        {sel.kind === 'fr' && (() => {
          const e = pack.lex[sel.lemma];
          const note = frenchFormNote(sel.surface, sel.lemma, e?.p ?? '', ui);
          return (
            <>
              {sel.surface.toLowerCase() !== sel.lemma && (
                <p>
                  <span className="muted">{tx({ ru: 'Словарная форма', en: 'Dictionary form', tr: 'Sözlük biçimi' })}:</span> <b className="ko">{sel.lemma}</b>{' '}
                  <button type="button" className="speak" aria-label="Listen" onClick={() => speakIn(sel.lemma, lang)}>
                    🔊
                  </button>
                </p>
              )}
              <p className="gloss-line">
                <b>{lexLine(e)}</b> <span className="muted">· {posLine(e)}</span>
              </p>
              {note && <p className="muted note">{note}</p>}
              {addButton(sel.lemma)}
            </>
          );
        })()}
        {sel.kind === 'ko' && (
          <div className="morphs">
            {sel.morphs.map((m, i) => {
              const [form, tag, key] = m;
              if (key) {
                const e = pack.lex[key];
                return (
                  <div key={i} className="morph">
                    <div>
                      <b className="ko">{form}</b>
                      {key !== form && <span className="muted"> → <b className="ko">{key}</b></span>}{' '}
                      <button type="button" className="speak" aria-label="Listen" onClick={() => speakIn(key, lang)}>
                        🔊
                      </button>
                    </div>
                    <div className="gloss-line">
                      <b>{lexLine(e)}</b> <span className="muted">· {posLine(e)}</span>
                    </div>
                    {addButton(key)}
                  </div>
                );
              }
              const g = pack.gram?.[`${form}/${tag}`];
              return (
                <div key={i} className="morph grammar">
                  <b className="ko">{form}</b> <span className="muted">— {g ? pick(g, ui) : form === '하' ? pick(HAN_SUFFIX, ui) : tag === 'NNP' ? tx({ ru: 'имя (собственное)', en: 'a name', tr: 'özel ad' }) : tx({ ru: 'грамматический элемент', en: 'grammar element', tr: 'dilbilgisel öğe' })}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="stack story-page">
      <Link to="/stories" className="back">
        ← {tx({ ru: 'Все рассказы', en: 'All stories', kk: 'Барлық әңгімелер', tr: 'Tüm hikâyeler' })}
      </Link>
      <h1 className="ko">{story.title}</h1>
      <p className="muted">{pick(story.tr, ui)}</p>

      <div className="level-pick" role="group" aria-label="Level">
        {LEVELS.map((v) => (
          <button type="button" key={v} className={level === v ? 'active' : ''} onClick={() => storyLevel(lang, v)}>
            {v}
          </button>
        ))}
      </div>
      {canSpeak() && (
        <button
          type="button"
          className={`btn small ${playing ? 'bad' : ''}`}
          onClick={() => {
            if (playing) {
              stopSpeaking();
              setPlaying(false);
            } else {
              setPlaying(true);
              speakText(plain, lang, 0.8, () => setPlaying(false));
            }
          }}
        >
          {playing
            ? `⏹ ${tx({ ru: 'Остановить', en: 'Stop', kk: 'Тоқтату', tr: 'Durdur' })}`
            : `▶ ${tx({ ru: 'Слушать рассказ', en: 'Listen to the story', kk: 'Тыңдау', tr: 'Hikâyeyi dinle' })}`}
        </button>
      )}

      <Card className="story-text">
        {text.map((par, i) => (
          <p key={i} className={`ko ${lang === 'fr' ? 'fr' : ''}`}>
            {par.map((t, k) => {
              if (typeof t === 'string') return <span key={k}>{t}</span>;
              const at = `${i}:${k}`;
              const cur: Sel = lang === 'fr' ? { kind: 'fr', surface: t[0], lemma: t[1] as string, at } : { kind: 'ko', surface: t[0], morphs: t[1] as KoMorph[], at };
              const on = sel?.at === at;
              return (
                <button type="button" key={k} className={`tok ${isIn(t) ? 'in-dict' : ''} ${on ? 'sel' : ''}`} onClick={() => setSel(cur)}>
                  {t[0]}
                </button>
              );
            })}
          </p>
        ))}
      </Card>

      <Card className="moral">
        <b>{tx({ ru: 'Мораль', en: 'Moral', kk: 'Мораль', tr: 'Ders' })}:</b> {pick(story.moral, ui)}
      </Card>

      <button
        type="button"
        className={`btn ${read ? 'good' : 'primary'}`}
        disabled={read}
        onClick={() => storyRead(lang, story.id)}
      >
        {read
          ? tx({ ru: '✓ Прочитано', en: '✓ Read', kk: '✓ Оқылды', tr: '✓ Okundu' })
          : tx({ ru: 'Прочитано (+10 XP)', en: 'Mark as read (+10 XP)', kk: 'Оқылды (+10 XP)', tr: 'Okundu (+10 XP)' })}
      </button>
      {sheet()}
      {sel && <div className="word-sheet-space" />}
    </div>
  );
}
