import pushpanjaliHand from '../assets/pushpanjali-hand.webp';
import { colorIcons, ColorRitualIcon } from './ColorRitualIcons';

// Picture icons (photos with a transparent background) used instead of a line icon.
const pictures = { pushpanjali: pushpanjaliHand };

// Small hand-drawn line icons for the Schedule page, one per ritual.
// Drawn on a 32×32 grid in the current text colour.
const paths = {
  // Mangal ghot: pot with mango leaves and a coconut
  kalash: (
    <>
      <path d="M9 17c0 6 3 10 7 10s7-4 7-10c0-2-1.5-3.5-3-4H12c-1.5.5-3 2-3 4z" />
      <path d="M11 13h10" />
      <path d="M16 13c-3-1-6-3-7-6 3 0 5 1.5 7 4M16 13c3-1 6-3 7-6-3 0-5 1.5-7 4" />
      <circle cx="16" cy="9.5" r="2.5" />
      <path d="M12 20h8" strokeDasharray="1.5 2" />
    </>
  ),
  // Flower offered in cupped hands
  flower: (
    <>
      <circle cx="16" cy="11" r="2" />
      <path d="M16 9c-1-3 1-5 0-6M16 9c1-3-1-5 0-6" />
      <path d="M14 11c-3-1-5 1-6 0 1-1 3-3 6-1M18 11c3-1 5 1 6 0-1-1-3-3-6-1M15 13c-2 2-2 5-3 5 0-2 0-4 3-6M17 13c2 2 2 5 3 5 0-2 0-4-3-6" />
      <path d="M5 19c2 5 6 8 11 8s9-3 11-8c-3 0-5 1-6 3-1-1-3-1.5-5-1.5S12 21 11 22c-1-2-3-3-6-3z" />
    </>
  ),
  // Slate with the first letter
  slate: (
    <>
      <rect x="5" y="7" width="22" height="18" rx="2" />
      <rect x="8" y="10" width="16" height="12" rx="1" />
      <text x="16" y="20" textAnchor="middle" fontSize="10" fontFamily="'Tiro Bangla', serif" fill="currentColor" stroke="none">অ</text>
    </>
  ),
  // Pancha-pradip (arati lamp)
  lamp: (
    <>
      <path d="M8 15h16l-2 4H10z" />
      <path d="M16 19v5M11 27h10M13 24h6" />
      <path d="M10 15c0-2 1-3 1-4 1 1 1 2 1 4M15 15c0-2 1-3 1-5 1 2 1 3 1 5M20 15c0-2 1-3 1-4 1 1 1 2 1 4" />
    </>
  ),
  // Plate of bhog with steam
  bhog: (
    <>
      <ellipse cx="16" cy="21" rx="11" ry="3.5" />
      <path d="M8 20c0-4 4-7 8-7s8 3 8 7" />
      <path d="M12 10c-1-2 1-3 0-5M16 10c-1-2 1-3 0-5M20 10c-1-2 1-3 0-5" />
    </>
  ),
  // Hom kund with fire
  fire: (
    <>
      <path d="M6 22h20l-2 5H8z" />
      <path d="M16 21c-4 0-6-3-5-6 1 1 2 1 2 0 0-3 2-5 3-8 1 3 4 5 4 9 0 1 1 1 2 0 1 3-2 5-6 5z" />
      <path d="M16 21c-1.5 0-2.5-1-2-3 1 1 1.5 0 2-2 .5 2 2 2.5 2 3.5 0 1-1 1.5-2 1.5z" />
    </>
  ),
  // Brush and palette
  brush: (
    <>
      <path d="M16 6c-6 0-11 4-11 9.5S9 25 13 25c2 0 2-2 1-3s0-3 2-3h4c4 0 7-2 7-5 0-4.5-5-8-11-8z" />
      <circle cx="10" cy="15" r="1.4" /><circle cx="13" cy="10.5" r="1.4" /><circle cx="19" cy="10" r="1.4" />
      <path d="M29 9L20 20l-2 1 1-2L28 8z" />
    </>
  ),
  // Diya with a flame and the evening moon
  diya: (
    <>
      <path d="M6 20c2 4 6 6 10 6s8-2 10-6z" />
      <path d="M16 20c-2 0-3-1.5-3-3.5 0-2.5 3-4.5 3-8 0 3.5 3 5.5 3 8 0 2-1 3.5-3 3.5z" />
      <path d="M25 6a4 4 0 1 0 3 6 3 3 0 1 1-3-6z" />
    </>
  ),
  // Music notes
  music: (
    <>
      <path d="M12 23V9l13-3v14" />
      <ellipse cx="9.5" cy="23" rx="3" ry="2.3" />
      <ellipse cx="22.5" cy="20" rx="3" ry="2.3" />
      <path d="M12 13l13-3" />
    </>
  ),
  // Handi of curd (dadhikarma)
  pot: (
    <>
      <path d="M8 14c-2 2-2 6 0 9 2 3 5 4 8 4s6-1 8-4c2-3 2-7 0-9z" />
      <path d="M7 14h18M10 11h12" />
      <path d="M12 11c0-1 1-2 4-2s4 1 4 2" />
      <path d="M11 18c2 1 8 1 10 0" strokeDasharray="1.5 2" />
    </>
  ),
  // Sindoor kouto (box) with a dot
  sindoor: (
    <>
      <path d="M8 17h16v5c0 3-4 5-8 5s-8-2-8-5z" />
      <ellipse cx="16" cy="17" rx="8" ry="3" />
      <path d="M9 12c0-3 3-5 7-5s7 2 7 5" />
      <circle cx="16" cy="17" r="1.6" fill="currentColor" />
      <path d="M16 4v3" />
    </>
  ),
  // Lake waves with a lotus
  waves: (
    <>
      <path d="M4 21c2-2 4-2 6 0s4 2 6 0 4-2 6 0 4 2 6 0M4 26c2-2 4-2 6 0s4 2 6 0 4-2 6 0 4 2 6 0" />
      <path d="M16 17c-2-2-2-6 0-9 2 3 2 7 0 9zM16 17c-3 0-6-2-7-5 3 0 6 2 7 5zM16 17c3 0 6-2 7-5-3 0-6 2-7 5z" />
    </>
  ),
};

export default function RitualIcon({ name, className = '' }) {
  if (pictures[name]) {
    return <img className={`ritual-pic ${className}`} src={pictures[name]} alt="" aria-hidden="true" width="96" height="96" />;
  }
  if (colorIcons[name]) return <ColorRitualIcon name={name} className={className} />;
  return (
    <svg className={className} viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name] || paths.kalash}
    </svg>
  );
}
