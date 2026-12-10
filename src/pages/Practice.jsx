import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProgress } from '../lib/progress.jsx';
import { ALL_QUESTIONS, Q_BY_ID, TOPICS, shuffle } from '../data/curriculum.js';
import { FLASHCARDS, DECKS } from '../data/flashcards.js';
import { buildQueue, isDue, INTERVALS } from '../lib/srs.js';
import { QuizRunner, checkAnswer, correctText } from '../components/Quiz.jsx';
import { Inline } from '../components/RichText.jsx';
import { topicStats } from './Home.jsx';
import { EquationSim, DrCrSim, JournalSim } from '../components/widgets/Simulators.jsx';
import { ClassifyWidget, BuildIS, BuildBS } from '../components/widgets/Sorter.jsx';
import { DiscountCalc, AdjustPractice, ScenarioExplorer } from '../components/widgets/Tools.jsx';
import { LedgerViewer } from '../components/Accounting.jsx';

// ------------------------------------------------------------------ Practice & quizzes
export function Practice() {
  const { state } = useProgress();
  const [params, setParams] = useSearchParams();
  const [mode, setMode] = useState(params.get('topic') ? 'topic' : 'mixed');
  const [topic, setTopic] = useState(params.get('topic') || 'drcr');
  const [diff, setDiff] = useState(0);
  const [seed, setSeed] = useState(0);
  const weak = topicStats(state).filter((t) => t.acc < 0.7).map((t) => t.topic);
  const mistakeIds = [...new Set(state.mistakes.map((m) => m.qid))].filter((id) => Q_BY_ID[id]);

  const questions = useMemo(() => {
    let pool = ALL_QUESTIONS;
    if (mode === 'topic') pool = pool.filter((q) => q.topic === topic);
    if (mode === 'weak') pool = pool.filter((q) => weak.includes(q.topic));
    if (mode === 'mistakes') pool = mistakeIds.map((id) => Q_BY_ID[id]).filter((q) => !state.answers[q.id]?.lastCorrect);
    if (diff) pool = pool.filter((q) => (q.diff || 2) === diff);
    return shuffle(pool).slice(0, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, topic, diff, seed]);

  return (
    <div className="page">
      <h1>Practice & quizzes</h1>
      <p className="lead">{ALL_QUESTIONS.length} questions in 6 formats: multiple choice, true/false, fill in the blank, matching, calculations and scenarios. Every answer comes with an explanation; wrong answers offer “Try again” and “Try a similar question”.</p>
      <div className="card row gap wrap">
        <label>Mode <select value={mode} onChange={(e) => { setMode(e.target.value); setSeed(seed + 1); }}>
          <option value="mixed">Mixed – all topics</option><option value="topic">One topic</option>
          <option value="weak" disabled={!weak.length}>My weak topics {weak.length ? `(${weak.length})` : '(none yet)'}</option>
          <option value="mistakes" disabled={!mistakeIds.length}>Review my mistakes {mistakeIds.length ? `(${mistakeIds.length})` : '(none yet)'}</option>
        </select></label>
        {mode === 'topic' && <label>Topic <select value={topic} onChange={(e) => { setTopic(e.target.value); setParams({ topic: e.target.value }); setSeed(seed + 1); }}>{Object.entries(TOPICS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>}
        <label>Difficulty <select value={diff} onChange={(e) => { setDiff(+e.target.value); setSeed(seed + 1); }}><option value={0}>Any</option><option value={1}>Easy</option><option value={2}>Intermediate</option><option value={3}>Hard</option></select></label>
        <button className="btn" onClick={() => setSeed(seed + 1)}>New set</button>
      </div>
      <QuizRunner key={`${mode}-${topic}-${diff}-${seed}`} questions={questions} title={mode === 'topic' ? TOPICS[topic] : { mixed: 'Mixed practice', weak: 'Weak topics', mistakes: 'Mistake review' }[mode]} onFinish={() => setSeed(seed + 1)} />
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
  const due = cards.filter((c) => isDue(state.cards[c.id])).length;
  const boxes = [0, 1, 2, 3, 4, 5].map((b) => cards.filter((c) => (state.cards[c.id]?.box || 0) === b && state.cards[c.id]).length);
  return (
    <div className="page">
      <h1>Flashcards</h1>
      <p className="lead">{FLASHCARDS.length} cards: terms, formulas, debit/credit rules and facts from your assignment. Cards you mark <b>Difficult</b> come back after two cards and again in a minute; <b>Need more practice</b> comes back at the end of the session; <b>Understood</b> is spaced out to {INTERVALS.join(', ')} days.</p>
      <div className="card row gap wrap">
        <label>Deck <select value={deck} onChange={(e) => { setDeck(e.target.value); start(e.target.value, onlyDue); }}><option value="all">All decks</option>{DECKS.map((d) => <option key={d}>{d}</option>)}</select></label>
        <label className="check-label"><input type="checkbox" checked={onlyDue} onChange={(e) => { setOnlyDue(e.target.checked); start(deck, e.target.checked); }} /> Only cards that are due ({due})</label>
        <button className="btn" onClick={() => start()}>Restart session</button>
        <span className="muted small">Reviewed this session: {reviewed}</span>
      </div>
      {card ? (
        <div className="fc-wrap">
          <button type="button" className={`flashcard ${flip ? 'flipped' : ''}`} onClick={() => setFlip(!flip)} aria-label="Flip card">
            <span className="fc-deck">{card.deck}</span>
            {!flip ? <span className="fc-front">{card.front}</span> : <span className="fc-back">{card.back.split('\n').map((l, i) => <span key={i}>{l}</span>)}{card.extra && <small>{card.extra}</small>}</span>}
            <span className="fc-hint">{flip ? 'Tap to see the question' : 'Tap to reveal the answer'}</span>
          </button>
          {flip && <div className="row gap center">
            <button className="btn bad" onClick={() => doRate('difficult')}>Difficult</button>
            <button className="btn warn" onClick={() => doRate('practice')}>Need more practice</button>
            <button className="btn ok" onClick={() => doRate('understood')}>Understood</button>
          </div>}
          <p className="muted small center">{queue.length} card{queue.length === 1 ? '' : 's'} left in this session</p>
        </div>
      ) : (
        <div className="card center"><h3>Session complete 🎉</h3><p>No more cards {onlyDue ? 'are due right now' : 'in this deck'}. Untick “Only cards that are due” to keep practising.</p></div>
      )}
      <div className="card"><h4>Your boxes</h4><p className="small muted">Box 0 = difficult; higher boxes = known for longer.</p><div className="boxes">{boxes.map((n, b) => <div key={b}><b>{n}</b><small>Box {b}</small></div>)}</div></div>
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
      <h1>Accounting simulators</h1>
      <p className="lead">Learn by doing. Change numbers, make choices and get instant feedback.</p>
      <div className="tabs" role="tablist">{SIMS.map((s) => <button key={s.id} role="tab" aria-selected={tab === s.id} className={`tab ${tab === s.id ? 'active' : ''}`} onClick={() => setTab(s.id)}>{s.label}</button>)}</div>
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
        <h1>Mock examination</h1>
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
      <h1>Mock examination</h1>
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
            <div className="q-meta"><span className="pill">Q{i + 1}</span><span className="pill ghost">{TOPICS[q.topic]}</span><span className={`pill diff d${q.diff || 2}`}>{['', 'Easy', 'Intermediate', 'Hard'][q.diff || 2]}</span></div>
            <p className="q-text"><Inline text={q.q} /></p>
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
