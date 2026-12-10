"""End-to-end smoke test of the built site with headless Chrome.
Run:  npx vite preview --port 4173   (in another terminal)
      python3 scripts/e2e_test.py [base_url] [chrome_path]
"""
import sys, re
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173/'
CHROME = sys.argv[2] if len(sys.argv) > 2 else None
ROUTES = ['', 'lessons', 'assignment', 'practice', 'quiz', 'flashcards', 'simulators', 'exam', 'youtube', 'glossary', 'progress']
results, errors = [], []

def ok(name, cond):
    results.append((name, bool(cond)))
    print(('PASS ' if cond else 'FAIL ') + name)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME) if CHROME else p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1280, 'height': 900})
    page = ctx.new_page()
    page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    page.on('pageerror', lambda e: errors.append(str(e)))

    for r in ROUTES:
        page.goto(BASE + '#/' + r); page.wait_for_timeout(250)
        ok(f'route /{r} renders a heading', page.locator('main h1').count() > 0)

    # every lesson and task page renders
    import json, subprocess
    ids = json.loads(subprocess.check_output(['node', '-e', "import('./src/data/curriculum.js').then(m=>console.log(JSON.stringify(m.LESSONS.map(l=>l.id))))"]).decode())
    tasks = ['task1', 'task2', 'task3', 'task4', 'task5', 'task6', 'task7', 'partB']
    bad = []
    for i in ids:
        page.goto(BASE + '#/lesson/' + i); page.wait_for_timeout(120)
        if page.locator('main h1').inner_text() == 'Lesson not found': bad.append(i)
    ok(f'all {len(ids)} lessons render', not bad)
    for t in tasks:
        page.goto(BASE + '#/assignment/' + t); page.wait_for_timeout(150)
        page.get_by_role('button', name=re.compile('Reveal')).click(); page.wait_for_timeout(150)
        ok(f'{t} solution reveals', page.locator('section.lsec').nth(4).locator('.card, table, .je').count() > 0)

    # lesson: answer a question, mark complete, persistence after reload
    page.goto(BASE + '#/lesson/f-drcr'); page.wait_for_timeout(200)
    q = page.locator('form.qcard').first
    q.locator('button.option').first.click(); q.get_by_role('button', name='Check answer').click()
    ok('quiz gives feedback', q.locator('.feedback').count() == 1)
    page.get_by_role('button', name=re.compile('Done – next lesson')).click(); page.wait_for_timeout(200)
    ok('“Done – next lesson” moves on', '/lesson/f-cashcredit' in page.url)
    page.goto(BASE + '#/lesson/f-drcr'); page.reload(); page.wait_for_timeout(300)
    ok('lesson completion persists after refresh', page.locator('.done-note').count() > 0)
    page.goto(BASE + '#/'); page.wait_for_timeout(200)
    ok('home shows lesson progress', '1 of 33 lessons done' in page.inner_text('main'))

    # wrong answer → try a similar question
    page.goto(BASE + '#/lesson/f-equation'); page.wait_for_timeout(200)
    q = page.locator('form.qcard').first
    q.locator('input.text-input').fill('1'); q.get_by_role('button', name='Check answer').click()
    ok('wrong answer shows correct answer', 'Correct answer' in q.inner_text())
    q.get_by_role('button', name='Try a similar question').click(); page.wait_for_timeout(100)
    ok('similar question loads', q.get_by_role('button', name='Check answer').count() == 1)

    # glossary popover
    page.goto(BASE + '#/lesson/f-elements'); page.wait_for_timeout(200)
    page.locator('button.term').first.click()
    ok('glossary popover opens', page.locator('.term-pop').count() == 1)

    # flashcards
    page.goto(BASE + '#/flashcards'); page.wait_for_timeout(200)
    page.locator('button.flashcard').click(); page.get_by_role('button', name='Difficult').click(); page.wait_for_timeout(100)
    ok('flashcard rated', 'Reviewed this session: 1' in page.inner_text('main'))

    # simulators: open every tab
    page.goto(BASE + '#/simulators'); page.wait_for_timeout(200)
    sel = page.locator('#sim-select')
    vals = sel.locator('option').evaluate_all('os => os.map(o => o.value)')
    for v in vals:
        sel.select_option(v); page.wait_for_timeout(120)
    ok('all simulators open', len(vals) == 10)
    sel.select_option('equation'); page.get_by_role('button', name='Apply').click()
    ok('equation simulator balances', 'The equation balances' in page.inner_text('main'))
    sel.select_option('scenario'); page.locator('input[type=number]').first.fill('10000'); page.wait_for_timeout(150)
    ok('scenario explorer recalculates (profit $6,946.67)', '$6,946.67' in page.inner_text('main'))

    # journal simulator: enter the correct answer for scenario 1
    sel.select_option('journal'); page.wait_for_timeout(150)
    rows = page.locator('table.je-input tbody tr')
    rows.nth(0).locator('select').select_option('Cash'); rows.nth(0).locator('input').nth(0).fill('15000')
    rows.nth(1).locator('select').select_option("Owner's Capital"); rows.nth(1).locator('input').nth(1).fill('15000')
    page.get_by_role('button', name='Check entry').click()
    ok('journal simulator accepts correct entry', 'Correct entry' in page.inner_text('main'))

    # mock exam: answer everything and submit
    page.goto(BASE + '#/exam'); page.wait_for_timeout(200)
    page.get_by_role('button', name='Start the exam').click(); page.wait_for_timeout(200)
    for qd in page.locator('.exam-q').all():
        if qd.locator('button.option').count(): qd.locator('button.option').first.click()
        elif qd.locator('select').count():
            for s in qd.locator('select').all(): s.select_option(index=1)
        else: qd.locator('input').fill('100')
    page.get_by_role('button', name='Submit exam').click(); page.wait_for_timeout(300)
    ok('mock exam produces a result', 'Your result' in page.inner_text('main'))

    # dark mode + progress page persistence
    page.goto(BASE + '#/progress'); page.wait_for_timeout(150)
    page.locator('.theme-btn').click(); page.reload(); page.wait_for_timeout(200)
    ok('dark mode persists', page.evaluate("document.documentElement.dataset.theme") == 'dark')

    # mobile layout
    m = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True).new_page()
    m.on('pageerror', lambda e: errors.append(str(e)))
    m.goto(BASE + '#/'); m.wait_for_timeout(300)
    ok('mobile bottom tab bar visible', m.locator('.tabbar').is_visible())
    m.screenshot(path='/tmp/mobile-home.png')
    m.get_by_role('button', name='More').click(); m.wait_for_timeout(200)
    ok('mobile “More” sheet opens', m.locator('.more-sheet').is_visible())
    m.screenshot(path='/tmp/mobile-menu.png')
    m.locator('.tabbar .tab-link', has_text='Assignment').click(); m.wait_for_timeout(300)
    widths = m.evaluate("document.documentElement.scrollWidth")
    ok(f'no horizontal overflow on mobile (scrollWidth={widths})', widths <= 392)
    m.screenshot(path='/tmp/mobile-assignment.png', full_page=False)
    page.goto(BASE + '#/'); page.wait_for_timeout(200); page.screenshot(path='/tmp/desktop-dashboard.png')
    page.goto(BASE + '#/lessons'); page.wait_for_timeout(200); page.screenshot(path='/tmp/desktop-lessons.png')
    page.goto(BASE + '#/lesson/a-inventory'); page.wait_for_timeout(200); page.screenshot(path='/tmp/desktop-lesson.png', full_page=False)
    b.close()

print('\nConsole errors:', errors or 'none')
fails = [n for n, c in results if not c]
print(f'{len(results) - len(fails)}/{len(results)} checks passed')
sys.exit(1 if fails or errors else 0)
