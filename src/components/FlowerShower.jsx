import { useEffect, useMemo, useState } from 'react';

// Pushpa-brishti: a shower of jasmine, marigold and palash when the site opens.
// Purely decorative: it never blocks clicks and removes itself after a few seconds.

function Jasmine() {
  return (
    <svg viewBox="-10 -10 20 20" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-4.8" rx="2.7" ry="4.6" fill="#FFFDF6" stroke="#E6D9BD" strokeWidth=".45" transform={`rotate(${a})`} />
      ))}
      <circle r="1.7" fill="#E7CF6A" />
    </svg>
  );
}

function Marigold() {
  const outer = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
  const inner = Array.from({ length: 9 }, (_, i) => i * 40 + 20);
  return (
    <svg viewBox="-10 -10 20 20" aria-hidden="true">
      {outer.map((a) => <circle key={`o${a}`} cx="0" cy="-6.4" r="2.9" fill="#EE8A12" transform={`rotate(${a})`} />)}
      {inner.map((a) => <circle key={`i${a}`} cx="0" cy="-3.6" r="2.6" fill="#F7B21A" transform={`rotate(${a})`} />)}
      <circle r="2.4" fill="#D96A06" />
    </svg>
  );
}

function Palash() {
  return (
    <svg viewBox="-12 -14 24 24" aria-hidden="true">
      {[[-34, '#E8531E', 1], [0, '#C93A12', 1.1], [34, '#E8531E', .95]].map(([a, c, s]) => (
        <path key={a} d="M0,2 C2,-6 7,-11 11,-10 C8,-8 6,-5 4,-1 C3,2 1,3 0,2Z" fill={c} transform={`rotate(${a - 60}) scale(${s})`} />
      ))}
      <ellipse cx="0" cy="2.5" rx="2.6" ry="1.8" fill="#3B1A0E" />
    </svg>
  );
}

const KINDS = [Jasmine, Marigold, Palash, Jasmine, Marigold];

export default function FlowerShower() {
  const [show, setShow] = useState(() => {
    try { return !window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return true; }
  });

  const flowers = useMemo(() => {
    const count = typeof window !== 'undefined' && window.innerWidth < 600 ? 20 : 36;
    return Array.from({ length: count }, (_, i) => {
      const r = Math.random;
      return {
        id: i,
        Kind: KINDS[i % KINDS.length],
        left: r() * 100,                 // vw
        size: 18 + r() * 20,             // px
        delay: r() * 3.2,                // s
        fall: 5.5 + r() * 3.5,           // s
        sway: 1.8 + r() * 1.6,           // s
        drift: 20 + r() * 50,            // px
        spin: (r() < 0.5 ? -1 : 1) * (180 + r() * 360),
        tilt: r() * 360,
      };
    });
  }, []);

  useEffect(() => {
    if (!show) return undefined;
    const longest = Math.max(...flowers.map((f) => f.delay + f.fall));
    const id = setTimeout(() => setShow(false), (longest + 0.5) * 1000);
    return () => clearTimeout(id);
  }, [show, flowers]);

  if (!show) return null;

  return (
    <div className="shower" aria-hidden="true">
      {flowers.map(({ id, Kind, left, size, delay, fall, sway, drift, spin, tilt }) => (
        <span
          key={id}
          className="petal"
          style={{
            left: `${left}vw`,
            width: size,
            height: size,
            animationDuration: `${fall}s`,
            animationDelay: `${delay}s`,
          }}
        >
          <span
            className="petal-sway"
            style={{ '--drift': `${drift}px`, animationDuration: `${sway}s`, animationDelay: `${delay}s` }}
          >
            <span
              className="petal-spin"
              style={{ '--tilt': `${tilt}deg`, '--spin': `${spin}deg`, animationDuration: `${fall}s`, animationDelay: `${delay}s` }}
            >
              <Kind />
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
