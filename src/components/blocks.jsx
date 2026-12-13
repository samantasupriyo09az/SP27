import { useState } from 'react';
import { Ext, art } from './common';
import { contact, forms } from '../data/site';

const statusLabel = { open: 'Open', past: 'Done', soon: 'Coming soon' };

function splitWhen(a) {
  if (a.date) {
    const d = new Date(a.date + 'T00:00:00');
    return { big: String(d.getDate()), sm: d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) };
  }
  if (a.status === 'open') return { big: 'Open', sm: 'now' };
  return { big: 'Soon', sm: '' };
}

export function AnnouncementRow({ a }) {
  const w = splitWhen(a);
  return (
    <li className="row">
      <div className="when"><span className="big">{w.big}</span><span className="sm">{w.sm}</span></div>
      <div>
        <span className={`tag ${a.status}`}>{a.kind} · {statusLabel[a.status]}</span>
        <h3>{a.title}</h3>
        <p>{a.when !== 'Open now' && a.when !== 'To be announced' && <><b>{a.when}.</b> </>}{a.body}</p>
        {a.link && <Ext className="go" href={a.link.url}>{a.link.label} →</Ext>}
      </div>
    </li>
  );
}

export function DayRows({ days, compact = false }) {
  return (
    <ul className="rows">
      {days.map((d) => (
        <li className="row" key={d.day}>
          <div className="when"><span className="big">{d.day}</span><span className="sm">{d.month}</span></div>
          <div>
            {!compact && <h3>{d.title}</h3>}
            <p style={{ lineHeight: 1.7 }}>{d.items.map((i) => i.name).join(' · ')}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function UpiBox() {
  const [copied, setCopied] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.upi);
      setCopied('Copied');
    } catch {
      setCopied('Select and copy the ID');
    }
    setTimeout(() => setCopied(''), 2500);
  }
  return (
    <div className="upi">
      <span>UPI ID</span>
      <code>{contact.upi}</code>
      <button type="button" className="copy" onClick={copy}>{copied || 'Copy'}</button>
      <span className="small" role="status" aria-live="polite" style={{ flexBasis: '100%' }}>
        After paying, upload the screenshot through the <Ext href={forms.alumni}>Alumni Connect form</Ext>.
      </span>
    </div>
  );
}

export function VenueMap() {
  // The committee's route map: solid line = vehicle route, dotted line = walking route.
  const src = './photos/venue-map.jpg';
  return (
    <figure className="venue-map">
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label="Open the location map full size">
        <img
          src={src}
          width="1600"
          height="1302"
          loading="lazy"
          alt="Map of the IIT Bombay campus near Powai Lake showing Lakeside Community Hall. A solid line marks the vehicle route from the Main Gate on Jogeshwari–Vikhroli Link Road, up past the K.V. School Road junction and down by White House Building and Himadri Building to Lake Side Road and the hall. Dotted lines mark walking routes: along Lake Side Road by the lake, a short path near Himadri Building, and from the Gateway Plaza side to the hall."
        />
      </a>
      <figcaption className="small">Solid line: vehicle route. Dotted line: walking route. Tap the map to see it full size.</figcaption>
    </figure>
  );
}
