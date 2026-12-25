import { PageHead } from '../components/common';
import { contact, event, lastYear, sponsorship } from '../data/site';
import { useSite } from '../i18n';

export default function Sponsorship() {
  const { t } = useSite();
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(`Sponsorship · Saraswati Puja ${event.year}, IIT Bombay`)}`;
  const { sponsors, tiers, audience, contactName } = sponsorship;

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

      <section className="band sp-tiers-band">
        <div className="wrap">
          <h2 className="h2">{t('Sponsorship tiers')}</h2>
          <p className="sp-sub">{t('Pick a tier, or write to us and we will shape a package around what you would like to support. Every tier carries an advert in our website, e-magazine and printed magazine.')}</p>
          <div className="sp-tiers">
            {tiers.map((tr) => (
              <article className={`sp-tier is-${tr.name.toLowerCase()}`} key={tr.name}>
                <span className="sp-medal" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="14" r="6" /><path d="M9 8.5 7 2h10l-2 6.5M12 11.5l1 2 2 .3-1.4 1.4.3 2-1.9-1-1.9 1 .3-2L9 13.8l2-.3z" /></svg>
                </span>
                <h3>{t(tr.name)} <span lang="bn">{tr.bn}</span></h3>
                <p className="sp-price">{tr.price}</p>
                <ul>{tr.perks.map((pk) => <li key={pk}>{t(pk)}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="h2">{t('Our past sponsors')}</h2>
          <p className="sp-sub">{t('With gratitude to the partners who have supported Saraswati Puja at IIT Bombay.')}</p>
          <div className="sp-wall">
            {sponsors.map((s) => (
              s.url ? (
                <a className="sp-logo" key={s.name} style={s.bg && { background: s.bg }} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  {s.logo ? <img src={s.logo} alt={s.name} loading="lazy" /> : <span className="sp-name">{s.name}</span>}
                </a>
              ) : (
                <div className="sp-logo" key={s.name} style={s.bg && { background: s.bg }}>
                  {s.logo ? <img src={s.logo} alt={s.name} loading="lazy" /> : <span className="sp-name">{s.name}</span>}
                </div>
              )
            ))}
          </div>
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
