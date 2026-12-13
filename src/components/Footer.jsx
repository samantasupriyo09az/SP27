import { contact, currentTeam, nav, event } from '../data/site';
import { Paar, Ext, Logo } from './common';

export default function Footer() {
  const secs = currentTeam.groups[0].people.join(' and ');
  return (
    <footer className="foot">
      <Paar />
      <div className="wrap">
        <div className="foot-brand">
          <Logo className="foot-logo" color="#FFF8EC" />
          <p className="bn-display">সরস্বতী পূজা @IITB</p>
          <p style={{ marginTop: 8 }}>
            Organised by the Saraswati Puja Committee, IIT Bombay. President: {currentTeam.president}.
            Student General Secretaries: {secs}.
          </p>
          <p style={{ marginTop: 8 }}>{event.dates} · {event.venueFull}</p>
        </div>
        <div>
          <h3>Write to us</h3>
          <ul>
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={`mailto:${contact.magazineEmail}`}>{contact.magazineEmail}</a> (magazine)</li>
          </ul>
          <h3 style={{ marginTop: 14 }}>Follow</h3>
          <ul>
            <li><Ext href={contact.instagram.url}>Instagram · {contact.instagram.handle}</Ext></li>
            <li><Ext href={contact.facebook.url}>Facebook · {contact.facebook.handle}</Ext></li>
          </ul>
        </div>
        <div>
          <h3>Pages</h3>
          <ul className="pages">
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap base">
        <span>© {event.year} Saraswati Puja Committee, IIT Bombay</span>
        <span>Website by the committee’s web team</span>
      </div>
    </footer>
  );
}
