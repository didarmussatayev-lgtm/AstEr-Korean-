/** Shape of the progress JSON the site stores (kept loose on purpose: the site owns the format). */
export interface ProgressData {
  xp?: number;
  streak?: number;
  lastDay?: string;
  lessons?: string[];
  letters?: string[];
  cards?: Record<string, { due?: string }>;
  exams?: Record<string, { best?: number; passed?: boolean; at?: string }>;
  granted?: number[];
  stories?: Record<string, { dict?: Record<string, { t?: number; del?: number }>; unlocked?: Record<string, string>; read?: number[]; level?: string }>;
  updatedAt?: number;
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Basic sanity check so a broken client cannot store garbage. Returns the cleaned object or null. */
export function cleanProgress(body: unknown): ProgressData | null {
  if (!isObj(body)) return null;
  const p = { ...body } as ProgressData & Record<string, unknown>;
  // authoritative on the server, never taken from the client
  delete p.granted;
  if (p.xp !== undefined && (typeof p.xp !== 'number' || !Number.isFinite(p.xp) || p.xp < 0)) return null;
  if (p.streak !== undefined && (typeof p.streak !== 'number' || p.streak < 0)) return null;
  if (p.lessons !== undefined && !(Array.isArray(p.lessons) && p.lessons.every((x) => typeof x === 'string'))) return null;
  if (p.letters !== undefined && !(Array.isArray(p.letters) && p.letters.every((x) => typeof x === 'string'))) return null;
  if (p.cards !== undefined && !isObj(p.cards)) return null;
  if (p.exams !== undefined && !isObj(p.exams)) return null;
  if (p.stories !== undefined && !isObj(p.stories)) return null;
  return p;
}

export function summarize(d: ProgressData | null, today = new Date().toISOString().slice(0, 10)) {
  const cards = Object.values(d?.cards ?? {});
  return {
    xp: d?.xp ?? 0,
    streak: d?.streak ?? 0,
    lastDay: d?.lastDay ?? '',
    lessons: d?.lessons ?? [],
    letters: d?.letters?.length ?? 0,
    cards: cards.length,
    cardsDue: cards.filter((c) => (c.due ?? '') <= today).length,
    exams: d?.exams ?? {},
  };
}

const union = (a: string[] = [], b: string[] = []) => Array.from(new Set([...a, ...b]));

type StoriesData = NonNullable<ProgressData['stories']>;

/** dictionary words: the newest change wins; unlocked / read stories are united; the level comes from the newer copy */
function mergeStories(old: ProgressData['stories'], next: ProgressData['stories'], preferNext: boolean): StoriesData {
  const out: StoriesData = {};
  for (const lang of new Set([...Object.keys(old ?? {}), ...Object.keys(next ?? {})])) {
    const a = old?.[lang];
    const b = next?.[lang];
    const dict = { ...(a?.dict ?? {}) };
    for (const [w, e] of Object.entries(b?.dict ?? {})) if (!dict[w] || (e.t ?? 0) > (dict[w].t ?? 0)) dict[w] = e;
    const unlocked = { ...(a?.unlocked ?? {}) };
    for (const [id, d] of Object.entries(b?.unlocked ?? {})) if (!unlocked[id] || d < unlocked[id]) unlocked[id] = d;
    const read = Array.from(new Set([...(a?.read ?? []), ...(b?.read ?? [])]));
    out[lang] = { dict, unlocked, read, level: (preferNext ? b ?? a : a ?? b)?.level ?? 'A1' };
  }
  return out;
}

/**
 * What is stored is never replaced by something smaller: a stale browser (an old tab, a device that was offline, a copy
 * made before a login) cannot wipe finished lessons or exam results. Lessons and letters are united, exams keep the best
 * score and any pass, cards keep the more practised copy; the newer copy decides the rest.
 */
export function mergeStored(old: ProgressData | null, next: ProgressData): ProgressData {
  if (!old) return next;
  const newer = (next.updatedAt ?? 0) >= (old.updatedAt ?? 0) ? next : old;
  const lessons = union(old.lessons, next.lessons);
  const exams: NonNullable<ProgressData['exams']> = { ...(old.exams ?? {}) };
  for (const [id, e] of Object.entries(next.exams ?? {})) {
    const o = exams[id];
    exams[id] = o ? { best: Math.max(o.best ?? 0, e.best ?? 0), passed: Boolean(o.passed || e.passed), at: (o.at ?? '') > (e.at ?? '') ? o.at : e.at } : e;
  }
  const cards: Record<string, Record<string, unknown>> = { ...((old.cards ?? {}) as Record<string, Record<string, unknown>>) };
  for (const [id, c] of Object.entries((next.cards ?? {}) as Record<string, Record<string, unknown>>)) {
    const o = cards[id];
    const reps = (x?: Record<string, unknown>) => (typeof x?.reps === 'number' ? x.reps : 0);
    cards[id] = !o || reps(c) > reps(o) || (reps(c) === reps(o) && String(c.due ?? '') >= String(o.due ?? '')) ? c : o;
  }
  const oldResume = (old as { resume?: Record<string, unknown> }).resume ?? {};
  const nextResume = (next as { resume?: Record<string, unknown> }).resume ?? {};
  const resume = Object.fromEntries(Object.entries({ ...oldResume, ...(newer === next ? nextResume : oldResume) }).filter(([id]) => !lessons.includes(id)));
  return {
    ...newer,
    xp: Math.max(old.xp ?? 0, next.xp ?? 0),
    lessons,
    letters: union(old.letters, next.letters),
    exams,
    cards: cards as ProgressData['cards'],
    ...({ resume } as object),
    ...(old.stories || next.stories ? { stories: mergeStories(old.stories, next.stories, newer === next) } : {}),
    updatedAt: Math.max(old.updatedAt ?? 0, next.updatedAt ?? 0),
  };
}
