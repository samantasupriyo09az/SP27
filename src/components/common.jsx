import { useEffect, useState } from 'react';
import alpanaWhite from '../assets/alpana-white.svg';
import alpanaRed from '../assets/alpana-red.svg';
import alpanaGold from '../assets/alpana-gold.svg';
import hansa from '../assets/hansa.svg';
import lotus from '../assets/lotus.svg';
import kantha from '../assets/kantha.svg';
import palash from '../assets/palash.svg';
import doyat from '../assets/doyat.svg';
import swarolipi from '../assets/swarolipi-logo.png';
import { event } from '../data/site';

export const art = { alpanaWhite, alpanaRed, alpanaGold, hansa, lotus, palash, doyat, swarolipi, kantha };

/** The committee's seal. Drawn as a CSS mask so it takes any colour (default: current text colour). */
export function Logo({ className = '', color, label = 'Saraswati Pujo, IIT Bombay — seal', style }) {
  return (
    <span
      className={`logo ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      style={{ ...(color ? { color } : null), ...style }}
    />
  );
}

export function Paar({ thin = false }) {
  return <div className={thin ? 'paar thin' : 'paar'} aria-hidden="true" />;
}

export function Ext({ href, children, className, style }) {
  return (
    <a href={href} className={className} style={style} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** Banner at the top of every inner page: the veena-and-swan picture, with the title on the left.
 *  seal: shows the puja logo, small, beside the title (Teams page). logo: another small logo there. */
export function PageHead({ bn, title, children, seal = false, logo = null, className = '' }) {
  const badge = seal ? (
    <span className="ph-badge ph-seal" aria-hidden="true"><Logo className="seal-mark" label="" color="#FFF8EC" /></span>
  ) : logo ? (
    <span className="ph-badge ph-logo"><img src={logo.src} alt={logo.alt} /></span>
  ) : null;
  return (
    <header className={`phead photo-banner${className ? ` ${className}` : ''}`}>
      <div className="wrap">
        <div className={`ph-text${badge ? ' has-badge' : ''}`}>
          {badge}
          <div>
            <p className="bn-display">{bn}</p>
            <h1>{title}</h1>
            {children && <p>{children}</p>}
          </div>
        </div>
      </div>
    </header>
  );
}

function timeLeft(target) {
  const ms = new Date(target).getTime() - Date.now();
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function useCountdown(target = event.start) {
  const [left, setLeft] = useState(() => timeLeft(target));
  useEffect(() => {
    const id = setInterval(() => setLeft(timeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}

export function initials(name) {
  return name
    .replace(/^Prof\.\s*/, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}
