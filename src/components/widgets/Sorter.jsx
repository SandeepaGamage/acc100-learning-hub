import { useMemo, useState } from 'react';
import { useProgress } from '../../lib/progress.jsx';
import { shuffle } from '../../data/curriculum.js';
import { BASE, money, ACC } from '../../data/assignment.js';

// Generic drag-and-drop sorter. Works with a mouse (drag) and on phones (tap an item, then tap a box).
export function Sorter({ items, zones, title, topic = 'equation', showAmounts = false, totals }) {
  const { recordAnswer } = useProgress();
  const [order] = useState(() => shuffle(items)); // shuffle once per visit
  const [place, setPlace] = useState({}); // itemId -> zoneId
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);

  const drop = (zoneId, itemId) => { if (!itemId) return; setPlace((p) => ({ ...p, [itemId]: zoneId })); setPicked(null); setChecked(false); };
  const unplaced = order.filter((i) => !place[i.id]);
  const score = items.filter((i) => place[i.id] === i.zone).length;
  const check = () => {
    setChecked(true);
    recordAnswer({ id: `sorter-${title}`, topic }, score === items.length);
  };

  const Chip = ({ it }) => (
    <button type="button" draggable className={`chip ${picked === it.id ? 'picked' : ''} ${checked ? (place[it.id] === it.zone ? 'right' : place[it.id] ? 'wrong' : '') : ''}`}
      onDragStart={(e) => e.dataTransfer.setData('text/plain', it.id)} onClick={() => setPicked(picked === it.id ? null : it.id)}>
      {it.label}{showAmounts && it.amount !== undefined && <span className="chip-amt">{money(it.amount)}</span>}
    </button>
  );

  return (
    <div className="sorter card">
      {title && <h4>{title}</h4>}
      <p className="muted small">Drag each item into the right box – or tap an item, then tap a box.</p>
      <div className="pool" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { const id = e.dataTransfer.getData('text/plain'); setPlace((p) => { const c = { ...p }; delete c[id]; return c; }); }}>
        {unplaced.length ? unplaced.map((it) => <Chip key={it.id} it={it} />) : <span className="muted">All items placed – press “Check”.</span>}
      </div>
      <div className="zones">
        {zones.map((z) => {
          const inZone = order.filter((i) => place[i.id] === z.id);
          const sumZone = inZone.reduce((s, i) => s + (i.amount || 0), 0);
          return (
            <div key={z.id} className={`zone ${picked ? 'armed' : ''}`} onClick={() => picked && drop(z.id, picked)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => drop(z.id, e.dataTransfer.getData('text/plain'))}>
              <div className="zone-title">{z.label}{totals && inZone.length > 0 && <span className="zone-sum">{money(sumZone)}</span>}</div>
              <div className="zone-items">{inZone.map((it) => <Chip key={it.id} it={it} />)}</div>
            </div>
          );
        })}
      </div>
      <div className="row gap">
        <button className="btn primary" onClick={check} disabled={unplaced.length > 0}>Check</button>
        <button className="btn" onClick={() => { setPlace({}); setChecked(false); }}>Reset</button>
        {checked && <span className={`score ${score === items.length ? 'ok' : ''}`}>{score} / {items.length} correct</span>}
      </div>
      {checked && score < items.length && (
        <ul className="why-list">
          {items.filter((i) => place[i.id] !== i.zone).map((i) => <li key={i.id}><b>{i.label}</b> belongs in <b>{zones.find((z) => z.id === i.zone)?.label}</b>. {i.why}</li>)}
        </ul>
      )}
      {checked && score === items.length && <p className="feedback ok">✓ Everything is in the right place.</p>}
    </div>
  );
}

const FAM = { asset: 'a', contraAsset: 'a', liability: 'l', equity: 'e', revenue: 'r', contraRevenue: 'r', purchases: 'x', contraPurchases: 'x', expense: 'x' };
const WHY = {
  a: 'It is something the business owns or controls (or reduces an asset, like accumulated depreciation).',
  l: 'It is something the business owes.',
  e: 'It is the owner’s claim on the business.',
  r: 'It relates to income earned from selling goods (or reduces it, like discount allowed).',
  x: 'It is a cost of earning revenue for the period (purchases and its discount are part of cost of sales).',
};

export function ClassifyWidget() {
  const items = useMemo(() => Object.values(ACC).filter((a) => FAM[a.type]).map((a) => ({ id: a.id, label: a.name, zone: FAM[a.type], why: WHY[FAM[a.type]] })), []);
  const zones = [{ id: 'a', label: 'Assets' }, { id: 'l', label: 'Liabilities' }, { id: 'e', label: 'Equity' }, { id: 'r', label: 'Revenue (income)' }, { id: 'x', label: 'Expenses (incl. cost of sales)' }];
  return <Sorter items={items} zones={zones} title="Classify every R-Logistics account" topic="equation" />;
}

export function BuildIS() {
  const b = BASE.adj;
  const items = [
    { id: 'sales', label: 'Sales Revenue', amount: -b.sales, zone: 'rev', why: 'Sales are the income from trading.' },
    { id: 'discall', label: 'Discount Allowed', amount: b.discall, zone: 'less', why: 'Discount allowed reduces sales to get net sales.' },
    { id: 'purch', label: 'Purchases', amount: b.purch, zone: 'cos', why: 'Periodic system: purchases are part of cost of sales.' },
    { id: 'discrec', label: 'Discount Received', amount: -b.discrec, zone: 'cos', why: 'It reduces purchases, so it sits inside cost of sales.' },
    { id: 'rent', label: 'Rent Expense', amount: b.rent, zone: 'admin', why: 'Running the office – administrative.' },
    { id: 'sal', label: 'Salaries Expense', amount: b.sal, zone: 'admin', why: 'Staff costs – administrative in this assignment.' },
    { id: 'util', label: 'Utilities Expense', amount: b.util, zone: 'admin', why: 'Office running cost.' },
    { id: 'supexp', label: 'Office Supplies Expense', amount: b.supexp, zone: 'admin', why: 'Office running cost.' },
    { id: 'insexp', label: 'Insurance Expense', amount: b.insexp, zone: 'admin', why: 'Office running cost.' },
    { id: 'dep', label: 'Depreciation Expense', amount: b.dep, zone: 'admin', why: 'Using up office equipment.' },
    { id: 'int', label: 'Interest Expense', amount: b.int, zone: 'fin', why: 'Cost of borrowing → finance expense.' },
    { id: 'unearned', label: 'Unearned Revenue', amount: -b.unearned, zone: 'none', why: 'It is a liability – goods not yet delivered – so it goes on the balance sheet.' },
    { id: 'prepins', label: 'Prepaid Insurance', amount: b.prepins, zone: 'none', why: 'Unused insurance is an asset – balance sheet.' },
    { id: 'capital', label: "Owner's Capital", amount: -b.capital, zone: 'none', why: 'Owner contributions are not income.' },
  ];
  const zones = [{ id: 'rev', label: 'Revenue' }, { id: 'less', label: 'Less: deductions from sales' }, { id: 'cos', label: 'Cost of sales' }, { id: 'admin', label: 'Administrative expenses' }, { id: 'fin', label: 'Finance expenses' }, { id: 'none', label: 'NOT on the income statement' }];
  return <Sorter items={items} zones={zones} title="Build the income statement" topic="is" showAmounts totals />;
}

export function BuildBS() {
  const b = BASE.adj;
  const items = [
    { id: 'cash', label: 'Cash at Bank', amount: b.cash, zone: 'ca', why: 'Cash is the most liquid current asset.' },
    { id: 'ar', label: 'Accounts Receivable', amount: b.ar, zone: 'ca', why: 'Vega will pay within 45 days.' },
    { id: 'supplies', label: 'Office Supplies', amount: b.supplies, zone: 'ca', why: 'Will be used within 12 months.' },
    { id: 'prepins', label: 'Prepaid Insurance', amount: b.prepins, zone: 'ca', why: 'Treated as current in the assignment.' },
    { id: 'equip', label: 'Equipment (net of acc. depreciation)', amount: b.equip + b.accdep, zone: 'nca', why: 'Used for several years – non-current.' },
    { id: 'ap', label: 'Accounts Payable', amount: -b.ap, zone: 'cl', why: 'Suppliers must be paid within weeks.' },
    { id: 'salpay', label: 'Salaries Payable', amount: -b.salpay, zone: 'cl', why: 'Owed to staff next pay day.' },
    { id: 'unearned', label: 'Unearned Revenue', amount: -b.unearned, zone: 'cl', why: 'Goods are due next month.' },
    { id: 'utilint', label: 'Utilities & Interest Payable', amount: -(b.utilpay + b.intpay), zone: 'cl', why: 'Bills due soon.' },
    { id: 'loan', label: 'Loan Payable – City Bank', amount: -b.loan, zone: 'ncl', why: '4-year term, no repayment schedule – non-current.' },
    { id: 'capital', label: "Owner's Capital (after the loss)", amount: BASE.bs.totalEquity, zone: 'eq', why: 'The owner’s claim.' },
    { id: 'sales', label: 'Sales Revenue', amount: -b.sales, zone: 'none', why: 'Revenue goes on the income statement.' },
  ];
  const zones = [{ id: 'ca', label: 'Current assets' }, { id: 'nca', label: 'Non-current assets' }, { id: 'cl', label: 'Current liabilities' }, { id: 'ncl', label: 'Non-current liabilities' }, { id: 'eq', label: 'Equity' }, { id: 'none', label: 'NOT on the balance sheet' }];
  return <Sorter items={items} zones={zones} title="Build the balance sheet" topic="bs" showAmounts totals />;
}
