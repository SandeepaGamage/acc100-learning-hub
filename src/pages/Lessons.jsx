import { Link, useNavigate, useParams } from 'react-router-dom';
import { useProgress } from '../lib/progress.jsx';
import { LESSONS, LESSON_BY_ID, LEVELS } from '../data/curriculum.js';
import { TASKS } from '../data/walkthrough.js';
import { YT_ALL } from '../data/youtube.js';
import { GLOSSARY_BY_ID } from '../data/glossary.js';
import { RichText } from '../components/RichText.jsx';
import { Diagram } from '../components/Diagrams.jsx';
import { CalcStepper, EntriesByRef } from '../components/Accounting.jsx';
import { Widget } from '../components/widgets/index.jsx';
import { QuestionCard } from '../components/Quiz.jsx';

export function LessonList() {
  const { state } = useProgress();
  const titles = { 1: 'Part 1 · The basics', 2: 'Part 2 · What your assignment uses', 3: 'Part 3 · Extra (for exams and the viva)' };
  let n = 0;
  return (
    <div className="page narrow">
      <h1>Lessons</h1>
      <p className="lead">Go in order. Each lesson takes 10–20 minutes and ends with a short check.</p>
      {LEVELS.map((L) => (
        <section key={L.level} className="lesson-group">
          <h2>{titles[L.level]}</h2>
          <ol className="lesson-list">
            {LESSONS.filter((l) => l.level === L.level).map((l) => {
              n += 1;
              const done = state.lessons[l.id]?.done;
              return (
                <li key={l.id}>
                  <Link to={`/lesson/${l.id}`} className={done ? 'done' : ''}>
                    <span className="num">{done ? '✓' : n}</span>
                    <span className="lt"><b>{l.title}</b><small>{l.minutes} min</small></span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

const HEAD = { simple: 'In simple words', why: 'Why it matters', terms: 'The proper terms', example: 'Everyday example', steps: 'Step by step', calc: 'The numbers', assignment: 'In your assignment', mistakes: 'Common mistakes', note: 'Important', diagram: 'Picture it', widget: 'Try it yourself' };

function Section({ s }) {
  const h = s.title || HEAD[s.k];
  return (
    <section className={`lsec lsec-${s.k}`}>
      {h && s.k !== 'calc' && <h2>{h}</h2>}
      {s.text && <RichText text={s.text} />}
      {s.k === 'terms' && (
        <div className="term-cards">{s.items.map((id) => { const g = GLOSSARY_BY_ID[id]; return g ? <div key={id} className="term-card"><b>{g.term}</b><span>{g.simple}</span></div> : null; })}</div>
      )}
      {s.table && (
        <div className="scroll-x"><table className="tbl"><thead><tr>{s.table.head.map((x) => <th key={x}>{x}</th>)}</tr></thead><tbody>{s.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
      )}
      {s.k === 'steps' && <ol className="steps">{s.items.map((x, i) => <li key={i}><RichText text={x} /></li>)}</ol>}
      {s.k === 'mistakes' && <ul className="mistakes">{s.items.map((x, i) => <li key={i}>{x}</li>)}</ul>}
      {s.k === 'calc' && <CalcStepper title={s.title} steps={s.steps} />}
      {s.k === 'diagram' && <Diagram name={s.name} />}
      {s.k === 'widget' && <Widget name={s.name} props={s.props} />}
      {s.entries && <EntriesByRef refs={s.entries} />}
    </section>
  );
}

export function LessonPage() {
  const { id } = useParams();
  const l = LESSON_BY_ID[id];
  const { state, completeLesson } = useProgress();
  const navigate = useNavigate();
  if (!l) return <div className="page"><h1>Lesson not found</h1><Link to="/start">Back to the start</Link></div>;
  const idx = LESSONS.indexOf(l);
  const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
  const done = state.lessons[l.id]?.done;
  const tasks = TASKS.filter((t) => t.knowledge.includes(l.id));
  const videos = YT_ALL.filter((v) => v.lessons.includes(l.id));
  return (
    <article className="page lesson">
      <div className="crumbs"><Link to="/lessons">← All lessons</Link> <span className="muted">· Lesson {idx + 1} of {LESSONS.length} · {l.minutes} min</span></div>
      <h1>{l.title}</h1>
      {done && <p className="done-note">✓ Completed</p>}
      <p className="lead">{l.summary}</p>
      {l.sections.map((s, i) => <Section key={i} s={s} />)}
      {l.check?.length > 0 && (
        <section className="lsec">
          <h2>Check your understanding</h2>
          {l.check.map((q) => <QuestionCard key={q.id} question={q} compact />)}
        </section>
      )}
      {videos.length > 0 && (
        <section className="lsec">
          <h2>Want a video?</h2>
          <ul className="vid-list">{videos.map((v) => <li key={v.url}><a href={v.url} target="_blank" rel="noreferrer">{v.kind === 'search' ? '🔎 ' : '▶ '}{v.title}</a>{v.channel && <span className="muted small"> · {v.channel}</span>}</li>)}</ul>
        </section>
      )}
      {tasks.length > 0 && <p className="small muted">Used in your assignment: {tasks.map((t, i) => <span key={t.id}>{i ? ', ' : ''}<Link to={`/assignment/${t.id}`}>{t.part === 'B' ? 'Part B' : `Task ${t.number}`}</Link></span>)}</p>}
      <div className="lesson-foot">
        {prev ? <Link className="btn" to={`/lesson/${prev.id}`}>← Back</Link> : <span />}
        {done
          ? (next ? <Link className="btn primary big" to={`/lesson/${next.id}`}>Next lesson →</Link> : <Link className="btn primary big" to="/assignment">Go to my assignment →</Link>)
          : <button className="btn primary big" onClick={() => { completeLesson(l.id, true); if (next) navigate(`/lesson/${next.id}`); }}>{next ? 'Done – next lesson →' : 'Mark as done ✓'}</button>}
      </div>
      {done && <p className="center"><button className="link-btn small" onClick={() => completeLesson(l.id, false)}>Mark as not done</button></p>}
    </article>
  );
}
