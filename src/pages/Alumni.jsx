import { PageHead, art, Ext } from '../components/common';
import { UpiBox } from '../components/blocks';
import { forms, magazine, event, currentTeam, contact } from '../data/site';

export default function Alumni() {
  const secs = currentTeam.groups[0].people;
  return (
    <>
      <PageHead bn="প্রাক্তনদের চিঠি" title="Alumni Connect">
        A letter from the committee to everyone who once stood in the pushpanjali line at IIT Bombay.
      </PageHead>

      <section className="band">
        <div className="wrap two" style={{ alignItems: 'start' }}>
          <article className="letter">
            <p className="bn-display" lang="bn">প্রিয় প্রাক্তনী,</p>
            <div style={{ display: 'grid', gap: 14, marginTop: 12 }}>
              <p>Saraswati Puja is coming back to the {event.venue} on {event.dates}, and we would love for you to be part of it again — from wherever you are.</p>
              <p><b>Write for {magazine.nameEn}.</b> Our Bengali magazine is preparing its fifth edition. Send us your memories of pujas past, old photographs, stories, poems or digital art.</p>
              <p><b>Come and perform.</b> Both evenings have cultural programmes. If you would like to sing, recite or simply share a reminiscence on stage, register through the form.</p>
              <p><b>Help keep the bhog going.</b> Thousands are served khichuri every year. Any contribution, large or small, makes a difference. Pay by UPI and upload the screenshot through the Alumni Connect form.</p>
              <p style={{ marginTop: 6 }}>With love and pranam,<br /><b>{secs.join(' & ')}</b><br /><span className="small">Student General Secretaries, Saraswati Puja {event.year}, IIT Bombay</span></p>
            </div>
          </article>
          <div style={{ display: 'grid', gap: 16 }}>
            <Ext className="action" href={forms.alumni}><b>Alumni Connect form</b><span>Stay in touch, and upload your donation screenshot</span></Ext>
            <Ext className="action" href={forms.magazine}><b>Swar o Lipi submission</b><span>Memories, photos, poems, stories, art</span></Ext>
            <Ext className="action" href={forms.cultural}><b>Cultural participation</b><span>Songs, poems or reminiscences on stage</span></Ext>
            <div className="panel">
              <h2 className="h2" style={{ fontSize: 28, marginBottom: 6 }}>Donate</h2>
              <UpiBox />
            </div>
            <p className="small">Questions? Write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
