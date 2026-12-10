import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useProgress } from '../lib/progress.jsx';
import { ALL_QUESTIONS, Q_BY_ID, TOPICS, shuffle } from '../data/curriculum.js';
import { FLASHCARDS, DECKS } from '../data/flashcards.js';
import { buildQueue, isDue } from '../lib/srs.js';
import { QuizRunner, checkAnswer, correctText } from '../components/Quiz.jsx';
import { Inline } from '../components/RichText.jsx';
import { topicStats } from './Home.jsx';
import { EquationSim, DrCrSim, JournalSim } from '../components/widgets/Simulators.jsx';
import { ClassifyWidget, BuildIS, BuildBS } from '../components/widgets/Sorter.jsx';
import { DiscountCalc, AdjustPractice, ScenarioExplorer } from '../components/widgets/Tools.jsx';
import { LedgerViewer } from '../components/Accounting.jsx';

// ------------------------------------------------------------------ Practice hub
export function PracticeHub() {
  const { state } = useProgress();
  const due = FLASHCARDS.filter((c) => isDue(state.cards[c.id])).length;
  const mistakes = new Set(state.mistakes.map((m) => m.qid)).size;
  const items = [
    { to: '/quiz', title: 'Quick quiz', text: '10 questions with an explanation after each one.' },
    { to: '/flashcards', title: 'Flashcards', text: due ? `${due} cards to review.` : 'Review terms, rules and formulas.' },
    { to: '/simulators', title: 'Simulators', text: 'Try debits, credits and journal entries yourself.' },
    { to: '/exam', title: 'Mock exam', text: '25 questions, then a result by topic.' },
  ];
  return (
    <div className="page narrow">
      <h1>Practice</h1>
      <p className="lead">Pick one. If you are new, start with the quick quiz.</p>
      <div className="choice-grid">
        {items.map((i) => <Link key={i.to} to={i.to} className="choice"><b>{i.title}</b><span>{i.text}</span></Link>)}
      </div>
      {mistakes > 0 && <p className="tip">You have {mistakes} question{mistakes > 1 ? 's' : ''} you got wrong before. <Link to="/quiz?topic=mistakes">Try them again →</Link></p>}
    </div>
  );
}

// ------------------------------------------------------------------ Quiz
export function Practice() {
  const { state } = useProgress();
  const [params, setParams] = useSearchParams();
  const [choice, setChoice] = useState(params.get('topic') || 'mixed');
  const [seed, setSeed] = useState(0);
  const weak = topicStats(state).filter((t) => t.acc < 0.7).map((t) => t.topic);
  const mistakeIds = [...new Set(state.mistakes.map((m) => m.qid))].filter((id) => Q_BY_ID[id]);

  const questions = useMemo(() => {
    let pool = ALL_QUESTIONS;
    if (choice === 'weak') pool = pool.filter((q) => weak.includes(q.topic));
    else if (choice === 'mistakes') pool = mistakeIds.map((id) => Q_BY_ID[id]).filter((q) => !state.answers[q.id]?.lastCorrect);
    else if (choice !== 'mixed') pool = pool.filter((q) => q.topic === choice);
    return shuffle(pool).slice(0, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [choice, seed]);

  const pick = (v) => { setChoice(v); setParams(v === 'mixed' ? {} : { topic: v }); setSeed(seed + 1); };
  return (
    <div className="page narrow">
      <div className="crumbs"><Link to="/practice">← Practice</Link></div>
      <h1>Quick quiz</h1>
      <label className="block-label">What do you want to practise?
        <select value={choice} onChange={(e) => pick(e.target.value)}>
          <option value="mixed">A mix of everything</option>
          {weak.length > 0 && <option value="weak">My weak topics</option>}
          {mistakeIds.length > 0 && <option value="mistakes">Questions I got wrong</option>}
          {Object.entries(TOPICS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <QuizRunner key={`${choice}-${seed}`} questions={questions} onFinish={() => setSeed(seed + 1)} />
    </div>
  );
}

// ------------------------------------------------------------------ Flashcards (spaced repetition)
export function Flashcards() {
  const { state, rate } = useProgress();
  const [deck, setDeck] = useState('all');
  const [onlyDue, setOnlyDue] = useState(true);
  const cards = deck === 'all' ? FLASHCARDS : FLASHCARDS.filter((c) => c.deck === deck);
  const [queue, setQueue] = useState(() => buildQueue(cards, state.cards, { onlyDue: true }));
  const [flip, setFlip] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const start = (d = deck, od = onlyDue) => { const cs = d === 'all' ? FLASHCARDS : FLASHCARDS.filter((c) => c.deck === d); setQueue(buildQueue(cs, state.cards, { onlyDue: od })); setFlip(false); setReviewed(0); };
  const card = queue[0];
  const doRate = (r) => {
    rate(card.id, r);
    setReviewed((n) => n + 1);
    setFlip(false);
    setQueue((q) => {
      const rest = q.slice(1);
      if (r === 'difficult') rest.splice(Math.min(2, rest.length), 0, card); // comes back after 2 cards
      if (r === 'practice') rest.push(card); // comes back at the end
      return rest;
    });
  };
  return (
    <div className="page narrow">
      <div className="crumbs"><Link to="/practice">← Practice</Link></div>
      <h1>Flashcards</h1>
      <p className="lead">Tap the card to see the answer, then say how well you knew it. Cards you find difficult come back sooner.</p>
      <label className="block-label">Cards about
        <select value={deck} onChange={(e) => { setDeck(e.target.value); start(e.target.value, onlyDue); }}><option value="all">Everything</option>{DECKS.map((d) => <option key={d}>{d}</option>)}</select>
      </label>
      <p className="muted small">Reviewed this session: {reviewed}</p>
      {card ? (
        <div className="fc-wrap">
          <button type="button" className={`flashcard ${flip ? 'flipped' : ''}`} onClick={() => setFlip(!flip)} aria-label="Flip card">
            <span className="fc-deck">{card.deck}</span>
            {!flip ? <span className="fc-front">{card.front}</span> : <span className="fc-back">{card.back.split('\n').map((l, i) => <span key={i}>{l}</span>)}{card.extra && <small>{card.extra}</small>}</span>}
            <span className="fc-hint">{flip ? 'Tap to see the question' : 'Tap to reveal the answer'}</span>
          </button>
          {flip && <div className="row gap center">
            <button className="btn bad" onClick={() => doRate('difficult')}>Difficult</button>
            <button className="btn warn" onClick={() => doRate('practice')}>Need practice</button>
            <button className="btn ok" onClick={() => doRate('understood')}>Understood</button>
          </div>}
          <p className="muted small center">{queue.length} card{queue.length === 1 ? '' : 's'} left in this session</p>
        </div>
      ) : (
        <div className="card center"><h3>All done for now 🎉</h3><p className="muted">{onlyDue ? 'No more cards are due. Come back later, or keep going now.' : 'You went through every card.'}</p><button className="btn primary" onClick={() => { setOnlyDue(false); start(deck, false); }}>Practise all cards anyway</button></div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ Simulators hub
const SIMS = [
  { id: 'equation', label: 'Accounting equation', C: EquationSim, text: 'Run transactions and watch assets, liabilities and equity change.' },
  { id: 'drcr', label: 'Debit & credit', C: DrCrSim, text: 'Pick the accounts to debit and credit. Three levels.' },
  { id: 'journal', label: 'Journal entries', C: JournalSim, text: 'Type full journal entries – including your own assignment’s transactions.' },
  { id: 'classify', label: 'Classify accounts', C: ClassifyWidget, text: 'Drag every R-Logistics account into its family.' },
  { id: 'is', label: 'Build the income statement', C: BuildIS, text: 'Place each balance in the right section.' },
  { id: 'bs', label: 'Build the balance sheet', C: BuildBS, text: 'Current vs non-current, assets vs liabilities.' },
  { id: 'discount', label: 'Discount calculator', C: DiscountCalc, text: 'Work out discounts from credit terms and dates.' },
  { id: 'adjust', label: 'Adjustment practice', C: AdjustPractice, text: 'Endless new supplies, prepaid, salary and interest problems.' },
  { id: 'scenario', label: 'Scenario explorer', C: ScenarioExplorer, text: 'Change an assumption and see every statement update.' },
  { id: 'ledger', label: 'Ledger explorer', C: LedgerViewer, text: 'Every account in your general ledger with running balances.' },
];
export function Simulators() {
  const [tab, setTab] = useState('equation');
  const S = SIMS.find((s) => s.id === tab);
  return (
    <div className="page">
      <div className="crumbs"><Link to="/practice">← Practice</Link></div>
      <h1>Simulators</h1>
      <label className="block-label">Choose a simulator
        <select id="sim-select" value={tab} onChange={(e) => setTab(e.target.value)}>{SIMS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select>
      </label>
      <p className="muted">{S.text}</p>
      <S.C key={tab} />
    </div>
  );
}

// ------------------------------------------------------------------ Mock examination
function pickExam() {
  const by = (d) => shuffle(ALL_QUESTIONS.filter((q) => (q.diff || 2) === d));
  const picked = [...by(1).slice(0, 8), ...by(2).slice(0, 10), ...by(3).slice(0, 7)];
  return picked;
}
export function MockExam() {
  const { saveExam, recordAnswer, state } = useProgress();
  const [qs, setQs] = useState(null);
  const [resp, setResp] = useState({});
  const [result, setResult] = useState(null);
  const startExam = () => { setQs(pickExam()); setResp({}); setResult(null); };
  const submit = () => {
    const byTopic = {};
    let score = 0;
    qs.forEach((q) => { const ok = checkAnswer(q, resp[q.id]); if (ok) score++; recordAnswer(q, ok); const t = (byTopic[q.topic] ||= { right: 0, total: 0 }); t.total++; if (ok) t.right++; });
    const r = { score, total: qs.length, byTopic };
    setResult(r); saveExam(r); window.scrollTo(0, 0);
  };
  if (!qs) {
    return (
      <div className="page">
        <div className="crumbs"><Link to="/practice">← Practice</Link></div>
        <h1>Mock exam</h1>
        <div className="card">
          <p>25 questions drawn at random: <b>8 easy</b>, <b>10 intermediate</b> and <b>7 hard</b>. They mix your own assignment’s figures with new scenarios you have not seen. You get your result at the end, with explanations and a topic-by-topic breakdown.</p>
          <p className="muted small">Tip: have a calculator ready. Amounts can be typed with or without “$” and commas.</p>
          <button className="btn primary" onClick={startExam}>Start the exam</button>
          {state.exams.length > 0 && <p className="small">Previous results: {state.exams.map((e) => `${e.score}/${e.total}`).join(' · ')}</p>}
        </div>
      </div>
    );
  }
  const answered = qs.filter((q) => resp[q.id] !== undefined && resp[q.id] !== '' && (q.type !== 'match' || q.pairs.every(([l]) => resp[q.id]?.[l]))).length;
  return (
    <div className="page">
      <h1>Mock exam</h1>
      {result && (
        <div className="card">
          <h2>Your result: {result.score} / {result.total} ({Math.round((result.score / result.total) * 100)}%)</h2>
          <table className="tbl"><thead><tr><th>Topic</th><th className="num">Score</th><th>Advice</th></tr></thead><tbody>
            {Object.entries(result.byTopic).sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total).map(([t, v]) => <tr key={t}><td>{TOPICS[t]}</td><td className="num">{v.right}/{v.total}</td><td>{v.right === v.total ? 'Secure' : <a href={`#/practice?topic=${t}`}>Practise this topic →</a>}</td></tr>)}
          </tbody></table>
          <button className="btn primary" onClick={startExam}>Take a new exam</button>
        </div>
      )}
      {!result && <div className="sticky-bar">Answered {answered} / {qs.length} <button className="btn primary sm" onClick={submit} disabled={answered < qs.length}>Submit exam</button>{answered < qs.length && <span className="small muted"> Answer every question to submit.</span>}</div>}
      {qs.map((q, i) => {
        const ok = result && checkAnswer(q, resp[q.id]);
        return (
          <div key={q.id} className={`card exam-q ${result ? (ok ? 'right' : 'wrong') : ''}`}>
            <p className="q-text"><span className="qnum">{i + 1}.</span> <Inline text={q.q} /></p>
            <ExamInput q={q} value={resp[q.id]} onChange={(v) => setResp((r) => ({ ...r, [q.id]: v }))} locked={!!result} />
            {result && <div className={`feedback ${ok ? 'ok' : 'bad'}`}><strong>{ok ? '✓ Correct' : `✗ Correct answer: ${correctText(q)}`}</strong><p><Inline text={q.explain} /></p></div>}
          </div>
        );
      })}
    </div>
  );
}

function ExamInput({ q, value, onChange, locked }) {
  const rights = useMemo(() => (q.type === 'match' ? shuffle([...new Set(q.pairs.map((p) => p[1]))]) : []), [q]);
  if (q.type === 'mcq' || (q.type === 'scenario' && !q.numeric)) return <div className="options">{q.options.map((o, i) => <button key={i} type="button" disabled={locked} className={`option ${value === i ? 'selected' : ''}`} onClick={() => onChange(i)}><span className="opt-letter">{String.fromCharCode(65 + i)}</span><span>{o}</span></button>)}</div>;
  if (q.type === 'tf') return <div className="options two">{[true, false].map((v) => <button key={String(v)} type="button" disabled={locked} className={`option ${value === v ? 'selected' : ''}`} onClick={() => onChange(v)}>{v ? 'True' : 'False'}</button>)}</div>;
  if (q.type === 'match') return <div className="match">{q.pairs.map(([l]) => <label key={l} className="match-row"><span>{l}</span><select disabled={locked} value={value?.[l] || ''} onChange={(e) => onChange({ ...(value || {}), [l]: e.target.value })}><option value="">Choose…</option>{rights.map((r) => <option key={r}>{r}</option>)}</select></label>)}</div>;
  return <input className="text-input" disabled={locked} value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder="Your answer" />;
}
