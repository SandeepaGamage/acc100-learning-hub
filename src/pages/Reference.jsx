import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress, streak, fmtTime } from '../lib/progress.jsx';
import { YT_SECTIONS } from '../data/youtube.js';
import { GLOSSARY } from '../data/glossary.js';
import { LESSONS, LEVELS, LESSON_BY_ID, TOPICS } from '../data/curriculum.js';
import { TASKS } from '../data/walkthrough.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { dueCount } from '../lib/srs.js';
import { LevelTag, ProgressBar } from '../components/Layout.jsx';

export function YouTubeGuide() {
  return (
    <div className="page">
      <h1>YouTube learning guide</h1>
      <p className="lead">Videos to watch alongside the lessons, in the recommended order. Each video link was checked on YouTube on 10 December 2026 (title and channel). Where no suitable video could be verified, a clearly labelled <b>YouTube search link</b> is given instead.</p>
      <div className="row gap wrap">
        <a className="btn primary" href="./Principles-of-Accounting-YouTube-Learning-Guide.pdf" download>Download the PDF guide</a>
        <a className="btn" href="./Principles-of-Accounting-YouTube-Learning-Guide.md" download>Download as Markdown</a>
      </div>
      <p className="muted small">Duration key: plain time = read on the YouTube page · ≈ = from a YouTube search listing · ≥ = from the video’s chapter timestamps · – = not verified. Videos can be removed by their owners at any time.</p>
      {YT_SECTIONS.map((s) => (
        <section key={s.id} className="lsec">
          <h2>{s.title} <span className={`tag lvl${s.level === 'Foundation' ? 1 : s.level === 'Beyond' ? 3 : 2}`}>{s.level}</span></h2>
          <div className="vid-grid">
            {s.items.map((v) => (
              <div key={v.url} className={`card vid ${v.kind}`}>
                <div className="row between"><span className="pill">#{v.order}</span><span className="pill ghost">{v.format}</span></div>
                <h4><a href={v.url} target="_blank" rel="noreferrer">{v.kind === 'search' ? '🔎 ' : '▶ '}{v.title}</a></h4>
                {v.channel && <p className="small"><b>{v.channel}</b>{v.duration && v.duration !== '–' ? ` · ${v.duration}` : ''}</p>}
                <p><b>What it teaches:</b> {v.teaches}</p>
                <p><b>Why watch:</b> {v.why}</p>
                <p className="small">Lessons: {v.lessons.map((id) => LESSON_BY_ID[id] && <Link key={id} className="pill link" to={`/lesson/${id}`}>{LESSON_BY_ID[id].title}</Link>)} · Assignment: {v.tasks.join(', ')}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function Glossary() {
  const [q, setQ] = useState('');
  const list = GLOSSARY.filter((g) => (g.term + g.simple).toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="page">
      <h1>Glossary</h1>
      <p className="lead">{GLOSSARY.length} accounting terms in plain English. Underlined words in lessons open these definitions too.</p>
      <input className="text-input" placeholder="Search terms…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search glossary" />
      <dl className="glossary">
        {list.map((g) => <div key={g.id} id={g.id} className="card"><dt>{g.term}</dt><dd>{g.simple}<span className="formal">Formal: {g.formal}</span></dd></div>)}
      </dl>
      {!list.length && <p className="muted">No term matches “{q}”.</p>}
    </div>
  );
}

export function MyProgress() {
  const { state, completeLesson, reset, importState, adapter } = useProgress();
  const fileRef = useRef(null);
  const [msg, setMsg] = useState('');
  const done = LESSONS.filter((l) => state.lessons[l.id]?.done).length;
  const exportIt = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'acc100-progress.json'; a.click();
  };
  const importIt = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    f.text().then((t) => { try { const o = JSON.parse(t); if (!o.version) throw new Error(); importState(o); setMsg('Progress imported.'); } catch { setMsg('That file is not a valid progress export.'); } });
  };
  const topics = Object.entries(TOPICS).map(([k, label]) => { const v = state.topics[k] || { right: 0, wrong: 0 }; return { k, label, n: v.right + v.wrong, acc: v.right / Math.max(1, v.right + v.wrong) }; });
  return (
    <div className="page">
      <h1>My progress</h1>
      <div className="stats">
        <div className="stat card"><small>Lessons completed</small><b>{done}/{LESSONS.length}</b></div>
        <div className="stat card"><small>Assignment tasks understood</small><b>{TASKS.filter((t) => state.tasks[t.id]?.understood).length}/{TASKS.length}</b></div>
        <div className="stat card"><small>Flashcards due</small><b>{dueCount(FLASHCARDS, state.cards)}</b></div>
        <div className="stat card"><small>Study streak</small><b>{streak(state.days)} days</b></div>
        <div className="stat card"><small>Days studied</small><b>{state.days.length}</b></div>
        <div className="stat card"><small>Time learning</small><b>{fmtTime(state.seconds || 0)}</b></div>
      </div>
      <div className="card"><h3>Performance by topic</h3>
        <table className="tbl"><thead><tr><th>Topic</th><th className="num">Answers</th><th>Accuracy</th></tr></thead><tbody>
          {topics.map((t) => <tr key={t.k}><td>{t.label}</td><td className="num">{t.n}</td><td>{t.n ? <ProgressBar value={t.acc} label={t.label} /> : <span className="muted">not practised</span>}</td></tr>)}
        </tbody></table>
      </div>
      {LEVELS.map((L) => (
        <div key={L.level} className="card"><h3>{L.title}</h3>
          <ul className="check-rows">{LESSONS.filter((l) => l.level === L.level).map((l) => (
            <li key={l.id}><label><input type="checkbox" checked={!!state.lessons[l.id]?.done} onChange={(e) => completeLesson(l.id, e.target.checked)} /> <Link to={`/lesson/${l.id}`}>{l.title}</Link></label> <LevelTag level={l.level} /></li>
          ))}</ul>
        </div>
      ))}
      {state.exams.length > 0 && <div className="card"><h3>Mock exam history</h3><ul>{state.exams.map((e, i) => <li key={i}>{new Date(e.at).toLocaleString()} – {e.score}/{e.total}</li>)}</ul></div>}
      <div className="card">
        <h3>Where is my progress saved?</h3>
        <p>In <b>{adapter.name}</b>. It survives refreshing and closing the tab, but it is <b>not synced across devices or browsers</b>, and clearing your browser data deletes it. To move it, export it here and import it on the other device.</p>
        <div className="row gap wrap">
          <button className="btn" onClick={exportIt}>Export progress (.json)</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>Import progress</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={importIt} />
          <button className="btn bad" onClick={() => { if (window.confirm('Delete all saved progress in this browser? This cannot be undone.')) reset(); }}>Reset all progress</button>
        </div>
        {msg && <p className="small">{msg}</p>}
      </div>
    </div>
  );
}
