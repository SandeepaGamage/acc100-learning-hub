import { Link } from 'react-router-dom';
import { useProgress } from '../lib/progress.jsx';
import { LESSONS, TOPICS } from '../data/curriculum.js';
import { TASKS } from '../data/walkthrough.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { dueCount } from '../lib/srs.js';
import { ProgressBar } from '../components/Layout.jsx';

export function topicStats(state) {
  return Object.entries(state.topics)
    .map(([t, v]) => ({ topic: t, label: TOPICS[t] || t, n: v.right + v.wrong, acc: v.right / Math.max(1, v.right + v.wrong) }))
    .filter((x) => x.n >= 2);
}

export function Dashboard() {
  const { state } = useProgress();
  const done = LESSONS.filter((l) => state.lessons[l.id]?.done).length;
  const next = LESSONS.find((l) => !state.lessons[l.id]?.done);
  const due = dueCount(FLASHCARDS, state.cards);
  const tasksDone = TASKS.filter((t) => state.tasks[t.id]?.understood).length;
  const weak = topicStats(state).filter((t) => t.acc < 0.7).sort((a, b) => a.acc - b.acc)[0];

  return (
    <div className="page narrow">
      <h1>Learn accounting, one step at a time</h1>
      <p className="lead">This site teaches you everything behind your ACC100 assignment (R-Logistics, October 2025) – starting from zero.</p>

      <div className="card next-card">
        <p className="eyebrow">Your next step</p>
        {next ? (
          <>
            <h2>{next.title}</h2>
            <p className="muted">{next.summary}</p>
            <Link className="btn primary big" to={`/lesson/${next.id}`}>{done ? 'Continue' : 'Start the first lesson'} →</Link>
          </>
        ) : (
          <>
            <h2>All lessons done – well done!</h2>
            <Link className="btn primary big" to="/exam">Take the mock exam →</Link>
          </>
        )}
        <div className="progress-line"><span>{done} of {LESSONS.length} lessons done</span><ProgressBar value={done / LESSONS.length} label="Lessons done" /></div>
      </div>

      <h2>How this site works</h2>
      <ol className="simple-steps">
        <li><Link to="/lessons"><b>1. Learn</b><span>Short lessons in plain English, from the very basics.</span></Link></li>
        <li><Link to="/assignment"><b>2. Understand your assignment</b><span>Each task explained step by step. {tasksDone} of {TASKS.length} understood.</span></Link></li>
        <li><Link to="/practice"><b>3. Practise</b><span>Quizzes, flashcards, simulators and a mock exam.{due ? ` ${due} flashcards to review.` : ''}</span></Link></li>
      </ol>

      {weak && <p className="tip">Tip: your weakest topic right now is <b>{weak.label}</b>. <Link to={`/quiz?topic=${weak.topic}`}>Practise it →</Link></p>}
      <p className="muted small">Tap any <span className="term-demo">underlined word</span> in a lesson to see what it means.</p>
    </div>
  );
}
