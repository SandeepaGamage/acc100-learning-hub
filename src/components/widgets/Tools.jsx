import { useMemo, useState } from 'react';
import { useProgress } from '../../lib/progress.jsx';
import { BASE, computeAll, DEFAULT_ASSUMPTIONS, JUDGEMENTS, money, round2 } from '../../data/assignment.js';
import { VIVA } from '../../data/practice.js';

// ------------------------------------------------------------------ Discount calculator
export function DiscountCalc() {
  const [amt, setAmt] = useState(65000);
  const [rate, setRate] = useState(2);
  const [days, setDays] = useState(30);
  const [net, setNet] = useState(60);
  const [inv, setInv] = useState(3);
  const [pay, setPay] = useState(22);
  const [who, setWho] = useState('sale');
  const taken = pay - inv;
  const ok = taken >= 0 && taken <= days;
  const disc = ok ? round2(amt * rate / 100) : 0;
  const cash = round2(amt - disc);
  const late = taken > net;
  return (
    <div className="card sim">
      <div className="row gap wrap">
        <label>Invoice $ <input className="num-input" type="number" value={amt} onChange={(e) => setAmt(+e.target.value)} /></label>
        <label>Terms <input className="num-input xs" type="number" value={rate} onChange={(e) => setRate(+e.target.value)} />/<input className="num-input xs" type="number" value={days} onChange={(e) => setDays(+e.target.value)} />, n/<input className="num-input xs" type="number" value={net} onChange={(e) => setNet(+e.target.value)} /></label>
        <label>Invoice day (Oct) <input className="num-input xs" type="number" value={inv} onChange={(e) => setInv(+e.target.value)} /></label>
        <label>Payment day (Oct) <input className="num-input xs" type="number" value={pay} onChange={(e) => setPay(+e.target.value)} /></label>
        <label>Who is paying? <select value={who} onChange={(e) => setWho(e.target.value)}><option value="sale">A customer pays us (discount allowed)</option><option value="purchase">We pay a supplier (discount received)</option></select></label>
      </div>
      <ol className="calc-steps">
        <li><span className="calc-label">Days taken</span><span className="calc-formula">{pay} − {inv}</span><span className="calc-value">{taken} days</span></li>
        <li><span className="calc-label">Within {days}-day discount period?</span><span className="calc-formula">{taken} {ok ? '≤' : '>'} {days}</span><span className="calc-value">{ok ? 'Yes' : 'No'}</span></li>
        <li><span className="calc-label">Discount</span><span className="calc-formula">{ok ? `${money(amt)} × ${rate}%` : 'not available'}</span><span className="calc-value">{money(disc)}</span></li>
        <li><span className="calc-label">Cash paid</span><span className="calc-formula">{money(amt)} − {money(disc)}</span><span className="calc-value">{money(cash)}</span></li>
      </ol>
      {late && <p className="feedback bad">Paid after the {net}-day credit period – the account was overdue.</p>}
      <table className="tbl je-tbl"><tbody>
        {who === 'sale' ? (<>
          <tr><td>Cash</td><td className="num">{money(cash)}</td><td /></tr>
          {disc > 0 && <tr><td>Discount Allowed</td><td className="num">{money(disc)}</td><td /></tr>}
          <tr><td className="indent">Accounts Receivable</td><td /><td className="num">{money(amt)}</td></tr>
        </>) : (<>
          <tr><td>Accounts Payable</td><td className="num">{money(amt)}</td><td /></tr>
          <tr><td className="indent">Cash</td><td /><td className="num">{money(cash)}</td></tr>
          {disc > 0 && <tr><td className="indent">Discount Received</td><td /><td className="num">{money(disc)}</td></tr>}
        </>)}
      </tbody></table>
      <p className="muted small">Try the Apex payment: invoice $45,000, terms 2/20, n/45, day 2 → paid day 24.</p>
    </div>
  );
}

// ------------------------------------------------------------------ Adjustment practice with fresh numbers
const rnd = (a, b, step = 1) => Math.round((Math.random() * (b - a) + a) / step) * step;
function makeProblem() {
  const type = ['supplies', 'prepaid', 'salary', 'interest'][Math.floor(Math.random() * 4)];
  if (type === 'supplies') { const open = rnd(0, 800, 50), buy = rnd(1000, 4000, 100), hand = rnd(200, 900, 50); return { type, q: `A shop started the month with $${open.toLocaleString()} of supplies, bought $${buy.toLocaleString()} more, and counted $${hand.toLocaleString()} on hand at month end. What is supplies expense?`, answer: open + buy - hand, steps: [`Available = ${open.toLocaleString()} + ${buy.toLocaleString()} = ${(open + buy).toLocaleString()}`, `Used = ${(open + buy).toLocaleString()} − ${hand.toLocaleString()} = ${(open + buy - hand).toLocaleString()}`, 'Entry: Dr Supplies Expense / Cr Office Supplies'] }; }
  if (type === 'prepaid') { const months = [6, 12, 18, 24][Math.floor(Math.random() * 4)], per = rnd(100, 600, 50), used = rnd(1, 3); return { type, q: `A business paid $${(months * per).toLocaleString()} for ${months} months of insurance. ${used} month(s) have passed. How much insurance expense should be recorded in total so far?`, answer: per * used, steps: [`Per month = ${(months * per).toLocaleString()} ÷ ${months} = ${per}`, `Used = ${per} × ${used} = ${(per * used).toLocaleString()}`, 'Entry: Dr Insurance Expense / Cr Prepaid Insurance'] }; }
  if (type === 'salary') { const staff = rnd(2, 5), wk = rnd(600, 1200, 50), days = rnd(18, 23), paidWeeks = rnd(1, 2); const daily = staff * wk / 5; const earned = daily * days, paid = staff * wk * paidWeeks; return { type, q: `${staff} staff each earn $${wk} per 5-day week. They worked ${days} days this month and ${paidWeeks} week(s) of pay ($${paid.toLocaleString()}) has been paid. How much salary must be accrued?`, answer: round2(earned - paid), steps: [`Daily payroll = ${staff} × ${wk} ÷ 5 = ${daily}`, `Earned = ${days} × ${daily} = ${earned.toLocaleString()}`, `Accrued = ${earned.toLocaleString()} − ${paid.toLocaleString()} = ${(earned - paid).toLocaleString()}`, 'Entry: Dr Salaries Expense / Cr Salaries Payable'] }; }
  const loan = rnd(20000, 120000, 1000), rate = rnd(4, 12), months = rnd(1, 3);
  return { type, q: `A $${loan.toLocaleString()} loan at ${rate}% per year was taken out ${months} month(s) ago. No interest has been paid. How much interest should be accrued?`, answer: round2(loan * rate / 100 * months / 12), steps: [`Interest = ${loan.toLocaleString()} × ${rate}% × ${months}/12`, `= ${round2(loan * rate / 100 * months / 12).toLocaleString()}`, 'Entry: Dr Interest Expense / Cr Interest Payable'] };
}
export function AdjustPractice() {
  const { recordAnswer } = useProgress();
  const [p, setP] = useState(makeProblem);
  const [v, setV] = useState('');
  const [res, setRes] = useState(null);
  const check = () => { const ok = Math.abs((parseFloat(v.replace(/[,$]/g, '')) || 0) - p.answer) < 0.5; setRes(ok); recordAnswer({ id: `adj-gen-${p.type}`, topic: 'adjust' }, ok); };
  return (
    <div className="card sim">
      <span className="pill">{p.type} adjustment</span>
      <p className="tx-text">{p.q}</p>
      <div className="row gap"><input className="num-input" inputMode="decimal" placeholder="$" value={v} onChange={(e) => setV(e.target.value)} disabled={res !== null} />
        {res === null ? <button className="btn primary" onClick={check} disabled={!v}>Check</button> : <button className="btn primary" onClick={() => { setP(makeProblem()); setV(''); setRes(null); }}>New problem →</button>}
        {res === false && <button className="btn" onClick={() => setRes(null)}>Try again</button>}
      </div>
      {res !== null && <div className={`feedback ${res ? 'ok' : 'bad'}`}><strong>{res ? '✓ Correct' : `✗ The answer is ${money(p.answer)}`}</strong><ol>{p.steps.map((s, i) => <li key={i}>{s}</li>)}</ol></div>}
    </div>
  );
}

// ------------------------------------------------------------------ Scenario explorer
export function ScenarioExplorer() {
  const [a, setA] = useState(DEFAULT_ASSUMPTIONS);
  const R = useMemo(() => computeAll(a), [a]);
  const B = BASE;
  const diff = (x, y) => { const d = round2(x - y); return d === 0 ? <span className="muted">no change</span> : <span className={d > 0 ? 'up' : 'down'}>{d > 0 ? '+' : '−'}{money(Math.abs(d))}</span>; };
  const rows = [
    ['Net sales', R.is.netSales, B.is.netSales], ['Cost of sales', R.is.costOfSales, B.is.costOfSales], ['Gross profit', R.is.grossProfit, B.is.grossProfit],
    ['Total expenses', R.is.totalExpenses, B.is.totalExpenses], ['Net profit / (loss)', R.is.netProfit, B.is.netProfit],
    ['Total assets', R.bs.totalAssets, B.bs.totalAssets], ['Total liabilities', R.bs.totalLiabilities, B.bs.totalLiabilities], ['Total equity', R.bs.totalEquity, B.bs.totalEquity],
    ['Adjusted TB total', R.atb.totalDr, B.atb.totalDr],
  ];
  const set = (k, v) => setA((s) => ({ ...s, [k]: v }));
  return (
    <div className="card sim">
      <div className="grid2 controls">
        <label>Closing inventory (stocktake) $ <input className="num-input" type="number" min="0" max="93880" step="1000" value={a.closingInventory} onChange={(e) => set('closingInventory', Math.max(0, +e.target.value))} /><input type="range" min="0" max="60000" step="1000" value={a.closingInventory} onChange={(e) => set('closingInventory', +e.target.value)} /></label>
        <label>Supplies on hand at 31 Oct $ <input className="num-input" type="number" min="0" max="3700" value={a.suppliesOnHand} onChange={(e) => set('suppliesOnHand', Math.min(3700, Math.max(0, +e.target.value)))} /></label>
        <label>Working days for salary accrual <input className="num-input xs" type="number" min="5" max="23" value={a.workingDays} onChange={(e) => set('workingDays', Math.min(23, Math.max(5, +e.target.value)))} /></label>
        <label className="check-label"><input type="checkbox" checked={a.includeSalaryAccrual} onChange={(e) => set('includeSalaryAccrual', e.target.checked)} /> Include salary accrual (AJ6)</label>
        <label className="check-label"><input type="checkbox" checked={a.includeInsuranceAdj} onChange={(e) => set('includeInsuranceAdj', e.target.checked)} /> Include insurance adjustment (AJ5)</label>
        <button className="btn" onClick={() => setA(DEFAULT_ASSUMPTIONS)}>Back to my assignment’s figures</button>
      </div>
      <div className="scroll-x"><table className="tbl">
        <thead><tr><th>Figure</th><th className="num">This scenario</th><th className="num">Your assignment</th><th className="num">Change</th></tr></thead>
        <tbody>{rows.map(([l, x, y]) => <tr key={l}><td>{l}</td><td className="num">{money(x)}</td><td className="num">{money(y)}</td><td className="num">{diff(x, y)}</td></tr>)}</tbody>
      </table></div>
      <p className={`check ${Math.abs(R.bs.totalAssets - R.bs.totalLiabilities - R.bs.totalEquity) < 0.005 ? 'ok' : 'bad'}`}>✓ Balance sheet still balances: {money(R.bs.totalAssets)} = {money(R.bs.totalLiabilities)} + {money(R.bs.totalEquity)}</p>
      <p className="muted small">Notice: every change moves profit AND the balance sheet by the same amount, because profit belongs to the owner’s equity. Closing inventory adds an asset; removing an accrual removes a liability.</p>
    </div>
  );
}

// ------------------------------------------------------------------ Judgement calls
export function Judgements() {
  return (
    <div className="judgements">
      {JUDGEMENTS.map((j) => {
        const alt = j.alt ? computeAll(j.alt) : null;
        return (
          <div key={j.id} className="card">
            <h4>{j.title}</h4>
            <p><b>Why:</b> {j.why}</p>
            <p><b>Risk if the marker disagrees:</b> {j.risk}</p>
            {alt && <p className="alt"><b>{j.altLabel}:</b> net result {money(alt.is.netProfit)} instead of {money(BASE.is.netProfit)}; total assets {money(alt.bs.totalAssets)}.</p>}
          </div>
        );
      })}
    </div>
  );
}

// ------------------------------------------------------------------ Viva / exam flip cards
export function VivaCards({ set = 'viva' }) {
  const cards = VIVA.filter((c) => c.set === set);
  const [open, setOpen] = useState({});
  return (
    <div className="viva">
      <p className="muted small">Say your answer out loud first, then tap the card to compare with the model answer.</p>
      {cards.map((c, i) => (
        <button key={i} type="button" className={`viva-card ${open[i] ? 'open' : ''}`} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}>
          <span className="viva-q">Q: {c.q}</span>
          {open[i] ? <span className="viva-a">{c.a}</span> : <span className="muted small">Tap to reveal a model answer</span>}
        </button>
      ))}
    </div>
  );
}
