import { contact, currentTeam, nav, event, credits } from '../data/site';
import { Paar, Ext, Logo } from './common';
import { useSite } from '../i18n';

export default function Footer() {
  const { t, n } = useSite();
  const secs = currentTeam.groups[0].people.join(t(' and '));
  return (
    <footer className="foot">
      <Paar />
      <div className="wrap">
        <div className="foot-brand">
          <Logo className="foot-logo" color="#FFF8EC" />
          <p className="bn-display">সরস্বতী পূজা @IITB</p>
          <p style={{ marginTop: 8 }}>
            {t('Organised by the Saraswati Puja Committee, IIT Bombay. President: {president}.', { president: currentTeam.president })}{' '}
            {t('Student General Secretaries: {names}.', { names: secs })}
          </p>
          <p style={{ marginTop: 8 }}>{t(event.dates)} · {t(event.venueFull)}</p>
        </div>
        <div>
          <h3>{t('Write to us')}</h3>
          <ul>
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={`mailto:${contact.magazineEmail}`}>{contact.magazineEmail}</a> ({t('magazine')})</li>
          </ul>
          <h3 style={{ marginTop: 14 }}>{t('Follow')}</h3>
          <ul>
            <li><Ext href={contact.instagram.url}>Instagram · {contact.instagram.handle}</Ext></li>
            <li><Ext href={contact.facebook.url}>Facebook · {contact.facebook.handle}</Ext></li>
          </ul>
        </div>
        <div>
          <h3>{t('Pages')}</h3>
          <ul className="pages">
            {nav.map((x) => <li key={x.id}><a href={`#${x.id}`}>{t(x.label)}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap foot-credits">
        <p><b>{t('Website built by')}</b> {credits.builtBy.join(t(' and '))}</p>
        <p>
          <b>{t('Special thanks')}</b>{' '}
          {credits.thanks.map((c, i) => (
            <span key={c.name}>{i > 0 && ' · '}{c.name} <span className="fc-for">({t(`for ${c.for}`)})</span></span>
          ))}
        </p>
      </div>
      <div className="wrap base">
        <span>© {n(event.year)} {t('Saraswati Puja Committee, IIT Bombay')}</span>
        <span>{t('Made with love for Ma Saraswati')}</span>
      </div>
    </footer>
  );
}
