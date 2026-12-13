import { useState } from 'react';
import { PageHead, art } from '../components/common';
import { AnnouncementRow } from '../components/blocks';
import { announcements } from '../data/site';

export default function Announcements() {
  const kinds = ['All', ...new Set(announcements.map((a) => a.kind))];
  const [kind, setKind] = useState('All');
  const order = { open: 0, soon: 1, past: 2 };
  const list = announcements
    .filter((a) => kind === 'All' || a.kind === kind)
    .sort((a, b) => order[a.status] - order[b.status]);

  return (
    <>
      <PageHead bn="ঘোষণা" title="Announcements">
        Meetings, registrations and calls for submissions. Open items come first.
      </PageHead>
      <section className="band">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="pills" role="group" aria-label="Filter announcements">
            {kinds.map((k) => (
              <button key={k} type="button" className="pill" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>
            ))}
          </div>
          {list.length ? (
            <ul className="rows">{list.map((a) => <AnnouncementRow key={a.id} a={a} />)}</ul>
          ) : (
            <p className="lede">Nothing in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
