import { useEffect, useState } from 'react';
import { nav, forms } from '../data/site';
import { Logo, Paar, Ext } from './common';

export default function Header({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <div className="masthead">
      <Paar thin />
      <div className="top">
        <div className="wrap">
          <a className="brand" href="#home" aria-label="Saraswati Puja IIT Bombay, home">
            <Logo className="brand-logo" label="" />
            <span>
              <b>সরস্বতী পূজা</b>
              <small>IIT Bombay</small>
            </span>
          </a>
          <nav aria-label="Main">
            <div className={open ? 'navlinks open' : 'navlinks'} id="navlinks">
              {nav.map((n) => (
                <a key={n.id} href={`#${n.id}`} aria-current={route === n.id ? 'page' : undefined}>{n.label}</a>
              ))}
              <Ext className="join-link" href={forms.joinTeam}>Be part of our team</Ext>
            </div>
          </nav>
          <Ext className="btn btn-red top-cta" href={forms.joinTeam}>Be part of our team</Ext>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="navlinks"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </div>
      </div>
    </>
  );
}
