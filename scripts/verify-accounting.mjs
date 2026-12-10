// Checks the site's calculation engine against the submitted Excel workbook figures.
import { BASE, computeAll, worksheetRows, round2 } from '../src/data/assignment.js';
const expect = {
  'Unadjusted TB total': [BASE.utb.totalDr, 408740], 'Unadjusted TB credits': [BASE.utb.totalCr, 408740],
  'Adjusted TB total': [BASE.atb.totalDr, 436760], 'Adjusted TB credits': [BASE.atb.totalCr, 436760],
  'Post-closing TB debits': [BASE.pctb.totalDr, 320586.67], 'Post-closing TB credits': [BASE.pctb.totalCr, 320586.67],
  'Cash (unadjusted)': [BASE.unadj.cash, 231520], 'Cash (adjusted)': [BASE.adj.cash, 248320],
  'Net sales': [BASE.is.netSales, 110100], 'Cost of sales': [BASE.is.costOfSales, 93880], 'Gross profit': [BASE.is.grossProfit, 16220],
  'Total admin': [BASE.is.totalAdmin, 18773.33], 'Total expenses': [BASE.is.totalExpenses, 19273.33], 'Net profit': [BASE.is.netProfit, -3053.33],
  'Total current assets': [BASE.bs.totalCA, 290586.67], 'Total assets': [BASE.bs.totalAssets, 320286.67],
  'Total current liabilities': [BASE.bs.totalCL, 53340], 'Total liabilities': [BASE.bs.totalLiabilities, 113340], 'Total equity': [BASE.bs.totalEquity, 206946.67],
  'Prepaid insurance': [BASE.adj.prepins, 5666.67], 'Salary accrual': [BASE.d.salaryAccrual, 9720], 'Supplies used': [BASE.d.suppliesUsed, 2100],
  'Capital after closing': [-BASE.post.capital, 206946.67], 'Income summary after closing': [BASE.post.incsum, 0],
};
let fail = 0;
for (const [k, [got, want]] of Object.entries(expect)) {
  const ok = Math.abs(round2(got) - want) < 0.005; if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${k}: ${round2(got)} (workbook ${want})`);
}
// every journal balances
for (const e of [...BASE.gj, ...BASE.aj, ...BASE.ce]) {
  const dr = round2(e.lines.reduce((s, l) => s + (l[1] || 0), 0)), cr = round2(e.lines.reduce((s, l) => s + (l[2] || 0), 0));
  if (dr !== cr) { fail++; console.log('FAIL journal', e.ref, dr, cr); }
}
// nominal accounts are zero after closing
for (const [id, v] of Object.entries(BASE.post)) if (['sales','discall','purch','discrec','rent','sal','util','int','dep','supexp','insexp','incsum'].includes(id) && v !== 0) { fail++; console.log('FAIL not closed', id, v); }
// worksheet columns
const w = worksheetRows(); const s = (k) => round2(w.reduce((t, r) => t + r[k], 0));
console.log('Worksheet IS Dr/Cr', s('isDr'), s('isCr'), 'BS Dr/Cr', s('bsDr'), s('bsCr'));
// scenarios still balance
for (const sc of [{ closingInventory: 10000 }, { includeSalaryAccrual: false }, { includeInsuranceAdj: false }, { includeSalaryAccrual: false, includeInsuranceAdj: false }]) {
  const R = computeAll(sc);
  const ok = Math.abs(R.bs.totalAssets - R.bs.totalLiabilities - R.bs.totalEquity) < 0.005 && R.atb.totalDr === R.atb.totalCr && R.pctb.totalDr === R.pctb.totalCr;
  if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  scenario ${JSON.stringify(sc)} → net profit ${R.is.netProfit}, total assets ${R.bs.totalAssets}`);
}
console.log(fail ? `\n${fail} FAILURES` : '\nAll accounting checks passed.');
process.exit(fail ? 1 : 0);
