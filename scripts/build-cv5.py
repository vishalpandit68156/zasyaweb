#!/usr/bin/env python3
"""
Regenerates src/components/cv5/homeHtml.ts from a rendered export of the
Version 5 canvas (see doc/brand-system.md). The homepage IS that markup:
every number, colour and spacing value is the design's own, so nothing can
drift. This script only (1) strips the design tool's bookkeeping attributes,
(2) points assets at /cv5/assets, and (3) wires the placeholder "#" links to
real routes.

usage: build-cv5.py <rendered-dom.html>   (body.innerHTML of the opened export)
"""
import re, sys, json, html as H

src = open(sys.argv[1]).read()
m = re.search(r'<div data-dc-tpl="\d+" style="font-family: Roboto', src)
s = src[m.start():]
# drop the two wrapper closings the dump ends with
s = re.sub(r'</div></div></div>\s*$', '</div>', s.strip())
s = re.sub(r' data-dc-tpl="\d+"', '', s)
s = s.replace('./assets/', '/cv5/assets/')
s = re.sub(r'<span class="sc-interp">(.*?)</span>', r'\1', s, flags=re.S)

BOOK = 'https://deskchime.com/book/zasyasolutions/discovery-call'
LINKS = {
  'zasyasolutions': '/', 'Book a value call →': BOOK, 'Discuss your systems →': BOOK,
  'Explore our work': '/case-studies/', 'See all case studies →': '/case-studies/',
  'Our full engineering process →': '/how-we-work/', 'Estimate a project →': '/estimate/',
  'Read the ecosystem story →': '/ecosystem/', 'All insights →': '/insights/',
  'Visit Zasya Foundation ↗': '/foundation/', 'Explore the ecosystem': '/ecosystem/',
  'Our story →': '/about/', 'Privacy': '/privacy-policy/', 'Terms': '/terms-and-conditions/', 'Refunds': '/refund-policy/',
  'Zasya Media ↗': 'https://www.zasyamedia.com/',
  'Custom Software': '/services/custom-software-development/', 'Web Development': '/services/web-development/',
  'Mobile Apps': '/services/mobile-app-development/', 'Internal Tools': '/services/internal-tools/',
  'Shopify Development': '/services/shopify-development/', 'UI / UX Design': '/services/ui-ux-design/',
  'Application Modernization': '/services/application-modernization/', 'DevOps & Cloud': '/services/devops-cloud/',
  'Performance Optimization': '/services/performance-optimization/', 'All services →': '/services/',
  'API Integrations': '/services/api-integrations/', 'Logistics': '/industries/logistics/',
  'The ecosystem model': '/ecosystem/', 'AI & Automation': '/services/ai-automation/',
  'Business Process Automation': '/services/business-process-automation/',
  'RAG & Knowledge Systems': '/services/rag-knowledge-systems/', 'MCP Server Development': '/services/mcp-server-development/',
  'Email marketing agency': '/email-marketing-agency/', 'Email Marketing Systems': '/services/email-marketing-systems/',
  'DialOnCloud': '/products/dialoncloud/', 'Technical SEO': '/services/technical-seo/',
  'Video Production': '/services/video-production/', 'Graphic Design': '/services/graphic-design/', 'Paid Ads': '/services/paid-ads-campaign-management/',
  'in': 'https://www.linkedin.com/company/zasya-solutions', 'X': 'https://x.com/zasyasolutions',
  'ig': 'https://www.instagram.com/zasyasolutions/', 'f': 'https://www.facebook.com/zasyasolutions/',
  'yt': 'https://www.youtube.com/@zasyasolutions',
}
PREFIX = [  # anchors whose text starts with a known thing
  ('Deskchime', '/products/deskchime/'), ('DialonCloud', '/products/dialoncloud/'), ('IamVector', '/products/iamvector/'),
  ('FolioRipple', '/products/folioripple/'),
  ('Find where dispatch-to-invoice', '/for/freight-operators/leak-audit/'),
  ('Production capacity that never', '/for/email-agencies/production-partnership/'),
  ('Find out which revenue-bearing', '/for/shopify-brands/flow-coverage/'),
  ('Welcome, checkout and post-purchase', '/for/shopify-brands/first-three-flows/'),
  ('Find where orders get stuck', '/for/shopify-brands/integration-audit/'),
  ('AI & AutomationRunning AI coding', '/insights/ai-coding-agents-in-an-existing-codebase/'),
  ('Email marketingEmail deliverability', '/insights/email-deliverability-before-volume/'),
  ('ProductWhat to require', '/insights/what-to-require-from-a-backend-team/'),
]
EXTERNAL = lambda h: h.startswith('http')

def fix_a(m):
    attrs, inner = m.group(1), m.group(2)
    href = re.search(r'href="([^"]*)"', attrs)
    href = href.group(1) if href else '#'
    text = H.unescape(re.sub(r'<[^>]+>', '', inner)).strip()
    new = None
    if href.startswith('https://zasyasolutions.com'):
        new = href.replace('https://zasyasolutions.com', '')
    elif href == '#':
        new = LINKS.get(text)
        if new is None:
            for p, u in PREFIX:
                if text.startswith(p): new = u; break
    if new is None: new = href
    attrs = re.sub(r'href="[^"]*"', f'href="{new}"', attrs)
    if EXTERNAL(new) and 'target=' not in attrs:
        attrs += ' target="_blank" rel="noopener"'
    return f'<a{attrs}>{inner}</a>'
s = re.sub(r'<a\b([^>]*)>(.*?)</a>', fix_a, s, flags=re.S)

# top nav labels are plain spans; make them the real destinations
NAV = {'Build':'/services/custom-software-development/','Connect':'/services/api-integrations/','Automate':'/services/ai-automation/',
       'Grow':'/email-marketing-agency/','Logistics':'/industries/logistics/','Ecommerce':'/industries/ecommerce/','Work':'/case-studies/','Company':'/about/'}
def navfix(m):
    block = m.group(0)
    for k, v in NAV.items():
        block = block.replace(f'<span>{k}</span>', f'<a href="{v}">{k}</a>')
    return block
s = re.sub(r'<div class="mono"[^>]*letter-spacing: 0\.04em[^>]*>.*?</div>', navfix, s, count=1, flags=re.S)

s = s.replace('`', '\\`').replace('${', '\\${').replace('\\', '\\\\') if False else s
# Owner's call (2026-12-28): the footer's background grid lines sit at 10%, not the artboard's 21%.
fi = s.index('<footer')
s = s[:fi] + s[fi:].replace('opacity: 0.21;', 'opacity: 0.1;', 1)

# Owner's call (2026-12-28): same for the hero banner's grid.
hs = s.index('<section')
s = s[:hs] + s[hs:].replace('opacity: 0.21;', 'opacity: 0.1;', 1)

# Owner's addition (2026-12-28): the glass-stack illustration leads the "One connected system" card.
CARD = 'background: repeating-radial-gradient(circle at 50% 120%, rgba(6, 32, 26, 0.035) 0px, rgba(6, 32, 26, 0.035) 1px, transparent 1px, transparent 28px);">'
assert s.count(CARD) == 1
s = s.replace(CARD, CARD + '<img src="/cv5/assets/glass-stack.png" alt="" width="1374" height="1145" '
    'style="display:block;margin:-8px auto 20px;width:100%;max-width:400px;height:auto;mix-blend-mode:multiply">')

# Owner's call (2026-12-28): the card keeps only the illustration. Drop the
# Storefront/Operations/Customers/Partners boxes, the connector and "One connected system".
import re as _re
_i = s.index('glass-stack.png'); _a = s.index('>', _i) + 1
_d, _p = 1, _a
for _m in _re.finditer(r'<div\b|</div>', s[_a:]):
    _d += 1 if _m.group(0) == '<div' else -1
    if _d == 0: _p = _a + _m.start(); break
s = s[:_a] + s[_p:]

# Owner's call (2026-12-28): the accordion starts with every step closed.
_a = s.index('aria-expanded="true"')
_b = s.rindex('<div', 0, _a)          # the open step's wrapper
_e = s.index('aria-expanded="false"', _a)
_seg = s[_b:_e]
_seg = (_seg.replace('aria-expanded="true"', 'aria-expanded="false"')
        .replace('border-left: 2px solid rgb(16, 217, 163)', 'border-left: 2px solid rgba(6, 32, 26, 0.1)')
        .replace('color: rgb(6, 32, 26); transition: color', 'color: rgba(11, 42, 34, 0.66); transition: color')
        .replace('grid-template-rows: 1fr; opacity: 1;', 'grid-template-rows: 0fr; opacity: 0;'))
s = s[:_b] + _seg + s[_e:]

# Owner's call (2026-12-28): the section read as empty. Each step becomes a row with its keywords
# and a plus icon (styles in cv5.css), and the illustration card gets the four layer chips.
_TAGS = ['Custom · Web · Mobile · Shopify', 'ERP · WMS · TMS · CRM · EDI', 'AI · MCP', 'Email · SMS · Calls · Creative']
_ITEM = '<div style="padding: 14px 0px 14px 18px; border-left: 2px solid rgba(6, 32, 26, 0.1); transition: border-color 0.4s;">'
assert s.count(_ITEM) == 4
s = s.replace(_ITEM, '<div class="cv5-acc">')
_k = [0]
def _btn(m):
    i = _k[0]; _k[0] += 1
    inner = m.group(1)
    return ('<button class="cv5-acc-btn" aria-expanded="false">' + inner +
            '<span class="mono cv5-acc-tag">' + _TAGS[i] + '</span><span class="cv5-acc-plus" aria-hidden="true"></span></button>')
s = _re.sub(r'<button aria-expanded="false" style="[^"]*">(.*?)</button>', _btn, s, flags=_re.S)
assert _k[0] == 4
s = s.replace('<div style="margin-top: 24px; display: flex; flex-direction: column; min-height: 368px;">',
              '<div class="cv5-acc-list" style="margin-top: 28px;">')
_img = s.index('glass-stack.png'); _end = s.index('>', _img) + 1
_chips = ''.join(f'<span class="mono cv5-chip"><i></i>{n}</span>' for n in ['Experience', 'Operations', 'Data', 'Growth'])
s = s[:_end] + '<div class="cv5-chips">' + _chips + '</div>' + s[_end:]

# Owner's call (2026-12-28): reference layout — big list rows, click opens the text and the image changes
# beside it. The one illustration is shown whole when nothing is open, and as a close-up per step
# (crops of the same artwork, positioned in cv5.css), so no new artwork is needed.
_s0 = s.index('<img src="/cv5/assets/glass-stack.png"'); _s1 = s.index('>', _s0) + 1
s = s[:_s0] + ('<div class="cv5-stage" data-step="none" role="img" aria-label="Layered glass illustration of a connected software stack">'
               '<i class="cv5-ly cv5-ly-all"></i><i class="cv5-ly cv5-ly-0"></i><i class="cv5-ly cv5-ly-1"></i>'
               '<i class="cv5-ly cv5-ly-2"></i><i class="cv5-ly cv5-ly-3"></i></div>') + s[_s1:]
s = s.replace('<span class="cv5-acc-plus" aria-hidden="true"></span>', '<span class="cv5-acc-arrow" aria-hidden="true"></span>')

# Owner's call (2026-12-28): the card becomes the photo collage (src/components/cv5/collage.html,
# from the canvas's Version 9). Panels are crops of /cv5/assets/team.jpg; swap that file, or the
# per-panel <img src>, to change the photography. No card chrome: a light dot/arc pattern sits behind.
_a = s.index('<div class="cv5-stage"'); _d, _e = 0, _a
for _m in _re.finditer(r'<div\b|</div>', s[_a:]):
    _d += 1 if _m.group(0) == '<div' else -1
    if _d == 0: _e = _a + _m.end(); break
s = s[:_a] + open('src/components/cv5/collage.html').read() + s[_e:]
s = _re.sub(r'<div class="cv5-chips">.*?</div>', '', s, count=1, flags=_re.S)
_c = s.index('<div aria-hidden="true" style="flex: 1 1 calc(50% - 28px)')
_c2 = s.index('>', _c)
s = s[:_c] + '<div aria-hidden="true" style="flex: 1 1 calc(50% - 28px); min-width: 0; display: flex; justify-content: center; align-items: center; padding: 0">' + s[_c2+1:]

# Owner's call (2026-12-28): all four steps start closed (the compact look is in cv5.css).

# Owner's call (2026-12-28): the four bottom footer columns ran their links together as one wrapped
# sentence ("Estimate / a project" broke across lines). They become link lists like the columns above.
_BOT = {
  'About · Team · Careers · How we work · Contact · Foundation': [('About','/about/'),('Team','/team/'),('Careers','/careers/'),('How we work','/how-we-work/'),('Contact','/contact/'),('Foundation','/foundation/')],
  'Case studies · Products · Insights · Estimate a project': [('Case studies','/case-studies/'),('Products','/products/'),('Insights','/insights/'),('Estimate a project','/estimate/')],
  'Logistics · Ecommerce': [('Logistics','/industries/logistics/'),('Ecommerce','/industries/ecommerce/')],
  'CRM &amp; Lead Automation': [('CRM &amp; Lead Automation','/solutions/crm-lead-automation/')],
}
for _txt, _links in _BOT.items():
    _old = '<p style="margin: 0px; font-size: 14px; line-height: 1.8;">' + _txt + '</p>'
    assert s.count(_old) == 1, _txt
    s = s.replace(_old, ''.join(f'<a href="{u}" style="display: inline-block; margin: 0px 16px 4px 0px; font-family: JetBrains Mono, monospace; font-size: 12.5px; line-height: 1.9; color: rgb(138, 168, 168);">{n}</a>' for n, u in _links))
# ruled band: a line above and below the four columns (as in the canvas reference screenshot)
_rail_old = '<div style="max-width: 1160px; margin: 36px auto 0px; padding-top: 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">'
assert s.count(_rail_old) == 1
s = s.replace(_rail_old, '<div style="max-width: 1160px; margin: 36px auto 0px; padding: 28px 0px; border-top: 1px solid rgba(255,255,255,.1); border-bottom: 1px solid rgba(255,255,255,.1); display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">')

out = 'src/components/cv5/homeHtml.ts'
import os; os.makedirs('src/components/cv5', exist_ok=True)
open(out, 'w').write('// GENERATED by scripts/build-cv5.py — do not edit by hand.\nexport const HOME_HTML = ' + json.dumps(s) + ';\n')
print('wrote', out, len(s))
