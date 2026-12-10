import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useProgress } from '../lib/progress.jsx';

// Seven plain menu items. Flashcards, simulators and the mock exam live inside "Practice".
export const NAV = [
  { to: '/', label: 'Home', match: (p) => p === '/' },
  { to: '/lessons', label: 'Lessons', match: (p) => p.startsWith('/lesson') || p.startsWith('/learn') },
  { to: '/assignment', label: 'My Assignment', short: 'Assignment', match: (p) => p.startsWith('/assignment') },
  { to: '/practice', label: 'Practice', match: (p) => ['/practice', '/quiz', '/flashcards', '/simulators', '/exam'].some((x) => p.startsWith(x)) },
  { to: '/youtube', label: 'Videos', match: (p) => p.startsWith('/youtube') },
  { to: '/glossary', label: 'Glossary', match: (p) => p.startsWith('/glossary') },
  { to: '/progress', label: 'My Progress', match: (p) => p.startsWith('/progress') },
];
const TABS = NAV.slice(0, 4); // phone bottom bar

export function Layout({ children }) {
  const { state, setTheme } = useProgress();
  const [more, setMore] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setMore(false); window.scrollTo(0, 0); }, [pathname]);
  const dark = state.settings?.theme === 'dark';
  const toggle = () => setTheme(dark ? 'light' : 'dark');
  return (
    <div className="app">
      <a className="skip" href="#main">Skip to content</a>
      <nav className="sidebar" aria-label="Main">
        <div className="brand"><b>ACC100</b> Learning Hub</div>
        {NAV.map((n) => <NavLink key={n.to} to={n.to} className={`nav-link ${n.match(pathname) ? 'active' : ''}`}>{n.label}</NavLink>)}
        <button className="link-btn theme-btn" onClick={toggle}>{dark ? 'Light mode' : 'Dark mode'}</button>
      </nav>

      <main id="main" className="main">{children}</main>

      <nav className="tabbar" aria-label="Main">
        {TABS.map((n) => <NavLink key={n.to} to={n.to} className={`tab-link ${n.match(pathname) ? 'active' : ''}`}>{n.short || n.label}</NavLink>)}
        <button className={`tab-link ${more ? 'active' : ''}`} onClick={() => setMore(!more)} aria-expanded={more}>More</button>
      </nav>
      {more && (
        <div className="more-sheet" role="dialog" aria-label="More">
          {NAV.slice(4).map((n) => <NavLink key={n.to} to={n.to} className="more-link">{n.label}</NavLink>)}
          <button className="more-link" onClick={toggle}>{dark ? 'Light mode' : 'Dark mode'}</button>
        </div>
      )}
    </div>
  );
}

export const LevelTag = ({ level }) => <span className={`tag lvl${level}`}>{['', 'Basics', 'Assignment', 'Extra'][level]}</span>;

export function ProgressBar({ value, label }) {
  const pct = Math.round(value * 100);
  return (
    <div className="pbar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}
