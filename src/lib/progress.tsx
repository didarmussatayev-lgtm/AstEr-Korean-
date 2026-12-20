import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Card, ExamResult, LessonResume, Progress, StoryLang, StoryState } from './types';
import { newCard, today, addDays, isDue } from './srs';
import { backend } from './backend';
import { mergeProgress } from './merge';
import type { AuthUser } from './backend';

const KEY = 'aster-korean:progress:v1';
/** who the progress kept in this browser belongs to (absent: made before logins were required) */
const OWNER_KEY = 'aster-korean:progress:owner';

const readOwner = () => {
  try {
    return localStorage.getItem(OWNER_KEY);
  } catch {
    return null;
  }
};

const empty = (): Progress => ({
  xp: 0,
  streak: 0,
  lastDay: '',
  lessons: [],
  letters: [],
  cards: {},
  exams: {},
  resume: {},
  granted: [],
  stories: {},
  updatedAt: 0,
});

function loadLocal(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty(), ...JSON.parse(raw) } : empty();
  } catch {
    return empty();
  }
}

interface Ctx {
  p: Progress;
  user: AuthUser | null;
  dueCount: number;
  gain: (xp: number) => void;
  addCards: (cards: Parameters<typeof newCard>[0][]) => void;
  setCard: (c: Card) => void;
  completeLesson: (id: string) => void;
  learnLetters: (chars: string[]) => void;
  recordExam: (id: string, score: number, passed: boolean) => void;
  saveResume: (id: string, r: LessonResume | null) => void;
  /** stories: the personal dictionary, the daily unlocking, reading marks and the chosen level of one language */
  storyWord: (lang: StoryLang, lemma: string, add: boolean) => void;
  storyUnlock: (lang: StoryLang, id: number) => void;
  storyRead: (lang: StoryLang, id: number) => void;
  storyLevel: (lang: StoryLang, level: string) => void;
  syncing: boolean;
  /** the first check of the saved session has finished */
  authReady: boolean;
  /** the session ended by itself (the progress stays in this browser and is merged back after the next login) */
  sessionExpired: boolean;
  signOut: () => Promise<void>;
}

const Ctx = createContext<Ctx | null>(null);
export const useProgress = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('ProgressProvider missing');
  return c;
};

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Progress>(loadLocal);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [authReady, setAuthReady] = useState(!backend);
  const [sessionExpired, setSessionExpired] = useState(false);
  const explicitOut = useRef(false);
  const hadUser = useRef(false);
  const pRef = useRef(p);
  pRef.current = p;

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setP((prev) => ({ ...fn(prev), updatedAt: Date.now() }));
  }, []);

  // persist locally on every change
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      /* storage may be blocked; the app still works for the session */
    }
  }, [p]);

  // auth state
  useEffect(() => {
    if (!backend) return;
    backend.getUser().then((u) => {
      setUser(u);
      setAuthReady(true);
      // a saved session that no longer works: progress of this account is still kept here
      if (!u && readOwner()) setSessionExpired(true);
    });
    return backend.onAuthChange(setUser);
  }, []);

  // a session that ends by itself (not by the student pressing «sign out») must not lose anything
  const userId0 = user?.id;
  useEffect(() => {
    if (userId0) {
      hadUser.current = true;
      setSessionExpired(false);
    } else if (hadUser.current) {
      if (!explicitOut.current) setSessionExpired(true);
      else {
        explicitOut.current = false;
        hadUser.current = false;
      }
    }
  }, [userId0]);

  // coming back to the tab: make sure the session is still alive, so the login form appears at once instead of after lost work
  useEffect(() => {
    if (!backend) return;
    const check = () => {
      if (document.visibilityState === 'visible' && hadUser.current) void backend!.getUser().then(setUser);
    };
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, []);

  // on login: merge what this browser has with what the server has (nothing is ever dropped), then save the result
  const userId = user?.id;
  useEffect(() => {
    if (!backend || !userId) return;
    let cancelled = false;
    setSyncing(true);
    backend.loadProgress().then((remote) => {
      if (cancelled) return;
      const owner = readOwner();
      // progress kept here for someone else is never merged into this account
      const local = owner && owner !== userId ? empty() : pRef.current;
      const merged = mergeProgress(local, remote);
      if (!remote || merged.updatedAt > (remote.updatedAt ?? 0) || owner !== userId) merged.updatedAt = Math.max(merged.updatedAt, Date.now());
      try {
        localStorage.setItem(OWNER_KEY, userId);
      } catch {
        /* ignore */
      }
      setP(merged);
      void backend!.saveProgress(merged);
      setSyncing(false);
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  // signing out drops admin-granted levels held in this browser
  useEffect(() => {
    if (!userId && hadUser.current && p.granted.length) setP((prev) => (prev.granted.length ? { ...prev, granted: [] } : prev));
  }, [userId]); // eslint-disable-line react-hooks/exhaustive-deps

  // leaving the tab or switching apps: send the latest progress right away instead of waiting for the debounce
  useEffect(() => {
    if (!backend || !userId) return;
    const flush = () => {
      if (document.visibilityState === 'hidden' && pRef.current.updatedAt > 0) void backend!.saveProgress(pRef.current);
    };
    document.addEventListener('visibilitychange', flush);
    return () => document.removeEventListener('visibilitychange', flush);
  }, [userId]);

  // debounced push
  useEffect(() => {
    if (!backend || !userId || p.updatedAt === 0) return;
    const t = setTimeout(() => void backend!.saveProgress(p), 1500);
    return () => clearTimeout(t);
  }, [p, userId]);

  const touchStreak = (prev: Progress): Progress => {
    const t = today();
    if (prev.lastDay === t) return prev;
    const streak = prev.lastDay === addDays(t, -1) ? prev.streak + 1 : 1;
    return { ...prev, streak, lastDay: t };
  };

  const gain = useCallback((xp: number) => update((s) => ({ ...touchStreak(s), xp: s.xp + xp })), [update]);

  const addCards: Ctx['addCards'] = useCallback(
    (cards) =>
      update((s) => {
        const next = { ...s.cards };
        for (const c of cards) if (!next[c.id]) next[c.id] = newCard(c);
        return { ...s, cards: next };
      }),
    [update],
  );

  const setCard = useCallback(
    (c: Card) => update((s) => ({ ...touchStreak(s), cards: { ...s.cards, [c.id]: c } })),
    [update],
  );

  const completeLesson = useCallback(
    (id: string) => update((s) => {
        const resume = { ...(s.resume ?? {}) };
        delete resume[id];
        return s.lessons.includes(id) ? { ...s, resume } : { ...s, lessons: [...s.lessons, id], resume };
      }),
    [update],
  );

  const learnLetters = useCallback(
    (chars: string[]) => update((s) => ({ ...s, letters: Array.from(new Set([...s.letters, ...chars])) })),
    [update],
  );

  const recordExam = useCallback(
    (id: string, score: number, passed: boolean) =>
      update((s) => {
        const prev: ExamResult | undefined = s.exams[id];
        const next: ExamResult = {
          best: Math.max(prev?.best ?? 0, score),
          passed: passed || (prev?.passed ?? false),
          at: today(),
        };
        return { ...touchStreak(s), exams: { ...s.exams, [id]: next } };
      }),
    [update],
  );

  const saveResume = useCallback(
    (id: string, r: LessonResume | null) =>
      update((s) => {
        const cur = s.resume?.[id];
        if (!r && !cur) return s;
        if (r && cur && cur.step === r.step && cur.theory === r.theory && cur.ex === r.ex) return s;
        const next = { ...(s.resume ?? {}) };
        if (r) next[id] = r;
        else delete next[id];
        return { ...s, resume: next };
      }),
    [update],
  );

  const withStory = (s: Progress, lang: StoryLang, fn: (st: StoryState) => StoryState): Progress => {
    const cur: StoryState = s.stories?.[lang] ?? { dict: {}, unlocked: {}, read: [], level: 'A1' };
    return { ...s, stories: { ...(s.stories ?? {}), [lang]: fn(cur) } };
  };

  const storyWord = useCallback(
    (lang: StoryLang, lemma: string, add: boolean) =>
      update((s) => withStory(s, lang, (st) => ({ ...st, dict: { ...st.dict, [lemma]: add ? { t: Date.now() } : { t: Date.now(), del: 1 } } }))),
    [update],
  );
  const storyUnlock = useCallback(
    (lang: StoryLang, id: number) =>
      update((s) => withStory(s, lang, (st) => (st.unlocked[String(id)] ? st : { ...st, unlocked: { ...st.unlocked, [String(id)]: today() } }))),
    [update],
  );
  const storyRead = useCallback(
    (lang: StoryLang, id: number) =>
      update((s) => {
        const st = s.stories?.[lang];
        if (st?.read.includes(id)) return s;
        return { ...touchStreak(withStory(s, lang, (c) => ({ ...c, read: [...c.read, id] }))), xp: s.xp + 10 };
      }),
    [update],
  );
  const storyLevel = useCallback(
    (lang: StoryLang, level: string) => update((s) => withStory(s, lang, (st) => (st.level === level ? st : { ...st, level }))),
    [update],
  );

  const signOut = useCallback(async () => {
    if (!backend) return;
    explicitOut.current = true;
    // send the latest progress first, then forget it on this device
    if (pRef.current.updatedAt > 0) await backend.saveProgress(pRef.current).catch(() => undefined);
    await backend.signOut();
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(OWNER_KEY);
    } catch {
      /* ignore */
    }
    setP(empty());
  }, []);

  const dueCount = useMemo(() => Object.values(p.cards).filter((c) => isDue(c)).length, [p.cards]);

  const value: Ctx = { p, user, dueCount, gain, addCards, setCard, completeLesson, learnLetters, recordExam, saveResume, storyWord, storyUnlock, storyRead, storyLevel, syncing, authReady, sessionExpired, signOut };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
