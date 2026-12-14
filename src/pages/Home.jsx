import { art, useCountdown, Logo, Paar } from '../components/common';
import pratima1000 from '../assets/photos/pratima-1000.jpg';
import pratima640 from '../assets/photos/pratima-640.jpg';
import { AnnouncementRow, DayRows } from '../components/blocks';
import InteractiveMap from '../components/InteractiveMap';
import Carousel from '../components/Carousel';
import { event, mantra, lastYear, announcements, schedule, venue, gallery, moments, familyPhotos } from '../data/site';
import { useSite } from '../i18n';

function Hero() {
  const { t, n, isBn } = useSite();
  const left = useCountdown();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-text">
          <p className="om"><span className="om-seal"><Logo color="#B01E23" label="" /></span>ওঁ সরস্বত্যৈ নমঃ</p>
          <h1 id="hero-title">সরস্বতী পূজা <span>{event.yearBn}</span></h1>
          <p className="sub">{t('Saraswati Puja at IIT Bombay')}</p>
          <div className="chips">
            <div className="chip"><small>{t('Dates')}</small><b>{t(event.dates)}</b></div>
            <div className="chip"><small>{t('Venue')}</small><b>{t(event.venue)}</b></div>
            {left ? (
              <div className="chip countdown" role="timer" aria-label={t('Saraswati Puja in {d} days', { d: left.d })}>
                <small>{t('Saraswati Puja in')}</small>
                <span className="count" aria-hidden="true">
                  <span><b>{n(left.d)}</b><i>{t('days')}</i></span>
                  <span><b>{n(String(left.h).padStart(2, '0'))}</b><i>{t('hrs')}</i></span>
                  <span><b>{n(String(left.m).padStart(2, '0'))}</b><i>{t('min')}</i></span>
                  <span><b>{n(String(left.s).padStart(2, '0'))}</b><i>{t('sec')}</i></span>
                </span>
              </div>
            ) : (
              <div className="chip countdown"><small>শুভ সরস্বতী পূজা</small><span className="count"><b>{t('Puja is here')}</b></span></div>
            )}
          </div>
          <div className="btns">
            <a className="btn btn-gold hero-cta" href="#schedule">{t('See the schedule')}</a>
            <a className="hero-ghost" href="#venue">{t('Find the pandal')} →</a>
          </div>
        </div>
        <div className="darshan">
          <img className="darshan-alp" src={art.alpanaWhite} alt="" aria-hidden="true" />
          <figure className="arch">
            <div className="arch-frame">
              <img
                className="arch-photo"
                src={pratima1000}
                srcSet={`${pratima640} 640w, ${pratima1000} 1000w`}
                sizes="(max-width: 760px) 92vw, 460px"
                width="1000"
                height="1333"
                fetchPriority="high"
                alt="Ma Saraswati, garlanded in marigold and dressed in a red-and-gold sari, holding her veena, with her swan at her feet, inside a golden arch at Saraswati Puja 2026"
              />
            </div>
            <figcaption className="arch-cap"><span lang="bn">মা সরস্বতী</span> · {t('Puja {year}', { year: 2026 })}</figcaption>
          </figure>
          <div className="arch-base" aria-hidden="true"><Paar thin /></div>
          <img className="darshan-palash" src={art.palash} alt="" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-paar" aria-hidden="true"><Paar /></div>
    </section>
  );
}

const tileColors = ['#E3B98A', '#FCE7A6', '#F6B80F', '#B01E23'];
const tileLight = [true, false, false, true];

export default function Home() {
  const { t, n, isBn } = useSite();
  const shown = announcements.slice(0, 3);
  // Memories on the home page: the four latest years (2026, 2025, 2024, 2023).
  const tiles = gallery.slice(0, 4);

  return (
    <>
      <Hero />

      <div className="mantra" lang="sa">
        <p>{mantra.pranam.split(' । ').map((half, i, all) => (
          <span key={half} className="half">{half}{i < all.length - 1 ? ' ।' : ''}</span>
        ))}</p>
      </div>

      <section className="band moments" aria-labelledby="moments-title">
        <div className="wrap moments-head">
          <div>
            <p className="bn-display" lang="bn">পূজার মুহূর্ত</p>
            <h2 className="h2" id="moments-title">{t('Moments from Puja {year}', { year: 2026 })}</h2>
          </div>
          <a href="#gallery" style={{ fontWeight: 700 }}>{t('See the full album')} →</a>
        </div>
        <Carousel items={moments} label={t('Moments from Puja {year}', { year: 2026 })} />
      </section>

      <section className="band">
        <div className="wrap stats">
          <div>
            <h2 className="h2">{t('Last Saraswati Puja, the whole campus came home')}</h2>
            <p className="lede" style={{ marginTop: 10 }}>{t('Last year’s puja at the {venue}, by the numbers.', { venue: t(event.venue) })}</p>
          </div>
          <div className="stat-row">
            {lastYear.map((s) => (
              <div className="stat" key={s.label}>
                <div className="n">{n(s.value)}</div>
                <b>{isBn ? s.bn : s.label}</b>
                {!isBn && <span lang="bn">{s.bn}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap two" style={{ paddingBottom: 'clamp(40px, 6vw, 80px)' }}>
        <div className="panel ann-panel">
          <h2 className="h2">{t('Announcements')}</h2>
          <ul className="rows">{shown.map((a) => <AnnouncementRow key={a.id} a={a} />)}</ul>
          <a className="go" href="#announcements" style={{ fontWeight: 700, display: 'inline-block', marginTop: 12 }}>{t('All announcements')} →</a>
        </div>
        <div className="panel dark days-panel">
          <h2 className="h2">{t('Two days of puja')}</h2>
          <DayRows days={schedule.days} compact />
          <p style={{ marginTop: 14, fontSize: 15, color: '#E3B98A' }}>{t(schedule.note)}</p>
          <a className="btn btn-gold hero-cta" href="#schedule" style={{ marginTop: 16 }}>{t('Full schedule')}</a>
        </div>
      </section>

      <section className="family" aria-labelledby="family-title">
        <div className="family-photo" style={{ '--n': familyPhotos.length }}>
          {familyPhotos.map((ph, i) => (
            <img
              key={ph.src}
              src={ph.src}
              srcSet={`${ph.small} 1000w, ${ph.src} 1800w`}
              sizes="100vw"
              width={ph.w}
              height={ph.h}
              alt={ph.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              style={{ '--i': i }}
            />
          ))}
        </div>
        <div className="wrap family-text">
          <p className="bn-display" lang="bn">আমাদের পরিবার</p>
          <h2 className="h2" id="family-title">{t('The people behind the puja')}</h2>
          <a className="btn btn-gold hero-cta" href="#teams">{t('Meet the team')}</a>
        </div>
      </section>


      <section className="band">
        <div className="wrap">
          <div className="gal-head">
            <div>
              <p className="bn-display" lang="bn">স্মৃতির পাতা</p>
              <h2 className="h2">{t('Memories')}</h2>
            </div>
            <a href="#gallery" style={{ fontWeight: 700 }}>{t('Open the gallery')} →</a>
          </div>
          <div className="mosaic">
            {tiles.map((g, i) => {
              const photo = g.photos[0];
              return (
                <a key={g.year} href="#gallery" className={i === 0 ? 't tall' : i === 3 ? 't wide' : 't'} style={{ background: tileColors[i] }}>
                  {photo
                    ? <img src={photo.thumb || photo.src} alt={photo.alt} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: photo.pos || 'center 35%' }} />
                    : <img className="pat" src={tileLight[i] ? art.alpanaWhite : art.alpanaRed} alt="" />}
                  <span>{t('Puja {year}', { year: g.year })}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="panel venue-card">
          <img className="vc-alpana vc-bl" src={art.alpanaRed} alt="" aria-hidden="true" />
          <img className="vc-alpana vc-tr" src={art.alpanaRed} alt="" aria-hidden="true" />
          <div className="venue-text">
            <p className="eyebrow">{t('Location & directions')}</p>
            <h2 className="h2">{t('Find the pandal')}</h2>
            <p className="venue-addr">{t(event.venueFull)}</p>
            <ul className="dir-list">
              <li>
                <span className="dir-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><circle cx="13.5" cy="4" r="2.1" /><path d="M12.5 8.5L10.5 14l3.5 3 .8 4.5M10.5 14L8.5 21M12.5 8.5L8 10.5 7 14M12.5 8.5l2.2 3.3 3 .9" /></svg>
                </span>
                <div><b>{t('On foot')}</b><p>{t(venue.walking)}</p></div>
              </li>
              <li>
                <span className="dir-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M5 17h14v-4l-2-5H7l-2 5v4z" /><path d="M5 13h14" /><circle cx="8" cy="17" r="2" /><circle cx="16" cy="17" r="2" /></svg>
                </span>
                <div><b>{t('By car')}</b><p>{t(venue.car)}</p></div>
              </li>
            </ul>
            <div className="btns">
              <a className="btn btn-line" href="#venue">{t('Venue details')}</a>
              <a className="btn btn-red" href={event.mapsUrl} target="_blank" rel="noopener noreferrer">{t('Open in Google Maps')}</a>
              <a className="text-link" href="./photos/venue-map.jpg" target="_blank" rel="noopener noreferrer">{t('Printable map')} ↓</a>
            </div>
          </div>
          <InteractiveMap actions={false} />
        </div>
      </section>
    </>
  );
}
