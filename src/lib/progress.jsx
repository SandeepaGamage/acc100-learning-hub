import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createLocalStorageAdapter, EMPTY_PROGRESS } from './storage.js';
import { rateCard } from './srs.js';

const Ctx = createContext(null);
const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time

export function ProgressProvider({ children, adapter: given }) {
  const adapter = useMemo(() => given || createLocalStorageAdapter(), [given]);
  const [state, setState] = useState(() => ({ ...EMPTY_PROGRESS, ...(adapter.load() || {}) }));
  const lastActive = useRef(Date.now());

  // persist every change
  useEffect(() => { adapter.save(state); }, [state, adapter]);

  // record today's visit (study streak)
  useEffect(() => {
    setState((s) => (s.days.includes(today()) ? s : { ...s, days: [...s.days, today()].slice(-400) }));
  }, []);

  // theme
  useEffect(() => { document.documentElement.dataset.theme = state.settings?.theme || 'light'; }, [state.settings?.theme]);

  // active time: counts 15 s blocks while the tab is visible and the learner interacted in the last 2 minutes
  useEffect(() => {
    const mark = () => { lastActive.current = Date.now(); };
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((e) => window.addEventListener(e, mark, { passive: true }));
    const t = setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - lastActive.current < 120000) {
        setState((s) => ({ ...s, seconds: (s.seconds || 0) + 15 }));
      }
    }, 15000);
    return () => { clearInterval(t); ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((e) => window.removeEventListener(e, mark)); };
  }, []);

  const completeLesson = useCallback((id, done = true) => setState((s) => ({ ...s, lessons: { ...s.lessons, [id]: { done, doneAt: done ? Date.now() : null } } })), []);

  const recordAnswer = useCallback((q, correct) => setState((s) => {
    const prev = s.answers[q.id] || { attempts: 0, correct: 0 };
    const t = s.topics[q.topic] || { right: 0, wrong: 0 };
    return {
      ...s,
      answers: { ...s.answers, [q.id]: { attempts: prev.attempts + 1, correct: prev.correct + (correct ? 1 : 0), lastCorrect: correct, at: Date.now() } },
      topics: { ...s.topics, [q.topic]: { right: t.right + (correct ? 1 : 0), wrong: t.wrong + (correct ? 0 : 1) } },
      mistakes: correct ? s.mistakes : [...s.mistakes, { qid: q.id, topic: q.topic, at: Date.now() }].slice(-100),
    };
  }), []);

  const rate = useCallback((cardId, rating) => setState((s) => ({ ...s, cards: { ...s.cards, [cardId]: rateCard(s.cards[cardId], rating) } })), []);

  const updateTask = useCallback((id, patch) => setState((s) => ({ ...s, tasks: { ...s.tasks, [id]: { ...(s.tasks[id] || {}), ...patch } } })), []);

  const saveExam = useCallback((result) => setState((s) => ({ ...s, exams: [...s.exams, { ...result, at: Date.now() }].slice(-20) })), []);

  const setTheme = useCallback((theme) => setState((s) => ({ ...s, settings: { ...s.settings, theme } })), []);

  const reset = useCallback(() => { adapter.clear(); setState({ ...EMPTY_PROGRESS, days: [today()] }); }, [adapter]);

  const importState = useCallback((obj) => setState({ ...EMPTY_PROGRESS, ...obj }), []);

  const value = { state, adapter, completeLesson, recordAnswer, rate, updateTask, saveExam, setTheme, reset, importState };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useProgress = () => useContext(Ctx);

export function streak(days) {
  const set = new Set(days);
  let n = 0;
  const d = new Date();
  if (!set.has(d.toLocaleDateString('en-CA'))) d.setDate(d.getDate() - 1);
  while (set.has(d.toLocaleDateString('en-CA'))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export const fmtTime = (sec) => {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  return h ? `${h} h ${m} min` : `${m} min`;
};
