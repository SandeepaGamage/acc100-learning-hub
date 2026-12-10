import { BASE, money } from '../data/assignment.js';

const Box = ({ title, sub, tone = 'a', children }) => (
  <div className={`dg-box tone-${tone}`}><strong>{title}</strong>{sub && <span>{sub}</span>}{children}</div>
);
const Arrow = ({ label, down }) => <div className={`dg-arrow ${down ? 'down' : ''}`}><span>{label}</span></div>;

export function Diagram({ name }) {
  switch (name) {
    case 'equation':
      return (
        <figure className="diagram">
          <div className="dg-row">
            <Box title="ASSETS" sub="What the business has" tone="a">{money(BASE.bs.totalAssets)}</Box>
            <div className="dg-sign">=</div>
            <Box title="LIABILITIES" sub="Funded by borrowing" tone="l">{money(BASE.bs.totalLiabilities)}</Box>
            <div className="dg-sign">+</div>
            <Box title="EQUITY" sub="Funded by the owner" tone="e">{money(BASE.bs.totalEquity)}</Box>
          </div>
          <figcaption>R-Logistics at 31 October 2025 – the two sides always agree.</figcaption>
        </figure>
      );
    case 'drcr':
      return (
        <figure className="diagram">
          <div className="t-account">
            <div className="t-title">Any account</div>
            <div className="t-body">
              <div className="t-side"><b>DEBIT (left)</b><span>Increases: Assets, Expenses, Drawings</span><span>Decreases: Liabilities, Equity, Revenue</span></div>
              <div className="t-side"><b>CREDIT (right)</b><span>Increases: Liabilities, Equity, Revenue</span><span>Decreases: Assets, Expenses, Drawings</span></div>
            </div>
          </div>
          <figcaption>A T-account. Memory aid: <b>DEALER</b> – Drawings, Expenses, Assets on the debit side; Liabilities, Equity, Revenue on the credit side.</figcaption>
        </figure>
      );
    case 'statements':
      return (
        <figure className="diagram">
          <div className="dg-flow">
            <Box title="Income statement" sub="Revenue − expenses" tone="r">Net loss {money(BASE.is.netProfit)}</Box>
            <Arrow label="profit or loss flows into" />
            <Box title="Statement of owner’s equity" sub="Opening + contributions ± result − drawings" tone="e">{money(BASE.bs.totalEquity)}</Box>
            <Arrow label="closing capital appears in" />
            <Box title="Balance sheet" sub="Assets = Liabilities + Equity" tone="a">{money(BASE.bs.totalAssets)}</Box>
          </div>
          <figcaption>Prepare them in this order – each statement feeds the next.</figcaption>
        </figure>
      );
    case 'cycle': {
      const steps = ['Analyse transactions', 'Journalise (GJ1–GJ17)', 'Post to ledger', 'Unadjusted trial balance', 'Adjusting entries (AJ1–AJ6)', 'Worksheet & adjusted TB', 'Financial statements', 'Closing entries (CE1–CE3)', 'Post-closing trial balance'];
      return (
        <figure className="diagram">
          <ol className="cycle">{steps.map((s, i) => <li key={i}><span className="cycle-n">{i + 1}</span>{s}</li>)}</ol>
          <figcaption>The accounting cycle – then it starts again next month.</figcaption>
        </figure>
      );
    }
    case 'posting':
      return (
        <figure className="diagram">
          <div className="dg-flow">
            <Box title="General journal (GJ9)" sub="Oct 18: Dr Rent Expense 3,000 / Cr Cash 3,000" tone="r" />
            <Arrow label="posting: same side, same amount" />
            <div className="dg-row">
              <Box title="Rent Expense ledger" sub="Debit 3,000 · Particulars: Cash" tone="x" />
              <Box title="Cash ledger" sub="Credit 3,000 · Particulars: Rent Expense" tone="a" />
            </div>
          </div>
          <figcaption>Every journal line is copied to its own account.</figcaption>
        </figure>
      );
    case 'adjustTypes':
      return (
        <figure className="diagram">
          <div className="grid2">
            <Box title="Prepaid expense (deferral)" sub="Cash paid BEFORE use" tone="a">Insurance AJ5 · Supplies AJ2<br />Dr Expense / Cr Asset</Box>
            <Box title="Unearned revenue (deferral)" sub="Cash received BEFORE earning" tone="l">Solaris AJ4<br />Liability until delivered</Box>
            <Box title="Accrued expense (accrual)" sub="Used BEFORE paying" tone="x">Salaries AJ6 (also interest, utilities)<br />Dr Expense / Cr Payable</Box>
            <Box title="Accrued revenue (accrual)" sub="Earned BEFORE billing" tone="r">None in this assignment<br />Dr Receivable / Cr Revenue</Box>
          </div>
          <figcaption>Plus depreciation (AJ3): Dr Depreciation Expense / Cr Accumulated Depreciation.</figcaption>
        </figure>
      );
    case 'worksheet':
      return (
        <figure className="diagram">
          <div className="dg-row wrap">
            <Box title="Unadjusted TB" tone="a">$408,740</Box><div className="dg-sign">±</div>
            <Box title="Adjustments" tone="x">AJ1–AJ6</Box><div className="dg-sign">=</div>
            <Box title="Adjusted TB" tone="e">$436,760</Box><div className="dg-sign">→</div>
            <Box title="Income statement cols" tone="r">Revenue, purchases, expenses</Box>
            <Box title="Balance sheet cols" tone="l">Assets, liabilities, capital</Box>
          </div>
          <figcaption>Each row moves left to right across the five pairs of columns.</figcaption>
        </figure>
      );
    case 'isStructure':
      return (
        <figure className="diagram">
          <div className="stack">
            <div className="stack-row tone-r">Net sales <b>{money(BASE.is.netSales)}</b></div>
            <div className="stack-row minus">− Cost of sales <b>{money(BASE.is.costOfSales)}</b></div>
            <div className="stack-row tone-e">= Gross profit <b>{money(BASE.is.grossProfit)}</b></div>
            <div className="stack-row minus">− Administrative expenses <b>{money(BASE.is.totalAdmin)}</b></div>
            <div className="stack-row minus">− Finance expenses <b>{money(BASE.is.totalFinance)}</b></div>
            <div className="stack-row tone-x">= Net loss <b>{money(BASE.is.netProfit)}</b></div>
          </div>
          <figcaption>The functional (retailer) format: trading result first, then expenses by function.</figcaption>
        </figure>
      );
    case 'closing':
      return (
        <figure className="diagram">
          <div className="dg-flow">
            <div className="dg-row">
              <Box title="CE1: Sales, Discount Received, closing inventory" tone="r">→ credit $113,120</Box>
              <Box title="CE2: Purchases, Discount Allowed, expenses" tone="x">→ debit $116,173.33</Box>
            </div>
            <Arrow label="both go into" down />
            <Box title="Income Summary" sub="Debit balance $3,053.33 = loss" tone="e" />
            <Arrow label="CE3 closes it to" down />
            <Box title="Owner’s Capital" sub="$210,000 − $3,053.33 = $206,946.67" tone="a" />
          </div>
        </figure>
      );
    default:
      return null;
  }
}
