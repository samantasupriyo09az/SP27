import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { event } from '../data/site';
import { useSite } from '../i18n';

/*
 * Interactive route map for Lakeside Community Hall.
 * Traced by hand from the committee's 2027 route map (basemap: OpenStreetMap).
 * Coordinates are in the map's own units (1960 × 1620 frame); the SVG scales to fit.
 */

const FRAME = { x: 95, y: 80, w: 1960, h: 1620 };

// Smooth a list of points into an SVG path (Catmull–Rom → cubic Bézier).
function smooth(pts, closed = false) {
  if (pts.length < 3) return `M${pts.map((p) => p.join(',')).join(' L')}`;
  const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${P[1][0]},${P[1][1]}`;
  for (let i = 1; i < P.length - 2; i += 1) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return closed ? `${d} Z` : d;
}

const LAKE = [
  [95, 80], [600, 80], [590, 235], [640, 250], [720, 190], [830, 140], [1010, 110], [1185, 90],
  [1212, 200], [1220, 420], [1228, 610], [1265, 705], [1285, 790], [1268, 890], [1250, 1010],
  [1236, 1120], [1200, 1200], [1120, 1248], [1000, 1272], [860, 1290], [700, 1328], [560, 1350],
  [470, 1330], [405, 1272], [372, 1180], [360, 1085], [322, 1038], [240, 1032], [168, 1062],
  [140, 1125], [140, 1700], [95, 1700],
];

// Minor campus roads (thin, grey).
const ROADS = [
  [[285, 1112], [266, 1200], [270, 1380], [300, 1395], [480, 1402], [640, 1420], [810, 1392], [850, 1338]],
  [[690, 1405], [690, 1490], [660, 1500], [658, 1530]],
  [[800, 1392], [795, 1505], [780, 1530]],
  [[410, 1522], [700, 1548], [860, 1578]],
  [[1212, 80], [1240, 520], [1245, 560], [1318, 700], [1310, 830], [1282, 980], [1256, 1120], [1226, 1230], [1200, 1290]],
  [[1350, 455], [1400, 392], [1550, 348], [1645, 340], [2055, 330]],
  [[1240, 540], [1300, 540], [1420, 545], [1462, 582]],
  [[1550, 80], [1550, 340]],
  [[1640, 80], [1645, 345]],
  [[1350, 160], [1550, 165], [1640, 190]],
  [[1360, 810], [1512, 830]],
  [[1640, 630], [1840, 650]],
  [[1820, 235], [1940, 320], [2055, 330]],
  [[1940, 320], [2055, 500]],
  [[1840, 340], [1840, 620], [1900, 760], [1960, 880], [1990, 1010], [1998, 1110]],
  [[1705, 645], [1800, 830], [1700, 960]],
  [[1800, 830], [1880, 1010], [1950, 1150]],
  [[1960, 920], [2055, 920]],
  [[1612, 1182], [1660, 1290], [1690, 1312]],
  [[1640, 1150], [1790, 1158], [1950, 1140]],
  [[1780, 1170], [1800, 1262]],
];
const NILGIRIS = { x: 1865, y: 408, w: 112, h: 92 };

const JVLR = [[180, 1730], [230, 1625], [330, 1578], [520, 1552], [860, 1600], [1300, 1490], [1800, 1312], [1905, 1262], [1985, 1196], [2070, 1100]];
const JVLR_BRANCH = [[1800, 1312], [1870, 1392], [2000, 1452], [2070, 1458]];

const VEHICLE_MAIN = [
  [1808, 1155], [1760, 1065], [1712, 995], [1678, 935], [1652, 860], [1640, 760], [1637, 600],
  [1480, 596], [1472, 640], [1480, 720], [1505, 830], [1550, 905], [1598, 1005], [1628, 1100],
  [1618, 1205], [1580, 1262], [1530, 1280], [1460, 1272], [1400, 1263], [1300, 1272], [1190, 1293],
  [1050, 1306], [1000, 1318], [850, 1333],
];
const VEHICLE_BRANCH = [[1645, 345], [1641, 480], [1637, 600]];

const WALKS = [
  [[1245, 550], [1268, 600], [1302, 652], [1320, 720], [1305, 800], [1290, 862], [1272, 960], [1258, 1050], [1240, 1150], [1210, 1225], [1188, 1252]],
  [[1712, 1012], [1680, 1050], [1645, 1092], [1612, 1120]],
  [[918, 1335], [918, 1445]],
  [[838, 1472], [978, 1472]],
  [[1013, 1338], [1013, 1395]],
  [[1115, 1330], [1115, 1408], [1086, 1440]],
];

const HALL = { x: 1013, y: 1430 };

const PLACES = [
  { id: 'hall', name: 'Lakeside Community Hall', x: HALL.x, y: HALL.y, note: `The pandal. Saraswati Puja, ${event.dates}.`, label: [930, 1200], lines: ['Lakeside', 'Community Hall'], big: true },
  { id: 'main-gate', name: 'Main Gate', x: 1808, y: 1160, note: 'Vehicle entry from Jogeshwari–Vikhroli Link Road. Follow the red line north, then west and down to Lake Side Road.', label: [2040, 1245], lines: ['Main Gate'], end: true },
  { id: 'hostel-10', name: 'Hostel 10', x: 1717, y: 410, note: 'On K.V. School Road. Vehicles coming from the north of campus join the route here.', label: [1745, 375], lines: ['Hostel 10'] },
  { id: 'jal-vihar', name: 'Jal Vihar Guest House', x: 1362, y: 495, note: 'The lakeside walking path starts near here and follows Lake Side Road down to the hall.', label: [1392, 470], lines: ['Jal Vihar', 'Guest House'] },
  { id: 'white-house', name: 'White House Building', x: 1535, y: 1230, note: 'The vehicle route bends west here, onto Lake Side Road towards the hall.', label: [1440, 1110], lines: ['White House', 'Building'] },
  { id: 'himadri', name: 'Himadri Building', x: 1648, y: 1196, note: 'A short walking path links the main road to the route near here.', label: [1440, 1345], lines: ['Himadri Building'] },
  { id: 'gateway', name: 'Gateway Plaza', x: 1030, y: 1500, note: 'Right next to the hall, on the Link Road side. Walking paths lead up to the hall from here.', label: [1030, 1525], lines: ['Gateway Plaza'], small: true },
  { id: 'lakeside-gate', name: 'Lake Side Gate', x: 760, y: 1560, note: 'Campus gate on Jogeshwari–Vikhroli Link Road, west of the hall.', label: [760, 1585], lines: ['Lake Side Gate'], small: true },
  { id: 'temple', name: 'Padmavati Temple', x: 360, y: 1130, note: 'On the west side of Powai Lake, across the water from the hall.', label: [355, 1215], lines: ['Padmavati Temple'], temple: true },
];

const ROUTE_INFO = {
  vehicle: { name: 'Vehicle route', note: 'Enter at the Main Gate, drive north, turn left past Jal Vihar, then follow the road south past White House Building and west along Lake Side Road to the hall. From the north of campus, come down from K.V. School Road by Hostel 10.' },
  walking: { name: 'Walking routes', note: 'Walk along Lake Side Road by the lake from Jal Vihar, take the short path near Himadri Building, or come up from Gateway Plaza right beside the hall.' },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function InteractiveMap({ actions = true }) {
  const { t } = useSite();
  const [show, setShow] = useState({ vehicle: true, walking: true });
  const [sel, setSel] = useState({ type: 'place', id: 'hall' });
  const [vb, setVb] = useState(FRAME);
  const svg = useRef(null);
  const drag = useRef(null);

  const paths = useMemo(() => ({
    lake: smooth(LAKE, true),
    roads: ROADS.map((r) => smooth(r)),
    jvlr: smooth(JVLR),
    jvlrB: smooth(JVLR_BRANCH),
    vMain: smooth(VEHICLE_MAIN),
    vBranch: smooth(VEHICLE_BRANCH),
    walks: WALKS.map((w) => smooth(w)),
  }), []);

  const zoom = useCallback((f, cx, cy) => {
    setVb((v) => {
      const w = clamp(v.w / f, FRAME.w / 4, FRAME.w);
      const h = w * (FRAME.h / FRAME.w);
      const px = cx ?? v.x + v.w / 2;
      const py = cy ?? v.y + v.h / 2;
      const x = clamp(px - ((px - v.x) * w) / v.w, FRAME.x, FRAME.x + FRAME.w - w);
      const y = clamp(py - ((py - v.y) * h) / v.h, FRAME.y, FRAME.y + FRAME.h - h);
      return { x, y, w, h };
    });
  }, []);

  const focus = (p) => {
    setSel({ type: 'place', id: p.id });
    setVb((v) => {
      if (v.w >= FRAME.w) return v; // keep the full view if not zoomed
      const x = clamp(p.x - v.w / 2, FRAME.x, FRAME.x + FRAME.w - v.w);
      const y = clamp(p.y - v.h / 2, FRAME.y, FRAME.y + FRAME.h - v.h);
      return { ...v, x, y };
    });
  };

  // Ctrl/⌘ + wheel zooms at the pointer; plain scrolling still scrolls the page.
  const vbRef = useRef(vb);
  vbRef.current = vb;
  useEffect(() => {
    const el = svg.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const v = vbRef.current;
      zoom(e.deltaY < 0 ? 1.25 : 0.8, v.x + ((e.clientX - r.left) / r.width) * v.w, v.y + ((e.clientY - r.top) / r.height) * v.h);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoom]);

  const onPointerDown = (e) => {
    if (vb.w >= FRAME.w || e.target.closest('.mp-place')) return;
    drag.current = { x: e.clientX, y: e.clientY, vb };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const r = svg.current.getBoundingClientRect();
    const k = d.vb.w / r.width;
    setVb({
      ...d.vb,
      x: clamp(d.vb.x - (e.clientX - d.x) * k, FRAME.x, FRAME.x + FRAME.w - d.vb.w),
      y: clamp(d.vb.y - (e.clientY - d.y) * k, FRAME.y, FRAME.y + FRAME.h - d.vb.h),
    });
  };
  const endDrag = () => { drag.current = null; };

  const zoomed = vb.w < FRAME.w - 1;
  const info = sel.type === 'route' ? ROUTE_INFO[sel.id] : PLACES.find((p) => p.id === sel.id);
  const toggle = (k) => {
    setShow((s) => ({ ...s, [k]: !s[k] }));
    setSel({ type: 'route', id: k });
  };

  return (
    <div className="imap">
      <div className="mp-card">
      <div className={zoomed ? 'mp-frame zoomed' : 'mp-frame'}>
        <svg
          ref={svg}
          viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
          role="img"
          aria-labelledby="mp-title mp-desc"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <title id="mp-title">Route map to Lakeside Community Hall, IIT Bombay</title>
          <desc id="mp-desc">{`${ROUTE_INFO.vehicle.note} ${ROUTE_INFO.walking.note}`}</desc>

          <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} className="mp-land" />
          <path d={paths.lake} className="mp-lake" />
          <text x="960" y="720" className="mp-water">Powai Lake</text>

          <g className="mp-roads">
            {paths.roads.map((d, i) => <path key={i} d={d} />)}
            <rect x={NILGIRIS.x} y={NILGIRIS.y} width={NILGIRIS.w} height={NILGIRIS.h} rx="14" />
          </g>
          <g className="mp-jvlr">
            <path d={paths.jvlr} />
            <path d={paths.jvlrB} className="thin" />
          </g>
          <text className="mp-road-label big" transform="translate(880 1622) rotate(-14)">Jogeshwari–Vikhroli Link Rd</text>
          <text className="mp-road-label" transform="translate(560 1392) rotate(3)">Lake Side Rd</text>
          <text className="mp-road-label" transform="translate(1238 420) rotate(85)">Lake Side Rd</text>
          <text className="mp-road-label" x="1700" y="318">K.V. School Rd</text>
          <text className="mp-road-label" transform="translate(1855 690) rotate(68)">RK Rd</text>
          <text className="mp-road-label" x="1878" y="470">Niligiris</text>
          <text className="mp-road-label" x="1858" y="660">Shivalik, C-23</text>

          {show.walking && (
            <g className="mp-walk">
              {paths.walks.map((d, i) => <path key={i} d={d} />)}
            </g>
          )}
          {show.vehicle && (
            <g className="mp-veh">
              <path d={paths.vMain} />
              <path d={paths.vBranch} />
              <path d={paths.vMain} className="flow" />
              <path d={paths.vBranch} className="flow" />
            </g>
          )}

          {PLACES.map((p) => {
            const active = sel.type === 'place' && sel.id === p.id;
            const cls = `mp-place${p.big ? ' hall' : ''}${p.small ? ' small' : ''}${p.end ? ' end' : ''}${active ? ' on' : ''}`;
            return (
              <g
                key={p.id}
                className={cls}
                role="button"
                tabIndex={0}
                aria-label={t(p.name)}
                aria-pressed={active}
                onClick={() => focus(p)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); focus(p); } }}
              >
                {p.big ? (
                  <g transform={`translate(${p.x} ${p.y})`}>
                    <circle r="70" className="pulse" />
                    <path d="M0,0 C-22,-30 -40,-48 -40,-74 A40,40 0 1 1 40,-74 C40,-48 22,-30 0,0Z" className="pin" />
                    <circle cy="-74" r="16" className="pin-dot" />
                  </g>
                ) : p.temple ? (
                  <g transform={`translate(${p.x} ${p.y})`}>
                    <circle r="44" className="hit" />
                    <path d="M-26,24 L-26,4 L-14,4 L-6,-26 L0,-34 L6,-26 L14,4 L26,4 L26,24 L8,24 L8,10 A8,8 0 0 0 -8,10 L-8,24Z" className="temple" />
                    <path d="M0,-34 L0,-58 M0,-58 L16,-52 L0,-46" className="flag" />
                  </g>
                ) : (
                  <g transform={`translate(${p.x} ${p.y})`}>
                    <circle r="40" className="hit" />
                    <circle r={p.small ? 11 : 16} className="dot" />
                  </g>
                )}
                <text x={p.label[0]} y={p.label[1]} className="mp-label">
                  {p.lines.map((l, i) => <tspan key={l} x={p.label[0]} dy={i ? '1.1em' : 0}>{l}</tspan>)}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="mp-seg" role="group" aria-label={t('Show routes')}>
          <button type="button" className="veh" aria-pressed={show.vehicle} onClick={() => toggle('vehicle')}>
            <span className="key" aria-hidden="true" /><span>{t('Vehicle')}<span className="xl"> {t('route')}</span></span>
          </button>
          <button type="button" className="walk" aria-pressed={show.walking} onClick={() => toggle('walking')}>
            <span className="key" aria-hidden="true" /><span>{t('Walking')}<span className="xl"> {t('routes')}</span></span>
          </button>
        </div>
        <div className="mp-zoom" role="group" aria-label={t('Zoom')}>
          <button type="button" onClick={() => zoom(1.4)} aria-label={t('Zoom in')}>+</button>
          <button type="button" onClick={() => zoom(1 / 1.4)} aria-label={t('Zoom out')} disabled={!zoomed}>−</button>
          <button type="button" onClick={() => setVb(FRAME)} aria-label={t('Show the whole map')} disabled={!zoomed}>⤢</button>
        </div>
        {zoomed && <p className="mp-hint" aria-hidden="true">{t('Drag to move around')}</p>}
      </div>

      <div className="mp-info" aria-live="polite">
        <div>
          <h3>{t(info.name)}</h3>
          <p>{t(info.note)}</p>
        </div>
        {actions && (
          <div className="mp-actions">
            <a className="btn btn-red" href={event.mapsUrl} target="_blank" rel="noopener noreferrer">{t('Open in Google Maps')}</a>
            <a className="btn btn-line" href="./photos/venue-map.jpg" target="_blank" rel="noopener noreferrer">{t('Printable map')}</a>
          </div>
        )}
      </div>
      </div>
      <p className="mp-credit">{t('Ctrl + scroll to zoom')} · {t('Map data © OpenStreetMap contributors')}</p>
    </div>
  );
}
