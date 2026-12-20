import type { Card, ExamResult, LessonResume, Progress, StoryLang, StoryState } from './types';

const union = <T,>(a: T[] = [], b: T[] = []) => Array.from(new Set([...a, ...b]));

const betterCard = (a: Card, b: Card): Card => (b.reps > a.reps || (b.reps === a.reps && b.due > a.due) ? b : a);

/** dictionary words: the newest change of a word wins; stories unlocked / read are united; the level comes from the newer copy */
export function mergeStories(remote: Progress['stories'], local: Progress['stories'], preferLocal: boolean): Progress['stories'] {
  const out: Partial<Record<StoryLang, StoryState>> = {};
  for (const lang of ['fr', 'ko'] as StoryLang[]) {
    const a = remote?.[lang];
    const b = local?.[lang];
    if (!a && !b) continue;
    const dict = { ...(a?.dict ?? {}) };
    for (const [w, e] of Object.entries(b?.dict ?? {})) if (!dict[w] || e.t > dict[w].t) dict[w] = e;
    const unlocked = { ...(a?.unlocked ?? {}) };
    for (const [id, d] of Object.entries(b?.unlocked ?? {})) if (!unlocked[id] || d < unlocked[id]) unlocked[id] = d;
    const pick = preferLocal ? b ?? a : a ?? b;
    out[lang] = { dict, unlocked, read: union(a?.read, b?.read), level: pick?.level ?? 'A1' };
  }
  return out;
}

/**
 * Combines two copies of one student's progress without losing anything: finished lessons and letters are united,
 * exam results keep the best score and any pass, cards keep the more practised copy. Used when logging in (what was done
 * in this browser + what the server has) so a login or an expired session never wipes the work.
 * `granted` (levels opened by a teacher) always comes from `remote`.
 */
export function mergeProgress(local: Progress, remote: Progress | null): Progress {
  if (!remote) return local;
  const newer = remote.updatedAt > local.updatedAt ? remote : local;
  const cards: Record<string, Card> = { ...remote.cards };
  for (const [id, c] of Object.entries(local.cards ?? {})) cards[id] = cards[id] ? betterCard(cards[id], c) : c;
  const exams: Record<string, ExamResult> = { ...remote.exams };
  for (const [id, e] of Object.entries(local.exams ?? {})) {
    const o = exams[id];
    exams[id] = o ? { best: Math.max(o.best, e.best), passed: o.passed || e.passed, at: o.at > e.at ? o.at : e.at } : e;
  }
  const lessons = union(remote.lessons, local.lessons);
  const resume: Record<string, LessonResume> = {};
  for (const src of [remote.resume ?? {}, local.resume ?? {}]) for (const [id, r] of Object.entries(src)) if (!lessons.includes(id)) resume[id] = r;
  const lastDay = remote.lastDay > local.lastDay ? remote.lastDay : local.lastDay;
  const streakSrc = remote.lastDay === local.lastDay ? (remote.streak >= local.streak ? remote : local) : remote.lastDay > local.lastDay ? remote : local;
  return {
    xp: Math.max(remote.xp, local.xp),
    streak: streakSrc.streak,
    lastDay,
    lessons,
    letters: union(remote.letters, local.letters),
    cards,
    exams,
    resume: { ...resume, ...Object.fromEntries(Object.entries(newer.resume ?? {}).filter(([id]) => !lessons.includes(id))) },
    granted: remote.granted ?? [],
    stories: mergeStories(remote.stories, local.stories, local.updatedAt >= remote.updatedAt),
    updatedAt: Math.max(remote.updatedAt, local.updatedAt),
  };
}
