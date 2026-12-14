import { useCallback, useEffect, useRef, useState } from 'react';
import { art } from './common';
import { useSite } from '../i18n';

const SLIDE_MS = 5500;       // how long each photo stays

// A slow zoom-and-drift ("Ken Burns") for each slide, so consecutive photos move differently.
const DRIFT = [
  { x: '-2.5%', y: '-1.5%', s: 1.12 },
  { x: '2%', y: '-2%', s: 1.1 },
  { x: '-1.5%', y: '2%', s: 1.12 },
  { x: '2.5%', y: '1.5%', s: 1.1 },
];

/**
 * Cinematic slideshow: photos crossfade with a slow zoom, captions rise in,
 * story-style progress bars along the top. Moves on by itself; pauses on hover,
 * focus or when scrolled away. Swipe, arrow keys, the progress bars and buttons all work.
 */
export default function Carousel({ items, label }) {
  const { t, isBn } = useSite();
  const n = items.length;
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [dir, setDir] = useState('fwd'); // slide direction: fwd = new photo comes in from the right
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(-1);
  const [stageRatio, setStageRatio] = useState(2);
  const root = useRef(null);
  const stage = useRef(null);
  const swipe = useRef(null);

  const goTo = useCallback((i) => {
    const next = ((i % n) + n) % n;
    if (next === index) return;
    setDir((next - index + n) % n <= n / 2 ? 'fwd' : 'back');
    setPrev(index);
    setIndex(next);
  }, [index, n]);

  // Measure the stage so each photo can choose: fill the frame, or sit on a blurred backdrop.
  useEffect(() => {
    const el = stage.current;
    if (!el || !('ResizeObserver' in window)) return undefined;
    const ro = new ResizeObserver(() => setStageRatio(el.clientWidth / Math.max(1, el.clientHeight)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Pause while off screen.
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lightbox keys.
  useEffect(() => {
    if (open < 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % n);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, n]);

  const running = playing && !hold && visible && open < 0;

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
  };
  const onPointerDown = (e) => { swipe.current = { x: e.clientX, y: e.clientY }; };
  const onPointerUp = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - s.y)) goTo(index + (dx < 0 ? 1 : -1));
  };

  // Only three frames are in the page at a time: the one leaving, the one showing, the next (preloading).
  const nextI = (index + 1) % n;
  const frames = [...new Set([prev, index, nextI])].filter((i) => i >= 0);
  const cur = items[index];
  const big = open >= 0 ? items[open] : null;

  return (
    <div
      className="show"
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      <div className="wrap">
        <div className="gallery">
        {/* Soft peeks of the previous and next photos (desktop) */}
        <button type="button" className="peek prev" onClick={() => goTo(index - 1)} aria-label={`${t('Previous photo')}: ${t(items[(index - 1 + n) % n].en)}`} tabIndex={-1}>
          <img src={items[(index - 1 + n) % n].src} alt="" />
        </button>
        <button type="button" className="peek next" onClick={() => goTo(index + 1)} aria-label={`${t('Next photo')}: ${t(items[(index + 1) % n].en)}`} tabIndex={-1}>
          <img src={items[(index + 1) % n].src} alt="" />
        </button>

        <div className="print">
          {['tl', 'tr', 'bl', 'br'].map((c) => <img key={c} className={`corner ${c}`} src={art.alpanaGold} alt="" aria-hidden="true" />)}
        <div
          className={`stage ${dir}`}
          ref={stage}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { swipe.current = null; }}
        >
          {frames.map((i) => {
            const m = items[i];
            const fill = Math.abs(m.w / m.h - stageRatio) / stageRatio < 0.32;
            const d = DRIFT[i % DRIFT.length];
            const state = i === index ? 'frame on' : i === prev ? 'frame off' : 'frame wait';
            return (
              <figure key={i} className={state} aria-hidden={i !== index} style={{ '--kx': d.x, '--ky': d.y, '--ks': d.s }}>
                {!fill && <img className="back" src={m.src} alt="" aria-hidden="true" />}
                <img className={fill ? 'photo fill' : 'photo fit'} src={m.src} alt={`${m.en}: ${m.note}`} draggable="false" />
                <figcaption className="over">
                  <b lang="bn">{m.bn}</b>
                  <span>{!isBn && <><strong>{m.en}.</strong> </>}{t(m.note)}</span>
                </figcaption>
              </figure>
            );
          })}

          <div className="bars" role="group" aria-label={t('Choose a photo')}>
            {items.map((m, i) => (
              <button
                key={m.src}
                type="button"
                className={i < index ? 'bar done' : i === index ? 'bar now' : 'bar'}
                onClick={() => goTo(i)}
                aria-label={`${t('Photo')} ${i + 1}: ${t(m.en)}`}
                aria-current={i === index ? 'true' : undefined}
              >
                {i === index && (
                  <i
                    key={index}
                    className={running ? undefined : 'paused'}
                    style={{ animationDuration: `${SLIDE_MS}ms` }}
                    onAnimationEnd={() => goTo(index + 1)}
                  />
                )}
              </button>
            ))}
          </div>


          <div className="tools">
            <button type="button" onClick={() => setOpen(index)} aria-label={t('View photo full size')}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
            </button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t('Pause slideshow') : t('Play slideshow')} aria-pressed={!playing}>
              {playing
                ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14" /></svg>
                : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" className="fill" /></svg>}
            </button>
          </div>
        </div>
        </div>

        <button type="button" className="nav-arrow prev" onClick={() => goTo(index - 1)} aria-label={t('Previous photo')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" className="nav-arrow next" onClick={() => goTo(index + 1)} aria-label={t('Next photo')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        </div>

        <p className="sr" aria-live="polite">{`Photo ${index + 1} of ${n}: ${cur.en}. ${cur.note}`}</p>

      </div>

      {big && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={big.en} onClick={() => setOpen(-1)}>
          <figure className="lb-fig" onClick={(e) => e.stopPropagation()}>
            <img src={big.src} alt={`${big.en}: ${big.note}`} />
            <figcaption><b lang="bn">{big.bn}</b> · {!isBn && <>{big.en}. </>}{t(big.note)}</figcaption>
          </figure>
          <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label={t('Previous photo')} onClick={() => setOpen((i) => (i - 1 + n) % n)}>‹</button>
            <button type="button" aria-label={t('Next photo')} onClick={() => setOpen((i) => (i + 1) % n)}>›</button>
            <button type="button" aria-label={t('Close')} onClick={() => setOpen(-1)}>×</button>
          </div>
        </div>
      )}
    </div>
  );
}
