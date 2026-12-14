import { PageHead, art } from '../components/common';
import InteractiveMap from '../components/InteractiveMap';
import { event, venue, contact } from '../data/site';
import { useSite } from '../i18n';

export default function Venue() {
  const { t, isBn } = useSite();
  return (
    <>
      <PageHead bn="পূজা প্রাঙ্গণ" title={t(event.venue)}>
        {t(event.dates)} · {t('beside Powai Lake, inside the IIT Bombay campus.')}
      </PageHead>
      <section className="band">
        <div className="wrap venue-page">
          <InteractiveMap />
          <div>
            <h2 className="h2" style={{ marginBottom: 16 }}>{t('Getting here')}</h2>
            <ul className="rows">
              <li className="row"><div className="when"><span className="big" style={{ fontSize: 26 }}>{t('By car')}</span></div><p>{t(venue.car)}</p></li>
              <li className="row"><div className="when"><span className="big" style={{ fontSize: 26 }}>{t('On foot')}</span></div><p>{t(venue.walking)}</p></li>
              <li className="row"><div className="when"><span className="big" style={{ fontSize: 26 }}>{t('Help')}</span></div><p>{t('Lost on campus? Write to')} <a href={`mailto:${contact.email}`}>{contact.email}</a>{isBn ? '-এ লিখুন।' : '.'}</p></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
