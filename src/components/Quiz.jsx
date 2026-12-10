import { useMemo, useRef, useState } from 'react';
import { useProgress } from '../lib/progress.jsx';
import { similarQuestion, shuffle, TOPICS } from '../data/curriculum.js';
import { Inline } from './RichText.jsx';

const isNumeric = (q) => q.type === 'numeric' || (q.type === 'scenario' && q.numeric);
const TYPE_LABEL = { mcq: 'Multiple choice', tf: 'True or false', fill: 'Fill in the blank', numeric: 'Calculation', match: 'Matching', scenario: 'Scenario' };

export function checkAnswer(q, resp) {
  if (resp === undefined || resp === null || resp === '') return false;
  if (q.type === 'mcq' || (q.type === 'scenario' && !q.numeric)) return resp === q.answer;
  if (q.type === 'tf') return resp === q.answer;
  if (isNumeric(q)) {
    const v = parseFloat(String(resp).replace(/[$,\s%]/g, ''));
    return !Number.isNaN(v) && Math.abs(v - q.answer) <= (q.tolerance ?? 0.5);
  }
  if (q.type === 'fill') return q.answer.some((a) => String(resp).trim().toLowerCase() === a.toLowerCase());
  if (q.type === 'match') return q.pairs.every(([l, r]) => resp[l] === r);
  return false;
}

export function correctText(q) {
  if (q.type === 'mcq' || (q.type === 'scenario' && !q.numeric)) return q.options[q.answer];
  if (q.type === 'tf') return q.answer ? 'True' : 'False';
  if (isNumeric(q)) return Number(q.answer).toLocaleString('en-AU', { maximumFractionDigits: 2 });
  if (q.type === 'fill') return q.answer[0];
  if (q.type === 'match') return q.pairs.map(([l, r]) => `${l} → ${r}`).join('; ');
  return '';
}

function Input({ q, resp, setResp, locked }) {
  const rights = useMemo(() => (q.type === 'match' ? shuffle([...new Set(q.pairs.map((p) => p[1]))]) : []), [q]);
  if (q.type === 'mcq' || (q.type === 'scenario' && !q.numeric)) {
    return (
      <div className="options">
        {q.options.map((o, i) => (
          <button key={i} type="button" disabled={locked} className={`option ${resp === i ? 'selected' : ''} ${locked && i === q.answer ? 'right' : ''} ${locked && resp === i && i !== q.answer ? 'wrong' : ''}`} onClick={() => setResp(i)}>
            <span className="opt-letter">{String.fromCharCode(65 + i)}</span><span>{o}</span>
          </button>
        ))}
      </div>
    );
  }
  if (q.type === 'tf') {
    return (
      <div className="options two">
        {[true, false].map((v) => (
          <button key={String(v)} type="button" disabled={locked} className={`option ${resp === v ? 'selected' : ''} ${locked && v === q.answer ? 'right' : ''} ${locked && resp === v && v !== q.answer ? 'wrong' : ''}`} onClick={() => setResp(v)}>{v ? 'True' : 'False'}</button>
        ))}
      </div>
    );
  }
  if (q.type === 'match') {
    const cur = resp || {};
    return (
      <div className="match">
        {q.pairs.map(([l]) => (
          <label key={l} className="match-row">
            <span>{l}</span>
            <select disabled={locked} value={cur[l] || ''} onChange={(e) => setResp({ ...cur, [l]: e.target.value })}>
              <option value="">Choose…</option>
              {rights.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </label>
        ))}
      </div>
    );
  }
  return (
    <input className="text-input" disabled={locked} inputMode={isNumeric(q) ? 'decimal' : 'text'} placeholder={isNumeric(q) ? 'Type a number, e.g. 1,300' : 'Type your answer'} value={resp ?? ''} onChange={(e) => setResp(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.form?.requestSubmit(); }} />
  );
}

// One question with immediate feedback and mistake-based follow-up.
export function QuestionCard({ question, onDone, compact = false, examMode = false, onAnswer }) {
  const { recordAnswer } = useProgress();
  const [q, setQ] = useState(question);
  const [resp, setResp] = useState(q.type === 'match' ? {} : undefined);
  const [result, setResult] = useState(null);
  const [seen, setSeen] = useState([question.id]);

  const ready = q.type === 'match' ? q.pairs.every(([l]) => (resp || {})[l]) : resp !== undefined && resp !== '';
  const submit = (e) => {
    e?.preventDefault();
    if (!ready || result) return;
    const ok = checkAnswer(q, resp);
    setResult(ok);
    recordAnswer(q, ok);
    onAnswer?.(q, ok, resp);
  };
  const loadQuestion = (next) => { setQ(next); setResp(next.type === 'match' ? {} : undefined); setResult(null); setSeen((s) => [...s, next.id]); };
  const similar = () => { const n = similarQuestion(q, seen); if (n) loadQuestion(n); };

  return (
    <form className={`qcard ${compact ? 'compact' : ''}`} onSubmit={submit}>
      <div className="q-meta"><span className="pill">{TYPE_LABEL[q.type] || 'Question'}</span><span className="pill ghost">{TOPICS[q.topic] || q.topic}</span><span className={`pill diff d${q.diff || 2}`}>{['', 'Easy', 'Intermediate', 'Hard'][q.diff || 2]}</span></div>
      <p className="q-text"><Inline text={q.q} /></p>
      <Input q={q} resp={resp} setResp={setResp} locked={result !== null} />
      {result === null && <button className="btn primary" type="submit" disabled={!ready}>Check answer</button>}
      {result !== null && !examMode && (
        <div className={`feedback ${result ? 'ok' : 'bad'}`} role="status">
          <strong>{result ? '✓ Correct!' : '✗ Not quite.'}</strong>
          {!result && <p className="correct-line">Correct answer: <b>{correctText(q)}</b></p>}
          <p><Inline text={q.explain} /></p>
          {!result && <p className="hint">Why it matters: mistakes like this are tracked so the hub can show your weak topics and bring this idea back for revision.</p>}
          <div className="row gap">
            {!result && <button type="button" className="btn" onClick={() => loadQuestion(q)}>Try again</button>}
            {!result && <button type="button" className="btn" onClick={similar}>Try a similar question</button>}
            {onDone && <button type="button" className="btn primary" onClick={() => onDone(result)}>Next →</button>}
          </div>
        </div>
      )}
    </form>
  );
}

// A short set of questions with a running score.
export function QuizRunner({ questions, title, onFinish }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const first = useRef(new Set()); // only the first attempt at each question counts towards the score
  if (!questions.length) return <p className="muted">No questions available for this selection yet.</p>;
  if (done) {
    return (
      <div className="card center">
        <h3>{title || 'Quiz'} complete</h3>
        <p className="big-score">{score} / {questions.length}</p>
        <p className="muted">{score === questions.length ? 'Excellent – every answer correct.' : 'Review the explanations above, then try the topic again or use “Try a similar question”.'}</p>
        <button className="btn primary" onClick={() => { first.current = new Set(); setI(0); setScore(0); setDone(false); onFinish?.(); }}>Start again</button>
      </div>
    );
  }
  return (
    <div>
      <div className="quiz-head"><span>{title}</span><span>Question {i + 1} of {questions.length} · Score {score}</span></div>
      <div className="bar"><span style={{ width: `${(i / questions.length) * 100}%` }} /></div>
      <QuestionCard key={questions[i].id + i} question={questions[i]} onAnswer={(_, ok) => { if (!first.current.has(i)) { first.current.add(i); if (ok) setScore((s) => s + 1); } }} onDone={() => (i + 1 < questions.length ? setI(i + 1) : setDone(true))} />
    </div>
  );
}
