import { Link } from 'react-router-dom';
import { useProgress, streak, fmtTime } from '../lib/progress.jsx';
import { LESSONS, LEVELS, TOPICS } from '../data/curriculum.js';
import { TASKS } from '../data/walkthrough.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { dueCount } from '../lib/srs.js';
import { BASE, money } from '../data/assignment.js';
import { LevelTag, ProgressBar } from '../components/Layout.jsx';

export function topicStats(state) {
  return Object.entries(state.topics)
    .map(([t, v]) => ({ topic: t, label: TOPICS[t] || t, n: v.right + v.wrong, acc: v.right / Math.max(1, v.right + v.wrong) }))
    .filter((x) => x.n >= 2);
}

export function Dashboard() {
  const { state, adapter } = useProgress();
  const done = LESSONS.filter((l) => state.lessons[l.id]?.done).length;
  const ans = Object.values(state.answers);
  const attempts = ans.reduce((s, a) => s + a.attempts, 0), correct = ans.reduce((s, a) => s + a.correct, 0);
  const ts = topicStats(state).sort((a, b) => a.acc - b.acc);
  const weak = ts.filter((t) => t.acc < 0.7).slice(0, 3), strong = [...ts].reverse().filter((t) => t.acc >= 0.7).slice(0, 3);
  const due = dueCount(FLASHCARDS, state.cards);
  const understood = TASKS.filter((t) => state.tasks[t.id]?.understood).length;
  const next = LESSONS.find((l) => !state.lessons[l.id]?.done);
  const lastExam = state.exams[state.exams.length - 1];

  return (
    <div className="page">
      <section className="hero card">
        <div>
          <h1>Your accounting tutor for the R-Logistics assignment</h1>
          <p>Start from zero, learn every concept behind your ACC100 practice set, then practise until you can explain every number to your lecturer.</p>
          <div className="row gap wrap">
            {next ? <Link className="btn primary" to={`/lesson/${next.id}`}>Continue: {next.title} →</Link> : <Link className="btn primary" to="/exam">All lessons done – take the mock exam →</Link>}
            <Link className="btn" to="/assignment">Understand my assignment</Link>
          </div>
        </div>
        <div className="hero-figs">
          <div><small>Net result</small><b>{money(BASE.is.netProfit)}</b></div>
          <div><small>Total assets</small><b>{money(BASE.bs.totalAssets)}</b></div>
          <div><small>Adjusted TB</small><b>{money(BASE.atb.totalDr)}</b></div>
        </div>
      </section>

      <div className="stats">
        <div className="stat card"><small>Total lessons</small><b>{LESSONS.length}</b></div>
        <div className="stat card"><small>Completed</small><b>{done}</b></div>
        <div className="stat card"><small>Remaining</small><b>{LESSONS.length - done}</b></div>
        <div className="stat card"><small>Quiz accuracy</small><b>{attempts ? `${Math.round((correct / attempts) * 100)}%` : '–'}</b><span className="muted small">{attempts} answers</span></div>
        <div className="stat card"><small>Flashcards due</small><b>{due}</b><Link to="/flashcards" className="small">Review →</Link></div>
        <div className="stat card"><small>Assignment tasks understood</small><b>{understood} / {TASKS.length}</b></div>
        <div className="stat card"><small>Study streak</small><b>{streak(state.days)} day{streak(state.days) === 1 ? '' : 's'}</b></div>
        <div className="stat card"><small>Time spent learning</small><b>{fmtTime(state.seconds || 0)}</b></div>
      </div>

      <div className="card">
        <h3>Overall progress</h3>
        <ProgressBar value={done / LESSONS.length} label="Lessons completed" />
        {LEVELS.map((L) => {
          const ls = LESSONS.filter((l) => l.level === L.level);
          const d = ls.filter((l) => state.lessons[l.id]?.done).length;
          return <div key={L.level} className="lvl-row"><LevelTag level={L.level} /><span>{L.title}</span><span className="muted">{d}/{ls.length}</span><ProgressBar value={d / ls.length} label={L.title} /></div>;
        })}
      </div>

      <div className="grid2">
        <div className="card">
          <h3>Weakest topics</h3>
          {weak.length ? <ul className="topic-list">{weak.map((t) => <li key={t.topic}><span>{t.label}</span><b className="down">{Math.round(t.acc * 100)}%</b><Link to={`/practice?topic=${t.topic}`}>Practise →</Link></li>)}</ul> : <p className="muted">Answer a few questions and your weakest topics will show here.</p>}
        </div>
        <div className="card">
          <h3>Strongest topics</h3>
          {strong.length ? <ul className="topic-list">{strong.map((t) => <li key={t.topic}><span>{t.label}</span><b className="up">{Math.round(t.acc * 100)}%</b></li>)}</ul> : <p className="muted">Nothing yet – keep going!</p>}
          {lastExam && <p className="small">Last mock exam: <b>{lastExam.score}/{lastExam.total}</b></p>}
        </div>
      </div>
      <p className="muted small">Progress is stored in {adapter.name}. It is <b>not</b> synced to other devices or browsers – use “Export progress” on the My Progress page to move it.</p>
    </div>
  );
}

export function StartLearning() {
  const steps = [
    { n: 1, title: 'Learn the fundamentals', text: 'Nine short lessons: what accounting is, the five elements, the accounting equation, debits and credits, accrual accounting and the financial statements.', to: '/learn/fundamentals', tag: 1 },
    { n: 2, title: 'Learn the assignment topics', text: 'Seventeen lessons that teach every concept your assignment uses – each with the R-Logistics numbers worked through.', to: '/learn/assignment', tag: 2 },
    { n: 3, title: 'Walk through your assignment', text: 'Task by task: the original question, what it means, the concepts you need, the step-by-step solution, common mistakes and a test question.', to: '/assignment', tag: 2 },
    { n: 4, title: 'Practise', text: 'Simulators, quizzes and flashcards. Wrong answers come with an explanation and a similar question to try.', to: '/practice', tag: 2 },
    { n: 5, title: 'Go beyond and prepare for the viva', text: 'Level 3 lessons (GST, ratios, perpetual inventory, special journals, errors) and the viva question cards.', to: '/learn/beyond', tag: 3 },
    { n: 6, title: 'Take the mock examination', text: 'Easy, intermediate and hard questions with a topic-by-topic result.', to: '/exam', tag: 2 },
  ];
  return (
    <div className="page">
      <h1>Start learning</h1>
      <p className="lead">If you know nothing about accounting yet, that is fine. Follow these steps in order. Each lesson takes 10–20 minutes.</p>
      <div className="card legend">
        <h3>How lessons are labelled</h3>
        <p><LevelTag level={1} /> <b>Foundation</b> – background knowledge you need before the assignment makes sense.</p>
        <p><LevelTag level={2} /> <b>Assignment</b> – knowledge your assignment directly requires.</p>
        <p><LevelTag level={3} /> <b>Beyond</b> – extra knowledge beyond the assignment, useful for exams and the viva.</p>
        <p>Every lesson follows the same pattern: simple explanation → why it matters → proper terms → everyday example → step by step → the numbers → how it applies to your assignment → common mistakes → knowledge check. Underlined words are glossary terms – click them for a plain-English meaning.</p>
      </div>
      <ol className="roadmap">
        {steps.map((s) => (
          <li key={s.n} className="card">
            <span className="road-n">{s.n}</span>
            <div><h3>{s.title} <LevelTag level={s.tag} /></h3><p>{s.text}</p><Link className="btn sm primary" to={s.to}>Go →</Link></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
