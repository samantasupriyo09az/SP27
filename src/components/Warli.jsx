// Warli-style line art (the tribal wall-painting style of Maharashtra): people drawn as two
// triangles joined at the waist, a round head and stick limbs; suns, trees and huts from
// circles, lines and dots. Each committee vertical gets its own scene, drawn faintly behind
// its card on the Teams page. Everything uses currentColor, so CSS sets the ink colour.

// One Warli person. x, y = waist; s = size; arms/legs pick a pose.
function Person({ x, y, s = 1, arms = 'down', legs = 'stand', load = null, flip = false }) {
  const k = (v) => v * s;
  const f = flip ? -1 : 1;
  const torso = `M${x - k(7)} ${y - k(14)} L${x + k(7)} ${y - k(14)} L${x} ${y} Z`;
  const hips = `M${x} ${y} L${x - k(7)} ${y + k(12)} L${x + k(7)} ${y + k(12)} Z`;
  const sh = y - k(13);
  const armPaths = {
    down: [`M${x - k(6)} ${sh} L${x - k(11)} ${y - k(3)} L${x - k(9)} ${y + k(6)}`, `M${x + k(6)} ${sh} L${x + k(11)} ${y - k(3)} L${x + k(9)} ${y + k(6)}`],
    up: [`M${x - k(6)} ${sh} L${x - k(13)} ${sh - k(6)} L${x - k(12)} ${sh - k(15)}`, `M${x + k(6)} ${sh} L${x + k(13)} ${sh - k(6)} L${x + k(12)} ${sh - k(15)}`],
    out: [`M${x - k(6)} ${sh} L${x - k(16)} ${sh + k(3)}`, `M${x + k(6)} ${sh} L${x + k(16)} ${sh + k(3)}`],
    head: [`M${x - k(6)} ${sh} L${x - k(11)} ${sh - k(8)} L${x - k(6)} ${sh - k(19)}`, `M${x + k(6)} ${sh} L${x + k(11)} ${sh - k(8)} L${x + k(6)} ${sh - k(19)}`],
    give: [`M${x - k(6)} ${sh} L${x - k(11)} ${y - k(3)} L${x - k(9)} ${y + k(6)}`, `M${x + k(6) * f} ${sh} L${x + k(14) * f} ${sh + k(5)} L${x + k(20) * f} ${sh + k(2)}`],
  };
  const legPaths = {
    stand: [`M${x - k(4)} ${y + k(12)} L${x - k(5)} ${y + k(24)} L${x - k(9)} ${y + k(25)}`, `M${x + k(4)} ${y + k(12)} L${x + k(5)} ${y + k(24)} L${x + k(9)} ${y + k(25)}`],
    walk: [`M${x - k(4)} ${y + k(12)} L${x - k(10)} ${y + k(24)}`, `M${x + k(4)} ${y + k(12)} L${x + k(8)} ${y + k(18)} L${x + k(6)} ${y + k(25)}`],
    dance: [`M${x - k(4)} ${y + k(12)} L${x - k(11)} ${y + k(18)} L${x - k(9)} ${y + k(25)}`, `M${x + k(4)} ${y + k(12)} L${x + k(11)} ${y + k(18)} L${x + k(9)} ${y + k(25)}`],
    sit: [`M${x - k(6)} ${y + k(12)} L${x - k(15)} ${y + k(14)} L${x - k(8)} ${y + k(18)}`, `M${x + k(6)} ${y + k(12)} L${x + k(15)} ${y + k(14)} L${x + k(8)} ${y + k(18)}`],
  };
  return (
    <g>
      <circle cx={x} cy={y - k(20)} r={k(5)} />
      <path d={torso} />
      {legs !== 'sit' && <path d={hips} />}
      {legs === 'sit' && <path d={`M${x} ${y} L${x - k(8)} ${y + k(12)} L${x + k(8)} ${y + k(12)} Z`} />}
      {[...armPaths[arms], ...legPaths[legs]].map((d) => <path key={d} d={d} className="w-line" />)}
      {load === 'pot' && <><ellipse cx={x} cy={y - k(32)} rx={k(6)} ry={k(5)} /><path d={`M${x - k(3)} ${y - k(37)} h${k(6)}`} className="w-line" /></>}
      {load === 'basket' && <path d={`M${x - k(9)} ${y - k(29)} h${k(18)} l${k(-3)} ${k(-7)} h${k(-12)} Z`} />}
    </g>
  );
}

function Sun({ x, y, r = 10 }) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return `M${x + Math.cos(a) * (r + 3)} ${y + Math.sin(a) * (r + 3)} L${x + Math.cos(a) * (r + 9)} ${y + Math.sin(a) * (r + 9)}`;
  });
  return <g><circle cx={x} cy={y} r={r} className="w-line" />{rays.map((d) => <path key={d} d={d} className="w-line" />)}</g>;
}

function Dots({ y, from, to, step = 9 }) {
  const out = [];
  for (let x = from; x <= to; x += step) out.push(<circle key={x} cx={x} cy={y} r="1.6" />);
  return <g>{out}</g>;
}

function Tree({ x, y, h = 70 }) {
  const branches = [];
  for (let i = 0; i < 6; i++) {
    const by = y - 18 - i * (h - 22) / 6;
    const len = 26 - i * 3;
    branches.push(`M${x} ${by} q${-len * 0.5} -6 ${-len} -14`, `M${x} ${by} q${len * 0.5} -6 ${len} -14`);
  }
  return (
    <g>
      <path d={`M${x} ${y} L${x} ${y - h}`} className="w-line w-thick" />
      {branches.map((d) => <path key={d} d={d} className="w-line" />)}
      {branches.map((d, i) => {
        const m = d.match(/^M([\d.]+) ([\d.]+) q([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)/);
        const ex = +m[1] + +m[5];
        const ey = +m[2] + +m[6];
        return <circle key={`l${i}`} cx={ex} cy={ey} r="2.6" />;
      })}
    </g>
  );
}

function Bird({ x, y }) {
  return <path d={`M${x - 7} ${y} q4 -5 7 0 q3 -5 7 0`} className="w-line" />;
}

function Hut({ x, y }) {
  return (
    <g>
      <path d={`M${x - 22} ${y - 26} L${x} ${y - 44} L${x + 22} ${y - 26} Z`} />
      <path d={`M${x - 17} ${y - 26} V${y} H${x + 17} V${y - 26}`} className="w-line" />
      <path d={`M${x - 5} ${y} V${y - 14} H${x + 5} V${y}`} className="w-line" />
    </g>
  );
}

const scenes = {
  // Student General Secretaries: two people beating a dhol and raising a flag under the sun
  leaders: (
    <>
      <Sun x={150} y={30} r={11} />
      <Person x={70} y={92} arms="up" legs="dance" />
      <path d="M58 64 V22" className="w-line" />
      <path d="M58 22 L82 30 L58 38 Z" />
      <Person x={118} y={92} arms="out" legs="stand" />
      <ellipse cx={118} cy={88} rx="11" ry="7" className="w-line" />
      <Dots y={124} from={30} to={190} />
    </>
  ),
  // Finance: carrying baskets of grain to a granary
  finance: (
    <>
      <Hut x={160} y={118} />
      <Person x={44} y={92} arms="head" legs="walk" load="basket" />
      <Person x={92} y={92} arms="head" legs="walk" load="basket" />
      <circle cx="160" cy="54" r="2" /><circle cx="152" cy="60" r="2" /><circle cx="168" cy="60" r="2" />
      <Dots y={124} from={20} to={200} />
    </>
  ),
  // Logistics: women carrying water pots in a line
  logistics: (
    <>
      <Person x={40} y={94} arms="head" legs="walk" load="pot" />
      <Person x={86} y={94} arms="head" legs="walk" load="pot" />
      <Person x={132} y={94} arms="head" legs="walk" load="pot" />
      <path d="M150 128 q20 -10 40 0 q-20 10 -40 0" className="w-line" />
      <Dots y={124} from={20} to={140} />
    </>
  ),
  // Cultural: the tarpa dance, a ring of dancers holding hands around the tarpa player
  cultural: (
    <>
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2 - Math.PI / 2;
        return <Person key={i} x={110 + Math.cos(a) * 66} y={78 + Math.sin(a) * 40} s={0.62} arms="out" legs="dance" />;
      })}
      <Person x={110} y={80} s={0.8} arms="up" legs="dance" />
      <path d="M104 52 L96 34" className="w-line w-thick" />
      <circle cx="95" cy="31" r="4" className="w-line" />
    </>
  ),
  // Decoration: a tree full of birds, a woman picking flowers, and a sun
  decoration: (
    <>
      <Tree x={130} y={124} h={86} />
      <Bird x={176} y={36} /><Bird x={190} y={52} /><Bird x={82} y={44} />
      <Person x={52} y={96} arms="up" legs="stand" />
      <circle cx="40" cy="62" r="3" /><circle cx="64" cy="62" r="3" />
      <Dots y={126} from={20} to={200} />
    </>
  ),
  // Magazine: a storyteller reading to listeners seated around a lamp
  magazine: (
    <>
      <Person x={60} y={92} arms="give" legs="sit" />
      <path d="M78 76 l14 -4 l0 12 l-14 4 Z M92 72 l14 4 l0 12 l-14 -4" className="w-line" />
      <Person x={150} y={96} s={0.8} arms="down" legs="sit" />
      <Person x={185} y={96} s={0.8} arms="down" legs="sit" />
      <path d="M120 112 q4 -10 8 0 Z" />
      <path d="M124 100 q-3 -5 0 -9 q3 4 0 9" className="w-line" />
    </>
  ),
  // Sponsorship: two people meeting and exchanging a gift under the sun
  sponsorship: (
    <>
      <Sun x={110} y={26} r={9} />
      <Person x={78} y={92} arms="give" legs="stand" />
      <Person x={142} y={92} arms="give" legs="stand" flip />
      <path d="M104 74 h12 v8 h-12 Z" />
      <Dots y={124} from={30} to={190} />
    </>
  ),
  // Website: a spiral (the Warli sign for the cycle of life) with figures walking around it
  website: (
    <>
      <path d="M110 66 m0 0 a4 4 0 0 1 8 0 a8 8 0 0 1 -16 0 a12 12 0 0 1 24 0 a16 16 0 0 1 -32 0 a20 20 0 0 1 40 0 a24 24 0 0 1 -48 0" className="w-line" />
      <Person x={36} y={96} s={0.7} arms="out" legs="walk" />
      <Person x={182} y={96} s={0.7} arms="out" legs="walk" flip />
      <Bird x={170} y={30} />
      <Dots y={124} from={20} to={200} />
    </>
  ),
};

const byRole = {
  'Student General Secretaries': 'leaders',
  Finance: 'finance',
  Logistics: 'logistics',
  Cultural: 'cultural',
  Decoration: 'decoration',
  'Magazine · Swar o Lipi': 'magazine',
  Sponsorship: 'sponsorship',
  Website: 'website',
};

export default function Warli({ role }) {
  const scene = scenes[byRole[role]];
  if (!scene) return null;
  return (
    <svg className="warli" viewBox="0 0 220 136" aria-hidden="true" focusable="false">
      {scene}
    </svg>
  );
}
