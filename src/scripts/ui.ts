// Lightweight UI behaviour: header state, mega menu, mobile menu, contact form, blog search. No dependencies.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

const header = $('[data-header]');
const onScroll = () => header?.classList.toggle('scrolled', scrollY > 8);
onScroll(); addEventListener('scroll', onScroll, { passive: true });

const btn = $('[data-menu-btn]'); const mega = $('[data-mega]'); const hasMenu = $('.has-menu');
const nav = $('[data-nav]'); const toggle = $('[data-nav-toggle]');
const desktop = matchMedia('(min-width: 981px)');
const setMega = (open: boolean) => { if (!btn || !mega) return; btn.setAttribute('aria-expanded', String(open)); mega.hidden = !open; };
const setNav = (open: boolean) => { if (!nav || !toggle) return; toggle.setAttribute('aria-expanded', String(open)); open ? nav.setAttribute('data-open', '') : nav.removeAttribute('data-open'); document.body.style.overflow = open && !desktop.matches ? 'hidden' : ''; };
let byHover = false; // opened by mouse hover: the first click keeps it open instead of closing it
btn?.addEventListener('click', () => { if (byHover) { byHover = false; return; } setMega(btn.getAttribute('aria-expanded') !== 'true'); });
toggle?.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
hasMenu?.addEventListener('pointerenter', (e) => { if (desktop.matches && (e as PointerEvent).pointerType === 'mouse') { byHover = btn?.getAttribute('aria-expanded') !== 'true'; setMega(true); } });
hasMenu?.addEventListener('pointerleave', (e) => { if (desktop.matches && (e as PointerEvent).pointerType === 'mouse') { byHover = false; setMega(false); } });
hasMenu?.addEventListener('focusout', (e) => { if (!hasMenu.contains((e as FocusEvent).relatedTarget as Node)) setMega(false); });
document.addEventListener('click', (e) => { if (hasMenu && !hasMenu.contains(e.target as Node)) setMega(false); });
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (btn?.getAttribute('aria-expanded') === 'true') { setMega(false); btn.focus(); } if (toggle?.getAttribute('aria-expanded') === 'true') { setNav(false); toggle.focus(); } });
desktop.addEventListener('change', () => { setNav(false); setMega(false); });
$$('.nav a').forEach((a) => a.addEventListener('click', () => setNav(false)));

// Blog search
const search = $<HTMLInputElement>('[data-search]');
search?.addEventListener('input', () => { const v = search.value.trim().toLowerCase(); $$('[data-post]').forEach((c) => { c.hidden = !!v && !(c.dataset.text || '').includes(v); }); });

// Contact form: client validation, real server response, no fake success.
const form = $<HTMLFormElement>('[data-form]');
if (form) {
  const msg = (k: string) => form.dataset[k] || '';
  const status = $('[data-status]', form)!;
  const setErr = (name: string, text: string) => { const el = form.elements.namedItem(name) as HTMLInputElement | null; const out = $(`[data-err="${name}"]`, form); if (el) el.setAttribute('aria-invalid', text ? 'true' : 'false'); if (out) out.textContent = text; };
  const phoneOk = (v: string) => /^\+?[\d\s()-]{7,20}$/.test(v.trim());
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); status.textContent = ''; status.removeAttribute('data-state');
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    let bad = false;
    ['name', 'message'].forEach((k) => { const miss = !d[k]?.trim(); setErr(k, miss ? msg('required') : ''); bad ||= miss; });
    const pBad = !phoneOk(d.phone || ''); setErr('phone', pBad ? (d.phone?.trim() ? msg('invalidPhone') : msg('required')) : ''); bad ||= pBad;
    if (bad) { ($('[aria-invalid="true"]', form) as HTMLElement | null)?.focus(); return; }
    const submit = $<HTMLButtonElement>('button[type=submit]', form)!; const label = submit.textContent; submit.disabled = true; submit.textContent = msg('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, lang: document.documentElement.lang }) });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) { form.reset(); status.dataset.state = 'ok'; status.textContent = msg('sent'); }
      else { status.dataset.state = 'error'; status.textContent = msg('failed'); if (out.fields) Object.entries(out.fields).forEach(([k, v]) => setErr(k, String(v))); }
    } catch { status.dataset.state = 'error'; status.textContent = msg('failed'); }
    finally { submit.disabled = false; submit.textContent = label; }
  });
}
