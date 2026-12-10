import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress, streak, fmtTime } from '../lib/progress.jsx';
import { YT_SECTIONS } from '../data/youtube.js';
import { GLOSSARY } from '../data/glossary.js';
import { LESSONS, TOPICS } from '../data/curriculum.js';
import { TASKS } from '../data/walkthrough.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { dueCount } from '../lib/srs.js';
import { ProgressBar } from '../components/Layout.jsx';

export function YouTubeGuide() {
  return (
    <div className="page narrow">
      <h1>Videos</h1>
      <p className="lead">Watch these in order, next to the matching lesson. Every video link was checked on YouTube (10 December 2026). Where no good video was found, a 🔎 YouTube search link is given instead.</p>
      <p><a className="btn" href="./Principles-of-Accounting-YouTube-Learning-Guide.pdf" download>Download this list as a PDF</a></p>
      {YT_SECTIONS.map((s) => (
        <section key={s.id} className="lsec">
          <h2>{s.title}</h2>
          <ol className="video-list" start={s.items[0].order}>
            {s.items.map((v) => (
              <li key={v.url}>
                <a href={v.url} target="_blank" rel="noreferrer">{v.kind === 'search' ? '🔎 ' : '▶ '}{v.title}</a>
                <span className="muted small">{v.channel ? ` · ${v.channel}` : ' · YouTube search'}{v.duration && v.duration !== '–' ? ` · ${v.duration}` : ''}</span>
                <p className="small">{v.teaches} <span className="muted">{v.why}</span></p>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <p className="muted small">Lengths: plain = read on YouTube · ≈ = from a search listing · ≥ = from chapter times. Videos can be removed by their owners at any time.</p>
    </div>
  );
}

export function Glossary() {
  const [q, setQ] = useState('');
  const list = GLOSSARY.filter((g) => (g.term + g.simple).toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="page narrow">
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
  const ans = Object.values(state.answers);
  const attempts = ans.reduce((x, a) => x + a.attempts, 0), correct = ans.reduce((x, a) => x + a.correct, 0);
  const exportIt = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'acc100-progress.json'; a.click();
  };
  const importIt = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    f.text().then((t) => { try { const o = JSON.parse(t); if (!o.version) throw new Error(); importState(o); setMsg('Progress imported.'); } catch { setMsg('That file is not a valid progress export.'); } });
  };
  const topics = Object.entries(TOPICS).map(([k, label]) => { const v = state.topics[k] || { right: 0, wrong: 0 }; return { k, label, n: v.right + v.wrong, acc: v.right / Math.max(1, v.right + v.wrong) }; });
  const practised = topics.filter((t) => t.n >= 2).sort((a, b) => a.acc - b.acc);
  const weak = practised.filter((t) => t.acc < 0.7).slice(0, 3);
  const strong = [...practised].reverse().filter((t) => t.acc >= 0.7).slice(0, 3);
  const rows = [
    ['Lessons done', `${done} of ${LESSONS.length} (${LESSONS.length - done} left)`],
    ['Assignment tasks understood', `${TASKS.filter((t) => state.tasks[t.id]?.understood).length} of ${TASKS.length}`],
    ['Quiz answers correct', attempts ? `${Math.round((correct / attempts) * 100)}% of ${attempts}` : 'No answers yet'],
    ['Flashcards to review', String(dueCount(FLASHCARDS, state.cards))],
    ['Study streak', `${streak(state.days)} day${streak(state.days) === 1 ? '' : 's'}`],
    ['Time spent learning', fmtTime(state.seconds || 0)],
    ['Mock exams taken', state.exams.length ? state.exams.map((e) => `${e.score}/${e.total}`).join(', ') : 'None yet'],
  ];
  return (
    <div className="page narrow">
      <h1>My progress</h1>
      <ProgressBar value={done / LESSONS.length} label="Lessons done" />
      <table className="tbl summary"><tbody>{rows.map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{v}</td></tr>)}</tbody></table>

      <div className="grid2">
        <div className="card"><h3>Needs more practice</h3>{weak.length ? <ul>{weak.map((t) => <li key={t.k}>{t.label} – {Math.round(t.acc * 100)}% <Link to={`/quiz?topic=${t.k}`}>practise</Link></li>)}</ul> : <p className="muted">Nothing yet – answer some questions first.</p>}</div>
        <div className="card"><h3>Going well</h3>{strong.length ? <ul>{strong.map((t) => <li key={t.k}>{t.label} – {Math.round(t.acc * 100)}%</li>)}</ul> : <p className="muted">Nothing yet.</p>}</div>
      </div>

      <details className="card">
        <summary>All topics</summary>
        <table className="tbl"><tbody>{topics.map((t) => <tr key={t.k}><td>{t.label}</td><td>{t.n ? <ProgressBar value={t.acc} label={t.label} /> : <span className="muted small">not practised</span>}</td></tr>)}</tbody></table>
      </details>

      <details className="card">
        <summary>Tick lessons on or off</summary>
        <ul className="check-rows">{LESSONS.map((l) => (
          <li key={l.id}><label><input type="checkbox" checked={!!state.lessons[l.id]?.done} onChange={(e) => completeLesson(l.id, e.target.checked)} /> {l.title}</label></li>
        ))}</ul>
      </details>

      <details className="card">
        <summary>Where is my progress saved?</summary>
        <p>In <b>{adapter.name}</b>. It stays when you refresh or close the tab, but it is <b>not shared with your other devices or browsers</b>, and clearing your browser data deletes it. To move it, export it here and import it on the other device.</p>
        <div className="row gap wrap">
          <button className="btn" onClick={exportIt}>Export progress</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>Import progress</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={importIt} />
          <button className="btn bad" onClick={() => { if (window.confirm('Delete all saved progress in this browser? This cannot be undone.')) reset(); }}>Reset everything</button>
        </div>
        {msg && <p className="small">{msg}</p>}
      </details>
    </div>
  );
}
