import { Link, useParams } from 'react-router-dom';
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
import { LevelTag } from '../components/Layout.jsx';

function LessonCard({ l, done }) {
  return (
    <Link to={`/lesson/${l.id}`} className={`lesson-card card ${done ? 'done' : ''}`}>
      <div className="row between"><LevelTag level={l.level} /><span className="muted small">{l.minutes} min</span></div>
      <h3>{l.title}</h3>
      <p className="muted">{l.summary}</p>
      <span className="small">{done ? '✓ Completed' : 'Start lesson →'}</span>
    </Link>
  );
}

export function LessonList() {
  const { levelKey } = useParams();
  const { state } = useProgress();
  const show = levelKey === 'assignment' ? [2, 3] : levelKey === 'beyond' ? [3] : [1];
  return (
    <div className="page">
      {show.map((lv) => {
        const L = LEVELS.find((x) => x.level === lv);
        const ls = LESSONS.filter((l) => l.level === lv);
        return (
          <section key={lv} id={L.key}>
            <h1>{L.title}</h1>
            <p className="lead">{L.blurb}</p>
            <div className="lesson-grid">{ls.map((l) => <LessonCard key={l.id} l={l} done={state.lessons[l.id]?.done} />)}</div>
          </section>
        );
      })}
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
  if (!l) return <div className="page"><h1>Lesson not found</h1><Link to="/start">Back to the start</Link></div>;
  const idx = LESSONS.indexOf(l);
  const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
  const done = state.lessons[l.id]?.done;
  const tasks = TASKS.filter((t) => t.knowledge.includes(l.id));
  const videos = YT_ALL.filter((v) => v.lessons.includes(l.id));
  return (
    <article className="page lesson">
      <div className="crumbs"><Link to={`/learn/${['', 'fundamentals', 'assignment', 'beyond'][l.level]}`}>{LEVELS[l.level - 1].title}</Link></div>
      <h1>{l.title}</h1>
      <div className="row gap wrap"><LevelTag level={l.level} /><span className="muted small">About {l.minutes} minutes</span>{done && <span className="pill ok">✓ Completed</span>}</div>
      <p className="lead">{l.summary}</p>
      {tasks.length > 0 && <p className="small">Used in: {tasks.map((t) => <Link key={t.id} className="pill link" to={`/assignment/${t.id}`}>{t.part === 'B' ? 'Part B' : `Task ${t.number}`}</Link>)}</p>}
      {l.sections.map((s, i) => <Section key={i} s={s} />)}
      {l.check?.length > 0 && (
        <section className="lsec">
          <h2>Knowledge check</h2>
          {l.check.map((q) => <QuestionCard key={q.id} question={q} compact />)}
        </section>
      )}
      {videos.length > 0 && (
        <section className="lsec">
          <h2>Watch next</h2>
          <ul className="vid-list">{videos.map((v) => <li key={v.url}><a href={v.url} target="_blank" rel="noreferrer">{v.kind === 'search' ? '🔎 ' : '▶ '}{v.title}</a>{v.channel && <span className="muted small"> · {v.channel}</span>}</li>)}</ul>
        </section>
      )}
      <div className="lesson-foot">
        <button className={`btn ${done ? '' : 'primary'}`} onClick={() => completeLesson(l.id, !done)}>{done ? 'Mark as not completed' : '✓ Mark lesson as completed'}</button>
        <div className="row gap">
          {prev && <Link className="btn" to={`/lesson/${prev.id}`}>← {prev.title}</Link>}
          {next && <Link className="btn primary" to={`/lesson/${next.id}`}>{next.title} →</Link>}
        </div>
      </div>
    </article>
  );
}
