// Full-colour ritual illustrations for the Schedule timeline, drawn on a 48×48 grid
// in the same warm palette as the Pushpanjali picture (marigold, sindoor, brass, leaf).
const C = {
  brass: '#E2A72E', brassDk: '#B57A14', copper: '#D2742F', copperDk: '#A4521C',
  red: '#C8202A', redDk: '#8E141B', marigold: '#F28C1C', yellow: '#F7C51E',
  leaf: '#3F8F3A', leafDk: '#2A6A28', flame: '#FFB21A', flameIn: '#FFE27A', flameOut: '#FF6A13',
  clay: '#B9592E', clayDk: '#8A3E1E', cream: '#FFF6E2', white: '#FFFFFF', ink: '#2B1508',
  slate: '#2F3437', wood: '#B97A3D', water: '#4E92CC', waterLt: '#9CCBEE', rice: '#F3C653',
};

const Flame = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0c-3.2 0-5-2.4-4.2-5.4C-3.4-8.6-.6-10.4 0-14c.6 3.6 3.4 5.4 4.2 8.6C5-2.4 3.2 0 0 0z" fill={C.flameOut} />
    <path d="M0-.6c-1.9 0-3-1.4-2.5-3.2C-2-5.6-.4-6.7 0-9c.4 2.3 2 3.4 2.5 5.2C3-2 1.9-.6 0-.6z" fill={C.flame} />
    <path d="M0-1.4c-.9 0-1.4-.7-1.2-1.5C-1-3.8-.2-4.4 0-5.6c.2 1.2 1 1.8 1.2 2.7.2.8-.3 1.5-1.2 1.5z" fill={C.flameIn} />
  </g>
);

const Marigold = ({ x, y, r = 4, c = C.marigold }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={c} />
    <circle cx={x} cy={y} r={r * 0.62} fill={C.yellow} opacity=".55" />
    <circle cx={x} cy={y} r={r * 0.25} fill={C.copperDk} opacity=".6" />
  </g>
);

export const colorIcons = {
  // Mangal ghot: copper pot, mango leaves, coconut, sindoor mark
  kalash: (
    <>
      <path d="M11 17c-11 8-6 26 13 26s24-18 13-26z" fill={C.copper} />
      <path d="M13 21c-4 6-1 17 7 19-9-1-13-10-7-19z" fill={C.white} opacity=".22" />
      <rect x="15" y="14" width="18" height="5" rx="2" fill={C.copperDk} />
      <path d="M24 15C19 10 10 9 5 12c5 3 13 4 19 3zM24 15c5-5 14-6 19-3-5 3-13 4-19 3z" fill={C.leaf} />
      <path d="M24 15c-3-6-9-10-15-10 3 5 9 9 15 10zM24 15c3-6 9-10 15-10-3 5-9 9-15 10z" fill={C.leafDk} />
      <ellipse cx="24" cy="9.5" rx="6" ry="6.5" fill="#8A5326" />
      <path d="M19 9c1-3 3-5 5-5" stroke="#B98552" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M18.5 12h11" stroke={C.red} strokeWidth="1.6" />
      <path d="M24 25c-2.6 0-4 2-4 4.2C20 32 24 35 24 35s4-3 4-5.8C28 27 26.6 25 24 25z" fill={C.red} />
      <g fill={C.white}><circle cx="15" cy="30" r="1" /><circle cx="33" cy="30" r="1" /><circle cx="17" cy="36" r="1" /><circle cx="31" cy="36" r="1" /></g>
    </>
  ),
  // Hatekhori: slate in a wooden frame with "অ" and a chalk stick
  slate: (
    <>
      <rect x="6" y="9" width="36" height="28" rx="3" fill={C.wood} />
      <rect x="9.5" y="12.5" width="29" height="21" rx="1.5" fill={C.slate} />
      <text x="24" y="30" textAnchor="middle" fontSize="17" fontFamily="'Tiro Bangla', serif" fill={C.white}>অ</text>
      <rect x="27" y="37" width="14" height="4" rx="2" transform="rotate(-18 27 37)" fill={C.white} />
      <circle cx="12" cy="40" r="3" fill={C.marigold} />
      <circle cx="12" cy="40" r="1.4" fill={C.yellow} />
    </>
  ),
  // Arati: brass pancha-pradip with five flames
  lamp: (
    <>
      <path d="M8 26h32l-3 5H11z" fill={C.brass} />
      <path d="M8 26h32" stroke={C.brassDk} strokeWidth="1.5" />
      <rect x="21.5" y="31" width="5" height="8" fill={C.brassDk} />
      <path d="M14 43c0-3 4-4.5 10-4.5S34 40 34 43z" fill={C.brass} />
      <g fill={C.brassDk}><ellipse cx="11" cy="25" rx="3" ry="1.6" /><ellipse cx="17.5" cy="25" rx="3" ry="1.6" /><ellipse cx="24" cy="25" rx="3" ry="1.6" /><ellipse cx="30.5" cy="25" rx="3" ry="1.6" /><ellipse cx="37" cy="25" rx="3" ry="1.6" /></g>
      <Flame x={11} y={24} s={0.85} /><Flame x={17.5} y={24} s={0.95} /><Flame x={24} y={24} s={1.1} /><Flame x={30.5} y={24} s={0.95} /><Flame x={37} y={24} s={0.85} />
    </>
  ),
  // Bhog: khichuri on a banana leaf, with a little bowl and steam
  bhog: (
    <>
      <path d="M3 33c6-7 36-9 42-3-4 7-36 10-42 3z" fill={C.leaf} />
      <path d="M5 32.5c10-2 26-3.5 38-2.5" stroke={C.leafDk} strokeWidth="1.2" fill="none" />
      <path d="M11 31c0-7 5-11 11-11s11 4 11 11z" fill={C.rice} />
      <g fill="#7BAA3A"><circle cx="17" cy="27" r="1.1" /><circle cx="23" cy="24" r="1.1" /><circle cx="27" cy="28" r="1.1" /></g>
      <g fill="#D98A2A"><circle cx="20" cy="29" r=".9" /><circle cx="26" cy="25" r=".9" /></g>
      <path d="M33 31c0-3 2-4 5-4s5 1 5 4z" fill={C.brass} />
      <path d="M17 17c-2-3 2-4 0-7M22 15c-2-3 2-4 0-7M27 17c-2-3 2-4 0-7" stroke="#C9A98A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <Marigold x={8} y={37} r={2.6} />
    </>
  ),
  // Hom: brick kund with wood and a tall fire
  fire: (
    <>
      <path d="M8 34h32l-3 9H11z" fill={C.clay} />
      <path d="M8 34h32M10 38.5h28" stroke={C.clayDk} strokeWidth="1.2" />
      <path d="M16 34v4.5M24 34v4.5M32 34v4.5M20 38.5V43M28 38.5V43" stroke={C.clayDk} strokeWidth="1.2" />
      <path d="M13 34l22-5M14 30l21 4" stroke="#7A4A22" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 32c-8 0-12-5-10-11 1 2 3 3 4 2-1-6 3-10 6-16 1 5 6 8 7 14 1 1 2 1 3-1 2 7-2 12-10 12z" fill={C.flameOut} />
      <path d="M24 31c-5 0-7-3-6-7 1 1 2 1 2.5 0 0-4 2-6 3.5-9 1 3 4 5 4.5 9 .5.5 1.3.5 2-.5 1 4-1.5 7.5-6.5 7.5z" fill={C.flame} />
      <path d="M24 30c-2.4 0-3.5-1.6-3-3.6.6.6 1.2.4 1.4-.2.3-2 1-3 1.6-4.6.6 1.6 2 2.6 2.3 4.6.4 2-.6 3.8-2.3 3.8z" fill={C.flameIn} />
    </>
  ),
  // Drawing competition: wooden palette with paints and a brush
  brush: (
    <>
      <path d="M24 8C12 8 4 15 4 24s7 16 15 16c4 0 4-3 2.5-5.5S21 29 25 29h7c7 0 12-4 12-10 0-6-8-11-20-11z" fill="#E9C48E" />
      <path d="M24 8C12 8 4 15 4 24" stroke="#C79A5E" strokeWidth="1.4" fill="none" />
      <circle cx="13" cy="21" r="3.4" fill={C.red} /><circle cx="18" cy="13.5" r="3.4" fill={C.yellow} />
      <circle cx="27" cy="13" r="3.4" fill={C.water} /><circle cx="35" cy="17" r="3.4" fill={C.leaf} />
      <circle cx="12" cy="30" r="3" fill={C.marigold} />
      <path d="M45 7L30 26" stroke="#7A4A22" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M31.5 24l-3 3.5-3.5 4.5c2.5.5 5-1 6.5-3.5z" fill={C.red} />
      <rect x="30.4" y="21.4" width="4" height="3" rx=".8" transform="rotate(38 32.4 22.9)" fill="#C9C9C9" />
    </>
  ),
  // Sandhya arati: clay diya with flame, crescent moon and stars
  diya: (
    <>
      <path d="M36 6a7 7 0 1 0 6 10.5A6 6 0 1 1 36 6z" fill={C.yellow} />
      <g fill={C.yellow}><circle cx="10" cy="10" r="1.2" /><circle cx="18" cy="6" r=".9" /><circle cx="27" cy="11" r="1" /></g>
      <path d="M7 30c3 8 10 11 17 11s14-3 17-11z" fill={C.clay} />
      <path d="M7 30h34" stroke={C.clayDk} strokeWidth="1.6" />
      <path d="M11 34c4 3 22 3 26 0" stroke={C.yellow} strokeWidth="1.4" fill="none" strokeDasharray="2 2.4" />
      <path d="M38 30c3-1 5-3 6-5-3 0-5 1-7 3z" fill={C.clay} />
      <Flame x={24} y={29} s={1.35} />
    </>
  ),
  // Cultural programme: tabla pair with music notes
  music: (
    <>
      <path d="M8 26h13l-1.5 16h-10z" fill={C.copperDk} />
      <ellipse cx="14.5" cy="26" rx="6.5" ry="2.4" fill={C.cream} />
      <ellipse cx="14.5" cy="26" rx="2.4" ry="1" fill={C.ink} />
      <path d="M9 30l11 0M9.5 34.5h10M9.6 38.5h9.8" stroke="#6E3A16" strokeWidth="1" />
      <path d="M24 31c0-4 4-6 9-6s9 2 9 6c0 7-4 11-9 11s-9-4-9-11z" fill={C.brass} />
      <path d="M25.5 30c2 1.6 13 1.6 15 0" stroke={C.brassDk} strokeWidth="1" fill="none" />
      <ellipse cx="33" cy="25.5" rx="8" ry="2.6" fill={C.cream} />
      <ellipse cx="34" cy="25.5" rx="3" ry="1.1" fill={C.ink} />
      <path d="M20 6v12" stroke={C.red} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="17.6" cy="18.2" rx="3" ry="2.2" fill={C.red} transform="rotate(-20 17.6 18.2)" />
      <path d="M30 4v10l9-2V2z" fill="none" stroke={C.marigold} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="27.8" cy="14.3" rx="2.6" ry="2" fill={C.marigold} transform="rotate(-20 27.8 14.3)" />
      <ellipse cx="36.8" cy="12.3" rx="2.6" ry="2" fill={C.marigold} transform="rotate(-20 36.8 12.3)" />
    </>
  ),
  // Dadhikarma: clay handi of curd with puffed rice and a red thread
  pot: (
    <>
      <path d="M9 22c-5 6-3 16 4 19 3 1.5 7 2 11 2s8-.5 11-2c7-3 9-13 4-19z" fill={C.clay} />
      <path d="M12 26c-2 5 0 11 5 13-7-1-9-8-5-13z" fill={C.white} opacity=".2" />
      <path d="M8 22h32" stroke={C.clayDk} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="24" cy="19" rx="14" ry="4.5" fill={C.cream} />
      <g fill="#E8C98A"><ellipse cx="19" cy="18" rx="1.6" ry="1" /><ellipse cx="25" cy="17" rx="1.6" ry="1" /><ellipse cx="29" cy="19.5" rx="1.6" ry="1" /><ellipse cx="22" cy="20.5" rx="1.6" ry="1" /></g>
      <path d="M10 28c8 3 20 3 28 0" stroke={C.red} strokeWidth="1.8" fill="none" />
      <Marigold x={24} y={33} r={3.2} />
      <path d="M33 14l6-9" stroke={C.brassDk} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="32" cy="15.5" rx="3" ry="1.8" fill={C.brass} transform="rotate(-35 32 15.5)" />
    </>
  ),
  // Boron & sindoor khela: sindoor box, red powder, shankha-pola bangles
  sindoor: (
    <>
      <circle cx="31" cy="30" r="11" fill="none" stroke={C.white} strokeWidth="3.4" />
      <circle cx="31" cy="30" r="11" fill="none" stroke="#E8DCC7" strokeWidth="1" strokeDasharray="1.5 2.5" />
      <circle cx="31" cy="30" r="7.2" fill="none" stroke={C.red} strokeWidth="3" />
      <path d="M5 29h22v6c0 4-5 7-11 7S5 39 5 35z" fill={C.brass} />
      <ellipse cx="16" cy="29" rx="11" ry="4" fill={C.brassDk} />
      <ellipse cx="16" cy="28.6" rx="9" ry="3" fill={C.red} />
      <path d="M11 27.5c3-1.5 7-1.5 10 0" stroke="#F04A4F" strokeWidth="1" fill="none" />
      <path d="M6 22c0-6 4.5-10 10-10s10 4 10 10z" fill={C.brass} transform="rotate(-24 16 22)" />
      <circle cx="12" cy="11" r="1.8" fill={C.brassDk} />
      <g fill={C.red} opacity=".85"><circle cx="40" cy="12" r="1.6" /><circle cx="36" cy="8" r="1" /><circle cx="43" cy="17" r="1.1" /></g>
    </>
  ),
  // Bisarjan: lake waves with a floating lotus and marigolds
  waves: (
    <>
      <path d="M3 30c4-3 8-3 12 0s8 3 12 0 8-3 12 0 6 2 6 2v4c-4 6-12 9-21 9S7 42 3 36z" fill={C.water} />
      <path d="M3 37c4-3 8-3 12 0s8 3 12 0 8-3 12 0 6 2 6 2" stroke={C.waterLt} strokeWidth="1.8" fill="none" />
      <path d="M24 29c-3-3-3-9 0-14 3 5 3 11 0 14z" fill="#F7A7B6" />
      <path d="M24 29c-5 0-9-3-11-8 5 0 9 3 11 8zM24 29c5 0 9-3 11-8-5 0-9 3-11 8z" fill="#F58FA4" />
      <path d="M24 29c-4 1-8 0-11-3M24 29c4 1 8 0 11-3" stroke="#D8607A" strokeWidth="1" fill="none" />
      <ellipse cx="24" cy="30" rx="9" ry="1.8" fill={C.leaf} />
      <Marigold x={10} y={33} r={3} /><Marigold x={39} y={33.5} r={2.6} c={C.yellow} />
      <Flame x={24} y={16} s={0.55} />
    </>
  ),
};

export function ColorRitualIcon({ name, className = '' }) {
  return (
    <svg className={`ritual-color ${className}`} viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
      {colorIcons[name]}
    </svg>
  );
}
