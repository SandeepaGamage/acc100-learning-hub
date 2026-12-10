import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useProgress } from '../lib/progress.jsx';

export const NAV = [
  { to: '/', label: 'Dashboard', icon: '◧' },
  { to: '/start', label: 'Start Learning', icon: '➜' },
  { to: '/learn/fundamentals', label: 'Accounting Fundamentals', icon: '①' },
  { to: '/learn/assignment', label: 'Assignment Lessons', icon: '②' },
  { to: '/assignment', label: 'Understand My Assignment', icon: '★' },
  { to: '/practice', label: 'Practice & Quizzes', icon: '?' },
  { to: '/flashcards', label: 'Flashcards', icon: '▤' },
  { to: '/simulators', label: 'Accounting Simulators', icon: '⚙' },
  { to: '/exam', label: 'Mock Examination', icon: '✎' },
  { to: '/youtube', label: 'YouTube Learning Guide', icon: '▶' },
  { to: '/glossary', label: 'Glossary', icon: 'A–Z' },
  { to: '/progress', label: 'My Progress', icon: '▲' },
];

export function Layout({ children }) {
  const { state, setTheme } = useProgress();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [loc.pathname]);
  const dark = state.settings?.theme === 'dark';
  return (
    <div className="app">
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <span className="brand">ACC100 <b>Learning Hub</b></span>
        <button className="btn sm ghost" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label="Toggle dark mode">{dark ? '☀ Light' : '☾ Dark'}</button>
      </header>
      <nav className={`sidebar ${open ? 'open' : ''}`} aria-label="Main">
        <div className="side-brand"><span className="logo">Dr|Cr</span><div><b>ACC100 Learning Hub</b><small>R-Logistics · October 2025</small></div></div>
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="nav-ic">{n.icon}</span>{n.label}
          </NavLink>
        ))}
        <button className="btn sm ghost theme-side" onClick={() => setTheme(dark ? 'light' : 'dark')}>{dark ? '☀ Light mode' : '☾ Dark mode'}</button>
        <p className="side-note">Progress is saved in this browser on this device only.</p>
      </nav>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <main id="main" className="main">{children}</main>
    </div>
  );
}

export const LevelTag = ({ level }) => <span className={`tag lvl${level}`}>{['', 'Foundation', 'Assignment', 'Beyond'][level]}</span>;

export function ProgressBar({ value, label }) {
  const pct = Math.round(value * 100);
  return (
    <div className="pbar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <span style={{ width: `${pct}%` }} /><em>{pct}%</em>
    </div>
  );
}
