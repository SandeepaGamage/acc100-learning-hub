import { FUNDAMENTALS } from './lessons/fundamentals.js';
import { ASSIGNMENT_LESSONS } from './lessons/assignmentLessons.js';
import { BEYOND } from './lessons/beyond.js';
import { BANK } from './practice.js';
import { TASKS } from './walkthrough.js';

export const LEVELS = [
  { level: 1, key: 'fundamentals', title: 'Level 1 · Accounting Fundamentals', tag: 'Foundation', blurb: 'Foundation knowledge you need BEFORE the assignment makes sense.' },
  { level: 2, key: 'assignment', title: 'Level 2 · Assignment Lessons', tag: 'Assignment', blurb: 'The exact knowledge your assignment requires, applied to R-Logistics.' },
  { level: 3, key: 'beyond', title: 'Level 3 · Beyond the Assignment', tag: 'Beyond', blurb: 'Extra knowledge for exams and tough viva questions.' },
];

export const LESSONS = [...FUNDAMENTALS, ...ASSIGNMENT_LESSONS, ...BEYOND];
export const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

export const TOPICS = {
  principles: 'Accounting concepts',
  equation: 'Accounting equation & elements',
  drcr: 'Debits & credits',
  journal: 'Journal entries',
  ledger: 'Ledger & posting',
  tb: 'Trial balance',
  discounts: 'Credit terms & discounts',
  inventory: 'Periodic inventory & cost of sales',
  adjust: 'Adjusting entries',
  worksheet: 'Worksheet',
  is: 'Income statement',
  bs: 'Balance sheet & owner’s equity',
  closing: 'Closing entries',
  ratios: 'Ratios & interpretation',
  gst: 'GST',
};

// Every question in the hub, tagged with where it came from.
export const ALL_QUESTIONS = [
  ...LESSONS.flatMap((l) => (l.check || []).map((q) => ({ ...q, from: l.id }))),
  ...BANK.map((q) => ({ ...q, from: 'bank' })),
  ...TASKS.map((t) => ({ ...t.test, from: t.id })),
];
export const Q_BY_ID = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));

export function similarQuestion(q, exclude = []) {
  const pool = ALL_QUESTIONS.filter((x) => x.topic === q.topic && x.id !== q.id && !exclude.includes(x.id));
  if (!pool.length) return null;
  const closer = pool.filter((x) => Math.abs((x.diff || 2) - (q.diff || 2)) <= 1);
  const src = closer.length ? closer : pool;
  return src[Math.floor(Math.random() * src.length)];
}

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
