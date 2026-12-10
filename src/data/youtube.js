// YouTube learning guide. Every "video" entry below was checked against YouTube itself on 10 Dec 2026
// (title + channel via the video page or YouTube's oEmbed service). Durations marked "verified" were read
// from the YouTube page; "listing" durations come from YouTube search listings quoted by other sites;
// "–" means the length could not be verified. Topics without a verified video get a labelled SEARCH link.
const yt = (id) => `https://www.youtube.com/watch?v=${id}`;
const search = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const YT_SECTIONS = [
  {
    id: 'start', title: '0. Start here – the big picture', level: 'Foundation',
    items: [
      { kind: 'video', order: 1, title: 'ACCOUNTING BASICS: a Guide to (Almost) Everything', channel: 'Accounting Stuff', url: yt('yYX4bvQSqbo'), duration: '≈14:13', durNote: 'listing', format: 'Short overview', teaches: 'Follows one simple example through all 8 steps of the accounting cycle – equation, debits/credits, T-accounts, trial balance, adjustments, statements and closing.', why: 'The best single “map” of your whole assignment before you dive into details.', lessons: ['f-what', 'f-cycle'], tasks: ['All tasks'] },
      { kind: 'video', order: 2, title: 'LEARN ACCOUNTING in Under 5 Hours!', channel: 'Accounting Stuff', url: yt('gPBhGkBN30s'), duration: '≈4:50:00', durNote: 'listing', format: 'Full-length course', teaches: 'A compilation of the channel’s beginner tutorials covering most of financial accounting.', why: 'Use it as a reference course – jump to the chapter you are stuck on rather than watching it all at once.', lessons: ['f-what', 'f-cycle', 'b-exam'], tasks: ['All tasks'] },
    ],
  },
  {
    id: 'fund', title: '1. Accounting fundamentals', level: 'Foundation',
    items: [
      { kind: 'video', order: 3, title: 'The ACCOUNTING EQUATION For BEGINNERS', channel: 'Accounting Stuff', url: yt('56xscQ4viWE'), duration: '≈4:58', durNote: 'listing', format: 'Short lesson', teaches: 'Assets = Liabilities + Equity and how transactions keep it in balance.', why: 'The equation is why your balance sheet must balance ($320,286.67 = $113,340 + $206,946.67).', lessons: ['f-equation', 'f-elements'], tasks: ['Task 6'] },
      { kind: 'video', order: 4, title: 'ACCOUNTING BASICS: Debits and Credits Explained', channel: 'Accounting Stuff', url: yt('VhwZ9t2b3Zk'), duration: '5:44', durNote: 'verified', format: 'Short lesson', teaches: 'What debits and credits really are and the DEALER memory aid.', why: 'Every entry in Task 1 depends on getting debit and credit right.', lessons: ['f-drcr'], tasks: ['Task 1'] },
      { kind: 'video', order: 5, title: 'Debits and credits DC ADE LER', channel: 'The Finance Storyteller', url: yt('b93KBmcXanI'), duration: '–', durNote: 'unverified', format: 'Short lesson', teaches: 'A second way to remember the debit and credit rules.', why: 'If DEALER didn’t click, this alternative explanation often does.', lessons: ['f-drcr'], tasks: ['Task 1'] },
      { kind: 'video', order: 6, title: 'Accrual Accounting: How it Works & Why it’s #1!', channel: 'Accounting Stuff', url: yt('C8UuX75ZarU'), duration: '–', durNote: 'unverified', format: 'Short lesson', teaches: 'Accrual vs cash basis and the matching principle.', why: 'Explains WHY you made the salary, insurance and Solaris adjustments.', lessons: ['f-accrual'], tasks: ['Task 4'] },
      { kind: 'search', order: 7, title: 'SEARCH: accounting concepts – business entity, going concern, historical cost', url: search('accounting concepts business entity going concern historical cost monetary unit'), format: 'YouTube search', teaches: 'Short videos on the basic accounting assumptions and principles.', why: 'No single verified video covered all of these concepts; pick one from a reputable educational channel.', lessons: ['f-concepts'], tasks: ['Viva'] },
    ],
  },
  {
    id: 'record', title: '2. Recording transactions (Task 1 and Task 2)', level: 'Assignment',
    items: [
      { kind: 'video', order: 8, title: 'How JOURNAL ENTRIES Work (in Accounting)', channel: 'Accounting Stuff', url: yt('Y-_Q3rANyxU'), duration: '≈6:49', durNote: 'listing', format: 'Worked example', teaches: 'Journal entry format, checking an entry balances, and worked examples.', why: 'Directly supports the 40% of Part A marks for the general journal.', lessons: ['a-journal', 'a-funding', 'a-sales', 'a-expenses'], tasks: ['Task 1'] },
      { kind: 'video', order: 9, title: 'GENERAL LEDGER: Visual Guide to Posting Journals', channel: 'Accounting Stuff', url: yt('Fu8zGee1SZw'), duration: '–', durNote: 'unverified', format: 'Short lesson', teaches: 'What the general ledger is and how journals are posted to it.', why: 'Shows exactly what Task 2 (ledger accounts) is doing.', lessons: ['a-ledger'], tasks: ['Task 2'] },
      { kind: 'video', order: 10, title: 'Inventory Systems: Perpetual vs Periodic', channel: 'Accounting Stuff', url: yt('tAJ8mRfffJ8'), duration: '–', durNote: 'unverified', format: 'Short lesson', teaches: 'The difference between periodic and perpetual inventory systems.', why: 'Your template requires the PERIODIC system – this explains why Purchases is used.', lessons: ['a-inventory', 'b-perpetual', 'a-judgement'], tasks: ['Task 1', 'Task 6'] },
      { kind: 'video', order: 11, title: 'Purchasing inventory: periodic and perpetual journal entries', channel: 'Kristin Ingram', url: yt('cEXK9nUz5sM'), duration: '–', durNote: 'unverified', format: 'Worked example', teaches: 'Journal entries for inventory purchases, returns, payments and purchase discounts under both systems.', why: 'Mirrors GJ5, GJ6, GJ11 and GJ15 in your assignment.', lessons: ['a-inventory', 'a-discounts'], tasks: ['Task 1'] },
      { kind: 'video', order: 12, title: 'Purchase Discounts Under the Perpetual and Periodic Inventory Methods', channel: 'Professor Capko', url: yt('n7lXjbzOWq4'), duration: '–', durNote: 'unverified', format: 'Worked example', teaches: 'How to journalise purchase discounts under both inventory methods.', why: 'Explains the Discount Received account used for the C.O.D. purchase (GJ6).', lessons: ['a-discounts'], tasks: ['Task 1'] },
      { kind: 'video', order: 13, title: 'Cash Discounts Explained: 2/10, n/30, EOM & ROG', channel: 'Meliora | Dr. Mers', url: yt('6u36Rqu5oC4'), duration: '–', durNote: 'unverified', format: 'Short lesson', teaches: 'How to read credit terms such as 2/10, n/30 and work out discount deadlines.', why: 'Helps you explain why Orion got a discount and Apex did not.', lessons: ['f-cashcredit', 'a-discounts'], tasks: ['Task 1', 'Viva'] },
    ],
  },
  {
    id: 'tb', title: '3. Trial balances (Task 3)', level: 'Assignment',
    items: [
      { kind: 'video', order: 14, title: 'The TRIAL BALANCE Explained (Full Example!)', channel: 'Accounting Stuff', url: yt('3_PfoTzSCQE'), duration: '7:36', durNote: 'verified', format: 'Worked example', teaches: 'Building a trial balance from T-accounts and why a balanced trial balance can still contain errors.', why: 'Matches your unadjusted ($408,740), adjusted ($436,760) and post-closing ($320,586.67) trial balances.', lessons: ['a-tb', 'b-errors'], tasks: ['Task 3', 'Task 6', 'Task 7'] },
    ],
  },
  {
    id: 'adj', title: '4. Adjusting entries (Task 4)', level: 'Assignment',
    items: [
      { kind: 'video', order: 15, title: 'A Complete Guide to Adjusting Entries', channel: 'Accounting Stuff', url: yt('mrJdVh5MmKI'), duration: '≈45 min', durNote: 'listing', format: 'Full-length lesson', teaches: 'Prepaid expenses, deferred revenue, accrued expenses and accrued revenue with examples.', why: 'Covers every type of adjustment in AJ1–AJ6 (insurance, Solaris, salaries).', lessons: ['a-adjust', 'a-adjust-calc'], tasks: ['Task 4'] },
      { kind: 'video', order: 16, title: 'STRAIGHT LINE Method of Depreciation in 3 Steps!', channel: 'Accounting Stuff', url: yt('iruD9KTNnNc'), duration: '≥5:52', durNote: 'timestamps', format: 'Worked example', teaches: 'Calculating straight-line depreciation in three steps.', why: 'Explains where a figure like the $300 monthly depreciation (AJ3) comes from.', lessons: ['b-depreciation', 'a-adjust'], tasks: ['Task 4'] },
      { kind: 'search', order: 17, title: 'SEARCH: supplies adjusting entry (supplies used vs supplies on hand)', url: search('supplies adjusting entry supplies on hand supplies expense'), format: 'YouTube search', teaches: 'Worked examples of the supplies adjustment.', why: 'Practise the exact calculation behind AJ2 ($3,700 − $1,600 = $2,100).', lessons: ['a-adjust-calc'], tasks: ['Task 4'] },
      { kind: 'search', order: 18, title: 'SEARCH: accrued salaries adjusting entry (days worked not paid)', url: search('accrued salaries adjusting entry days worked not paid'), format: 'YouTube search', teaches: 'Worked examples of accruing wages for days worked but unpaid.', why: 'Practise the method behind AJ6.', lessons: ['a-adjust-calc'], tasks: ['Task 4'] },
    ],
  },
  {
    id: 'ws', title: '5. The worksheet (Task 5)', level: 'Assignment',
    items: [
      { kind: 'video', order: 19, title: 'A Simple 10-Column Worksheet', channel: 'Russell Jacobus', url: yt('8ds9D3Z3sQg'), duration: '–', durNote: 'unverified', format: 'Worked example', teaches: 'A step-by-step 10-column worksheet with two adjusting entries.', why: 'Shows the same five column pairs as your Worksheet sheet.', lessons: ['a-worksheet'], tasks: ['Task 5'] },
      { kind: 'search', order: 20, title: 'SEARCH: 10-column worksheet net loss periodic inventory', url: search('10 column worksheet net loss merchandising periodic inventory ending inventory'), format: 'YouTube search', teaches: 'Worksheets for a merchandising business with a net loss and closing inventory.', why: 'Your worksheet shows a loss and uses the periodic system – look for an example with both.', lessons: ['a-worksheet'], tasks: ['Task 5'] },
    ],
  },
  {
    id: 'fs', title: '6. Financial statements (Task 6 and Part B)', level: 'Assignment',
    items: [
      { kind: 'video', order: 21, title: 'FINANCIAL STATEMENTS: all the basics in 8 MINS!', channel: 'Accounting Stuff', url: yt('Fi1wkUczuyk'), duration: '9:05', durNote: 'verified', format: 'Short overview', teaches: 'The balance sheet, income statement and cash flow statement with one worked example.', why: 'Quick revision before your presentation.', lessons: ['f-statements'], tasks: ['Task 6', 'Part B'] },
      { kind: 'video', order: 22, title: 'The INCOME STATEMENT for BEGINNERS', channel: 'Accounting Stuff', url: yt('0--AvwZabIQ'), duration: '5:09', durNote: 'verified', format: 'Worked example', teaches: 'Building a basic and a detailed income statement.', why: 'Supports Slide 2 of your presentation and the income statement in Task 6.', lessons: ['a-is'], tasks: ['Task 6', 'Part B'] },
      { kind: 'video', order: 23, title: 'The BALANCE SHEET for BEGINNERS (Full Example)', channel: 'Accounting Stuff', url: yt('CMv1zlZhb4Q'), duration: '–', durNote: 'unverified', format: 'Worked example', teaches: 'What a balance sheet is and how to build one from a trial balance.', why: 'Supports Slide 3 and the balance sheet in Task 6.', lessons: ['a-bs'], tasks: ['Task 6', 'Part B'] },
      { kind: 'search', order: 24, title: 'SEARCH: multi-step income statement merchandising cost of goods sold periodic', url: search('multi-step income statement merchandising company cost of goods sold periodic'), format: 'YouTube search', teaches: 'Income statements that show net sales, cost of sales and gross profit – the “functional” format.', why: 'The rubric rewards the retailer’s functional approach.', lessons: ['a-is'], tasks: ['Task 6'] },
      { kind: 'search', order: 25, title: 'SEARCH: statement of owner’s equity sole proprietor', url: search("statement of owner's equity sole proprietorship"), format: 'YouTube search', teaches: 'How opening capital, profit or loss and drawings give closing capital.', why: 'Task 6 asks for this statement.', lessons: ['a-oe'], tasks: ['Task 6'] },
    ],
  },
  {
    id: 'close', title: '7. Closing the books (Task 7)', level: 'Assignment',
    items: [
      { kind: 'video', order: 26, title: 'CLOSING ENTRIES: Everything You Need To Know', channel: 'Accounting Stuff', url: yt('e1z2lpdQyGQ'), duration: '13:58', durNote: 'verified', format: 'Worked example', teaches: 'Temporary vs permanent accounts and posting closing entries step by step.', why: 'Directly explains CE1–CE3 and the post-closing trial balance.', lessons: ['a-closing'], tasks: ['Task 7'] },
    ],
  },
  {
    id: 'beyond', title: '8. Beyond the assignment', level: 'Beyond',
    items: [
      { kind: 'video', order: 27, title: 'FINANCIAL RATIOS: How to Analyze Financial Statements', channel: 'Accounting Stuff', url: yt('3W_LwpeG8c8'), duration: '–', durNote: 'unverified', format: 'Short lesson', teaches: 'Profitability, liquidity and leverage ratios.', why: 'The brief gives extra marks for ratio analysis in your presentation.', lessons: ['b-ratios', 'a-viva'], tasks: ['Part B'] },
      { kind: 'video', order: 28, title: 'The GST and making GST Entries', channel: 'Bernd Meyer', url: yt('5oF2Ul1Oof0'), duration: '–', durNote: 'unverified', format: 'Worked example', teaches: 'Background to Australian GST, calculating it, and recording GST in the general journal.', why: 'The brief mentions GST – be ready if asked how entries would change.', lessons: ['b-gst'], tasks: ['Viva'] },
      { kind: 'video', order: 29, title: 'Calculating GST', channel: 'McClatchey Maths', url: yt('rNF7YGPWj4M'), duration: '–', durNote: 'unverified', format: 'Short lesson', teaches: 'What GST is in Australia and how to calculate GST payable.', why: 'Quick practice on the 10% arithmetic.', lessons: ['b-gst'], tasks: ['Viva'] },
      { kind: 'search', order: 30, title: 'SEARCH: special journals and subsidiary ledgers (sales journal, cash receipts journal)', url: search('special journals subsidiary ledger sales journal cash receipts journal'), format: 'YouTube search', teaches: 'How businesses split transactions into special journals.', why: 'The rubric mentions special journals.', lessons: ['b-special'], tasks: ['Viva'] },
      { kind: 'search', order: 31, title: 'SEARCH: errors not revealed by the trial balance', url: search('errors not revealed by trial balance omission commission principle'), format: 'YouTube search', teaches: 'Error types and correcting entries.', why: 'Common exam question.', lessons: ['b-errors'], tasks: ['Exam'] },
    ],
  },
];

export const YT_ALL = YT_SECTIONS.flatMap((s) => s.items.map((i) => ({ ...i, section: s.title })));
