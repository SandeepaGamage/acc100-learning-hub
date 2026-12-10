"""Builds public/Principles-of-Accounting-YouTube-Learning-Guide.pdf and .md from src/data/youtube.js.
Usage:  node -e "import('./src/data/youtube.js').then(m=>require('fs').writeFileSync('yt.json',JSON.stringify(m.YT_SECTIONS)))"
        node -e "import('./src/data/curriculum.js').then(m=>require('fs').writeFileSync('lessons.json',JSON.stringify(Object.fromEntries(m.LESSONS.map(l=>[l.id,l.title])))))"
        python3 scripts/make_youtube_guide.py yt.json lessons.json public/
"""
import json, sys, html
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, PageBreak

sections = json.load(open(sys.argv[1]))
lessons = json.load(open(sys.argv[2]))
out = sys.argv[3].rstrip('/') + '/'
TITLE = 'Principles of Accounting – Complete YouTube Learning Guide'
DUR = {'verified': 'read on the YouTube page', 'listing': 'from a YouTube search listing', 'timestamps': 'from the video’s chapter timestamps', 'unverified': 'not verified'}

# ---------------- Markdown
md = [f'# {TITLE}', '', 'Companion to the ACC100 Learning Hub (R-Logistics Pty Ltd, October 2025 assignment).', '',
      'Every **video** link was checked on YouTube on 10 December 2026 (title and channel). Where no suitable video could be verified, a clearly labelled **YouTube search link** is given instead – nothing has been invented.',
      'Duration key: plain time = read on the YouTube page · ≈ = from a YouTube search listing · ≥ = from chapter timestamps · – = not verified. Videos can be removed by their owners at any time.', '']
for s in sections:
    md += [f'## {s["title"]}  ({s["level"]})', '']
    for v in s['items']:
        kind = 'YouTube search (not a single verified video)' if v['kind'] == 'search' else 'Video'
        md += [f'### {v["order"]}. {v["title"]}', '',
               f'- **Type:** {kind} – {v["format"]}',
               f'- **Link:** {v["url"]}']
        if v.get('channel'): md.append(f'- **Channel:** {v["channel"]}')
        if v['kind'] == 'video': md.append(f'- **Duration:** {v.get("duration","–")} ({DUR.get(v.get("durNote"),"")})')
        md += [f'- **What it teaches:** {v["teaches"]}', f'- **Why watch it:** {v["why"]}',
               f'- **Related lessons:** {", ".join(lessons.get(i, i) for i in v["lessons"])}',
               f'- **Assignment link:** {", ".join(v["tasks"])}', '']
open(out + 'Principles-of-Accounting-YouTube-Learning-Guide.md', 'w', encoding='utf-8').write('\n'.join(md))

# ---------------- PDF
ss = getSampleStyleSheet()
H1 = ParagraphStyle('H1', parent=ss['Title'], fontName='Helvetica-Bold', fontSize=19, leading=23, textColor=colors.HexColor('#1f6f5c'))
H2 = ParagraphStyle('H2', parent=ss['Heading2'], fontName='Helvetica-Bold', fontSize=13.5, textColor=colors.HexColor('#1f6f5c'), spaceBefore=10, spaceAfter=6)
B = ParagraphStyle('B', parent=ss['BodyText'], fontName='Helvetica', fontSize=9.6, leading=13)
S = ParagraphStyle('S', parent=B, fontSize=8.6, leading=11.5, textColor=colors.HexColor('#4a5753'))
T = ParagraphStyle('T', parent=B, fontName='Helvetica-Bold', fontSize=10.5, leading=13.5)
e = lambda t: html.escape(str(t))

story = [Paragraph(e(TITLE), H1), Paragraph('Companion to the ACC100 Learning Hub – R-Logistics Pty Ltd, October 2025 practice set', S), Spacer(1, 6),
         Paragraph('How to use this guide: watch the videos in the recommended order (the number before each title), alongside the matching lesson in the Learning Hub. '
                   'Every <b>video</b> link was checked on YouTube on 10 December 2026 (title and channel). Where no suitable single video could be verified, a clearly labelled '
                   '<b>YouTube search link</b> is given instead – nothing has been invented.', B), Spacer(1, 4),
         Paragraph('Duration key: plain time = read on the YouTube page · ≈ = from a YouTube search listing · ≥ = from chapter timestamps · – = not verified. Videos can be removed by their owners at any time.', S), Spacer(1, 8)]

# order overview table
rows = [[Paragraph('<b>#</b>', S), Paragraph('<b>Title</b>', S), Paragraph('<b>Channel / type</b>', S), Paragraph('<b>Length</b>', S)]]
for s in sections:
    for v in s['items']:
        rows.append([Paragraph(str(v['order']), S), Paragraph(e(v['title']), S), Paragraph(e(v.get('channel') or 'YouTube search'), S), Paragraph(e(v.get('duration', '') if v['kind'] == 'video' else 'search'), S)])
t = Table(rows, colWidths=[9*mm, 98*mm, 45*mm, 22*mm], repeatRows=1)
t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#dff0ea')), ('GRID', (0, 0), (-1, -1), .3, colors.HexColor('#c9d6d1')), ('VALIGN', (0, 0), (-1, -1), 'TOP')]))
story += [Paragraph('Recommended viewing order', H2), t, Spacer(1, 12)]

for s in sections:
    story.append(Paragraph(f'{e(s["title"])} <font size="9" color="#7c3aed">({e(s["level"])})</font>', H2))
    for v in s['items']:
        link = f'<link href="{e(v["url"])}" color="#1d4ed8"><u>{e(v["url"])}</u></link>'
        meta = []
        if v['kind'] == 'search': meta.append('<b>YouTube search link</b> (no single verified video)')
        else: meta.append(f'<b>Channel:</b> {e(v["channel"])}  ·  <b>Duration:</b> {e(v.get("duration","–"))} ({e(DUR.get(v.get("durNote"),""))})')
        meta.append(f'<b>Format:</b> {e(v["format"])}')
        block = [Paragraph(f'{v["order"]}. {e(v["title"])}', T), Paragraph(link, S), Paragraph('  ·  '.join(meta), S),
                 Paragraph(f'<b>What it teaches:</b> {e(v["teaches"])}', B), Paragraph(f'<b>Why watch it:</b> {e(v["why"])}', B),
                 Paragraph(f'<b>Related lessons:</b> {e(", ".join(lessons.get(i, i) for i in v["lessons"]))}  ·  <b>Assignment:</b> {e(", ".join(v["tasks"]))}', S), Spacer(1, 8)]
        story.append(KeepTogether(block))

def footer(c, d):
    c.saveState(); c.setFont('Helvetica', 7.5); c.setFillColor(colors.HexColor('#6b7a75'))
    c.drawString(18*mm, 10*mm, 'ACC100 Learning Hub – YouTube Learning Guide'); c.drawRightString(192*mm, 10*mm, f'Page {d.page}'); c.restoreState()

doc = SimpleDocTemplate(out + 'Principles-of-Accounting-YouTube-Learning-Guide.pdf', pagesize=A4, leftMargin=18*mm, rightMargin=18*mm, topMargin=16*mm, bottomMargin=16*mm, title=TITLE, author='ACC100 Learning Hub')
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print('written')
