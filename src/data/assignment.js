// =====================================================================
// R-Logistics Pty Ltd – October 2025
// Single source of truth for every figure in the assignment.
// Journals are stored as data; ledgers, trial balances and statements
// are CALCULATED from them, so the site can never show numbers that
// disagree with each other. scripts/verify-accounting.mjs checks the
// results against the submitted Excel workbook.
// =====================================================================

export const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export const money = (n, { dp = 2, sign = false } = {}) => {
  if (n === null || n === undefined || Number.isNaN(n)) return '–';
  const v = round2(n);
  const s = Math.abs(v).toLocaleString('en-AU', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  if (v < 0) return `($${s})`;
  return (sign && v > 0 ? '+' : '') + `$${s}`;
};

// ---------------------------------------------------------------- accounts
// type: asset | contraAsset | liability | equity | revenue | contraRevenue
//       | purchases | contraPurchases | expense | temporary
export const ACCOUNTS = [
  { id: 'cash', name: 'Cash at Bank', type: 'asset', statement: 'BS', current: true, code: 110 },
  { id: 'ar', name: 'Accounts Receivable', type: 'asset', statement: 'BS', current: true, code: 120 },
  { id: 'supplies', name: 'Office Supplies', type: 'asset', statement: 'BS', current: true, code: 130 },
  { id: 'prepins', name: 'Prepaid Insurance', type: 'asset', statement: 'BS', current: true, code: 140 },
  { id: 'inv', name: 'Inventory', type: 'asset', statement: 'BS', current: true, code: 150 },
  { id: 'equip', name: 'Equipment', type: 'asset', statement: 'BS', current: false, code: 160 },
  { id: 'accdep', name: 'Accumulated Depreciation – Equipment', type: 'contraAsset', statement: 'BS', current: false, code: 170 },
  { id: 'ap', name: 'Accounts Payable', type: 'liability', statement: 'BS', current: true, code: 210 },
  { id: 'utilpay', name: 'Utilities Payable', type: 'liability', statement: 'BS', current: true, code: 220 },
  { id: 'intpay', name: 'Interest Payable', type: 'liability', statement: 'BS', current: true, code: 230 },
  { id: 'salpay', name: 'Salaries Payable', type: 'liability', statement: 'BS', current: true, code: 240 },
  { id: 'unearned', name: 'Unearned Revenue', type: 'liability', statement: 'BS', current: true, code: 250 },
  { id: 'loan', name: 'Loan Payable – City Bank Ltd', type: 'liability', statement: 'BS', current: false, code: 260 },
  { id: 'capital', name: "Owner's Capital – Rafiq Hassan", type: 'equity', statement: 'BS', code: 310 },
  { id: 'sales', name: 'Sales Revenue', type: 'revenue', statement: 'IS', code: 410 },
  { id: 'discall', name: 'Discount Allowed (Sales Discount)', type: 'contraRevenue', statement: 'IS', code: 420 },
  { id: 'purch', name: 'Purchases', type: 'purchases', statement: 'IS', code: 510 },
  { id: 'discrec', name: 'Discount Received (Purchases Discount)', type: 'contraPurchases', statement: 'IS', code: 520 },
  { id: 'rent', name: 'Rent Expense', type: 'expense', statement: 'IS', code: 610 },
  { id: 'sal', name: 'Salaries Expense', type: 'expense', statement: 'IS', code: 620 },
  { id: 'util', name: 'Utilities Expense', type: 'expense', statement: 'IS', code: 630 },
  { id: 'int', name: 'Interest Expense', type: 'expense', statement: 'IS', code: 640, fn: 'finance' },
  { id: 'dep', name: 'Depreciation Expense – Equipment', type: 'expense', statement: 'IS', code: 650 },
  { id: 'supexp', name: 'Office Supplies Expense', type: 'expense', statement: 'IS', code: 660 },
  { id: 'insexp', name: 'Insurance Expense', type: 'expense', statement: 'IS', code: 670 },
  { id: 'incsum', name: 'Income Summary', type: 'temporary', statement: '–', code: 910 },
];
export const ACC = Object.fromEntries(ACCOUNTS.map((a) => [a.id, a]));

export const TYPE_INFO = {
  asset: { label: 'Asset', normal: 'Debit', element: 'Asset' },
  contraAsset: { label: 'Contra-asset', normal: 'Credit', element: 'Asset (reduction)' },
  liability: { label: 'Liability', normal: 'Credit', element: 'Liability' },
  equity: { label: 'Equity', normal: 'Credit', element: 'Equity' },
  revenue: { label: 'Revenue', normal: 'Credit', element: 'Income' },
  contraRevenue: { label: 'Contra-revenue', normal: 'Debit', element: 'Income (reduction)' },
  purchases: { label: 'Cost of sales (Purchases)', normal: 'Debit', element: 'Expense' },
  contraPurchases: { label: 'Contra-purchases', normal: 'Credit', element: 'Expense (reduction)' },
  expense: { label: 'Expense', normal: 'Debit', element: 'Expense' },
  temporary: { label: 'Temporary closing account', normal: '–', element: '–' },
};
export const normalSide = (id) => TYPE_INFO[ACC[id].type].normal;

// ---------------------------------------------------------------- source transactions (as given in the question)
export const TRANSACTIONS = [
  { id: 't1', date: 'Oct 1', text: 'The owner, Rafiq Hassan, invested $180,000 cash and equipment valued at $30,000 into the business.' },
  { id: 't2', date: 'Oct 1', text: 'The business paid $6,000 for 18 months of insurance coverage in advance.' },
  { id: 't3', date: 'Oct 1', text: 'A $60,000 loan was obtained from City Bank Ltd for a term of 4 years, at an annual interest rate of 10%.' },
  { id: 't4', date: 'Oct 1', text: 'Employment contracts were signed with three staff members, each earning $900 per week.' },
  { id: 't5', date: 'Oct 2', text: 'Inventory costing $45,000 was purchased on credit from Apex Supplier Ltd, with terms 2/20, n/45.' },
  { id: 't6', date: 'Oct 2', text: 'Inventory worth $28,000 was purchased on a cash‑on‑delivery (C.O.D.) basis, with a 4% cash discount received.' },
  { id: 't7', date: 'Oct 3', text: 'Credit sales of $65,000 were made to Orion Ltd under terms 2/30, n/60.' },
  { id: 't8', date: 'Oct 5', text: 'Cash sales of $12,000 were made to Nova Retailers, with a 5% cash discount allowed.' },
  { id: 't9', date: 'Oct 18', text: 'Office rent of $3,000 was paid for the fortnight.' },
  { id: 't10', date: 'Oct 19', text: 'Credit sales of $35,000 were made to Vega Textiles, with terms 2/30, n/45.' },
  { id: 't11', date: 'Oct 20', text: 'Inventory costing $22,000 was purchased on credit from Delta Imports Ltd, with terms 2/15, n/30.' },
  { id: 't12', date: 'Oct 20', text: 'Office supplies valued at $2,500 were purchased on account from Panda Stationery.' },
  { id: 't13', date: 'Oct 21', text: 'Staff salaries totaling $2,700 were paid.' },
  { id: 't14', date: 'Oct 22', text: 'Payment was received from Orion Ltd relating to the earlier credit sale.' },
  { id: 't15', date: 'Oct 24', text: 'The outstanding balance was paid to Apex Supplier Ltd for the earlier inventory purchase.' },
  { id: 't16', date: 'Oct 30', text: 'Interest expense of $500 for the month was recorded.' },
  { id: 't17', date: 'Oct 31', text: 'Electricity and water bills totaling $620 were received for the month but not yet paid.' },
];
export const UNRECORDED = [
  { id: 'u1', date: 'Oct 25', text: 'Additional office supplies costing $1,200 were purchased and paid for but not yet recorded. At month‑end, the office supplies account shows a balance of $1,600.' },
  { id: 'u2', date: 'Oct 31', text: 'Monthly depreciation on equipment was calculated at $300.' },
  { id: 'u3', date: 'Oct 31', text: '$18,000 cash was received from Solaris Pty Ltd for goods to be delivered in the following month.' },
];
export const INSTRUCTIONS = [
  'Journal Entries for all transactions and adjustments.',
  'Ledger Accounts for relevant items.',
  'Unadjusted Trial Balance as at October 31, 2025.',
  'Adjusting Entries for the unrecorded transactions.',
  'Worksheet incorporating adjustments.',
  'Adjusted Trial Balance, Income Statement, Statement of Owner’s Equity, and Balance Sheet.',
  'Closing Entries and Post-Closing Trial Balance.',
];

// ---------------------------------------------------------------- default assumptions (exactly as in the submitted workbook)
export const DEFAULT_ASSUMPTIONS = {
  weeklyPerStaff: 900,
  staff: 3,
  workingDays: 23,       // weekdays 1–31 Oct 2025
  daysPerWeek: 5,
  insurancePremium: 6000,
  insuranceMonths: 18,
  suppliesOnHand: 1600,
  unrecordedSupplies: 1200,
  depreciation: 300,
  solaris: 18000,
  closingInventory: 0,   // no stocktake given in the question
  includeInsuranceAdj: true,
  includeSalaryAccrual: true,
};

// ---------------------------------------------------------------- journals
// line: [accountId, debit, credit, particularsOverride?]
export function buildGeneralJournal() {
  return [
    { ref: 'GJ1', tx: 't1', date: 'Oct 1', lines: [['cash', 180000, 0], ['equip', 30000, 0], ['capital', 0, 210000]], narration: 'Owner invested cash and equipment into the business' },
    { ref: 'GJ2', tx: 't2', date: 'Oct 1', lines: [['prepins', 6000, 0], ['cash', 0, 6000]], narration: 'Paid 18 months insurance in advance' },
    { ref: 'GJ3', tx: 't3', date: 'Oct 1', lines: [['cash', 60000, 0], ['loan', 0, 60000]], narration: 'Loan from City Bank Ltd – 4 years at 10% p.a.' },
    { ref: 'GJ4', tx: 't4', date: 'Oct 1', lines: [], narration: 'Employment contracts signed with 3 staff at $900/week each – no transaction, no entry' },
    { ref: 'GJ5', tx: 't5', date: 'Oct 2', lines: [['purch', 45000, 0], ['ap', 0, 45000, 'Accounts Payable – Apex Supplier Ltd']], narration: 'Inventory purchased on credit, terms 2/20, n/45' },
    { ref: 'GJ6', tx: 't6', date: 'Oct 2', lines: [['purch', 28000, 0], ['cash', 0, 26880], ['discrec', 0, 1120]], narration: 'Inventory purchased C.O.D. less 4% cash discount ($28,000 × 4% = $1,120)' },
    { ref: 'GJ7', tx: 't7', date: 'Oct 3', lines: [['ar', 65000, 0, 'Accounts Receivable – Orion Ltd'], ['sales', 0, 65000]], narration: 'Credit sales to Orion Ltd, terms 2/30, n/60' },
    { ref: 'GJ8', tx: 't8', date: 'Oct 5', lines: [['cash', 11400, 0], ['discall', 600, 0], ['sales', 0, 12000]], narration: 'Cash sales to Nova Retailers less 5% cash discount ($12,000 × 5% = $600)' },
    { ref: 'GJ9', tx: 't9', date: 'Oct 18', lines: [['rent', 3000, 0], ['cash', 0, 3000]], narration: 'Office rent paid for the fortnight (18–31 Oct)' },
    { ref: 'GJ10', tx: 't10', date: 'Oct 19', lines: [['ar', 35000, 0, 'Accounts Receivable – Vega Textiles'], ['sales', 0, 35000]], narration: 'Credit sales to Vega Textiles, terms 2/30, n/45' },
    { ref: 'GJ11', tx: 't11', date: 'Oct 20', lines: [['purch', 22000, 0], ['ap', 0, 22000, 'Accounts Payable – Delta Imports Ltd']], narration: 'Inventory purchased on credit, terms 2/15, n/30' },
    { ref: 'GJ12', tx: 't12', date: 'Oct 20', lines: [['supplies', 2500, 0], ['ap', 0, 2500, 'Accounts Payable – Panda Stationery']], narration: 'Office supplies purchased on account' },
    { ref: 'GJ13', tx: 't13', date: 'Oct 21', lines: [['sal', 2700, 0], ['cash', 0, 2700]], narration: 'Staff salaries paid (3 × $900 = one week)' },
    { ref: 'GJ14', tx: 't14', date: 'Oct 22', lines: [['cash', 63700, 0], ['discall', 1300, 0], ['ar', 0, 65000, 'Accounts Receivable – Orion Ltd']], narration: 'Orion Ltd paid within 30 days – 2% discount allowed ($65,000 × 2% = $1,300)' },
    { ref: 'GJ15', tx: 't15', date: 'Oct 24', lines: [['ap', 45000, 0, 'Accounts Payable – Apex Supplier Ltd'], ['cash', 0, 45000]], narration: 'Paid Apex in full – 22 days after purchase, outside the 20-day discount period' },
    { ref: 'GJ16', tx: 't16', date: 'Oct 30', lines: [['int', 500, 0], ['intpay', 0, 500]], narration: 'Interest for October accrued ($60,000 × 10% ÷ 12)' },
    { ref: 'GJ17', tx: 't17', date: 'Oct 31', lines: [['util', 620, 0], ['utilpay', 0, 620]], narration: 'Electricity and water bills received, not yet paid' },
  ];
}

export function derived(a = DEFAULT_ASSUMPTIONS) {
  const salariesEarned = round2((a.weeklyPerStaff * a.staff) / a.daysPerWeek * a.workingDays);
  const salariesPaid = 2700;
  const salaryAccrual = a.includeSalaryAccrual ? round2(salariesEarned - salariesPaid) : 0;
  const insuranceExpired = a.includeInsuranceAdj ? round2(a.insurancePremium / a.insuranceMonths) : 0;
  const suppliesBefore = 2500 + a.unrecordedSupplies;
  const suppliesUsed = round2(suppliesBefore - a.suppliesOnHand);
  return { salariesEarned, salariesPaid, salaryAccrual, insuranceExpired, suppliesBefore, suppliesUsed, dailyPayroll: (a.weeklyPerStaff * a.staff) / a.daysPerWeek };
}

export function buildAdjustingJournal(a = DEFAULT_ASSUMPTIONS) {
  const d = derived(a);
  const aj = [
    { ref: 'AJ1', src: 'u1', date: 'Oct 25', kind: 'Unrecorded transaction', lines: [['supplies', a.unrecordedSupplies, 0], ['cash', 0, a.unrecordedSupplies]], narration: 'Unrecorded purchase of office supplies paid in cash' },
    { ref: 'AJ2', src: 'u1', date: 'Oct 31', kind: 'Deferral (prepaid → expense)', lines: [['supexp', d.suppliesUsed, 0], ['supplies', 0, d.suppliesUsed]], narration: `Supplies used: ($2,500 + $${a.unrecordedSupplies.toLocaleString()}) − $${a.suppliesOnHand.toLocaleString()} on hand = $${d.suppliesUsed.toLocaleString()}` },
    { ref: 'AJ3', src: 'u2', date: 'Oct 31', kind: 'Depreciation', lines: [['dep', a.depreciation, 0], ['accdep', 0, a.depreciation]], narration: 'Depreciation on equipment for October' },
    { ref: 'AJ4', src: 'u3', date: 'Oct 31', kind: 'Unrecorded transaction (deferred revenue)', lines: [['cash', a.solaris, 0], ['unearned', 0, a.solaris]], narration: 'Cash received in advance from Solaris Pty Ltd – goods to be delivered next month' },
  ];
  if (a.includeInsuranceAdj) aj.push({ ref: 'AJ5', src: null, date: 'Oct 31', kind: 'Deferral (prepaid expense)', lines: [['insexp', d.insuranceExpired, 0], ['prepins', 0, d.insuranceExpired]], narration: `Deferral: one month of insurance expired ($${a.insurancePremium.toLocaleString()} ÷ ${a.insuranceMonths})` });
  if (a.includeSalaryAccrual) aj.push({ ref: a.includeInsuranceAdj ? 'AJ6' : 'AJ5', src: null, date: 'Oct 31', kind: 'Accrual (accrued expense)', lines: [['sal', d.salaryAccrual, 0], ['salpay', 0, d.salaryAccrual]], narration: `Accrual: salaries earned but unpaid (${a.workingDays} days × $${d.dailyPayroll} = $${d.salariesEarned.toLocaleString()} less $2,700 paid)` });
  return aj;
}

// ---------------------------------------------------------------- engine
const signed = (dr, cr) => round2((dr || 0) - (cr || 0)); // + = debit balance

export function balancesFrom(journals) {
  const bal = Object.fromEntries(ACCOUNTS.map((x) => [x.id, 0]));
  journals.forEach((e) => e.lines.forEach(([id, dr, cr]) => { bal[id] = round2(bal[id] + signed(dr, cr)); }));
  return bal;
}

export function trialBalance(bal, { includeZero = false, only } = {}) {
  const rows = ACCOUNTS.filter((x) => x.id !== 'incsum' && (!only || only(x)))
    .map((x) => ({ id: x.id, name: x.name, debit: bal[x.id] > 0 ? bal[x.id] : 0, credit: bal[x.id] < 0 ? -bal[x.id] : 0 }))
    .filter((r) => includeZero || r.debit !== 0 || r.credit !== 0);
  const totalDr = round2(rows.reduce((s, r) => s + r.debit, 0));
  const totalCr = round2(rows.reduce((s, r) => s + r.credit, 0));
  return { rows, totalDr, totalCr };
}

export function ledger(journalsByStage) {
  // journalsByStage: [{stage, entries}] in posting order → per-account postings with running balance
  const out = Object.fromEntries(ACCOUNTS.map((x) => [x.id, []]));
  const run = Object.fromEntries(ACCOUNTS.map((x) => [x.id, 0]));
  journalsByStage.forEach(({ stage, entries }) => entries.forEach((e) => {
    e.lines.forEach(([id, dr, cr], i) => {
      const isDr = (dr || 0) !== 0;
      const others = e.lines.filter((l) => ((l[1] || 0) !== 0) !== isDr);
      const contra = others.length === 1 ? ACC[others[0][0]].name : 'Sundries';
      run[id] = round2(run[id] + signed(dr, cr));
      out[id].push({ stage, ref: e.ref, date: e.date, contra, debit: dr || 0, credit: cr || 0, balance: run[id] });
    });
  }));
  return out;
}

export function incomeStatement(bal, a) {
  const sales = -bal.sales, discAllowed = bal.discall;
  const netSales = round2(sales - discAllowed);
  const purchases = bal.purch, discReceived = -bal.discrec;
  const netPurchases = round2(purchases - discReceived);
  const openingInventory = 0;
  const goodsAvailable = round2(openingInventory + netPurchases);
  const closingInventory = a.closingInventory;
  const costOfSales = round2(goodsAvailable - closingInventory);
  const grossProfit = round2(netSales - costOfSales);
  const adminIds = ['rent', 'sal', 'util', 'supexp', 'insexp', 'dep'];
  const admin = adminIds.map((id) => ({ id, name: ACC[id].name, amount: bal[id] }));
  const totalAdmin = round2(admin.reduce((s, x) => s + x.amount, 0));
  const finance = [{ id: 'int', name: ACC.int.name, amount: bal.int }];
  const totalFinance = round2(bal.int);
  const totalExpenses = round2(totalAdmin + totalFinance);
  const netProfit = round2(grossProfit - totalExpenses);
  return { sales, discAllowed, netSales, openingInventory, purchases, discReceived, netPurchases, goodsAvailable, closingInventory, costOfSales, grossProfit, admin, totalAdmin, finance, totalFinance, totalExpenses, netProfit };
}

export function balanceSheet(bal, is, a) {
  const ca = [
    { id: 'cash', name: 'Cash at Bank', amount: bal.cash },
    { id: 'ar', name: 'Accounts Receivable', amount: bal.ar },
    { id: 'inv', name: 'Inventory (closing stock)', amount: a.closingInventory },
    { id: 'supplies', name: 'Office Supplies', amount: bal.supplies },
    { id: 'prepins', name: 'Prepaid Insurance', amount: bal.prepins },
  ];
  const totalCA = round2(ca.reduce((s, x) => s + x.amount, 0));
  const equipment = bal.equip, accDep = -bal.accdep, carrying = round2(equipment - accDep);
  const totalNCA = carrying;
  const totalAssets = round2(totalCA + totalNCA);
  const cl = ['ap', 'utilpay', 'intpay', 'salpay', 'unearned'].map((id) => ({ id, name: ACC[id].name, amount: -bal[id] }));
  const totalCL = round2(cl.reduce((s, x) => s + x.amount, 0));
  const loan = -bal.loan;
  const totalNCL = loan;
  const totalLiabilities = round2(totalCL + totalNCL);
  const netAssets = round2(totalAssets - totalLiabilities);
  const capitalContributed = -bal.capital;
  const totalEquity = round2(capitalContributed + is.netProfit);
  return { ca, totalCA, equipment, accDep, carrying, totalNCA, totalAssets, cl, totalCL, loan, totalNCL, totalLiabilities, netAssets, capitalContributed, netProfit: is.netProfit, totalEquity };
}

export function buildClosingJournal(adjBal, a) {
  const exp = ['purch', 'discall', 'rent', 'sal', 'util', 'int', 'dep', 'supexp', 'insexp'].filter((id) => adjBal[id] !== 0);
  const ce1Credit = round2(-adjBal.sales + -adjBal.discrec + a.closingInventory);
  const ce2Debit = round2(exp.reduce((s, id) => s + adjBal[id], 0));
  const np = round2(ce1Credit - ce2Debit);
  const ce = [
    { ref: 'CE1', date: 'Oct 31', lines: [['sales', -adjBal.sales, 0], ['discrec', -adjBal.discrec, 0], ['inv', a.closingInventory, 0, 'Inventory (closing stock per stocktake)'], ['incsum', 0, ce1Credit]], narration: 'Close revenue and contra-purchase accounts and record closing inventory to Income Summary' },
    { ref: 'CE2', date: 'Oct 31', lines: [['incsum', ce2Debit, 0], ...exp.map((id) => [id, 0, adjBal[id]])], narration: 'Close purchases, discount allowed and expense accounts to Income Summary' },
    np >= 0
      ? { ref: 'CE3', date: 'Oct 31', lines: [['incsum', np, 0], ['capital', 0, np]], narration: "Transfer net profit from Income Summary to Owner's Capital" }
      : { ref: 'CE3', date: 'Oct 31', lines: [['capital', -np, 0], ['incsum', 0, -np]], narration: "Transfer net loss from Income Summary to Owner's Capital" },
  ];
  return ce;
}

export const sumJ = (entries, side) => round2(entries.reduce((s, e) => s + e.lines.reduce((t, l) => t + (side === 'dr' ? l[1] || 0 : l[2] || 0), 0), 0));

export function computeAll(assumptions = DEFAULT_ASSUMPTIONS) {
  const a = { ...DEFAULT_ASSUMPTIONS, ...assumptions };
  const gj = buildGeneralJournal();
  const aj = buildAdjustingJournal(a);
  const unadj = balancesFrom(gj);
  const adj = balancesFrom([...gj, ...aj]);
  const utb = trialBalance(unadj);
  const atb = trialBalance(adj);
  const is = incomeStatement(adj, a);
  const bs = balanceSheet(adj, is, a);
  const ce = buildClosingJournal(adj, a);
  const post = balancesFrom([...gj, ...aj, ...ce]);
  const pctb = trialBalance(post, { only: (x) => x.statement === 'BS', includeZero: false });
  const gl = ledger([{ stage: 'GJ', entries: gj }, { stage: 'AJ', entries: aj }, { stage: 'CE', entries: ce }]);
  const ratios = {
    currentRatio: round2(bs.totalCA / bs.totalCL),
    grossMargin: is.grossProfit / is.netSales,
    netMargin: is.netProfit / is.netSales,
    debtRatio: bs.totalLiabilities / bs.totalAssets,
    equityRatio: bs.totalEquity / bs.totalAssets,
    workingCapital: round2(bs.totalCA - bs.totalCL),
  };
  return { a, d: derived(a), gj, aj, ce, unadj, adj, post, utb, atb, pctb, is, bs, gl, ratios };
}

export const BASE = computeAll();

// Worksheet rows (10-column worksheet) built from BASE
export function worksheetRows(R = BASE) {
  const rows = ACCOUNTS.filter((x) => x.id !== 'incsum').map((x) => {
    const u = R.unadj[x.id];
    const adjDr = round2(R.aj.reduce((s, e) => s + e.lines.filter((l) => l[0] === x.id).reduce((t, l) => t + (l[1] || 0), 0), 0));
    const adjCr = round2(R.aj.reduce((s, e) => s + e.lines.filter((l) => l[0] === x.id).reduce((t, l) => t + (l[2] || 0), 0), 0));
    const refs = R.aj.filter((e) => e.lines.some((l) => l[0] === x.id)).map((e) => e.ref);
    const ad = R.adj[x.id];
    const isIS = x.statement === 'IS';
    return {
      id: x.id, name: x.name, refs,
      utbDr: u > 0 ? u : 0, utbCr: u < 0 ? -u : 0, adjDr, adjCr,
      atbDr: ad > 0 ? ad : 0, atbCr: ad < 0 ? -ad : 0,
      isDr: isIS && ad > 0 ? ad : 0, isCr: isIS && ad < 0 ? -ad : 0,
      bsDr: !isIS && ad > 0 ? ad : 0, bsCr: !isIS && ad < 0 ? -ad : 0,
    };
  });
  return rows;
}

// Assumptions & judgement calls – shown on the site with their effect
export const JUDGEMENTS = [
  { id: 'closinv', title: 'Closing inventory = $0', why: 'The question gives no stocktake figure. Under a periodic system you can only work out cost of sales once you know closing inventory, so the workbook treats it as nil and gives it its own input cell.', risk: 'High – this is the single biggest driver of the net loss. If your lecturer expects a closing stock figure, profit changes by exactly that amount.', alt: { closingInventory: 10000 }, altLabel: 'If a stocktake showed $10,000 of goods on hand' },
  { id: 'salary', title: 'Salaries accrual of $9,720 (23 working days)', why: 'Staff were employed from 1 October but only one week ($2,700) was paid. Accrual accounting says October must carry all salaries earned in October.', risk: 'Medium – the question does not list this adjustment. Some markers only expect the three listed adjustments.', alt: { includeSalaryAccrual: false }, altLabel: 'If no salary accrual was made' },
  { id: 'insurance', title: 'Insurance expense of $333.33 (1/18 of the premium)', why: 'The $6,000 buys 18 months of cover. One month has been used up by 31 October, so 1/18 becomes an expense.', risk: 'Low – this is a standard deferral, but it is not in the list of unrecorded adjustments.', alt: { includeInsuranceAdj: false }, altLabel: 'If no insurance adjustment was made' },
  { id: 'interest', title: 'Interest $500 credited to Interest Payable', why: 'The question says the interest was “recorded”, not “paid”. Recording without payment creates a liability.', risk: 'Low – if it had been paid, Cash would be credited instead and the balance sheet would show $500 less cash and $500 less liabilities. Profit is unchanged.' },
  { id: 'apex', title: 'No discount on the Apex payment', why: 'Terms 2/20 mean a 2% discount if paid within 20 days. Oct 2 → Oct 24 is 22 days, so the discount period had expired.', risk: 'Low – this follows directly from the dates.' },
  { id: 'gst', title: 'No GST recorded', why: 'The brief mentions GST in general, but the transactions give no GST amounts and the chart of accounts has no GST accounts.', risk: 'Medium – if your lecturer wanted 10% GST on every amount, every entry would need a GST Paid / GST Collected line.' },
  { id: 'loan', title: 'Loan shown as non-current', why: 'The loan runs for 4 years and no repayment schedule is given, so it is assumed repayable at the end of the term.', risk: 'Low – if equal yearly repayments were required, $15,000 would be current.' },
  { id: 'supplies', title: '“Office supplies account shows a balance of $1,600” read as supplies ON HAND', why: 'A month-end figure for supplies is normally a physical count. The ledger balance before adjusting is $3,700, so $2,100 must have been used.', risk: 'Medium – if you read $1,600 as the balance BEFORE recording the $1,200, the numbers would not reconcile with the $2,500 purchase.' },
];
