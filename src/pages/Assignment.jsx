import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProgress } from '../lib/progress.jsx';
import { TASKS } from '../data/walkthrough.js';
import { LESSON_BY_ID } from '../data/curriculum.js';
import { BASE, TRANSACTIONS, UNRECORDED, INSTRUCTIONS, money } from '../data/assignment.js';
import { JournalEntry, LedgerViewer, TBView, WorksheetView, StatementIS, StatementOE, StatementBS, CalcStepper } from '../components/Accounting.jsx';
import { Diagram } from '../components/Diagrams.jsx';
import { QuestionCard } from '../components/Quiz.jsx';
import { VivaCards, Judgements } from '../components/widgets/Tools.jsx';
import { LevelTag } from '../components/Layout.jsx';

export function AssignmentHome() {
  const { state } = useProgress();
  return (
    <div className="page">
      <h1>Understand my assignment</h1>
      <p className="lead">ACC100 Assessment 2 – Accounting practice set for <b>R‑Logistics Pty Ltd</b>, October 2025 (sole trader, periodic inventory). This section follows the exact structure of the assignment: Part A tasks 1–7, then Part B (presentation and viva).</p>
      <div className="card">
        <h3>The business in one minute</h3>
        <p>Rafiq Hassan starts R-Logistics on 1 October 2025 with $180,000 cash and $30,000 of equipment, borrows $60,000, buys $95,000 of goods, sells $112,000, and pays or owes various running costs. By 31 October the business has <b>{money(BASE.bs.totalAssets)}</b> of assets, owes <b>{money(BASE.bs.totalLiabilities)}</b>, and made a <b>net loss of {money(-BASE.is.netProfit)}</b>.</p>
      </div>
      <div className="task-grid">
        {TASKS.map((t) => (
          <Link key={t.id} to={`/assignment/${t.id}`} className={`card task-card ${state.tasks[t.id]?.understood ? 'done' : ''}`}>
            <span className="pill">{t.part === 'B' ? 'Part B' : `Part A · Task ${t.number}`}</span>
            <h3>{t.title}</h3>
            <p className="muted">{t.plain}</p>
            <span className="small">{state.tasks[t.id]?.understood ? '✓ Understood' : 'Open walkthrough →'}</span>
          </Link>
        ))}
      </div>
      <h2>Assumptions made in the assignment</h2>
      <p>The question leaves some things open. These are the judgement calls in your workbook, why they were made, and how the result would change.</p>
      <Judgements />
    </div>
  );
}

function Solution({ kind }) {
  if (kind === 'gj') return (
    <div>
      <p>17 transactions → 16 entries (GJ4 needs none). Open “Why these debits and credits?” on each entry.</p>
      <div className="je-grid">{BASE.gj.map((e) => <JournalEntry key={e.ref} e={e} showWhy showSource />)}</div>
      <p className="check ok">✓ Total general journal debits {money(BASE.gj.reduce((s, e) => s + e.lines.reduce((t, l) => t + (l[1] || 0), 0), 0))} = total credits.</p>
    </div>
  );
  if (kind === 'ledger') return (<><Diagram name="posting" /><p>Choose any account to see every posting from the general (GJ), adjusting (AJ) and closing (CE) journals with its running balance.</p><LedgerViewer /></>);
  if (kind === 'utb') return (<><TBView which="utb" /><CalcStepper title="Proving it: where the $408,740 comes from" steps={[
    { label: 'Debit balances', formula: 'Cash 231,520 + AR 35,000 + Supplies 2,500 + Prepaid 6,000 + Equipment 30,000', value: '$305,020' },
    { label: '+ debit-balance nominal accounts', formula: 'Discount allowed 1,900 + Purchases 95,000 + Rent 3,000 + Salaries 2,700 + Utilities 620 + Interest 500', value: '$103,720' },
    { label: 'Total debits', formula: '305,020 + 103,720', value: '$408,740' },
    { label: 'Credit balances', formula: 'AP 24,500 + Utilities pay 620 + Interest pay 500 + Loan 60,000 + Capital 210,000 + Sales 112,000 + Discount received 1,120', value: '$408,740 ✓' },
  ]} /></>);
  if (kind === 'aj') return (
    <div>
      <Diagram name="adjustTypes" />
      <div className="je-grid">{BASE.aj.map((e) => <JournalEntry key={e.ref} e={e} showWhy showSource />)}</div>
      <CalcStepper title="AJ6 – salary accrual" steps={[{ label: 'Weekly payroll', formula: '3 × $900', value: '$2,700' }, { label: 'Daily', formula: '2,700 ÷ 5', value: '$540' }, { label: 'Earned in October', formula: '23 working days × 540', value: '$12,420' }, { label: 'Owed', formula: '12,420 − 2,700 paid', value: '$9,720' }]} />
      <CalcStepper title="AJ2 – supplies used" steps={[{ label: 'Available', formula: '2,500 + 1,200', value: '$3,700' }, { label: 'On hand', formula: 'Count at 31 Oct', value: '$1,600' }, { label: 'Used', formula: '3,700 − 1,600', value: '$2,100' }]} />
      <p className="note-box">AJ5 (insurance) and AJ6 (salaries) are not in the question’s list of unrecorded items – they were added because accrual accounting requires them. See “Assumptions” on the assignment home page.</p>
    </div>
  );
  if (kind === 'worksheet') return (<><Diagram name="worksheet" /><WorksheetView /></>);
  if (kind === 'statements') return (<><TBView which="atb" /><Diagram name="statements" /><StatementIS /><StatementOE /><StatementBS /></>);
  if (kind === 'closing') return (<><Diagram name="closing" /><div className="je-grid">{BASE.ce.map((e) => <JournalEntry key={e.ref} e={e} showWhy />)}</div><TBView which="pctb" /></>);
  if (kind === 'viva') return (
    <div>
      <div className="card"><h4>Your 5 slides</h4><ol><li>Title – R-Logistics, first month, periodic inventory.</li><li>Income statement – net sales $110,100 → gross profit $16,220 → expenses $19,273 → net loss $3,053.</li><li>Balance sheet – assets $320,287 = liabilities $113,340 + equity $206,947.</li><li>Ratios – current ratio 5.45:1, GP margin 14.7%, net margin (2.8%), debt ratio 35.4%.</li><li>How journal entries reach the statements – Orion receipt, Solaris advance, salary accrual.</li></ol></div>
      <VivaCards />
    </div>
  );
  return null;
}

export function TaskPage() {
  const { taskId } = useParams();
  const t = TASKS.find((x) => x.id === taskId);
  const { state, updateTask } = useProgress();
  const [reveal, setReveal] = useState(false);
  useEffect(() => setReveal(false), [taskId]);
  if (!t) return <div className="page"><h1>Task not found</h1></div>;
  const ts = state.tasks[t.id] || {};
  const lessons = t.knowledge.map((id) => LESSON_BY_ID[id]).filter(Boolean);
  const notDone = lessons.filter((l) => !state.lessons[l.id]?.done);
  const idx = TASKS.indexOf(t);
  const points = ts.points || [];
  return (
    <article className="page task">
      <div className="crumbs"><Link to="/assignment">Understand my assignment</Link></div>
      <h1>{t.part === 'B' ? 'Part B' : `Task ${t.number}`}: {t.title}</h1>

      <section className="lsec"><h2>A. Original question</h2>
        <blockquote className="original">{t.part === 'A' ? `${t.number}. ${t.original}` : t.original}</blockquote>
        {t.showTransactions && <details className="card"><summary>Show all 17 October transactions</summary><ul className="tx-list">{TRANSACTIONS.map((x) => <li key={x.id}><b>{x.date}:</b> {x.text}</li>)}</ul></details>}
        {t.showUnrecorded && <div className="card"><b>Unrecorded adjustments (from the question):</b><ul className="tx-list">{UNRECORDED.map((x) => <li key={x.id}><b>{x.date}:</b> {x.text}</li>)}</ul></div>}
        {t.number === 1 && <p className="muted small">Full task list: {INSTRUCTIONS.map((s, i) => `${i + 1}. ${s}`).join(' ')}</p>}
      </section>

      <section className="lsec"><h2>B. What is this question asking?</h2><p className="plain">{t.plain}</p></section>

      <section className="lsec"><h2>C. Knowledge required</h2>
        <ul className="req-list">{lessons.map((l) => <li key={l.id}><Link to={`/lesson/${l.id}`}>{l.title}</Link> <LevelTag level={l.level} /> {state.lessons[l.id]?.done ? <span className="pill ok">✓ done</span> : <span className="pill ghost">not yet</span>}</li>)}</ul>
      </section>

      <section className="lsec"><h2>D. Learn the concepts first</h2>
        {notDone.length ? <p>You still have <b>{notDone.length}</b> lesson{notDone.length > 1 ? 's' : ''} to complete for this task. Studying them first will make the solution much easier to follow. Start with <Link to={`/lesson/${notDone[0].id}`}>{notDone[0].title}</Link>.</p> : <p className="feedback ok">✓ You have completed every lesson this task needs.</p>}
      </section>

      <section className="lsec"><h2>E. Step-by-step solution</h2>
        {!reveal ? <button className="btn primary" onClick={() => setReveal(true)}>{notDone.length ? 'Reveal the solution anyway' : 'Reveal the step-by-step solution'}</button> : <Solution kind={t.solution} />}
      </section>

      <section className="lsec"><h2>F. Why is this answer correct?</h2><p>{t.whyCorrect}</p></section>

      <section className="lsec"><h2>G. What could go wrong?</h2><ul className="mistakes">{t.wrong.map((w, i) => <li key={i}>{w}</li>)}</ul></section>

      <section className="lsec"><h2>H. Test yourself</h2><QuestionCard question={t.test} /></section>

      <section className="lsec"><h2>I. Can you explain it?</h2>
        <p className="plain">{t.explainPrompt}</p>
        <textarea className="explain" rows={5} placeholder="Write your explanation in your own words…" value={ts.explanation || ''} onChange={(e) => updateTask(t.id, { explanation: e.target.value })} />
        <p className="small muted">Saved automatically in this browser. Now tick each key point your explanation covers:</p>
        <ul className="checklist">{t.keyPoints.map((k, i) => (
          <li key={i}><label><input type="checkbox" checked={points.includes(i)} onChange={(e) => updateTask(t.id, { points: e.target.checked ? [...points, i] : points.filter((x) => x !== i) })} /> {k}</label></li>
        ))}</ul>
        <button className={`btn ${ts.understood ? '' : 'primary'}`} onClick={() => updateTask(t.id, { understood: !ts.understood })}>{ts.understood ? 'Mark as not yet understood' : '✓ I understand this task'}</button>
      </section>

      <div className="lesson-foot">
        {TASKS[idx - 1] && <Link className="btn" to={`/assignment/${TASKS[idx - 1].id}`}>← Previous task</Link>}
        {TASKS[idx + 1] && <Link className="btn primary" to={`/assignment/${TASKS[idx + 1].id}`}>Next task →</Link>}
      </div>
    </article>
  );
}
