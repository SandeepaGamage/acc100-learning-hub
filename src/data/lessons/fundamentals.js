// LEVEL 1 – Accounting fundamentals (foundation knowledge you need BEFORE the assignment)
// Text markup: **bold**, [[glossaryId]] or [[shown text|glossaryId]], blank line = new paragraph, "- " = bullet.

export const FUNDAMENTALS = [
  {
    id: 'f-what', level: 1, title: 'What is accounting and why do businesses need it?', minutes: 10, topic: 'principles',
    summary: 'The purpose of accounting, who uses accounting reports and what financial accounting is for.',
    sections: [
      { k: 'simple', text: '[[Accounting|accounting]] is keeping score for a business. Every time money or something worth money moves, the business writes it down, sorts it into groups, and at the end of a period produces a short set of reports that tell everyone how the business went.\n\nThink of a small corner shop. If the owner never wrote anything down, they would not know if they made money last month, how much they owe suppliers, or how much customers still owe them.' },
      { k: 'why', text: 'People make decisions using these reports:\n- The **owner** (Rafiq Hassan in your assignment) wants to know whether the business made a profit and how much the business is worth to him.\n- A **bank** (City Bank Ltd lent $60,000) wants to know whether the loan and interest can be repaid.\n- **Suppliers** (Apex, Delta, Panda) want to know whether they will be paid.\n- The **tax office** needs profit figures to work out tax.\n\n[[Financial accounting|financial-accounting]] is the part of accounting that prepares these reports for people outside the business.' },
      { k: 'terms', items: ['accounting', 'financial-accounting', 'transaction', 'accounting-period', 'sole-trader'] },
      { k: 'example', title: 'Everyday example – a café', text: 'Mia runs a small café. In one week she: buys coffee beans on credit, sells coffees for cash, pays her barista and pays rent. Each of these is a [[transaction|transaction]] because it changes the café’s money position and can be measured in dollars. At the end of the month she wants to know: did I make a profit? How much cash do I have? How much do I owe the bean supplier? Accounting answers all three.' },
      { k: 'steps', title: 'The accounting process in four verbs', items: ['**Identify** – decide whether an event is a transaction (can it be measured in money and does it change the business?).', '**Record** – write it in the journal, in date order.', '**Classify** – post it to the right accounts in the ledger.', '**Summarise and report** – prepare the trial balance and financial statements.'] },
      { k: 'assignment', text: 'Your assignment follows these exact four verbs for **R-Logistics Pty Ltd** for **October 2025**: you identify 17 events (one of which – signing employment contracts – is NOT a transaction), record them in the general journal, classify them by posting to the ledger, and summarise them in trial balances and financial statements. The business is a [[sole trader|sole-trader]] and the [[accounting period|accounting-period]] is one month.' },
      { k: 'mistakes', items: ['Thinking accounting is only about cash. It also records things owed and things not yet paid.', 'Recording events that are not transactions (e.g. signing a contract, hiring someone, placing an order).', 'Mixing the owner’s personal money with the business’s money.'] },
    ],
    check: [
      { id: 'fw1', topic: 'principles', type: 'mcq', diff: 1, q: 'Which of these is a business transaction for R-Logistics?', options: ['Signing employment contracts with three staff', 'Paying $3,000 rent', 'The owner deciding to open a second branch next year', 'A customer phoning to ask for prices'], answer: 1, explain: 'Paying rent changes the business’s money position (cash goes down, an expense goes up) and is measurable. Signing contracts, plans and phone calls do not change assets, liabilities or equity yet.' },
      { id: 'fw2', topic: 'principles', type: 'tf', diff: 1, q: 'Financial accounting produces reports mainly for people outside the business, such as banks and owners.', answer: true, explain: 'True. Banks, owners, suppliers and the tax office are the main users of general-purpose financial statements.' },
    ],
  },
  {
    id: 'f-concepts', level: 1, title: 'The ground rules: accounting concepts', minutes: 12, topic: 'principles',
    summary: 'Entity, going concern, historical cost, monetary unit and accounting period – the rules behind every entry.',
    sections: [
      { k: 'simple', text: 'Accountants follow a few basic rules so everyone’s reports can be trusted and compared. You do not need to memorise legal wording, but you must be able to say which rule explains a decision.' },
      { k: 'why', text: 'In your viva the lecturer may ask “**why** did you record it that way?”. The answer is often one of these concepts. Naming the concept shows you understand the reason, not just the steps.' },
      { k: 'terms', items: ['business-entity', 'going-concern', 'historical-cost', 'monetary-unit', 'accounting-period', 'accrual-accounting'] },
      { k: 'example', title: 'Each concept in R-Logistics', table: { head: ['Concept', 'Simple meaning', 'Where it shows up in your assignment'], rows: [
        ['Business entity', 'Business and owner are separate', 'Rafiq’s $180,000 and equipment are recorded as the BUSINESS receiving assets and owing Rafiq capital.'],
        ['Monetary unit', 'Only record what can be measured in money', 'Employment contracts on Oct 1 – no entry until salaries are earned.'],
        ['Historical cost', 'Record at cost on the day', 'Equipment recorded at its agreed value of $30,000.'],
        ['Going concern', 'Business will keep operating', 'Equipment is depreciated over its life; the 4-year loan is non-current.'],
        ['Accounting period', 'Report for a fixed period', 'Statements cover 1–31 October 2025 only.'],
        ['Accrual basis', 'Record when earned / used, not when paid', 'Salaries accrued, insurance spread over 18 months, Solaris cash recorded as unearned.'],
      ] } },
      { k: 'mistakes', items: ['Saying “the owner’s money” when it is the business’s cash (entity concept).', 'Revaluing equipment to today’s price (historical cost says keep it at cost).', 'Recording a contract or quote as if it were a sale or expense.'] },
    ],
    check: [
      { id: 'fc1', topic: 'principles', type: 'mcq', diff: 1, q: 'Why is NO journal entry made when R-Logistics signs employment contracts on Oct 1?', options: ['Because of the going concern concept', 'Because nothing measurable in money has changed yet (monetary unit / no transaction)', 'Because salaries are always recorded monthly', 'Because staff are not assets'], answer: 1, explain: 'Signing a contract is an agreement about the future. No asset, liability or equity has changed yet. An entry is made when staff actually earn salaries.' },
      { id: 'fc2', topic: 'principles', type: 'mcq', diff: 2, q: 'Which concept explains why Rafiq’s investment is recorded as capital owed to him by the business?', options: ['Historical cost', 'Business entity', 'Matching', 'Going concern'], answer: 1, explain: 'The business entity concept treats R-Logistics as separate from Rafiq. The business received assets from him, so his equity claim (capital) increases.' },
    ],
  },
  {
    id: 'f-elements', level: 1, title: 'Assets, liabilities, equity, revenue and expenses', minutes: 15, topic: 'equation',
    summary: 'The five building blocks every account belongs to.',
    sections: [
      { k: 'simple', text: 'Every account in accounting belongs to one of five families. Once you know the family, you know where it goes in the reports and how debits and credits affect it.\n- **[[Assets|asset]]** – what the business owns or is owed.\n- **[[Liabilities|liability]]** – what the business owes others.\n- **[[Equity|equity]]** – the owner’s share.\n- **[[Revenue|revenue]]** – what the business earns.\n- **[[Expenses|expense]]** – what the business uses up to earn revenue.' },
      { k: 'why', text: 'Classification decides EVERYTHING that follows: which side of the trial balance, whether it goes on the income statement or the balance sheet, and whether it is closed at the end of the period.' },
      { k: 'example', title: 'A supermarket', text: 'A supermarket owns cash in the tills, shelves of stock (inventory), freezers and trolleys (equipment) – these are **assets**. It owes its suppliers for deliveries and owes the bank a loan – **liabilities**. The owner put in $200,000 – **equity**. Every day it earns money from selling groceries – **revenue**. It pays staff wages and electricity – **expenses**.' },
      { k: 'example', title: 'Every R-Logistics account, classified', table: { head: ['Family', 'Accounts in your assignment'], rows: [
        ['Assets', 'Cash at Bank, Accounts Receivable, Office Supplies, Prepaid Insurance, Inventory, Equipment (less Accumulated Depreciation)'],
        ['Liabilities', 'Accounts Payable, Utilities Payable, Interest Payable, Salaries Payable, Unearned Revenue, Loan Payable – City Bank'],
        ['Equity', "Owner's Capital – Rafiq Hassan"],
        ['Revenue (and its reduction)', 'Sales Revenue (less Discount Allowed)'],
        ['Expenses (incl. cost of sales)', 'Purchases (less Discount Received), Rent, Salaries, Utilities, Interest, Depreciation, Office Supplies Expense, Insurance Expense'],
      ] } },
      { k: 'note', text: 'Two tricky ones: **Office Supplies** is an ASSET while it sits in the cupboard, and becomes **Office Supplies Expense** once used. **Unearned Revenue** sounds like revenue but is a LIABILITY – the business owes the customer goods.' },
      { k: 'widget', name: 'classify', title: 'Try it: sort the accounts into families' },
      { k: 'mistakes', items: ['Calling Unearned Revenue “revenue”. It is a liability until the goods are delivered.', 'Calling Prepaid Insurance an expense. It is an asset until the cover is used up.', 'Calling Drawings an expense. It reduces equity directly.', 'Thinking Accumulated Depreciation is a liability. It is a contra-asset that reduces Equipment.'] },
    ],
    check: [
      { id: 'fe1', topic: 'equation', type: 'mcq', diff: 1, q: 'Unearned Revenue of $18,000 from Solaris Pty Ltd is a…', options: ['Revenue', 'Asset', 'Liability', 'Expense'], answer: 2, explain: 'The business has the cash but still OWES Solaris the goods. An obligation to deliver is a liability.' },
      { id: 'fe2', topic: 'equation', type: 'mcq', diff: 1, q: 'Accounts Receivable of $35,000 (owed by Vega Textiles) is a…', options: ['Liability', 'Asset', 'Revenue', 'Equity'], answer: 1, explain: 'Money that customers owe the business is an asset – it will turn into cash.' },
      { id: 'fe3', topic: 'equation', type: 'tf', diff: 2, q: 'Prepaid Insurance is an expense account.', answer: false, explain: 'False. It is an asset – the business has paid for future insurance cover. Only the part used up each month becomes Insurance Expense.' },
    ],
  },
  {
    id: 'f-equation', level: 1, title: 'The accounting equation', minutes: 15, topic: 'equation',
    summary: 'Assets = Liabilities + Equity, and why it always balances.',
    sections: [
      { k: 'simple', text: 'Everything a business owns had to be paid for by someone: either by borrowing (liabilities) or by the owner (equity). So:\n\n**Assets = Liabilities + Equity**\n\nThis is the [[accounting equation|accounting-equation]]. It is true after every single transaction.' },
      { k: 'diagram', name: 'equation' },
      { k: 'why', text: 'The equation is the reason double-entry works and the reason your balance sheet must balance. If your balance sheet does not balance, something has been recorded on only one side.' },
      { k: 'example', title: 'Step by step with R-Logistics’ first three transactions', table: { head: ['Transaction', 'Assets', '= Liabilities', '+ Equity'], rows: [
        ['Start', '$0', '$0', '$0'],
        ['Oct 1: Rafiq invests $180,000 cash + $30,000 equipment', '+$210,000 → $210,000', '$0', '+$210,000 → $210,000'],
        ['Oct 1: pays $6,000 insurance in advance', 'Cash −6,000, Prepaid +6,000 → $210,000', '$0', '$210,000'],
        ['Oct 1: borrows $60,000 from City Bank', '+$60,000 → $270,000', '+$60,000 → $60,000', '$210,000'],
      ] } },
      { k: 'simple', text: 'Revenue and expenses fit in too, because profit belongs to the owner:\n\n**Assets = Liabilities + Capital + Revenue − Expenses − Drawings**\n\nSo when R-Logistics sells goods for cash, assets go up and equity (through revenue) goes up. When it pays rent, assets go down and equity (through an expense) goes down.' },
      { k: 'widget', name: 'equationSim', title: 'Try it: run transactions through the equation' },
      { k: 'assignment', text: 'At 31 October 2025, your balance sheet shows **Assets $320,286.67 = Liabilities $113,340.00 + Equity $206,946.67**. That is the accounting equation, proved with real numbers.' },
      { k: 'mistakes', items: ['Thinking a transaction must change both sides. Paying insurance in advance swaps one asset (cash) for another (prepaid insurance) – only the asset side moves.', 'Forgetting that a loss REDUCES equity.'] },
    ],
    check: [
      { id: 'fq1', topic: 'equation', type: 'numeric', diff: 1, q: 'A business has assets of $50,000 and liabilities of $20,000. What is equity ($)?', answer: 30000, explain: 'Equity = Assets − Liabilities = $50,000 − $20,000 = $30,000.' },
      { id: 'fq2', topic: 'equation', type: 'mcq', diff: 2, q: 'R-Logistics buys office supplies of $2,500 on credit. What happens to the equation?', options: ['Assets +2,500; Equity +2,500', 'Assets +2,500; Liabilities +2,500', 'Assets −2,500; Liabilities −2,500', 'No change'], answer: 1, explain: 'Office supplies (asset) go up and Accounts Payable (liability) goes up by the same amount.' },
      { id: 'fq3', topic: 'equation', type: 'mcq', diff: 2, q: 'Paying $3,000 rent in cash does what?', options: ['Assets −3,000; Equity −3,000', 'Assets −3,000; Liabilities −3,000', 'Assets +3,000; Equity +3,000', 'Only assets change'], answer: 0, explain: 'Cash falls (asset down). Rent is an expense, and expenses reduce equity.' },
    ],
  },
  {
    id: 'f-drcr', level: 1, title: 'Double entry: debits and credits', minutes: 20, topic: 'drcr',
    summary: 'The left/right rules that every journal entry in your assignment follows.',
    sections: [
      { k: 'simple', text: '[[Debit|debit]] simply means **left side** and [[credit|credit]] means **right side** of an account. They do NOT mean good or bad.\n\nIn [[double-entry bookkeeping|double-entry]], every transaction has at least one debit and one credit, and **total debits = total credits**.' },
      { k: 'diagram', name: 'drcr' },
      { k: 'why', text: 'Because each transaction has equal debits and credits, the whole set of books stays in balance. That is what lets you prepare a trial balance and check your work.' },
      { k: 'steps', title: 'The rules (memory aid: DEALER)', items: ['**D**rawings, **E**xpenses, **A**ssets → increase with a **DEBIT** (left).', '**L**iabilities, **E**quity, **R**evenue → increase with a **CREDIT** (right).', 'To DECREASE an account, use the opposite side.', 'Contra accounts work the other way: Accumulated Depreciation (credit), Discount Allowed (debit), Discount Received (credit).'] },
      { k: 'steps', title: 'How to decide any entry in 4 questions', items: ['Which accounts are affected? (at least two)', 'What family is each account in? (asset, liability, equity, revenue, expense)', 'Is each one going up or down?', 'Apply DEALER to pick debit or credit. Check debits = credits.'] },
      { k: 'example', title: 'Worked example – Oct 18 rent', text: '“Office rent of $3,000 was paid.”\n- Accounts: Rent Expense and Cash.\n- Rent Expense is an expense → it increases → **debit** $3,000.\n- Cash is an asset → it decreases → **credit** $3,000.\n- Debits $3,000 = Credits $3,000 ✓' },
      { k: 'widget', name: 'drcrSim', title: 'Try it: the debit and credit simulator' },
      { k: 'mistakes', items: ['Thinking “credit” means money coming in. Cash coming IN is a DEBIT to Cash.', 'Crediting an expense to record it. Expenses increase with debits.', 'Making an entry where debits and credits do not add up to the same total.'] },
    ],
    check: [
      { id: 'fd1', topic: 'drcr', type: 'mcq', diff: 1, q: 'To INCREASE an asset you…', options: ['Debit it', 'Credit it'], answer: 0, explain: 'Assets have a normal debit balance – increases are debits.' },
      { id: 'fd2', topic: 'drcr', type: 'mcq', diff: 1, q: 'To INCREASE revenue you…', options: ['Debit it', 'Credit it'], answer: 1, explain: 'Revenue increases equity, and equity increases with credits.' },
      { id: 'fd3', topic: 'drcr', type: 'mcq', diff: 2, q: 'When R-Logistics receives $18,000 cash from Solaris in advance, Cash is…', options: ['Debited', 'Credited'], answer: 0, explain: 'Cash (asset) increases → debit. The credit goes to Unearned Revenue (liability increases).' },
      { id: 'fd4', topic: 'drcr', type: 'match', diff: 2, q: 'Match each account with its normal balance.', pairs: [['Accounts Payable', 'Credit'], ['Salaries Expense', 'Debit'], ['Accumulated Depreciation', 'Credit'], ['Discount Allowed', 'Debit']], explain: 'Liabilities and contra-assets are credit-normal. Expenses and contra-revenue accounts are debit-normal.' },
    ],
  },
  {
    id: 'f-cashcredit', level: 1, title: 'Cash versus credit transactions', minutes: 12, topic: 'discounts',
    summary: 'Receivables, payables and credit terms such as 2/20, n/45.',
    sections: [
      { k: 'simple', text: 'A **cash** transaction is paid straight away. A **credit** transaction is paid later.\n- Sell on credit → the customer owes you → **[[Accounts Receivable|accounts-receivable]]** (asset).\n- Buy on credit → you owe the supplier → **[[Accounts Payable|accounts-payable]]** (liability).' },
      { k: 'why', text: 'Most businesses sell and buy on credit. If you only counted cash, you would miss money you are owed and bills you must pay – the balance sheet would be wrong.' },
      { k: 'terms', items: ['credit-terms', 'cash-discount', 'cod', 'accounts-receivable', 'accounts-payable'] },
      { k: 'example', title: 'Reading credit terms', text: '**2/20, n/45** means: “2% discount if you pay within 20 days; otherwise the net (full) amount is due within 45 days.”\n\nApex Supplier sold R-Logistics $45,000 of goods on Oct 2 on 2/20, n/45. If R-Logistics paid by Oct 22, it would pay $45,000 × 98% = $44,100. It actually paid on Oct 24 – **22 days** later – so the discount was lost and it paid the full $45,000.' },
      { k: 'calc', title: 'Counting the discount period', steps: [
        { label: 'Invoice date', formula: 'Apex purchase', value: '2 October' },
        { label: 'Payment date', formula: 'Paid outstanding balance', value: '24 October' },
        { label: 'Days taken', formula: '24 − 2', value: '22 days' },
        { label: 'Discount period', formula: '“2/20”', value: '20 days' },
        { label: 'Decision', formula: '22 > 20', value: 'No discount – pay $45,000' },
      ] },
      { k: 'mistakes', items: ['Counting the invoice day as day 1. Count days AFTER the invoice date: Oct 2 → Oct 22 is exactly 20 days.', 'Giving the discount on the wrong side: a discount you RECEIVE reduces purchases; a discount you ALLOW reduces sales.'] },
    ],
    check: [
      { id: 'fcc1', topic: 'discounts', type: 'mcq', diff: 2, q: 'Orion Ltd bought $65,000 on Oct 3 with terms 2/30, n/60 and paid on Oct 22. How much cash did R-Logistics receive?', options: ['$65,000', '$63,700', '$61,750', '$64,350'], answer: 1, explain: 'Oct 3 → Oct 22 = 19 days, inside the 30-day discount period. Discount = 2% × $65,000 = $1,300. Cash = $65,000 − $1,300 = $63,700.' },
      { id: 'fcc2', topic: 'discounts', type: 'fill', diff: 1, q: 'Money customers owe the business for credit sales is called Accounts ________.', answer: ['receivable', 'receivables'], explain: 'Accounts Receivable (debtors) is an asset.' },
    ],
  },
  {
    id: 'f-accrual', level: 1, title: 'Accrual accounting and the matching principle', minutes: 15, topic: 'adjust',
    summary: 'Why revenue is recorded when earned and expenses when used up – the idea behind every adjusting entry.',
    sections: [
      { k: 'simple', text: 'Under [[cash accounting|cash-accounting]] you record things only when cash moves. Under [[accrual accounting|accrual-accounting]] you record revenue when it is **earned** and expenses when they are **used up**, whatever happens to the cash.\n\nThe [[matching principle|matching]] says: put each expense in the same period as the revenue it helped earn.' },
      { k: 'why', text: 'Australian businesses that report under accounting standards must use the accrual basis, because it shows the true profit of a period. Cash timing can make a good month look bad and a bad month look good.' },
      { k: 'example', title: 'Restaurant example', text: 'A restaurant pays a full year of insurance, $12,000, in January. Cash accounting would show a $12,000 expense in January and nothing for the rest of the year – January looks terrible. Accrual accounting shows **$1,000 insurance expense each month** – a fair picture.' },
      { k: 'example', title: 'Cash vs accrual in R-Logistics (October)', table: { head: ['Item', 'Cash basis would show', 'Accrual basis (your assignment)'], rows: [
        ['Insurance $6,000 for 18 months', '$6,000 expense', '$333.33 expense; $5,666.67 prepaid asset'],
        ['Salaries (worked all month, 1 week paid)', '$2,700 expense', '$12,420 expense; $9,720 owed'],
        ['Solaris pays $18,000 for November goods', '$18,000 revenue', '$0 revenue; $18,000 liability'],
        ['Credit sale to Vega $35,000 (unpaid)', '$0 revenue', '$35,000 revenue; $35,000 receivable'],
        ['Utilities bill $620 (unpaid)', '$0 expense', '$620 expense; $620 owed'],
      ] } },
      { k: 'terms', items: ['accrual', 'accrued-expense', 'deferral', 'prepaid-expense', 'unearned-revenue', 'revenue-recognition'] },
      { k: 'mistakes', items: ['Recording cash received in advance as revenue.', 'Expensing a prepayment all at once.', 'Ignoring costs used up but not yet billed or paid.'] },
    ],
    check: [
      { id: 'fa1', topic: 'adjust', type: 'mcq', diff: 2, q: 'Under accrual accounting, when is the Solaris $18,000 recognised as revenue?', options: ['31 October, when the cash arrives', 'In November, when the goods are delivered', 'Never – it is a loan', 'When the invoice is printed'], answer: 1, explain: 'Revenue is recognised when the goods are delivered (earned). Until then it is unearned revenue, a liability.' },
      { id: 'fa2', topic: 'adjust', type: 'tf', diff: 1, q: 'The matching principle means expenses are recorded in the same period as the revenues they helped earn.', answer: true, explain: 'True – that is exactly the matching principle.' },
    ],
  },
  {
    id: 'f-statements', level: 1, title: 'The financial statements and how they link', minutes: 15, topic: 'is',
    summary: 'Income statement, statement of owner’s equity and balance sheet – and the order you prepare them.',
    sections: [
      { k: 'simple', text: 'Your assignment produces three statements:\n- **[[Income statement|income-statement]]** – revenue − expenses = profit or loss **for a period** (October).\n- **[[Statement of owner’s equity|soe]]** – opening capital + contributions + profit − drawings = closing capital.\n- **[[Balance sheet|balance-sheet]]** – assets, liabilities and equity **at one date** (31 October).' },
      { k: 'diagram', name: 'statements' },
      { k: 'why', text: 'They must be prepared in this order because each one feeds the next: the net profit (or loss) flows into owner’s equity, and closing owner’s equity flows into the balance sheet. That link is what the viva often tests.' },
      { k: 'assignment', text: 'R-Logistics: net loss **($3,053.33)** → owner’s equity $210,000 − $3,053.33 = **$206,946.67** → balance sheet equity $206,946.67, which equals net assets ($320,286.67 − $113,340.00).' },
      { k: 'mistakes', items: ['Putting a balance-sheet item (e.g. Prepaid Insurance) on the income statement.', 'Dating the balance sheet “for the month ended” – it is “as at 31 October 2025”.', 'Forgetting to carry the profit or loss into equity, so the balance sheet does not balance.'] },
    ],
    check: [
      { id: 'fs1', topic: 'is', type: 'mcq', diff: 1, q: 'Which statement shows the position at ONE date?', options: ['Income statement', 'Balance sheet', 'Statement of owner’s equity'], answer: 1, explain: 'The balance sheet is a snapshot “as at” a date. The other two cover a period.' },
      { id: 'fs2', topic: 'bs', type: 'mcq', diff: 2, q: 'The net loss of $3,053.33 affects the balance sheet by…', options: ['Increasing liabilities', 'Reducing owner’s equity', 'Reducing cash only', 'It does not affect the balance sheet'], answer: 1, explain: 'Profit belongs to the owner. A loss reduces owner’s equity from $210,000 to $206,946.67.' },
    ],
  },
  {
    id: 'f-cycle', level: 1, title: 'The accounting cycle – a map of your assignment', minutes: 10, topic: 'tb',
    summary: 'The steps from transaction to post-closing trial balance, and which assignment task matches each step.',
    sections: [
      { k: 'simple', text: 'The accounting cycle is the set of steps a business repeats every period. Your assignment walks through the whole cycle once.' },
      { k: 'diagram', name: 'cycle' },
      { k: 'example', title: 'Cycle step → your assignment', table: { head: ['Step', 'What you do', 'Assignment task / sheet'], rows: [
        ['1. Analyse transactions', 'Decide accounts and debit/credit', 'Transactions sheet'],
        ['2. Journalise', 'Record in the general journal', 'Task 1 – General Journals (GJ1–GJ17)'],
        ['3. Post', 'Copy to ledger accounts', 'Task 2 – General Ledger'],
        ['4. Unadjusted trial balance', 'List balances, check Dr = Cr', 'Task 3 – $408,740'],
        ['5. Adjusting entries', 'Accruals, deferrals, depreciation, unrecorded items', 'Task 4 – AJ1–AJ6'],
        ['6. Worksheet & adjusted TB', 'Combine and check again', 'Tasks 5–6 – $436,760'],
        ['7. Financial statements', 'IS, owner’s equity, BS', 'Task 6'],
        ['8. Closing entries', 'Reset temporary accounts', 'Task 7 – CE1–CE3'],
        ['9. Post-closing trial balance', 'Only permanent accounts', 'Task 7 – $320,586.67'],
      ] } },
    ],
    check: [
      { id: 'fy1', topic: 'tb', type: 'mcq', diff: 1, q: 'Which comes FIRST?', options: ['Posting to the ledger', 'Recording in the journal', 'Preparing the trial balance', 'Closing entries'], answer: 1, explain: 'Transactions are recorded in the journal first, then posted to the ledger.' },
      { id: 'fy2', topic: 'closing', type: 'mcq', diff: 2, q: 'Which step happens AFTER the financial statements are prepared?', options: ['Adjusting entries', 'Unadjusted trial balance', 'Closing entries', 'Journalising'], answer: 2, explain: 'Closing entries are made after the statements, then the post-closing trial balance is prepared.' },
    ],
  },
];
