// Storage layer. The app only talks to an "adapter" with load()/save()/clear().
// Today the adapter is the browser's localStorage, so progress lives on THIS device and
// browser only. To add a database later (e.g. Supabase or Firebase), write another adapter
// with the same three methods and pass it to <ProgressProvider adapter={...}>.

const KEY = 'acc100-learning-progress-v1';

export function createLocalStorageAdapter(key = KEY) {
  return {
    name: 'This browser (localStorage)',
    syncsAcrossDevices: false,
    load() {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    },
    save(state) {
      try {
        window.localStorage.setItem(key, JSON.stringify(state));
        return true;
      } catch {
        return false;
      }
    },
    clear() {
      try { window.localStorage.removeItem(key); } catch { /* ignore */ }
    },
  };
}

export const EMPTY_PROGRESS = {
  version: 1,
  lessons: {},      // id -> { done, doneAt }
  answers: {},      // questionId -> { attempts, correct, lastCorrect, at }
  topics: {},       // topic -> { right, wrong }
  mistakes: [],     // [{ qid, topic, at }]
  cards: {},        // cardId -> { box, due, reviews, last }
  tasks: {},        // taskId -> { understood, explanation, points: [] }
  exams: [],        // [{ at, score, total, byTopic }]
  days: [],         // ['YYYY-MM-DD'] days the hub was used
  seconds: 0,       // active learning time
  settings: { theme: 'light' },
};
