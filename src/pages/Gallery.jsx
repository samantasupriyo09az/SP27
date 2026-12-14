import { useEffect, useState } from 'react';
import { PageHead, art, Ext } from '../components/common';
import { gallery } from '../data/site';
import { useSite } from '../i18n';

export default function Gallery() {
  const { t, n } = useSite();
  const [year, setYear] = useState(gallery[0].year);
  const [open, setOpen] = useState(-1);
  const g = gallery.find((x) => x.year === year);
  const photos = g.photos;

  useEffect(() => {
    if (open < 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % photos.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, photos.length]);

  return (
    <>
      <PageHead bn="স্মৃতির পাতা" title={t('Gallery')}>
        {t('Every puja from {from} to {to}, as our photographers saw it.', { from: gallery[gallery.length - 1].year, to: gallery[0].year })}
      </PageHead>
      <section className="band">
        <div className="wrap">
          <div className="years pills" role="group" aria-label={t('Choose a year')}>
            {gallery.map((x) => (
              <button key={x.year} type="button" className="pill" aria-pressed={x.year === year} onClick={() => { setYear(x.year); setOpen(-1); }}>
                {n(x.year)}
              </button>
            ))}
          </div>

          <h2 className="h2" style={{ margin: '8px 0 6px' }}>{t('Puja {year}', { year })}</h2>
          {g.credits && <p className="small" style={{ marginBottom: 16 }}>{t('Photographs ©')} {g.credits.join(', ')}</p>}
          {g.courtesy && <p className="small gal-courtesy">{t('Photo courtesy {name}', { name: g.courtesy })}</p>}

          {photos.length > 0 ? (
            <div className="photo-grid">
              {photos.map((p, i) => (
                <button key={p.src} type="button" className={p.credit ? 'has-credit' : undefined} onClick={() => setOpen(i)} aria-label={`${t('Open photo')}: ${p.alt}${p.credit ? `, © ${p.credit}` : ''}`}>
                  <img src={p.thumb || p.src} alt={p.alt} loading="lazy" />
                  {p.credit && <span className="ph-credit">© {p.credit}</span>}
                </button>
              ))}
            </div>
          ) : null}
          {photos.length > 0 && g.link && (
            <p className="gal-more">
              {t('See all photos:')} <Ext className="btn btn-red" href={g.link}>{t(g.linkLabel)} <span aria-hidden="true">→</span></Ext>
            </p>
          )}
          {photos.length > 0 ? null : (
            <div className="empty" style={{ marginTop: 12 }}>
              <div className="art" aria-hidden="true"><img src={art.alpanaWhite} alt="" /></div>
              <div>
                <h3 className="serif" style={{ fontSize: 28, lineHeight: 1.15, marginBottom: 8 }}>{t('The {year} album is being put together', { year })}</h3>
                <p style={{ marginBottom: 16 }}>
                  {g.link
                    ? t('Until the photos are added here, the full set is in the shared folder.')
                    : t('Photos from this year will appear here once the committee uploads them.')}
                </p>
                {g.link && <Ext className="btn btn-red" href={g.link}>{t('Open {name}', { name: t(g.linkLabel) })}</Ext>}
              </div>
            </div>
          )}
        </div>
      </section>

      {open >= 0 && photos[open] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photos[open].alt} onClick={() => setOpen(-1)}>
          <img src={photos[open].src} alt={photos[open].alt} onClick={(e) => e.stopPropagation()} />
          {photos[open].credit && <p className="lb-credit" onClick={(e) => e.stopPropagation()}>{t('Photo')} © {photos[open].credit}</p>}
          <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label={t('Previous photo')} onClick={() => setOpen((i) => (i - 1 + photos.length) % photos.length)}>‹</button>
            <button type="button" aria-label={t('Next photo')} onClick={() => setOpen((i) => (i + 1) % photos.length)}>›</button>
            <button type="button" aria-label={t('Close')} onClick={() => setOpen(-1)}>×</button>
          </div>
        </div>
      )}
    </>
  );
}
