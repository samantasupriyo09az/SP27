import { PageHead, Ext } from '../components/common';
import RitualIcon from '../components/RitualIcon';
import { history, gallery, magazine, pastTeams, currentTeam, lastYear, contact, event, forms } from '../data/site';
import { useSite } from '../i18n';

// The timeline is built from what the site already has on record for each year:
// the gallery archive, Swar o Lipi editions and the committee lists.
function timeline(t) {
  const years = new Set([
    ...gallery.map((g) => g.year),
    ...magazine.editions.map((e) => e.year),
    ...pastTeams.map((t) => t.year),
    event.year,
  ]);
  return [...years].sort((a, b) => b - a).map((year) => {
    const g = gallery.find((x) => x.year === year);
    const ed = magazine.editions.find((e) => e.year === year);
    const team = year === currentTeam.year ? { president: currentTeam.president } : (() => {
      const t = pastTeams.find((x) => x.year === year);
      const row = t?.rows.find((r) => r[0] === 'President');
      return row ? { president: row[1] } : null;
    })();
    const notes = [];
    if (year === event.year) notes.push(t('{dates} at {venue}.', { dates: t(event.dates), venue: t(event.venue) }));
    if (team) notes.push(t('Committee president: {name}.', { name: team.president }));
    if (ed) notes.push(t('Swar o Lipi, {n} edition', { n: t(ed.n) }) + (ed.current ? ` ${t('(coming this year)')}` : '') + t('.'));
    if (g && (g.photos.length > 0 || g.link)) notes.push(g.photos.length ? t('Photos in the gallery ({count}).', { count: g.photos.length }) : t('Photos in the gallery.'));
    else if (g) notes.push(t('In our photo archive.'));
    return { year, notes, upcoming: year === event.year, cover: g?.photos[0] };
  });
}

const toBn = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

export default function History() {
  const { t, n, isBn } = useSite();
  const items = timeline(t);
  const firstYear = gallery[gallery.length - 1].year;

  return (
    <>
      <PageHead bn="পূজার ইতিহাস" title={t('History of the puja at IIT Bombay')}>
        {t('How Ma Saraswati is welcomed every year on the campus by Powai Lake, as told by our archive.')}
      </PageHead>

      <section className="band">
        <div className="wrap hist-intro">
          <div>
            <p className="eyebrow">{t('Saraswati Puja')}</p>
            <h2 className="h2">{t('The goddess of learning, on a campus of learners')}</h2>
            <p>{t('Saraswati Puja falls on Basant Panchami, the first breath of spring. Ma Saraswati is the goddess of knowledge, music and the arts, which makes her puja a festival of students everywhere in Bengal: books and instruments are placed before her, children take their first letters, and everyone dresses in basanti yellow.')}</p>
            <p>{t('At IIT Bombay the puja has been celebrated since {founded}, and is organised every year by the Saraswati Puja Committee, a group of students, faculty and staff. Last year more than 6,000 campus residents and visitors came to the pandal. Our photo archive goes back to {year}.', { founded: history.founded.year, year: firstYear })}</p>
          </div>
          <div className="hist-stats">
            <p className="eyebrow">{t('Last year, in numbers')}</p>
            <div>
              {lastYear.map((s) => (
                <div key={s.label} className="hist-stat">
                  <span className="n">{n(s.value)}</span>
                  <b>{isBn ? s.bn : s.label}</b>
                  {!isBn && <span lang="bn">{s.bn}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band hist-origin-band">
        <div className="wrap">
          <div className="panel hist-origin">
            <p className="bn-display" lang="bn">শুরুর কথা</p>
            <h2 className="h2">{t('How it began')}</h2>
            {history.origin.length > 0 ? (
              <>
                {history.origin.map((para, i) => <p key={i}>{t(para)}</p>)}
                <p className="hist-ask">{t('Were you part of the early years, or do you have old photographs? We would love to hear from you.')}</p>
                <div className="btns">
                  {forms.memories
                    ? <Ext className="btn btn-red" href={forms.memories}>{t('Share your memories')}</Ext>
                    : <a className="btn btn-red" href={`mailto:${contact.email}?subject=${encodeURIComponent('Memories of Saraswati Puja at IIT Bombay')}`}>{t('Share your memories')}</a>}
                  <a className="btn btn-line" href="#alumni-connect">{t('Alumni Connect')}</a>
                </div>
              </>
            ) : (
              <>
                <p>{t('We are still putting together the story of the first pujas on campus: who started them, where Ma was first welcomed, and how the celebration grew. If you were part of the early years, or have photographs from them, we would love to hear from you.')}</p>
                <div className="btns">
                  {forms.memories
                    ? <Ext className="btn btn-red" href={forms.memories}>{t('Share your memories')}</Ext>
                    : <a className="btn btn-red" href={`mailto:${contact.email}?subject=${encodeURIComponent('Memories of Saraswati Puja at IIT Bombay')}`}>{t('Share your memories')}</a>}
                  <a className="btn btn-line" href="#alumni-connect">{t('Alumni Connect')}</a>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">{t('Year by year')}</p>
          <h2 className="h2">{t('The puja through the years')}</h2>
          <p className="hist-sub">{t('From our gallery, magazine and committee records. Years without an entry are ones we have no records of yet.')}</p>
          <figure className="hist-collage">
            <div className="hc-scroll" tabIndex={0} aria-label={t('Ma Saraswati through the years')}>
              <img src="./photos/pratima-collage.jpg" alt={t('A collage of twelve pratimas of Ma Saraswati from past pujas at IIT Bombay, each in a different pandal design')} width="2576" height="644" loading="lazy" />
            </div>
            <figcaption><span lang="bn">মায়ের রূপ, বছরে বছরে</span> · {t('Ma Saraswati through the years')}</figcaption>
          </figure>
          <ol className="hist-tl">
            {items.map((it) => (
              <li key={it.year} className={it.upcoming ? 'is-upcoming' : ''}>
                <span className="hy">{n(it.year)}</span>
                <span className="hdot" aria-hidden="true" />
                <div className="hcard" data-yr={toBn(it.year)}>
                  {it.cover && <img src={it.cover.thumb || it.cover.src} alt="" loading="lazy" style={{ objectPosition: it.cover.pos || 'center 35%' }} />}
                  <div>
                    {it.upcoming && <span className="hbadge">{t('This year')}</span>}
                    <ul>{it.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                    {!it.upcoming && gallery.some((g) => g.year === it.year) && <a href="#gallery" className="hlink">{t('See {year} in the gallery', { year: it.year })} →</a>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band hist-trad-band">
        <div className="wrap">
          <p className="bn-display" lang="bn">আমাদের রীতি</p>
          <h2 className="h2">{t('Traditions we keep')}</h2>
          <div className="hist-trads">
            {history.traditions.map((tr) => (
              <div key={tr.name} className="hist-trad">
                <span className="tl-node"><RitualIcon name={tr.icon} /></span>
                <div>
                  <h3>{isBn ? tr.bn : tr.name}{!isBn && <span lang="bn"> {tr.bn}</span>}</h3>
                  <p>{t(tr.text)}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="hist-more">
            {isBn
              ? <>এ বছরের সময়সূচি দেখুন <a href="#schedule">অনুষ্ঠানসূচি</a> পাতায়, অথবা পড়ুন <a href="#magazine">স্বর ও লিপি</a>-র পুরোনো সংখ্যা।</>
              : <>See this year’s timings on the <a href="#schedule">Schedule</a>, or read past editions of <a href="#magazine">Swar o Lipi</a>.</>}
          </p>
        </div>
      </section>
    </>
  );
}
