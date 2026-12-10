// LEVEL 3 – Beyond the assignment: extends what you learned; useful for exams and tough viva questions.
export const BEYOND = [
  {
    id: 'b-perpetual', level: 3, title: 'Periodic vs perpetual inventory', minutes: 15, topic: 'inventory',
    summary: 'How R-Logistics’ entries would look under the perpetual system.',
    sections: [
      { k: 'simple', text: 'Under the [[perpetual system|perpetual]], every purchase is debited straight to **Inventory**, and every sale has TWO entries: one for the sale (Dr Cash/AR, Cr Sales) and one for the cost (Dr Cost of Sales, Cr Inventory). Supermarkets with barcode scanners use this.' },
      { k: 'example', title: 'Side by side – Apex purchase $45,000 on credit', table: { head: ['', 'Periodic (your assignment)', 'Perpetual'], rows: [
        ['Purchase', 'Dr Purchases 45,000 / Cr AP 45,000', 'Dr Inventory 45,000 / Cr AP 45,000'],
        ['Sale of goods costing $30,000 for $65,000', 'Dr AR 65,000 / Cr Sales 65,000 (only)', 'Dr AR 65,000 / Cr Sales 65,000 AND Dr Cost of Sales 30,000 / Cr Inventory 30,000'],
        ['Discount received', 'Cr Discount Received', 'Cr Inventory (reduces cost)'],
        ['Month end', 'Count stock; COS = opening + net purchases − closing', 'Count stock only to check for shrinkage'],
      ] } },
      { k: 'why', text: 'The question did not give the cost of goods sold for each sale, so the perpetual system was impossible anyway – another reason the template says periodic.' },
    ],
    check: [
      { id: 'bp1', topic: 'inventory', type: 'mcq', diff: 2, q: 'Under the perpetual system, a credit purchase of inventory is debited to…', options: ['Purchases', 'Inventory', 'Cost of Sales', 'Accounts Payable'], answer: 1, explain: 'Perpetual systems update the Inventory account directly.' },
    ],
  },
  {
    id: 'b-gst', level: 3, title: 'GST: how your entries would change', minutes: 15, topic: 'gst',
    summary: 'The brief mentions GST. Here is what the journals would look like if 10% GST applied.',
    sections: [
      { k: 'simple', text: 'In Australia, [[GST|gst]] is 10%. When a GST-registered business **sells**, it collects GST from the customer and owes it to the ATO (**GST Collected – liability**). When it **buys**, it pays GST that it can claim back (**GST Paid – asset**). GST is not revenue or expense.' },
      { k: 'example', title: 'If the Vega sale were $35,000 + GST', table: { head: ['Account', 'Debit', 'Credit'], rows: [['Accounts Receivable', '38,500', ''], ['    Sales Revenue', '', '35,000'], ['    GST Collected', '', '3,500']] } },
      { k: 'example', title: 'If the Panda supplies were $2,500 + GST', table: { head: ['Account', 'Debit', 'Credit'], rows: [['Office Supplies', '2,500', ''], ['GST Paid', '250', ''], ['    Accounts Payable', '', '2,750']] } },
      { k: 'note', text: 'Your assignment recorded **no GST** because the question gives no GST amounts and the chart of accounts has no GST accounts. This is stated in the assumptions. Be ready to explain the entries above if asked. Some items carry no GST at all: salaries, interest, loans, owner contributions and depreciation.' },
    ],
    check: [
      { id: 'bg1', topic: 'gst', type: 'mcq', diff: 2, q: 'GST collected on sales is a…', options: ['Revenue', 'Liability owed to the ATO', 'Expense', 'Asset'], answer: 1, explain: 'The business holds it on behalf of the ATO, so it is a liability.' },
      { id: 'bg2', topic: 'gst', type: 'tf', diff: 2, q: 'GST applies to salaries paid to employees.', answer: false, explain: 'False. Wages and salaries are not taxable supplies.' },
    ],
  },
  {
    id: 'b-ratios', level: 3, title: 'Reading the numbers: ratio analysis', minutes: 15, topic: 'ratios',
    summary: 'Liquidity, profitability and gearing ratios – what they mean and their limits.',
    sections: [
      { k: 'simple', text: 'Ratios turn raw numbers into answers to simple questions: Can we pay our bills? Are we making money on what we sell? How much do we rely on borrowing?' },
      { k: 'example', title: 'R-Logistics ratios', table: { head: ['Ratio', 'Formula', 'Result', 'Meaning'], rows: [
        ['Current ratio', 'Current assets ÷ current liabilities', '5.45 : 1', 'Very liquid – lots of cash from the owner and loan.'],
        ['Quick ratio', '(Current assets − inventory − prepayments − supplies) ÷ current liabilities', '(248,320 + 35,000) ÷ 53,340 = 5.31 : 1', 'Still strong without slow-moving assets.'],
        ['Gross profit margin', 'Gross profit ÷ net sales', '14.7%', 'Keeps 14.7c of every sales dollar after the cost of goods.'],
        ['Net profit margin', 'Net profit ÷ net sales', '(2.8%)', 'Running costs were bigger than gross profit.'],
        ['Debt ratio', 'Total liabilities ÷ total assets', '35.4%', 'About a third of assets funded by creditors.'],
        ['Working capital', 'Current assets − current liabilities', '$237,246.67', 'Short-term cushion.'],
      ] } },
      { k: 'note', text: 'Limits: one month of a brand-new business is not a trend; cash is high because of start-up funding; and the zero closing inventory assumption depresses the margins.' },
    ],
    check: [
      { id: 'br1', topic: 'ratios', type: 'numeric', diff: 2, q: 'Current assets $60,000, current liabilities $40,000. Current ratio (to 2 dp)?', answer: 1.5, tolerance: 0.01, explain: '60,000 ÷ 40,000 = 1.50 : 1.' },
      { id: 'br2', topic: 'ratios', type: 'mcq', diff: 2, q: 'A high debt ratio means…', options: ['The business relies more on borrowed funds', 'The business is very profitable', 'The business has lots of cash', 'The owner contributed most assets'], answer: 0, explain: 'More of the assets are financed by liabilities.' },
    ],
  },
  {
    id: 'b-special', level: 3, title: 'Special journals and subsidiary ledgers', minutes: 12, topic: 'journal',
    summary: 'The rubric mentions “special journals” – what they are and how R-Logistics’ transactions would be split.',
    sections: [
      { k: 'simple', text: 'Big businesses do not put everything in one general journal. They use [[special journals|special-journals]] for common transactions, and keep a [[subsidiary ledger|subsidiary-ledger]] for each customer and supplier.' },
      { k: 'example', title: 'Where each R-Logistics transaction would go', table: { head: ['Journal', 'Transactions'], rows: [
        ['Sales journal (credit sales)', 'Oct 3 Orion, Oct 19 Vega'],
        ['Purchases journal (credit purchases)', 'Oct 2 Apex, Oct 20 Delta (and Panda supplies if the journal has a sundry column)'],
        ['Cash receipts journal', 'Owner cash, loan, Nova cash sale, Orion payment, Solaris advance'],
        ['Cash payments journal', 'Insurance, C.O.D. purchase, rent, salaries, Apex payment, supplies Oct 25'],
        ['General journal', 'Equipment contribution, interest accrual, utilities accrual, adjusting and closing entries'],
        ['Sales returns journal', 'None in October (that is why the template’s sheet is empty)'],
      ] } },
      { k: 'note', text: 'Your assignment used the general journal for everything, which the task instructions allow (“Journal Entries for all transactions”). If asked, explain that each entry would be the same – special journals just group them.' },
    ],
    check: [
      { id: 'bs1', topic: 'journal', type: 'mcq', diff: 2, q: 'The Orion credit sale would be recorded in the…', options: ['Cash receipts journal', 'Sales journal', 'Purchases journal', 'Cash payments journal'], answer: 1, explain: 'Credit sales go in the sales journal.' },
    ],
  },
  {
    id: 'b-depreciation', level: 3, title: 'Depreciation methods', minutes: 12, topic: 'adjust',
    summary: 'Straight-line and diminishing balance, and where $300 a month could come from.',
    sections: [
      { k: 'simple', text: '[[Depreciation|depreciation]] spreads an asset’s cost over its useful life.\n- **Straight-line:** (Cost − Residual value) ÷ Useful life – the same amount every year.\n- **Diminishing balance:** Carrying amount × rate – bigger early, smaller later.' },
      { k: 'calc', title: 'What could give $300 per month?', steps: [
        { label: 'Yearly depreciation', formula: '300 × 12', value: '$3,600' },
        { label: 'If residual value is $0', formula: '30,000 ÷ 3,600', value: '≈ 8.3-year life' },
        { label: 'Or: residual $6,000, 6.67 years', formula: '(30,000 − 6,000) ÷ 3,600', value: '6.67 years' },
      ] },
      { k: 'note', text: 'The question simply gave $300, so you did not need to choose a method. But a lecturer might ask “how would you calculate it?”.' },
    ],
    check: [
      { id: 'bd1', topic: 'adjust', type: 'numeric', diff: 2, q: 'Equipment $24,000, residual $0, 5-year life. Straight-line depreciation per MONTH ($)?', answer: 400, explain: '24,000 ÷ 5 = 4,800 a year ÷ 12 = $400 a month.' },
    ],
  },
  {
    id: 'b-errors', level: 3, title: 'Errors a trial balance will not find', minutes: 12, topic: 'tb',
    summary: 'Omission, commission, principle, original entry, reversal, compensating – and correcting entries.',
    sections: [
      { k: 'example', title: 'The six classic errors (all leave the trial balance balancing)', table: { head: ['Error', 'Example using R-Logistics'], rows: [
        ['Omission', 'Forgetting to record the Oct 25 supplies purchase (exactly what AJ1 fixes).'],
        ['Commission (right type, wrong account)', 'Posting the Vega receivable to Orion’s account.'],
        ['Principle (wrong type of account)', 'Debiting Office Supplies Expense instead of Equipment for a new computer.'],
        ['Original entry (wrong amount both sides)', 'Recording rent as $300 instead of $3,000.'],
        ['Complete reversal', 'Dr Cash / Cr Rent instead of Dr Rent / Cr Cash.'],
        ['Compensating', 'Two different $100 errors that cancel each other.'],
      ] } },
      { k: 'simple', text: 'To fix an error, make a **correcting entry** – never rub it out. Example: rent recorded as Dr Salaries 3,000 / Cr Cash 3,000. Correction: **Dr Rent Expense 3,000 / Cr Salaries Expense 3,000**.' },
    ],
    check: [
      { id: 'be1', topic: 'tb', type: 'mcq', diff: 3, q: 'Recording a $3,000 rent payment as $300 on both sides is an error of…', options: ['Omission', 'Original entry', 'Principle', 'Reversal'], answer: 1, explain: 'The wrong amount was used in the original entry, on both sides, so the trial balance still balances.' },
    ],
  },
  {
    id: 'b-exam', level: 3, title: 'Common exam and viva questions', minutes: 15, topic: 'principles',
    summary: 'The questions lecturers ask most, with model answers.',
    sections: [
      { k: 'widget', name: 'vivaCards', props: { set: 'exam' } },
    ],
    check: [
      { id: 'bx1', topic: 'principles', type: 'mcq', diff: 2, q: 'Why is the balance sheet always balanced in a correct double-entry system?', options: ['Because cash always equals profit', 'Because every transaction has equal debits and credits, keeping A = L + E true', 'Because the accountant adds a balancing figure', 'Because liabilities equal assets'], answer: 1, explain: 'Equal debits and credits keep the accounting equation in balance after every transaction.' },
    ],
  },
];
