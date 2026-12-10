// Content integrity: glossary links, lesson references, widgets, diagrams, journal refs.
import { LESSONS, LESSON_BY_ID } from '../src/data/curriculum.js';
import { GLOSSARY_BY_ID } from '../src/data/glossary.js';
import { TASKS } from '../src/data/walkthrough.js';
import { YT_ALL } from '../src/data/youtube.js';
import { BASE } from '../src/data/assignment.js';
const WIDGETS = ['classify','equationSim','drcrSim','journalSim','buildIS','buildBS','discountCalc','adjustPractice','scenario','judgements','vivaCards','ledgerViewer','tbView','worksheetView','statementIS','statementBS'];
const DIAGRAMS = ['equation','drcr','statements','cycle','posting','adjustTypes','worksheet','isStructure','closing'];
const refs = new Set([...BASE.gj, ...BASE.aj, ...BASE.ce].map((e) => e.ref));
let errs = [];
const scan = (txt, where) => { for (const m of (txt || '').matchAll(/\[\[([^\]]+)\]\]/g)) { const id = m[1].includes('|') ? m[1].split('|')[1] : m[1]; if (!GLOSSARY_BY_ID[id]) errs.push(`${where}: glossary id "${id}" missing`); } };
for (const l of LESSONS) {
  for (const s of l.sections) {
    scan(s.text, l.id); (s.items || []).forEach((x) => typeof x === 'string' && scan(x, l.id));
    if (s.k === 'terms') s.items.forEach((id) => !GLOSSARY_BY_ID[id] && errs.push(`${l.id}: term ${id}`));
    if (s.k === 'widget' && !WIDGETS.includes(s.name)) errs.push(`${l.id}: widget ${s.name}`);
    if (s.k === 'diagram' && !DIAGRAMS.includes(s.name)) errs.push(`${l.id}: diagram ${s.name}`);
    (s.entries || []).forEach((r) => !refs.has(r) && errs.push(`${l.id}: entry ${r}`));
  }
  (l.check || []).forEach((q) => { if (q.type === 'mcq' && (q.answer >= q.options.length)) errs.push(`${q.id}: answer out of range`); });
}
TASKS.forEach((t) => t.knowledge.forEach((id) => !LESSON_BY_ID[id] && errs.push(`${t.id}: lesson ${id}`)));
YT_ALL.forEach((v) => v.lessons.forEach((id) => !LESSON_BY_ID[id] && errs.push(`yt ${v.title}: lesson ${id}`)));
const noVideo = LESSONS.filter((l) => !YT_ALL.some((v) => v.lessons.includes(l.id))).map((l) => l.id);
console.log(errs.length ? errs.join('\n') : 'Content references OK');
console.log('Lessons without a linked video/search:', noVideo.join(', ') || 'none');
console.log('Lessons without knowledge check:', LESSONS.filter((l) => !l.check?.length).map((l) => l.id).join(', ') || 'none');
process.exit(errs.length ? 1 : 0);
