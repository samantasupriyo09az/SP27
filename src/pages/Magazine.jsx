import { PageHead, art, Ext } from '../components/common';
import { magazine, forms, contact } from '../data/site';
import { useSite } from '../i18n';

export default function Magazine() {
  const { t, n } = useSite();
  return (
    <>
      <PageHead bn={magazine.name} title={t('Swar o Lipi, our Bengali magazine')} logo={{ src: art.swarolipi, alt: t('Swar o Lipi logo') }}>
        {t('Published with the Saraswati Puja at IIT Bombay since 2023: stories, poems, memories of pujas past and digital art.')}
      </PageHead>

      <section className="band">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: 20 }}>{t('Five editions, one every Saraswati Puja')}</h2>
          <ol className="editions">
            {magazine.editions.map((e) => (
              <li key={e.n} className={e.current ? 'edition current' : 'edition'}>
                <div className="y">{n(e.year)}</div>
                <b>{t(`${e.n} edition`)}{e.current ? ` · ${t('this year')}` : ''}</b>
                <p>{t(e.text)}</p>
                {e.link && <Ext className="btn ed-read" href={e.link} aria-label={`${t('Read it')}: ${n(e.year)}`}>{t('Read it')} →</Ext>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mag">
        <div className="wrap mag-grid">
          <div className="mag-art mag-logo"><img src={art.swarolipi} alt={t('Swar o Lipi logo')} width="131" height="131" /></div>
          <div className="mag-copy">
            <p className="kicker">{t('5th edition · launches on puja day')}</p>
            <h2 lang="bn">লিখুন, আঁকুন</h2>
            {magazine.theme && (
              <p className="mag-theme">
                <span>{t('This year’s theme')}</span>
                <b>{magazine.theme[0]}<i>: </i></b>
                <em>{magazine.theme[1]}</em>
              </p>
            )}
            <p className="body">{t('Students, faculty, staff, families and alumni can all contribute — in Bengali, English or any language you dream in.')}</p>
            <p className="mag-deadline"><span>{t('Submissions open')}</span><b>{t('Last date: 15 January 2027')}</b></p>
            <div className="btns">
              <Ext className="btn btn-gold hero-cta" href={forms.magazine}>{t('Submit your work')}</Ext>
              <Ext className="btn mag-ghost" href={magazine.site}>{t('Visit swarolipi.com')}</Ext>
            </div>
          </div>
        </div>
      </section>

      <section className="band ed-band">
        <div className="wrap">
          <div className="panel ed-panel">
            <img className="ed-alpana ed-l" src={art.alpanaRed} alt="" aria-hidden="true" />
            <img className="ed-alpana ed-r" src={art.alpanaRed} alt="" aria-hidden="true" />
            <div className="ed-text">
              <h2 className="h2">{t('Editorial team')}</h2>
              <p><b>{magazine.editor}</b>, {t('magazine lead for {year}', { year: 2027 })}</p>
            </div>
            <a className="ed-mail" href={`mailto:${contact.magazineEmail}`}><span>{t('Write to')}</span> {contact.magazineEmail}</a>
          </div>
        </div>
      </section>
    </>
  );
}
