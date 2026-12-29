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
            <li> {t('magazine:')} <a href={`mailto:${contact.magazineEmail}`}>{contact.magazineEmail}</a></li>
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
        <p className="fc-line">
          <svg className="fc-quill" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 3c-6 1-11 5-13 12l-2 6 2-1c1-3 2-5 4-6 4 0 7-2 8-6-2 1-3 1-5 1 3-1 5-3 6-6z" /></svg>
          <span className="fc-bn" lang="bn">এই অনলাইন আঙিনার যত্নে</span>
          <span className="fc-sep" aria-hidden="true">✦</span>
          <span className="fc-en">{t('Website maintained by')} <span className="fc-names"><b>{credits.maintainedBy[0]}</b> {t('and')} <b>{credits.maintainedBy[1]}</b></span></span>
        </p>
      </div>
      <div className="wrap base">
        <span>Credit: {n(event.year)} {t('Saraswati Puja Committee, IIT Bombay')}</span>
        <span>For previous website credits:  {t('Saraswati Puja Committee, IIT Bombay')}</span>
        <span className="fc-ded" lang="bn">বিদ্যাদায়িনী মায়ের চরণে নিবেদিত 🪷</span>
      </div>
    </footer>
  );
}
