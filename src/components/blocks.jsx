import { useState } from 'react';
import { Ext, art } from './common';
import { contact, forms } from '../data/site';
import { useSite } from '../i18n';

const statusLabel = { open: 'Open', past: 'Done', soon: 'Coming soon', closed: 'Closed' };

function splitWhen(a, t, n, isBn) {
  if (a.date) {
    const d = new Date(a.date + 'T00:00:00');
    return { big: n(d.getDate()), sm: isBn ? n(d.toLocaleDateString('bn-IN', { month: 'short', year: 'numeric' })) : d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) };
  }
  if (a.status === 'open') return { big: t('Open'), sm: t('now') };
  if (a.status === 'closed') return { big: t('Closed'), sm: '' };
  return { big: t('Soon'), sm: '' };
}

export function AnnouncementRow({ a }) {
  const { t, n, isBn } = useSite();
  const w = splitWhen(a, t, n, isBn);
  return (
    <li className="row">
      <div className="when"><span className="big">{w.big}</span><span className="sm">{w.sm}</span></div>
      <div>
        <span className={`tag ${a.status}`}>{t(a.kind)} · {t(statusLabel[a.status])}</span>
        <h3>{t(a.title)}</h3>
        <p>{a.when && a.when !== 'Open now' && a.when !== 'To be announced' && <><b>{t(a.when)}.</b> </>}{t(a.body)}</p>
        {a.link && <Ext className="go" href={a.link.url}>{t(a.link.label)} →</Ext>}
      </div>
    </li>
  );
}

export function DayRows({ days, compact = false }) {
  const { t, n, isBn } = useSite();
  return (
    <ul className="rows">
      {days.map((d) => (
        <li className="row" key={d.day}>
          <div className="when"><span className="big">{isBn ? n(d.day.split(' ')[1]) : d.day}</span><span className="sm">{isBn ? `${t(d.day.split(' ')[0])}, ${t(d.month)}` : d.month}</span></div>
          <div>
            {!compact && <h3>{t(d.title)}</h3>}
            <p style={{ lineHeight: 1.7 }}>{d.items.map((i) => (isBn ? i.bn : i.name)).join(' · ')}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function UpiBox() {
  const { t, isBn } = useSite();
  const [copied, setCopied] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.upi);
      setCopied(t('Copied'));
    } catch {
      setCopied(t('Select and copy the ID'));
    }
    setTimeout(() => setCopied(''), 2500);
  }
  return (
    <div className="upi">
      {contact.upiQr && (
        <figure className="upi-qr">
          <img src={contact.upiQr} width="190" height="190" alt={t('QR code to donate by UPI to the Saraswati Puja Committee')} />
          <figcaption><b>{t('Scan to donate')}</b><span>{t('To donate please scan this QR code. The name shown should be SARASWATI PUJA COMMITTEE.')}</span></figcaption>
        </figure>
      )}
      <span>{t('UPI ID')}</span>
      <code>{contact.upi}</code>
      <button type="button" className="copy" onClick={copy}>{copied || t('Copy')}</button>
      <span className="small" role="status" aria-live="polite" style={{ flexBasis: '100%' }}>
        <b>{t('After paying, upload the screenshot through the')} <Ext href={forms.alumni}>{t('Alumni Connect form')}</Ext>{isBn ? ' ব্যবহার করে আপলোড করুন।' : '.'}</b>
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
