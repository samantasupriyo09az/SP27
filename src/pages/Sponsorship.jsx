import { PageHead } from '../components/common';
import { contact, event, lastYear, sponsorship } from '../data/site';
import { useSite } from '../i18n';

// Small line icons for the ways to partner, drawn to match the site's other icons.
const icons = {
  title: <><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" /></>,
  bhog: <><path d="M3 12h18a9 9 0 0 1-18 0z" /><path d="M8 8c0-2 2-2 2-4M12 8c0-2 2-2 2-4M16 8c0-2 2-2 2-4" /></>,
  stage: <><path d="M3 20h18M5 20V9l7-5 7 5v11" /><circle cx="12" cy="13" r="2.5" /><path d="M12 15.5V20" /></>,
  magazine: <><path d="M4 5h7a3 3 0 0 1 3 3v12a3 3 0 0 0-3-3H4zM20 5h-6" /><path d="M14 8a3 3 0 0 1 3-3h3v12h-3a3 3 0 0 0-3 3" /></>,
  stall: <><path d="M3 9l2-5h14l2 5M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z" /><path d="M5 13v7h14v-7" /></>,
  kind: <><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" /></>,
};

export default function Sponsorship() {
  const { t } = useSite();
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(`Sponsorship · Saraswati Puja ${event.year}, IIT Bombay`)}`;
  const { sponsors, ways, audience, contactName } = sponsorship;

  return (
    <>
      <PageHead bn="পৃষ্ঠপোষকতা" title={t('Sponsor the puja')}>
        {t('Partner with Saraswati Puja at IIT Bombay, {dates}.', { dates: t(event.dates) })}
      </PageHead>

      <section className="band">
        <div className="wrap sp-intro">
          <div>
            <h2 className="h2">{t('Why partner with us')}</h2>
            <p className="lead">{t('For two days every year, Saraswati Puja brings the IIT Bombay campus together around the pandal, the bhog and the stage. Your support keeps it free and open to everyone, and puts your name in front of a warm, engaged community.')}</p>
            <ul className="sp-aud">
              {audience.map((a) => <li key={a}>{t(a)}</li>)}
            </ul>
          </div>
          <div className="sp-stats" aria-label={t('Last year at a glance')}>
            {lastYear.map((s) => (
              <div className="sp-stat" key={s.label}>
                <b>{s.value}</b>
                <span>{t(s.label)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band sp-ways-band">
        <div className="wrap">
          <h2 className="h2">{t('Ways to partner')}</h2>
          <p className="sp-sub">{t('Every partnership can be shaped around what you would like to support. Write to us and we will send the details.')}</p>
          <div className="sp-ways">
            {ways.map((w) => (
              <article className="sp-way" key={w.name}>
                <span className="sp-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[w.icon]}</svg>
                </span>
                <h3>{t(w.name)} <span lang="bn">{w.bn}</span></h3>
                <p>{t(w.text)}</p>
                <ul>{w.perks.map((p) => <li key={p}>{t(p)}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="h2">{t('Our sponsors')}</h2>
          {sponsors.length > 0 ? (
            <div className="sp-wall">
              {sponsors.map((s) => {
                const inner = <>{s.logo ? <img src={s.logo} alt={s.name} loading="lazy" /> : <b>{s.name}</b>}{s.tier && <small>{t(s.tier)}</small>}</>;
                return s.url
                  ? <a className="sp-logo" key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{inner}</a>
                  : <div className="sp-logo" key={s.name}>{inner}</div>;
              })}
            </div>
          ) : (
            <div className="sp-empty">
              <p><b>{t('Be the first sponsor of Saraswati Puja {year}.', { year: event.year })}</b> {t('Your logo will appear here, on the pandal and in Swar o Lipi.')}</p>
            </div>
          )}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="panel dark sp-contact">
            <div>
              <p className="bn-display" lang="bn">আসুন, একসঙ্গে পূজা করি</p>
              <h2 className="h2">{t('Talk to our sponsorship team')}</h2>
              <p>{t('Write to {name}, who leads sponsorship this year, and the committee, and we will get back to you with the details.', { name: contactName })}</p>
            </div>
            <div className="sp-actions">
              <a className="btn btn-gold hero-cta" href={mail}>{t('Write to us about sponsorship')}</a>
              <a className="sp-mail small" href={mail}>{contact.email}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
