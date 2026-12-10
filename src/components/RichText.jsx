import { useEffect, useRef, useState } from 'react';
import { GLOSSARY_BY_ID } from '../data/glossary.js';

// A clickable glossary term: shows the plain-English meaning in a small popover.
export function Term({ id, children }) {
  const g = GLOSSARY_BY_ID[id];
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  if (!g) return <>{children}</>;
  return (
    <span className="term-wrap" ref={ref}>
      <button type="button" className="term" onClick={() => setOpen((o) => !o)} aria-expanded={open}>{children || g.term}</button>
      {open && (
        <span className="term-pop" role="dialog" aria-label={g.term}>
          <strong>{g.term}</strong>
          <span className="term-simple">{g.simple}</span>
          <span className="term-formal"><em>Formal:</em> {g.formal}</span>
        </span>
      )}
    </span>
  );
}

function inline(text, keyBase) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g;
  let last = 0, m, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) out.push(<strong key={`${keyBase}-${i++}`}>{inline(tok.slice(2, -2), `${keyBase}-b${i}`)}</strong>);
    else {
      const inner = tok.slice(2, -2);
      const [label, id] = inner.includes('|') ? inner.split('|') : [null, inner];
      out.push(<Term key={`${keyBase}-${i++}`} id={id}>{label || GLOSSARY_BY_ID[id]?.term || id}</Term>);
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function RichText({ text, className }) {
  if (!text) return null;
  const blocks = text.split(/\n\s*\n/);
  return (
    <div className={className}>
      {blocks.map((b, bi) => {
        const lines = b.split('\n');
        const bullets = lines.filter((l) => l.trim().startsWith('- '));
        const lead = lines.filter((l) => !l.trim().startsWith('- '));
        return (
          <div key={bi} className="rt-block">
            {lead.length > 0 && <p>{inline(lead.join(' '), `p${bi}`)}</p>}
            {bullets.length > 0 && <ul>{bullets.map((l, li) => <li key={li}>{inline(l.trim().slice(2), `l${bi}-${li}`)}</li>)}</ul>}
          </div>
        );
      })}
    </div>
  );
}

export const Inline = ({ text }) => <>{inline(text || '', 'in')}</>;
