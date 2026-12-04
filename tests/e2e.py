import re, sys, json, subprocess, time, urllib.request
from playwright.sync_api import sync_playwright
BASE = 'http://localhost:4321'
fails = []
def check(cond, msg):
    if not cond: fails.append(msg); print('FAIL', msg)

# every URL from the sitemap
urls = []
for f in ['sitemap-0.xml']:
    xml = open('dist/'+f).read()
    urls = re.findall(r'<loc>http://localhost:4321([^<]*)</loc>', xml)
print(len(urls), 'urls')

with sync_playwright() as p:
    b = p.chromium.launch()
    # 1) every page: status, h1, lang/dir, no console errors, no horizontal overflow at 390 and 1440
    for w, h in [(390, 844), (1440, 900)]:
        ctx = b.new_context(viewport={'width': w, 'height': h}); page = ctx.new_page()
        errs = []
        page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errs.append(str(e)))
        for u in urls:
            r = page.goto(BASE + u, wait_until='networkidle')
            check(r and r.status == 200, f'{u} status {r and r.status}')
            ar = u.startswith('/ar')
            check(page.locator('html').get_attribute('dir') == ('rtl' if ar else 'ltr'), f'{u} dir')
            check(page.locator('h1').count() == 1, f'{u} h1 count {page.locator("h1").count()}')
            sw = page.evaluate('document.documentElement.scrollWidth'); check(sw <= w, f'{u} @ {w}: horizontal overflow {sw}>{w}')
            # content must be visible (no stuck hidden hero)
            check(page.locator('h1').is_visible(), f'{u} @ {w}: h1 hidden')
        check(not errs, f'console errors @ {w}: {errs[:3]}')
        ctx.close()
    # 2) extra widths on home both languages
    for w in [360, 430, 768, 1024, 1920]:
        ctx = b.new_context(viewport={'width': w, 'height': 900}); page = ctx.new_page()
        for u in ['/', '/ar']:
            page.goto(BASE + u, wait_until='networkidle')
            sw = page.evaluate('document.documentElement.scrollWidth'); check(sw <= w, f'{u} @ {w}: overflow {sw}')
        ctx.close()
    # 3) fonts + lang switcher + whatsapp numbers
    ctx = b.new_context(viewport={'width': 1440, 'height': 900}); page = ctx.new_page()
    page.goto(BASE + '/ar/cleaning/drain-cleaning', wait_until='networkidle')
    ff = page.evaluate("getComputedStyle(document.body).fontFamily"); check('IBM Plex Sans Arabic' in ff, f'AR font {ff}')
    check(page.locator('a.lang').get_attribute('href') == '/cleaning/drain-cleaning', 'AR->EN switch href')
    check('wa.me/97466515586' in page.locator('.wa-float').get_attribute('href'), 'cleaning WhatsApp number')
    page.goto(BASE + '/home-care/hourly-housemaids', wait_until='networkidle')
    ff = page.evaluate("getComputedStyle(document.body).fontFamily"); check('Plus Jakarta' in ff, f'EN font {ff}')
    check(page.locator('a.lang').get_attribute('href') == '/ar/home-care/hourly-housemaids', 'EN->AR switch href')
    check('wa.me/97466887685' in page.locator('.wa-float').get_attribute('href'), 'housemaid WhatsApp number')
    # 4) desktop mega menu (click + Escape)
    page.goto(BASE + '/', wait_until='networkidle')
    page.click('[data-menu-btn]'); check(page.locator('[data-mega]').is_visible(), 'mega opens on click')
    check(page.locator('[data-mega] a').count() == 3 + 3 + 6 + 2, f'mega links {page.locator("[data-mega] a").count()}')
    page.keyboard.press('Escape'); check(not page.locator('[data-mega]').is_visible(), 'mega closes on Escape')
    page.screenshot(path='shots/home-en-1440.png')
    page.goto(BASE + '/ar', wait_until='networkidle'); page.screenshot(path='shots/home-ar-1440.png')
    ctx.close()
    # 5) mobile menu
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True); page = ctx.new_page()
    page.goto(BASE + '/ar', wait_until='networkidle'); page.screenshot(path='shots/home-ar-390.png')
    page.click('[data-nav-toggle]'); page.wait_for_timeout(450); check(page.get_attribute('[data-nav-toggle]','aria-expanded')=='true' and page.locator('[data-nav] a').first.is_visible(), 'mobile nav opens')
    page.click('[data-menu-btn]'); check(page.locator('[data-mega]').is_visible(), 'mobile services expand')
    page.screenshot(path='shots/menu-ar-390.png')
    ctx.close()
    # 6) contact form: empty -> errors; valid -> must NOT claim success when server is down/unconfigured
    ctx = b.new_context(viewport={'width': 1024, 'height': 900}); page = ctx.new_page()
    page.goto(BASE + '/contact', wait_until='networkidle')
    page.click('[data-form] button[type=submit]')
    check(page.locator('[data-err=name]').inner_text() != '', 'empty name error'); check(page.locator('[data-err=phone]').inner_text() != '', 'empty phone error')
    page.fill('#f-name', 'Test'); page.fill('#f-phone', '+974 5555 1234'); page.fill('#f-msg', 'Hello there')
    page.click('[data-form] button[type=submit]'); page.wait_for_selector('[data-status][data-state]')
    st = page.locator('[data-status]').get_attribute('data-state'); check(st == 'error', f'form without backend must show error, got {st}')
    page.screenshot(path='shots/contact-en-1024.png'); ctx.close()
    # 6b) GSAP actually ran: hero text was revealed by the timeline, not by the fallback timer
    ctx = b.new_context(viewport={'width': 1440, 'height': 900}); page = ctx.new_page(); page.goto(BASE + '/', wait_until='load'); page.wait_for_timeout(1800)
    check(not page.evaluate("document.documentElement.classList.contains('no-motion')"), 'motion script ran (no fallback)')
    check(page.evaluate("document.querySelector('.hero h1').style.visibility") in ('inherit', 'visible'), 'gsap revealed h1'); ctx.close()
    # 7) reduced motion keeps everything visible
    ctx = b.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce'); page = ctx.new_page()
    page.goto(BASE + '/', wait_until='networkidle'); check(page.locator('.hero h1').is_visible(), 'reduced-motion hero visible'); ctx.close()
    b.close()
print('\nFAILS:', len(fails)); [print(' -', f) for f in fails[:40]]
sys.exit(1 if fails else 0)
