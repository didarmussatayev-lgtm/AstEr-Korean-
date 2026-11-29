import { useMemo, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { hskTracks } from '../data/hsk/audio';
import type { Track } from '../data/hsk/audio';
import { media } from '../lib/speak';

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Chinese course: all recordings of the «HSK标准教程» books (textbook, workbook, mock tests), level by level. */
export default function Audio() {
  const { tx } = useI18n();
  const [hsk, setHsk] = useState(1);
  const [kind, setKind] = useState<'tb' | 'wb' | 'mock'>('tb');
  const tracks = useMemo(() => hskTracks.filter((t) => t.hsk === hsk), [hsk]);
  const kinds = (['tb', 'wb', 'mock'] as const).filter((k) => tracks.some((t) => t.kind === k));
  const cur = kinds.includes(kind) ? kind : kinds[0];
  const shown = tracks.filter((t) => t.kind === cur);
  const units = [...new Set(shown.map((t) => `${t.half}|${t.unit}`))].sort((a, b) => {
    const [ha, ua] = a.split('|');
    const [hb, ub] = b.split('|');
    return ha === hb ? Number(ua) - Number(ub) : ha < hb ? 1 : -1; // 'u' (first volume) before 'd'
  });
  const label = {
    tb: tx({ ru: 'Учебник', en: 'Textbook', kk: 'Оқулық', tr: 'Ders kitabı' }),
    wb: tx({ ru: 'Рабочая тетрадь', en: 'Workbook', kk: 'Жұмыс дәптері', tr: 'Çalışma kitabı' }),
    mock: tx({ ru: 'Пробный тест', en: 'Mock test', kk: 'Сынақ тест', tr: 'Deneme sınavı' }),
  };
  return (
    <div className="stack">
      <h1>🎧 {tx({ ru: 'Аудио HSK 1–6', en: 'HSK 1–6 audio', kk: 'HSK 1–6 аудио', tr: 'HSK 1–6 ses kayıtları' })}</h1>
      <p className="muted">
        {tx({
          ru: 'Все записи к учебникам «HSK标准教程»: слушайте урок за уроком.',
          en: 'All recordings of the «HSK Standard Course» books: listen lesson by lesson.',
          kk: '«HSK标准教程» оқулықтарының барлық жазбалары: сабақ сайын тыңдаңыз.',
          tr: '«HSK标准教程» kitaplarının tüm kayıtları: ders ders dinleyin.',
        })}
      </p>
      <div className="chips" role="group" aria-label="HSK">
        {[1, 2, 3, 4, 5, 6].map((h) => (
          <button type="button" key={h} className={`btn small ${hsk === h ? 'primary' : ''}`} onClick={() => setHsk(h)}>HSK {h}</button>
        ))}
      </div>
      <div className="chips" role="group">
        {kinds.map((k) => (
          <button type="button" key={k} className={`btn small ${cur === k ? 'primary' : ''}`} onClick={() => setKind(k)}>{label[k]}</button>
        ))}
      </div>
      {units.map((u) => {
        const [half, unit] = u.split('|');
        const ts: Track[] = shown.filter((t) => t.half === half && String(t.unit) === unit).sort((a, b) => a.part - b.part);
        const title =
          cur === 'mock'
            ? label.mock
            : Number(unit) === 0
              ? tx({ ru: 'Вступление', en: 'Introduction', kk: 'Кіріспе', tr: 'Giriş' })
              : `${tx({ ru: 'Урок', en: 'Lesson', kk: 'Сабақ', tr: 'Ders' })} ${unit}`;
        return (
          <section key={u} className="book-audio">
            <b>{title}</b>
            {ts.map((t) => (
              <div key={t.file} className="audio-row">
                <span className="muted">{cur === 'mock' || t.unit === 0 ? '' : `${String(t.unit).padStart(2, '0')}-${t.part}`} · {mmss(t.sec)}</span>
                <audio controls preload="none" src={media(t.file)} />
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
