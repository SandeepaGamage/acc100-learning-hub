import { GLOSSARY } from './glossary.js';

const extra = [
  // formulas
  { id: 'fx-eq', deck: 'Formulas', front: 'The accounting equation', back: 'Assets = Liabilities + Equity\n(expanded: A = L + Capital + Revenue − Expenses − Drawings)' },
  { id: 'fx-cos', deck: 'Formulas', front: 'Cost of sales (periodic system)', back: 'Opening inventory + Purchases − Purchase returns − Discount received + Freight in − Closing inventory' },
  { id: 'fx-gp', deck: 'Formulas', front: 'Gross profit', back: 'Net sales − Cost of sales' },
  { id: 'fx-ns', deck: 'Formulas', front: 'Net sales', back: 'Sales − Sales returns − Discount allowed' },
  { id: 'fx-np', deck: 'Formulas', front: 'Net profit', back: 'Gross profit − Total expenses (+ other income)' },
  { id: 'fx-int', deck: 'Formulas', front: 'Simple interest for part of a year', back: 'Principal × Annual rate × (months ÷ 12)\ne.g. 60,000 × 10% × 1/12 = $500' },
  { id: 'fx-oe', deck: 'Formulas', front: 'Closing owner’s capital', back: 'Opening capital + Contributions + Net profit (− Net loss) − Drawings' },
  { id: 'fx-sup', deck: 'Formulas', front: 'Supplies expense', back: 'Opening supplies + Supplies bought − Supplies on hand at period end' },
  { id: 'fx-pre', deck: 'Formulas', front: 'Monthly prepaid expense used', back: 'Amount paid ÷ Number of months covered' },
  { id: 'fx-cr', deck: 'Formulas', front: 'Current ratio', back: 'Current assets ÷ Current liabilities' },
  { id: 'fx-gpm', deck: 'Formulas', front: 'Gross profit margin', back: 'Gross profit ÷ Net sales × 100' },
  { id: 'fx-dr', deck: 'Formulas', front: 'Debt ratio', back: 'Total liabilities ÷ Total assets' },
  { id: 'fx-ca', deck: 'Formulas', front: 'Carrying amount of equipment', back: 'Cost − Accumulated depreciation' },
  // rules
  { id: 'r-dealer', deck: 'Debit & credit rules', front: 'What does DEALER stand for?', back: 'Drawings, Expenses, Assets → increase with DEBITS\nLiabilities, Equity, Revenue → increase with CREDITS' },
  { id: 'r-asset', deck: 'Debit & credit rules', front: 'Increase an asset?', back: 'Debit' },
  { id: 'r-liab', deck: 'Debit & credit rules', front: 'Increase a liability?', back: 'Credit' },
  { id: 'r-exp', deck: 'Debit & credit rules', front: 'Increase an expense?', back: 'Debit' },
  { id: 'r-rev', deck: 'Debit & credit rules', front: 'Increase revenue?', back: 'Credit' },
  { id: 'r-cap', deck: 'Debit & credit rules', front: 'Increase owner’s capital?', back: 'Credit' },
  { id: 'r-draw', deck: 'Debit & credit rules', front: 'Record drawings?', back: 'Debit Drawings (reduces equity), credit Cash' },
  { id: 'r-accdep', deck: 'Debit & credit rules', front: 'Normal balance of Accumulated Depreciation?', back: 'Credit (contra-asset)' },
  { id: 'r-da', deck: 'Debit & credit rules', front: 'Normal balance of Discount Allowed?', back: 'Debit (contra-revenue – reduces sales)' },
  { id: 'r-dr', deck: 'Debit & credit rules', front: 'Normal balance of Discount Received?', back: 'Credit (contra-purchases – reduces cost of purchases)' },
  { id: 'r-loss', deck: 'Debit & credit rules', front: 'Closing entry for a net LOSS', back: 'Dr Owner’s Capital, Cr Income Summary' },
  { id: 'r-profit', deck: 'Debit & credit rules', front: 'Closing entry for a net PROFIT', back: 'Dr Income Summary, Cr Owner’s Capital' },
  // assignment facts
  { id: 'as-utb', deck: 'My assignment', front: 'Unadjusted trial balance total', back: '$408,740' },
  { id: 'as-atb', deck: 'My assignment', front: 'Adjusted trial balance total', back: '$436,760' },
  { id: 'as-pctb', deck: 'My assignment', front: 'Post-closing trial balance total', back: '$320,586.67' },
  { id: 'as-np', deck: 'My assignment', front: 'Net result for October 2025', back: 'Net LOSS of $3,053.33\n(gross profit $16,220 − expenses $19,273.33)' },
  { id: 'as-bs', deck: 'My assignment', front: 'Balance sheet in one line', back: 'Assets $320,286.67 = Liabilities $113,340 + Equity $206,946.67' },
  { id: 'as-cash', deck: 'My assignment', front: 'Cash at 31 Oct (adjusted)', back: '$248,320 (unadjusted $231,520 − $1,200 supplies + $18,000 Solaris)' },
  { id: 'as-cos', deck: 'My assignment', front: 'Cost of sales and why', back: '$93,880 = purchases $95,000 − discount received $1,120 − closing inventory $0 (no stocktake given)' },
  { id: 'as-sal', deck: 'My assignment', front: 'Salary accrual calculation', back: '23 working days × $540 = $12,420 earned − $2,700 paid = $9,720 owed' },
  { id: 'as-ins', deck: 'My assignment', front: 'Insurance adjustment', back: '$6,000 ÷ 18 = $333.33 expense; $5,666.67 still prepaid' },
  { id: 'as-sup', deck: 'My assignment', front: 'Supplies adjustment', back: '$2,500 + $1,200 − $1,600 on hand = $2,100 used' },
  { id: 'as-orion', deck: 'My assignment', front: 'Orion payment entry (Oct 22)', back: 'Dr Cash 63,700; Dr Discount Allowed 1,300; Cr Accounts Receivable 65,000 (paid in 19 days, inside 2/30)' },
  { id: 'as-apex', deck: 'My assignment', front: 'Why no discount from Apex?', back: 'Terms 2/20; bought Oct 2, paid Oct 24 = 22 days > 20' },
  { id: 'as-solaris', deck: 'My assignment', front: 'Solaris $18,000 treatment', back: 'Dr Cash, Cr Unearned Revenue – a current liability until goods are delivered in November' },
  { id: 'as-cr', deck: 'My assignment', front: 'Current ratio and debt ratio', back: 'Current ratio 5.45 : 1; debt ratio 35.4%' },
  { id: 'as-contracts', deck: 'My assignment', front: 'Entry for the employment contracts (Oct 1)?', back: 'No entry – signing a contract is not a transaction' },
];

export const FLASHCARDS = [
  ...GLOSSARY.map((g) => ({ id: `g-${g.id}`, deck: 'Terms & definitions', front: g.term, back: g.simple, extra: g.formal })),
  ...extra,
];
export const DECKS = [...new Set(FLASHCARDS.map((c) => c.deck))];
