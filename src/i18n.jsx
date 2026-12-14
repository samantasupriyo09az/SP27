import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import bn from './data/bn';

// Language and theme for the whole site.
//  - Language: 'en' or 'bn'. Text is written in English in the code and looked up in data/bn.js;
//    anything without a Bengali entry simply stays in English.
//  - Theme: 'system', 'light' or 'dark'. 'system' follows the visitor's device.
// Both choices are remembered on the visitor's device (localStorage), when the browser allows it.

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
export const toBnDigits = (v) => String(v).replace(/\d/g, (d) => BN_DIGITS[d]);

function load(key, fallback, allowed) {
  try {
    const v = window.localStorage.getItem(key);
    return allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try { window.localStorage.setItem(key, value); } catch { /* storage unavailable: choice lasts this visit */ }
}

// Bengali time of day for a 24-hour hour.
function bnPeriod(h) {
  if (h < 4) return 'রাত';
  if (h < 6) return 'ভোর';
  if (h < 12) return 'সকাল';
  if (h < 15) return 'দুপুর';
  if (h < 18) return 'বিকেল';
  if (h < 20) return 'সন্ধ্যা';
  return 'রাত';
}

// '7:00 AM' -> 'সকাল ৭:০০'; '12:00 – 2:00 PM' -> 'দুপুর ১২:০০ – ২:০০'.
export function bnTime(s) {
  const m = String(s).match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?(?:\s*[–-]\s*(\d{1,2}):(\d{2})\s*(AM|PM))?\s*(AM|PM)?$/);
  if (!m) return toBnDigits(s);
  const [, h1, m1, ap1, h2, m2, ap2, apEnd] = m;
  const to24 = (h, ap) => { let x = Number(h) % 12; if (ap === 'PM') x += 12; return x; };
  const apFirst = ap1 || ap2 || apEnd;
  const a = to24(h1, apFirst);
  const first = `${bnPeriod(a)} ${toBnDigits(h1)}:${toBnDigits(m1)}`;
  if (!h2) return first;
  const b = to24(h2, ap2);
  const second = `${bnPeriod(b) === bnPeriod(a) ? '' : `${bnPeriod(b)} `}${toBnDigits(h2)}:${toBnDigits(m2)}`;
  return `${first} – ${second}`;
}

export const LANG_SWITCH = false;

const Ctx = createContext(null);

export function SiteProvider({ children }) {
  // The language switch is turned off for now: the site always shows English.
  // To bring Bengali back, set LANG_SWITCH to true here and in Header.jsx.
  const [lang, setLangState] = useState(() => (LANG_SWITCH ? load('sp-lang', 'en', ['en', 'bn']) : 'en'));
  const [theme, setThemeState] = useState(() => load('sp-theme', 'system', ['system', 'light', 'dark']));

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
  }, [theme]);

  const setLang = useCallback((v) => { setLangState(v); save('sp-lang', v); }, []);
  const setTheme = useCallback((v) => { setThemeState(v); save('sp-theme', v); }, []);

  const value = useMemo(() => {
    const isBn = lang === 'bn';
    // t('Hello {name}', { name }) — the English text is the key.
    const t = (s, vars) => {
      if (s == null) return s;
      let out = isBn && Object.prototype.hasOwnProperty.call(bn, s) ? bn[s] : s;
      if (isBn && out === s && typeof window !== 'undefined' && /[A-Za-z]/.test(s)) {
        (window.__spMissing ||= new Set()).add(s);
      }
      if (vars) {
        out = out.replace(/\{(\w+)\}/g, (_, k) => {
          const v = vars[k];
          return v == null ? '' : String(isBn && typeof v === 'number' ? toBnDigits(v) : v);
        });
      }
      return out;
    };
    const n = (v) => (isBn ? toBnDigits(v) : String(v)); // numbers, years
    const time = (s) => (isBn ? bnTime(s) : s);
    return { lang, setLang, theme, setTheme, isBn, t, n, time };
  }, [lang, theme, setLang, setTheme]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite() {
  return useContext(Ctx);
}
