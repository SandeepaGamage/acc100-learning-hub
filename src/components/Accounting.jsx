import { useState } from 'react';
import { ACC, ACCOUNTS, BASE, money, normalSide, TRANSACTIONS, UNRECORDED, worksheetRows, round2, TYPE_INFO } from '../data/assignment.js';
import { ENTRY_WHY } from '../data/walkthrough.js';

const n = (v) => (v ? money(v) : '');

// Step-by-step calculation: reveals one line at a time ("calculation animation").
export function CalcStepper({ title, steps }) {
  const [shown, setShown] = useState(1);
  const all = shown >= steps.length;
  return (
    <div className="calc card">
      {title && <h4>{title}</h4>}
      <ol className="calc-steps">
        {steps.slice(0, shown).map((s, i) => (
          <li key={i} className={i === shown - 1 ? 'fresh' : ''}>
            <span className="calc-label">{s.label}</span>
            {s.formula && <span className="calc-formula">{s.formula}</span>}
            {s.value && <span className="calc-value">{s.value}</span>}
          </li>
        ))}
      </ol>
      <div className="row gap">
        {!all && <button className="btn primary sm" onClick={() => setShown(shown + 1)}>Next step ({shown}/{steps.length})</button>}
        {!all && <button className="btn sm" onClick={() => setShown(steps.length)}>Show all</button>}
        {all && steps.length > 1 && <button className="btn sm" onClick={() => setShown(1)}>Replay</button>}
      </div>
    </div>
  );
}

export const ALL_ENTRIES = [...BASE.gj, ...BASE.aj, ...BASE.ce];
export const ENTRY_BY_REF = Object.fromEntries(ALL_ENTRIES.map((e) => [e.ref, e]));
const SRC = Object.fromEntries([...TRANSACTIONS, ...UNRECORDED].map((t) => [t.id, t]));

export function JournalEntry({ e, showWhy = false, showSource = false }) {
  const [open, setOpen] = useState(false);
  const src = SRC[e.tx || e.src];
  const dr = round2(e.lines.reduce((s, l) => s + (l[1] || 0), 0));
  return (
    <div className="je card">
      <div className="je-head"><span className="pill">{e.ref}</span><span className="muted">{e.date}</span>{e.kind && <span className="pill ghost">{e.kind}</span>}</div>
      {showSource && src && <p className="je-source">“{src.text}”</p>}
      {e.lines.length === 0 ? <p className="je-none">No journal entry required.</p> : (
        <table className="tbl je-tbl">
          <thead><tr><th>Account</th><th className="num">Debit</th><th className="num">Credit</th></tr></thead>
          <tbody>
            {e.lines.map((l, i) => (
              <tr key={i}><td className={l[2] ? 'indent' : ''}>{l[3] || ACC[l[0]].name}</td><td className="num">{n(l[1])}</td><td className="num">{n(l[2])}</td></tr>
            ))}
            <tr className="total"><td>Totals</td><td className="num">{money(dr)}</td><td className="num">{money(dr)}</td></tr>
          </tbody>
        </table>
      )}
      <p className="je-narr">({e.narration})</p>
      {showWhy && ENTRY_WHY[e.ref] && (
        <>
          <button className="btn sm" onClick={() => setOpen(!open)}>{open ? 'Hide explanation' : 'Why these debits and credits?'}</button>
          {open && <p className="je-why">{ENTRY_WHY[e.ref]}</p>}
        </>
      )}
    </div>
  );
}

export function EntriesByRef({ refs, showWhy = true }) {
  return <div className="je-grid">{refs.map((r) => ENTRY_BY_REF[r] && <JournalEntry key={r} e={ENTRY_BY_REF[r]} showWhy={showWhy} showSource />)}</div>;
}

export function TBView({ which = 'utb', R = BASE }) {
  const tb = R[which];
  const title = { utb: 'Unadjusted trial balance', atb: 'Adjusted trial balance', pctb: 'Post-closing trial balance' }[which];
  return (
    <div className="card">
      <h4>R-Logistics – {title} as at 31 October 2025</h4>
      <div className="scroll-x">
        <table className="tbl">
          <thead><tr><th>Account</th><th>Type</th><th className="num">Debit $</th><th className="num">Credit $</th></tr></thead>
          <tbody>
            {tb.rows.map((r) => <tr key={r.id}><td>{r.name}</td><td className="muted">{TYPE_INFO[ACC[r.id].type].label}</td><td className="num">{n(r.debit)}</td><td className="num">{n(r.credit)}</td></tr>)}
            <tr className="total"><td colSpan={2}>TOTAL</td><td className="num">{money(tb.totalDr)}</td><td className="num">{money(tb.totalCr)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className={`check ${tb.totalDr === tb.totalCr ? 'ok' : 'bad'}`}>{tb.totalDr === tb.totalCr ? '✓ Debits equal credits' : '✗ Out of balance'}</p>
    </div>
  );
}

export function WorksheetView() {
  const rows = worksheetRows();
  const ci = BASE.a.closingInventory;
  const sum = (k) => round2(rows.reduce((s, r) => s + r[k], 0));
  const tot = { utbDr: sum('utbDr'), utbCr: sum('utbCr'), adjDr: sum('adjDr'), adjCr: sum('adjCr'), atbDr: sum('atbDr'), atbCr: sum('atbCr'), isDr: sum('isDr'), isCr: round2(sum('isCr') + ci), bsDr: round2(sum('bsDr') + ci), bsCr: sum('bsCr') };
  const np = round2(tot.isCr - tot.isDr); // negative = loss
  const cols = ['utbDr', 'utbCr', 'adjDr', 'adjCr', 'atbDr', 'atbCr', 'isDr', 'isCr', 'bsDr', 'bsCr'];
  return (
    <div className="card">
      <h4>10-column worksheet – October 2025</h4>
      <div className="scroll-x">
        <table className="tbl ws">
          <thead>
            <tr><th rowSpan={2}>Account</th><th colSpan={2}>Unadjusted TB</th><th colSpan={2}>Adjustments</th><th colSpan={2}>Adjusted TB</th><th colSpan={2}>Income statement</th><th colSpan={2}>Balance sheet</th></tr>
            <tr>{cols.map((c) => <th key={c} className="num">{c.endsWith('Dr') ? 'Dr' : 'Cr'}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}><td>{r.name}{r.refs.length > 0 && <span className="refs"> {r.refs.join(', ')}</span>}</td>{cols.map((c) => <td key={c} className="num">{n(r[c])}</td>)}</tr>
            ))}
            <tr><td>Closing inventory (stocktake)</td>{cols.map((c) => <td key={c} className="num">{c === 'isCr' || c === 'bsDr' ? money(ci) : ''}</td>)}</tr>
            <tr className="total"><td>Totals</td>{cols.map((c) => <td key={c} className="num">{money(tot[c])}</td>)}</tr>
            <tr><td><b>{np >= 0 ? 'Net profit' : 'Net loss'}</b></td>{cols.map((c) => <td key={c} className="num">{np < 0 && (c === 'isCr' || c === 'bsDr') ? money(-np) : np >= 0 && (c === 'isDr' || c === 'bsCr') ? money(np) : ''}</td>)}</tr>
            <tr className="total"><td>Balanced totals</td>{cols.map((c) => <td key={c} className="num">{['isDr', 'isCr', 'bsDr', 'bsCr'].includes(c) ? money(Math.max(tot[c.startsWith('is') ? 'isDr' : 'bsDr'], tot[c.startsWith('is') ? 'isCr' : 'bsCr'])) : ''}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <p className="muted small">Reference codes (AJ1–AJ6) show which adjusting entry changed each row. Scroll sideways on a phone.</p>
    </div>
  );
}

function Line({ label, a, b, c, bold, indent, note }) {
  return (
    <tr className={bold ? 'bold' : ''}>
      <td className={indent ? `indent${indent}` : ''}>{label}{note && <span className="src-note" title={note}> ⓘ</span>}</td>
      <td className="num">{a !== undefined ? money(a) : ''}</td><td className="num">{b !== undefined ? money(b) : ''}</td><td className="num">{c !== undefined ? money(c) : ''}</td>
    </tr>
  );
}

export function StatementIS({ R = BASE }) {
  const s = R.is;
  return (
    <div className="card statement">
      <h4>R-Logistics – Income Statement for the period ended 31 October 2025</h4>
      <table className="tbl"><tbody>
        <Line label="INCOME" bold />
        <Line label="Sales revenue" b={s.sales} indent={1} note="GJ7 + GJ8 + GJ10" />
        <Line label="Less: Discount allowed" b={-s.discAllowed} indent={1} note="GJ8 $600 + GJ14 $1,300" />
        <Line label="NET SALES" c={s.netSales} bold />
        <Line label="COST OF SALES" bold />
        <Line label="Opening inventory" b={s.openingInventory} indent={1} note="New business" />
        <Line label="Add: Purchases" a={s.purchases} indent={1} note="GJ5 + GJ6 + GJ11" />
        <Line label="Less: Discount received" a={-s.discReceived} indent={1} note="GJ6" />
        <Line label="Net purchases" b={s.netPurchases} indent={1} />
        <Line label="Goods available for sale" b={s.goodsAvailable} indent={1} />
        <Line label="Less: Closing inventory" b={-s.closingInventory} indent={1} note="Assumed $0 – no stocktake given" />
        <Line label="COST OF SALES" c={s.costOfSales} bold />
        <Line label="GROSS PROFIT" c={s.grossProfit} bold />
        <Line label="EXPENSES" bold />
        <Line label="Administrative expenses" indent={1} />
        {s.admin.map((x) => <Line key={x.id} label={x.name} a={x.amount} indent={2} />)}
        <Line label="Total administrative expenses" b={s.totalAdmin} indent={1} />
        <Line label="Finance expenses – Interest" b={s.totalFinance} indent={1} note="GJ16" />
        <Line label="TOTAL EXPENSES" c={s.totalExpenses} bold />
        <Line label={s.netProfit >= 0 ? 'NET PROFIT' : 'NET LOSS'} c={s.netProfit} bold />
      </tbody></table>
    </div>
  );
}

export function StatementOE({ R = BASE }) {
  return (
    <div className="card statement">
      <h4>Statement of Owner’s Equity for the period ended 31 October 2025</h4>
      <table className="tbl"><tbody>
        <Line label="Owner’s capital, 1 October 2025" c={0} />
        <Line label="Add: Capital contributed (cash $180,000 + equipment $30,000)" c={R.bs.capitalContributed} />
        <Line label={R.is.netProfit >= 0 ? 'Add: Net profit' : 'Less: Net loss'} c={R.is.netProfit} />
        <Line label="Less: Drawings" c={0} />
        <Line label="OWNER’S CAPITAL, 31 OCTOBER 2025" c={R.bs.totalEquity} bold />
      </tbody></table>
    </div>
  );
}

export function StatementBS({ R = BASE }) {
  const b = R.bs;
  return (
    <div className="card statement">
      <h4>R-Logistics – Balance Sheet as at 31 October 2025</h4>
      <table className="tbl"><tbody>
        <Line label="CURRENT ASSETS" bold />
        {b.ca.map((x) => <Line key={x.id} label={x.name} b={x.amount} indent={1} />)}
        <Line label="TOTAL CURRENT ASSETS" c={b.totalCA} bold />
        <Line label="NON-CURRENT ASSETS" bold />
        <Line label="Equipment" a={b.equipment} indent={1} note="GJ1" />
        <Line label="Less: Accumulated depreciation" a={-b.accDep} indent={1} note="AJ3" />
        <Line label="TOTAL NON-CURRENT ASSETS" c={b.totalNCA} bold />
        <Line label="TOTAL ASSETS" c={b.totalAssets} bold />
        <Line label="CURRENT LIABILITIES" bold />
        {b.cl.map((x) => <Line key={x.id} label={x.name} b={x.amount} indent={1} />)}
        <Line label="TOTAL CURRENT LIABILITIES" c={b.totalCL} bold />
        <Line label="NON-CURRENT LIABILITIES" bold />
        <Line label="Loan Payable – City Bank Ltd" b={b.loan} indent={1} note="4-year term" />
        <Line label="TOTAL LIABILITIES" c={b.totalLiabilities} bold />
        <Line label="NET ASSETS" c={b.netAssets} bold />
        <Line label="EQUITY" bold />
        <Line label="Owner’s capital – contributed" b={b.capitalContributed} indent={1} />
        <Line label={b.netProfit >= 0 ? 'Add: Net profit' : 'Less: Net loss'} b={b.netProfit} indent={1} />
        <Line label="TOTAL EQUITY" c={b.totalEquity} bold />
      </tbody></table>
      <p className={`check ${Math.abs(b.netAssets - b.totalEquity) < 0.005 ? 'ok' : 'bad'}`}>✓ Net assets {money(b.netAssets)} = Total equity {money(b.totalEquity)}</p>
    </div>
  );
}

export function LedgerViewer({ initial = 'cash' }) {
  const [id, setId] = useState(initial);
  const [stage, setStage] = useState('all');
  const posts = BASE.gl[id].filter((p) => stage === 'all' || p.stage === stage);
  const side = normalSide(id);
  const bal = (v) => (v === 0 ? '–' : `${money(Math.abs(v))} ${v > 0 ? 'Dr' : 'Cr'}`);
  return (
    <div className="card">
      <div className="row gap wrap">
        <label>Account <select value={id} onChange={(e) => setId(e.target.value)}>{ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
        <label>Show <select value={stage} onChange={(e) => setStage(e.target.value)}><option value="all">All postings</option><option value="GJ">General journal</option><option value="AJ">Adjusting</option><option value="CE">Closing</option></select></label>
      </div>
      <p className="muted small">Normal balance: <b>{side}</b> ({TYPE_INFO[ACC[id].type].label}). Particulars show the OTHER account in each entry.</p>
      <div className="scroll-x">
        <table className="tbl">
          <thead><tr><th>Date</th><th>Ref</th><th>Particulars</th><th className="num">Debit</th><th className="num">Credit</th><th className="num">Balance</th></tr></thead>
          <tbody>
            {posts.length === 0 && <tr><td colSpan={6} className="muted">No postings for this filter.</td></tr>}
            {posts.map((p, i) => <tr key={i}><td>{p.date}</td><td><span className={`pill stage-${p.stage}`}>{p.ref}</span></td><td>{p.contra}</td><td className="num">{n(p.debit)}</td><td className="num">{n(p.credit)}</td><td className="num">{bal(p.balance)}</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
