import { PageHead, art, Ext } from '../components/common';
import { magazine, forms, contact } from '../data/site';

export default function Magazine() {
  return (
    <>
      <PageHead bn={magazine.name} title="Swar o Lipi, our Bengali magazine" logo={{ src: art.swarolipi, alt: 'Swar o Lipi logo' }}>
        Published with the Saraswati Puja at IIT Bombay since 2023: stories, poems, memories of pujas past and digital art.
      </PageHead>

      <section className="band">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: 20 }}>Five editions, one every Saraswati Puja</h2>
          <ol className="editions">
            {magazine.editions.map((e) => (
              <li key={e.n} className={e.current ? 'edition current' : 'edition'}>
                <div className="y">{e.year}</div>
                <b>{e.n} edition{e.current ? ' · this year' : ''}</b>
                <p>{e.text}</p>
                {e.link && <Ext href={e.link}>Read it →</Ext>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mag band">
        <div className="wrap">
          <div className="mag-art" aria-hidden="true"><img src={art.doyat} alt="" /></div>
          <div>
            <p className="kicker">5th edition · launches on puja day</p>
            <h2 lang="bn">লিখুন, আঁকুন</h2>
            <p className="body">Students, faculty, staff, families and alumni can all contribute — in Bengali, English or any language you dream in. The call for this year’s submissions, with its theme and deadline, will appear on the Announcements page.</p>
            <div className="btns">
              <Ext className="btn btn-gold" href={magazine.site}>Visit swarolipi.com</Ext>
              <Ext className="btn btn-line" href={magazine.pastFolder}>Past editions</Ext>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <div className="panel">
            <h2 className="h2">Send your work</h2>
            <p style={{ marginBottom: 16 }}>When submissions open, the link below will take you to the form. Alumni can also send memories through it.</p>
            <Ext className="btn btn-red" href={forms.magazine}>Submission form</Ext>
          </div>
          <div className="panel">
            <h2 className="h2">Editorial team</h2>
            <p style={{ marginBottom: 6 }}><b>{magazine.editor}</b>, magazine lead for 2027</p>
            <p>Write to <a href={`mailto:${contact.magazineEmail}`}>{contact.magazineEmail}</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
