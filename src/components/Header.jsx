import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { nav, forms } from '../data/site';
import { Logo, Paar, Ext, useCountdown } from './common';
import { useSite, LANG_SWITCH } from '../i18n';

const icons = {
  light: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7" /></svg>,
  dark: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.6A7.6 7.6 0 0 1 9.4 4.5a7.6 7.6 0 1 0 10.1 10.1z" /></svg>,
  system: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8.5 20h7M12 16.5V20" /></svg>,
};

// Language and theme switches. Full buttons inside the phone menu; compact (one language button and
// a small theme menu) in the top bar on wide screens.
export function Prefs({ inMenu = false }) {
  const { t, lang, setLang, theme, setTheme } = useSite();
  const [themeOpen, setThemeOpen] = useState(false);
  const wrapRef = useRef(null);
  const labels = { light: t('Light'), dark: t('Dark'), system: t('System') };

  useEffect(() => {
    if (!themeOpen) return undefined;
    const close = (e) => { if (!wrapRef.current?.contains(e.target)) setThemeOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setThemeOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [themeOpen]);

  if (!inMenu) {
    return (
      <div className="prefs compact" ref={wrapRef}>
        {LANG_SWITCH && (
        <button
            type="button"
            className="pref-btn lang-btn"
            lang={lang === 'en' ? 'bn' : 'en'}
            onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
            aria-label={lang === 'en' ? 'বাংলায় দেখুন' : 'View in English'}
            title={lang === 'en' ? 'বাংলা' : 'English'}
          >
            {lang === 'en' ? 'বাং' : 'EN'}
          </button>
        )}
        <button
          type="button"
          className="pref-btn"
          aria-haspopup="true"
          aria-expanded={themeOpen}
          aria-label={`${t('Theme')}: ${labels[theme]}`}
          title={`${t('Theme')}: ${labels[theme]}`}
          onClick={() => setThemeOpen((o) => !o)}
        >
          {icons[theme]}
        </button>
        {themeOpen && (
          <div className="theme-pop" role="group" aria-label={t('Theme')}>
            {['light', 'dark', 'system'].map((k) => (
              <button key={k} type="button" aria-pressed={theme === k} onClick={() => { setTheme(k); setThemeOpen(false); }}>
                {icons[k]}<span>{labels[k]}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="prefs in-menu">
      {LANG_SWITCH && (
        <div className="seg lang-seg" role="group" aria-label={t('Language')}>
          <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
          <button type="button" lang="bn" aria-pressed={lang === 'bn'} onClick={() => setLang('bn')}>বাংলা</button>
        </div>
      )}
      <div className="seg theme-seg" role="group" aria-label={t('Theme')}>
        {['light', 'dark', 'system'].map((k) => (
          <button key={k} type="button" aria-pressed={theme === k} onClick={() => setTheme(k)} aria-label={labels[k]}>
            {icons[k]}<span>{labels[k]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}


// Floating countdown in the bottom-right corner. On the home page it appears once the visitor has
// scrolled past the mantra band (where the hero countdown is already out of view); on every other
// page it is always shown.
function TopCountdown({ route }) {
  const { t, n } = useSite();
  const left = useCountdown();
  const [past, setPast] = useState(route !== 'home');
  useEffect(() => {
    if (route !== 'home') { setPast(true); return undefined; }
    const check = () => {
      const m = document.querySelector('.mantra');
      const head = document.querySelector('.masthead');
      if (!m) { setPast(false); return; }
      const limit = head ? head.getBoundingClientRect().bottom : 0;
      const p = m.getBoundingClientRect().bottom <= limit;
      setPast((prev) => (prev === p ? prev : p));
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    const id = setTimeout(check, 300);
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); clearTimeout(id); };
  }, [route]);
  const pad = (v) => n(String(v).padStart(2, '0'));
  return (
    <div className={`top-count${past ? ' show' : ''}`} aria-hidden={!past}>
      <div className="tc-inner">
        <a className="tc-row" href="#schedule" tabIndex={past ? 0 : -1}>
          {left ? (
            <>
              <span className="tc-label">{t('Saraswati Puja in')}</span>
              <span className="tc-time" role="timer" aria-label={t('Saraswati Puja in {d} days', { d: left.d })}>
                <span><b>{n(left.d)}</b><i>{t('days')}</i></span>
                <span><b>{pad(left.h)}</b><i>{t('hrs')}</i></span>
                <span><b>{pad(left.m)}</b><i>{t('min')}</i></span>
                <span><b>{pad(left.s)}</b><i>{t('sec')}</i></span>
              </span>
            </>
          ) : (
            <span className="tc-label" lang="bn">শুভ সরস্বতী পূজা · {t('Puja is here')}</span>
          )}
        </a>
      </div>
    </div>
  );
}

// #donate opens the Alumni Connect page at the UPI box. This covers a second click while already there.
const toDonate = () => document.getElementById('donate-box')?.scrollIntoView({ block: 'center', behavior: 'smooth' });

export default function Header({ route }) {
  const { t, lang } = useSite();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const barRef = useRef(null);
  const measureRef = useRef(null);
  useEffect(() => setOpen(false), [route]);

  // Show the full menu only when it really fits (it depends on the language and the screen width);
  // otherwise use the menu button.
  useLayoutEffect(() => {
    const bar = barRef.current;
    const m = measureRef.current;
    if (!bar || !m) return undefined;
    const check = () => {
      const avail = bar.clientWidth - parseFloat(getComputedStyle(bar).paddingLeft) * 2;
      const c = m.scrollWidth > avail || window.innerWidth <= 900;
      setCollapsed((prev) => (prev === c ? prev : c));
    };
    check();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(check) : null;
    ro?.observe(bar);
    ro?.observe(m);
    window.addEventListener('resize', check);
    document.fonts?.ready.then(check);
    return () => { ro?.disconnect(); window.removeEventListener('resize', check); };
  }, [lang]);

  const links = nav.map((n) => (
    <a key={n.id} href={`#${n.id}`} aria-current={route === n.id ? 'page' : undefined}>{t(n.label)}</a>
  ));

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>{t('Skip to content')}</a>
      <div className="masthead">
      <Paar thin />
      <div className={`top${collapsed ? ' collapsed' : ''}`}>
        <div className="wrap" ref={barRef}>
          {/* Invisible copy of the full bar, used only to measure whether it fits. */}
          <div className="top-measure" ref={measureRef} aria-hidden="true" inert="">
            <span className="brand"><span className="brand-logo" /><span><b>সরস্বতী পূজা</b><small>IIT Bombay</small></span></span>
            <span className="navlinks">{nav.map((n) => <a key={n.id}>{t(n.label)}</a>)}</span>
            <span className="prefs compact">{LANG_SWITCH && <span className="pref-btn">বাং</span>}<span className="pref-btn">{icons.light}</span></span>
            <span className="btn m-cta donate-btn">{t('Donate')}</span>
            <span className="btn btn-red m-cta">{t('Be part of our team')}</span>
          </div>

          <a className="brand" href="#home" aria-label={t('Saraswati Puja IIT Bombay, home')}>
            <Logo className="brand-logo" label="" />
            <span>
              <b>সরস্বতী পূজা</b>
              <small>IIT Bombay</small>
            </span>
          </a>
          <nav aria-label={t('Main')}>
            <div className={open ? 'navlinks open' : 'navlinks'} id="navlinks">
              {links}
              <a className="donate-link" href="#donate" onClick={() => { setOpen(false); toDonate(); }}>{t('Donate')}</a>
              <Ext className="join-link" href={forms.joinTeam}>{t('Be part of our team')}</Ext>
              {collapsed && <Prefs inMenu />}
            </div>
          </nav>
          {!collapsed && <Prefs />}
          <a className="btn donate-btn" href="#donate" onClick={toDonate}>{t('Donate')}</a>
          <Ext className="btn btn-red top-cta" href={forms.joinTeam}>{t('Be part of our team')}</Ext>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="navlinks"
            aria-label={open ? t('Close menu') : t('Open menu')}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </div>
      </div>
      <TopCountdown route={route} />
    </>
  );
}
