import { PageHead, art, Ext } from '../components/common';
import { UpiBox } from '../components/blocks';
import { forms, magazine, event, currentTeam, contact } from '../data/site';
import { useSite } from '../i18n';

export default function Alumni() {
  const { t, isBn } = useSite();
  const secs = currentTeam.groups[0].people;
  return (
    <>
      <PageHead bn="প্রাক্তনদের চিঠি" title={t('Alumni Connect')}>
        {t('A letter from the committee to everyone who once stood in the pushpanjali line at IIT Bombay.')}
      </PageHead>

      <section className="band">
        <div className="wrap two" style={{ alignItems: 'start' }}>
          <article className="letter">
            <p className="bn-display" lang="bn">প্রিয় প্রাক্তনী,</p>
            <div style={{ display: 'grid', gap: 14, marginTop: 12 }}>
              <p>{t('Saraswati Puja is coming back to the {venue} on {dates}, and we would love for you to be part of it again — from wherever you are.', { venue: t(event.venue), dates: t(event.dates) })}</p>
              <p><b>{t('Write for {name}.', { name: t(magazine.nameEn) })}</b> {t('Our Bengali magazine is preparing its fifth edition. Send us your memories of pujas past, old photographs, stories, poems or digital art.')}</p>
              <p><b>{t('Come and perform.')}</b> {forms.culturalClosed ? t('Both evenings have cultural programmes. Registration for performers is closed for this year, but do come and enjoy the evenings with us.') : t('Both evenings have cultural programmes. If you would like to sing, recite or simply share a reminiscence on stage, register through the form.')}</p>
              <p><b>{t('Help keep the bhog going.')}</b> {t('Thousands are served khichuri every year. Any contribution, large or small, makes a difference. Pay by UPI and upload the screenshot through the Alumni Connect form.')}</p>
              <p style={{ marginTop: 6 }}>{t('With love and pranam,')}<br /><b>{secs.join(' & ')}</b><br /><span className="small">{t('Student General Secretaries, Saraswati Puja {year}, IIT Bombay', { year: event.year })}</span></p>
            </div>
          </article>
          <div style={{ display: 'grid', gap: 16 }}>
            <Ext className="action" href={forms.alumni}><b>{t('Alumni Connect form')}</b><span>{t('Stay in touch, and upload your donation screenshot')}</span></Ext>
            <Ext className="action" href={forms.magazine}><b>{t('Swar o Lipi submission')}</b><span>{t('Memories, photos, poems, stories, art')}</span></Ext>
            {forms.culturalClosed
              ? <div className="action is-closed" aria-disabled="true"><b>{t('Cultural participation')} <em className="tag closed">{t('Closed')}</em></b><span>{t('Registration is closed for this year.')}</span></div>
              : <Ext className="action" href={forms.cultural}><b>{t('Cultural participation')}</b><span>{t('Songs, poems or reminiscences on stage')}</span></Ext>}
            <div className="panel">
              <h2 className="h2" style={{ fontSize: 28, marginBottom: 6 }}>{t('Donate')}</h2>
              <UpiBox />
            </div>
            <p className="small">{t('Questions? Write to')} <a href={`mailto:${contact.email}`}>{contact.email}</a>{isBn ? '-এ লিখুন।' : '.'}</p>
          </div>
        </div>
      </section>
    </>
  );
}
