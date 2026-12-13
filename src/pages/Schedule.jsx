import { useEffect, useMemo, useRef, useState } from 'react';
import { PageHead, art, Ext } from '../components/common';
import RitualIcon from '../components/RitualIcon';
import { schedule, event, announcements, culturalProgramme } from '../data/site';

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const toBn = (n) => String(n).replace(/\d/g, (d) => BN_DIGITS[d]);
const WEEKDAY = { Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday' };
const at = (date, hhmm) => new Date(`${date}T${hhmm}:00+05:30`);

// Every event with a start and an end. An event without its own end runs until the next one starts;
// the last event of a day is given three hours.
function timeline() {
  const out = [];
  schedule.days.forEach((d) => {
    d.items.forEach((it, i) => {
      const start = at(d.date, it.start);
      const nextStart = d.items[i + 1] ? at(d.date, d.items[i + 1].start) : null;
      const end = it.end ? at(d.date, it.end) : nextStart || new Date(start.getTime() + 3 * 3600e3);
      out.push({ ...it, dayId: d.id, dayLabel: d.label, key: `${d.id}-${i}`, start, end });
    });
  });
  return out;
}

function useNow(ms = 30000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

function LiveStrip({ events, now, current, next }) {
  const first = events[0];
  const last = events[events.length - 1];
  let body;
  if (now < first.start) {
    const ms = first.start - now;
    const days = Math.floor(ms / 86400e3);
    const hours = Math.floor((ms % 86400e3) / 3600e3);
    const left = days > 0 ? `${days} day${days === 1 ? '' : 's'}` : `${hours} hour${hours === 1 ? '' : 's'}`;
    body = (
      <>
        <span className="ls-tag">Coming up</span>
        <span>Puja begins in <b>{left}</b> · Thursday 11 February, 7:00 AM</span>
      </>
    );
  } else if (now >= last.end) {
    body = (
      <>
        <span className="ls-tag">Thank you</span>
        <span>Saraswati Puja {event.year} is over. See you next year!</span>
      </>
    );
  } else {
    body = (
      <>
        {current.length > 0 && (
          <span><span className="ls-tag live">Now</span> <b>{current.map((c) => c.name).join(' and ')}</b></span>
        )}
        {next && (
          <span><span className="ls-tag">Up next</span> <b>{next.name}</b> at {next.time}{next.dayId !== current[0]?.dayId ? ` (${next.dayLabel})` : ''}</span>
        )}
      </>
    );
  }
  return <div className="live-strip" role="status" aria-live="polite">{body}</div>;
}

// Google Calendar link: one event covering both days of the puja, with every timing in the details.
function googleCalendarUrl(events) {
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const first = events[0];
  const last = events[events.length - 1];
  const details = schedule.days
    .map((d) => `${d.label}, ${WEEKDAY[d.day.split(' ')[0]]} ${d.day.split(' ')[1]} ${d.month}\n` + d.items.map((it) => `${it.time}  ${it.name}`).join('\n'))
    .join('\n\n');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Saraswati Puja ${event.year} · IIT Bombay`,
    dates: `${fmt(first.start)}/${fmt(last.end)}`,
    ctz: 'Asia/Kolkata',
    location: event.venueFull,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function CulturalBox({ reg }) {
  const dlg = useRef(null);
  const [which, setWhich] = useState('all'); // 'all' or the index of one evening
  const evenings = culturalProgramme.evenings;
  const shown = which === 'all' ? evenings : [evenings[which]];

  // While the popup is open the page behind it does not scroll; only the popup does.
  const lockPage = (on) => {
    document.documentElement.style.overflow = on ? 'hidden' : '';
    document.body.style.overflow = on ? 'hidden' : '';
  };
  const open = (w) => {
    setWhich(w);
    lockPage(true);
    dlg.current?.showModal();
    dlg.current?.scrollTo(0, 0);
  };
  const close = () => dlg.current?.close();
  useEffect(() => () => lockPage(false), []);

  return (
    <>
      <div className="panel dark cult-box">
        <img className="deco" src={art.alpanaGold} alt="" aria-hidden="true" />
        <span className="cult-bn" lang="bn">সাংস্কৃতিক অনুষ্ঠানসূচি</span>
        <h2 className="h2">Cultural programme schedule</h2>
        <p className="cult-text">{culturalProgramme.intro}</p>
        <div className="cult-times">
          {evenings.map((e, i) => (
            <button key={e.day} type="button" onClick={() => open(i)} aria-haspopup="dialog">
              <b>{e.day}</b> {e.date.split(' ').slice(1).join(' ')} · {e.start}
            </button>
          ))}
        </div>
        <button type="button" className="cult-cta" onClick={() => open('all')} aria-haspopup="dialog">
          See the full programme <span aria-hidden="true">→</span>
        </button>
      </div>

      <dialog
        ref={dlg}
        className="cult-dialog"
        aria-labelledby="cult-title"
        onClose={() => lockPage(false)}
        onClick={(e) => { if (e.target === dlg.current) close(); }}
      >
        <div className="cult-inner">
          <header className="cult-head">
            <div>
              <p className="cult-bn" lang="bn">সাংস্কৃতিক অনুষ্ঠানসূচি</p>
              <h2 className="h2" id="cult-title">
                Cultural programme schedule{which !== 'all' && <span className="cult-which"> · {evenings[which].day}</span>}
              </h2>
              <p>{culturalProgramme.intro} Lake Side Community Hall.</p>
            </div>
            <button type="button" className="cult-close" onClick={close} aria-label="Close">×</button>
          </header>
          {shown.map((e) => (
            <section key={e.day} className="cult-eve">
              <h3><span className="cult-day">{e.day}</span> {e.date} <span className="cult-start">from {e.start}</span></h3>
              <p className="cult-eve-bn" lang="bn">{e.bn}</p>
              {e.items.length > 0 ? (
                <ol className="cult-list">
                  {e.items.map((it, i) => (
                    <li key={i}>
                      <span className="cl-time">{it.time || ''}</span>
                      <span className="cl-main"><b>{it.title}</b>{it.by && <span className="cl-by">{it.by}</span>}</span>
                      <span className="cl-kind-wrap">{it.kind && <span className="cl-kind">{it.kind}</span>}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="cult-soon">Running order coming soon. It will be announced after registrations close.</p>
              )}
            </section>
          ))}
          {which !== 'all' && (
            <button type="button" className="cult-all" onClick={() => { setWhich('all'); dlg.current?.scrollTo(0, 0); }}>
              See both evenings →
            </button>
          )}
          {reg.length > 0 && (
            <div className="cult-foot">
              {reg.map((r) => <Ext key={r.id} className="btn btn-gold" href={r.link.url}>{r.title}</Ext>)}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

export default function Schedule() {
  const reg = announcements.filter((a) => a.status === 'open' && a.link);
  const events = useMemo(timeline, []);
  const now = useNow();
  const current = events.filter((e) => e.start <= now && now < e.end);
  const next = events.find((e) => e.start > now);
  const isNow = (k) => current.some((c) => c.key === k);

  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <PageHead bn="অনুষ্ঠানসূচি" title="Schedule">
        {event.dates} · {event.venue}. {schedule.note}
      </PageHead>

      <section className="band sched-top">
        <div className="wrap">
          <LiveStrip events={events} now={now} current={current} next={next} />
          <div className="sched-bar">
            <div className="day-jump" role="group" aria-label="Go to a day">
              {schedule.days.map((d) => (
                <button key={d.id} type="button" onClick={() => jump(d.id)}>
                  <b>{d.label}</b> <span>{d.day} Feb</span>
                </button>
              ))}
            </div>
            <div className="sched-actions">
              <Ext className="btn btn-line cal-btn" href={googleCalendarUrl(events)}><span aria-hidden="true">📅</span><span className="cal-pre">Add to </span>Google Calendar</Ext>
              <button type="button" className="btn btn-line" onClick={() => window.print()}>Print</button>
            </div>
          </div>
        </div>
      </section>

      <div className="sdays">
      {schedule.days.map((d, di) => (
        <section key={d.id} id={d.id} className={`sday ${di === 1 ? 'sday-2' : 'sday-1'}`} aria-labelledby={`${d.id}-h`}>
          <img className="sday-alpana" src={di === 1 ? art.alpanaWhite : art.alpanaRed} alt="" aria-hidden="true" />
          <div className="wrap sday-grid">
            <header className="sday-head">
              <div className="medal" aria-hidden="true">
                <span className="medal-n" lang="bn">{toBn(d.day.split(' ')[1])}</span>
                <span className="medal-m" lang="bn">ফেব্রুয়ারি</span>
              </div>
              <p className="sday-label">{d.label} · {WEEKDAY[d.day.split(' ')[0]]}</p>
              <h2 className="h2" id={`${d.id}-h`}>{d.title}</h2>
              <p className="bn-display" lang="bn">{d.bnTitle}</p>
              <p className="sday-date">{d.day.split(' ')[1]} {d.month} {event.year}</p>
            </header>

            <ol className="tl">
              {d.items.map((it, i) => {
                const key = `${d.id}-${i}`;
                const nowHere = isNow(key);
                const nextHere = next?.key === key;
                return (
                  <li key={key} className={`tl-item${nowHere ? ' is-now' : ''}${nextHere ? ' is-next' : ''}`}>
                    <span className="tl-time">{it.time}</span>
                    <span className="tl-node"><RitualIcon name={it.icon} /></span>
                    <div className="tl-card">
                      {nowHere && <span className="tl-badge live">Now</span>}
                      {nextHere && !nowHere && <span className="tl-badge">Up next</span>}
                      <h3>{it.name}</h3>
                      <p className="tl-bn" lang="bn">{it.bn}</p>
                      {it.note && <p className="tl-note">{it.note}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ))}
        <div className="sdays-cult">
          <CulturalBox reg={reg} />
        </div>
      </div>

    </>
  );
}
