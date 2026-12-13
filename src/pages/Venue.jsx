import { PageHead, art } from '../components/common';
import InteractiveMap from '../components/InteractiveMap';
import { event, venue, contact } from '../data/site';

export default function Venue() {
  return (
    <>
      <PageHead bn="পূজা প্রাঙ্গণ" title={event.venue}>
        {event.dates} · beside Powai Lake, inside the IIT Bombay campus.
      </PageHead>
      <section className="band">
        <div className="wrap venue-page">
          <InteractiveMap />
          <div>
            <h2 className="h2" style={{ marginBottom: 16 }}>Getting here</h2>
            <ul className="rows">
              <li className="row"><div className="when"><span className="big" style={{ fontSize: 26 }}>By car</span></div><p>{venue.car}</p></li>
              <li className="row"><div className="when"><span className="big" style={{ fontSize: 26 }}>On foot</span></div><p>{venue.walking}</p></li>
              <li className="row"><div className="when"><span className="big" style={{ fontSize: 26 }}>Help</span></div><p>Lost on campus? Write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
