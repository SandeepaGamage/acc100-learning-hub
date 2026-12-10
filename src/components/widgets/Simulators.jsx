import { useMemo, useState } from 'react';
import { useProgress } from '../../lib/progress.jsx';
import { DRCR_TX, JOURNAL_PRACTICE, SIM_ACCOUNTS, ACCOUNT_FAMILY } from '../../data/practice.js';
import { money, round2 } from '../../data/assignment.js';

// ------------------------------------------------------------------ Accounting equation simulator
const EQ_TEMPLATES = [
  { id: 'inv', label: 'Owner invests cash', def: 180000, fx: (x) => [['Cash', 'A', x], ["Owner's Capital", 'E', x]], why: 'An asset comes in and the owner’s claim grows by the same amount.' },
  { id: 'loan', label: 'Borrow from the bank', def: 60000, fx: (x) => [['Cash', 'A', x], ['Loan Payable', 'L', x]], why: 'Cash up; a liability to repay is created.' },
  { id: 'prepay', label: 'Pay insurance in advance', def: 6000, fx: (x) => [['Cash', 'A', -x], ['Prepaid Insurance', 'A', x]], why: 'One asset swaps for another – totals do not change.' },
  { id: 'buycr', label: 'Buy goods for resale on credit (periodic)', def: 45000, fx: (x) => [['Purchases (expense)', 'E', -x], ['Accounts Payable', 'L', x]], why: 'Under the periodic system Purchases is an expense that reduces equity; a liability is created. (Closing inventory later adds back what is unsold.)' },
  { id: 'salecr', label: 'Sell goods on credit', def: 35000, fx: (x) => [['Accounts Receivable', 'A', x], ['Sales Revenue', 'E', x]], why: 'An asset (the customer owes you) and revenue (which increases equity).' },
  { id: 'collect', label: 'Customer pays what they owe', def: 35000, fx: (x) => [['Cash', 'A', x], ['Accounts Receivable', 'A', -x]], why: 'Asset swap – no new revenue.' },
  { id: 'rent', label: 'Pay rent', def: 3000, fx: (x) => [['Cash', 'A', -x], ['Rent Expense', 'E', -x]], why: 'Cash down and equity down (expenses reduce profit, which belongs to the owner).' },
  { id: 'paysup', label: 'Pay a supplier', def: 45000, fx: (x) => [['Cash', 'A', -x], ['Accounts Payable', 'L', -x]], why: 'Both sides fall by the same amount.' },
  { id: 'accrue', label: 'Accrue unpaid salaries', def: 9720, fx: (x) => [['Salaries Expense', 'E', -x], ['Salaries Payable', 'L', x]], why: 'Liability up, equity down – no cash moves.' },
  { id: 'advance', label: 'Customer pays in advance', def: 18000, fx: (x) => [['Cash', 'A', x], ['Unearned Revenue', 'L', x]], why: 'Cash up and a liability up – it is NOT revenue yet.' },
  { id: 'depr', label: 'Record depreciation', def: 300, fx: (x) => [['Accumulated Depreciation', 'A', -x], ['Depreciation Expense', 'E', -x]], why: 'Assets fall (via the contra account) and equity falls.' },
  { id: 'draw', label: 'Owner takes cash out (drawings)', def: 500, fx: (x) => [['Cash', 'A', -x], ['Drawings', 'E', -x]], why: 'Assets down, equity down. Drawings are not an expense.' },
];

export function EquationSim() {
  const [tpl, setTpl] = useState(EQ_TEMPLATES[0].id);
  const [amt, setAmt] = useState(EQ_TEMPLATES[0].def);
  const [hist, setHist] = useState([]);
  const tot = hist.reduce((t, h) => { h.fx.forEach(([, s, v]) => { t[s] += v; }); return t; }, { A: 0, L: 0, E: 0 });
  const max = Math.max(1, tot.A, tot.L + tot.E);
  const T = EQ_TEMPLATES.find((t) => t.id === tpl);
  const apply = () => { const x = Math.abs(parseFloat(amt) || 0); if (!x) return; setHist((h) => [...h, { label: T.label, x, fx: T.fx(x), why: T.why }]); };
  return (
    <div className="card sim">
      <div className="row gap wrap">
        <label>Transaction <select value={tpl} onChange={(e) => { setTpl(e.target.value); setAmt(EQ_TEMPLATES.find((t) => t.id === e.target.value).def); }}>{EQ_TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select></label>
        <label>Amount $ <input className="num-input" type="number" min="0" value={amt} onChange={(e) => setAmt(e.target.value)} /></label>
        <button className="btn primary" onClick={apply}>Apply</button>
        <button className="btn" onClick={() => setHist([])}>Reset</button>
      </div>
      <div className="eq-bars">
        <div className="eq-col"><div className="eq-bar tone-a" style={{ height: `${(Math.max(0, tot.A) / max) * 160}px` }} /><b>Assets</b><span>{money(tot.A)}</span></div>
        <div className="eq-sign">=</div>
        <div className="eq-col"><div className="eq-stack" style={{ height: `${(Math.max(0, tot.L + tot.E) / max) * 160}px` }}><div className="tone-l" style={{ flex: Math.max(0, tot.L) }} /><div className="tone-e" style={{ flex: Math.max(0, tot.E) }} /></div><b>Liabilities + Equity</b><span>{money(tot.L)} + {money(tot.E)}</span></div>
      </div>
      <p className={`check ${round2(tot.A) === round2(tot.L + tot.E) ? 'ok' : 'bad'}`}>{round2(tot.A) === round2(tot.L + tot.E) ? '✓ The equation balances' : 'Out of balance'}</p>
      {hist.length > 0 && (
        <ol className="hist">
          {hist.map((h, i) => (
            <li key={i}><b>{h.label} – {money(h.x)}</b>
              <span>{h.fx.map(([n, s, v]) => `${n} (${{ A: 'asset', L: 'liability', E: 'equity' }[s]}) ${v > 0 ? '+' : '−'}${money(Math.abs(v))}`).join(' · ')}</span>
              <em>{h.why}</em></li>
          ))}
        </ol>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ Debit & credit simulator
export function DrCrSim() {
  const { recordAnswer } = useProgress();
  const [level, setLevel] = useState(1);
  const list = useMemo(() => DRCR_TX.map((t, i) => ({ ...t, i })).filter((t) => t.level === level), [level]);
  const [k, setK] = useState(0);
  const [dr, setDr] = useState([]);
  const [cr, setCr] = useState([]);
  const [res, setRes] = useState(null);
  const t = list[k % list.length];
  const toggle = (arr, set, a) => set(arr.includes(a) ? arr.filter((x) => x !== a) : [...arr, a]);
  const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  const submit = () => {
    const ok = same(dr, t.debit) && same(cr, t.credit);
    setRes(ok);
    recordAnswer({ id: `drcr-${t.i}`, topic: 'drcr' }, ok);
  };
  const next = () => { setK(k + 1); setDr([]); setCr([]); setRes(null); };
  return (
    <div className="card sim">
      <div className="row gap wrap">
        {[1, 2, 3].map((l) => <button key={l} className={`btn sm ${level === l ? 'primary' : ''}`} onClick={() => { setLevel(l); setK(0); setDr([]); setCr([]); setRes(null); }}>Level {l} {['', '– basics', '– credit & owner', '– adjustments & closing'][l]}</button>)}
      </div>
      <p className="tx-text">{t.text}</p>
      <p className="muted small">Step 1: find the affected accounts. Step 2: choose which are DEBITED and which are CREDITED. (Transaction {(k % list.length) + 1} of {list.length})</p>
      <div className="grid2">
        <div><h5>Debit (left)</h5><div className="chips">{SIM_ACCOUNTS.map((a) => <button key={a} type="button" disabled={res !== null} className={`chip ${dr.includes(a) ? 'picked' : ''}`} onClick={() => toggle(dr, setDr, a)}>{a}</button>)}</div></div>
        <div><h5>Credit (right)</h5><div className="chips">{SIM_ACCOUNTS.map((a) => <button key={a} type="button" disabled={res !== null} className={`chip ${cr.includes(a) ? 'picked' : ''}`} onClick={() => toggle(cr, setCr, a)}>{a}</button>)}</div></div>
      </div>
      <div className="row gap">
        {res === null && <button className="btn primary" disabled={!dr.length || !cr.length} onClick={submit}>Submit</button>}
        {res !== null && <button className="btn primary" onClick={next}>Next transaction →</button>}
        {res === false && <button className="btn" onClick={() => { setDr([]); setCr([]); setRes(null); }}>Try again</button>}
      </div>
      {res !== null && (
        <div className={`feedback ${res ? 'ok' : 'bad'}`}>
          <strong>{res ? '✓ Correct' : '✗ Not quite'}</strong>
          <p>Debit: <b>{t.debit.join(', ')}</b> · Credit: <b>{t.credit.join(', ')}</b></p>
          <p>{t.why}</p>
          <p className="small muted">Account families: {[...t.debit, ...t.credit].map((a) => `${a} = ${ACCOUNT_FAMILY[a]}`).join('; ')}</p>
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ Journal entry practice
const blank = () => ({ acct: '', dr: '', cr: '' });
export function JournalSim() {
  const { recordAnswer } = useProgress();
  const [k, setK] = useState(0);
  const [rows, setRows] = useState([blank(), blank()]);
  const [res, setRes] = useState(null);
  const p = JOURNAL_PRACTICE[k % JOURNAL_PRACTICE.length];
  const num = (v) => round2(parseFloat(String(v).replace(/[,$\s]/g, '')) || 0);
  const totDr = round2(rows.reduce((s, r) => s + num(r.dr), 0));
  const totCr = round2(rows.reduce((s, r) => s + num(r.cr), 0));
  const set = (i, f, v) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [f]: v } : r)));
  const check = () => {
    const mine = rows.filter((r) => r.acct).map((r) => [r.acct, num(r.dr), num(r.cr)]);
    const key = (l) => `${l[0]}|${l[1]}|${l[2]}`;
    const want = p.lines.map(key), got = mine.map(key);
    const missing = p.lines.filter((l) => !got.includes(key(l)));
    const extra = mine.filter((l) => !want.includes(key(l)));
    const ok = !missing.length && !extra.length;
    setRes({ ok, missing, extra, balanced: totDr === totCr && totDr > 0 });
    recordAnswer({ id: `journal-${k % JOURNAL_PRACTICE.length}`, topic: 'journal' }, ok);
  };
  const next = () => { setK(k + 1); setRows([blank(), blank()]); setRes(null); };
  return (
    <div className="card sim">
      <div className="row gap wrap"><span className="pill">{p.source}</span><span className={`pill diff d${p.level}`}>{['', 'Easy', 'Intermediate', 'Hard'][p.level]}</span><span className="muted small">Scenario {(k % JOURNAL_PRACTICE.length) + 1} of {JOURNAL_PRACTICE.length}</span></div>
      <p className="tx-text">{p.text}</p>
      <div className="scroll-x">
        <table className="tbl je-input">
          <thead><tr><th>Account</th><th className="num">Debit $</th><th className="num">Credit $</th><th /></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td><select value={r.acct} onChange={(e) => set(i, 'acct', e.target.value)} disabled={!!res}><option value="">Choose account…</option>{SIM_ACCOUNTS.map((a) => <option key={a}>{a}</option>)}</select></td>
                <td><input className="num-input" inputMode="decimal" value={r.dr} onChange={(e) => set(i, 'dr', e.target.value)} disabled={!!res} /></td>
                <td><input className="num-input" inputMode="decimal" value={r.cr} onChange={(e) => set(i, 'cr', e.target.value)} disabled={!!res} /></td>
                <td>{rows.length > 2 && !res && <button className="btn sm" aria-label="Remove line" onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}>✕</button>}</td>
              </tr>
            ))}
            <tr className="total"><td>Totals {totDr === totCr && totDr > 0 ? '✓ balanced' : totDr || totCr ? '✗ not balanced' : ''}</td><td className="num">{money(totDr)}</td><td className="num">{money(totCr)}</td><td /></tr>
          </tbody>
        </table>
      </div>
      <div className="row gap">
        {!res && <button className="btn" onClick={() => setRows((rs) => [...rs, blank()])}>+ Add line</button>}
        {!res && <button className="btn primary" onClick={check}>Check entry</button>}
        {res && <button className="btn primary" onClick={next}>Next scenario →</button>}
        {res && !res.ok && <button className="btn" onClick={() => setRes(null)}>Edit and try again</button>}
      </div>
      {res && (
        <div className={`feedback ${res.ok ? 'ok' : 'bad'}`}>
          <strong>{res.ok ? '✓ Correct entry' : '✗ Not quite'}</strong>
          {!res.balanced && <p>Your debits and credits do not balance – every entry needs equal totals.</p>}
          {res.missing.length > 0 && <p>Missing or wrong: {res.missing.map((l) => `${l[0]} ${l[1] ? 'Dr ' + money(l[1]) : 'Cr ' + money(l[2])}`).join('; ')}</p>}
          {res.extra.length > 0 && <p>Not expected: {res.extra.map((l) => `${l[0]} ${l[1] ? 'Dr ' + money(l[1]) : 'Cr ' + money(l[2])}`).join('; ')}</p>}
          <table className="tbl je-tbl"><tbody>{p.lines.map((l, i) => <tr key={i}><td className={l[2] ? 'indent' : ''}>{l[0]}</td><td className="num">{l[1] ? money(l[1]) : ''}</td><td className="num">{l[2] ? money(l[2]) : ''}</td></tr>)}</tbody></table>
          <p>{p.why}</p>
        </div>
      )}
    </div>
  );
}
