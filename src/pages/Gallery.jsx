import { useEffect, useState } from 'react';
import { PageHead, art, Ext } from '../components/common';
import { gallery } from '../data/site';

export default function Gallery() {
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
      <PageHead bn="স্মৃতির পাতা" title="Gallery">
        Every puja from {gallery[gallery.length - 1].year} to {gallery[0].year}, as our photographers saw it.
      </PageHead>
      <section className="band">
        <div className="wrap">
          <div className="years pills" role="group" aria-label="Choose a year">
            {gallery.map((x) => (
              <button key={x.year} type="button" className="pill" aria-pressed={x.year === year} onClick={() => { setYear(x.year); setOpen(-1); }}>
                {x.year}
              </button>
            ))}
          </div>

          <h2 className="h2" style={{ margin: '8px 0 6px' }}>Puja {year}</h2>
          {g.credits && <p className="small" style={{ marginBottom: 16 }}>Photographs © {g.credits.join(', ')}</p>}
          {g.courtesy && <p className="small gal-courtesy">Photo courtesy {g.courtesy}</p>}

          {photos.length > 0 ? (
            <div className="photo-grid">
              {photos.map((p, i) => (
                <button key={p.src} type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}>
                  <img src={p.thumb || p.src} alt={p.alt} loading="lazy" />
                </button>
              ))}
            </div>
          ) : null}
          {photos.length > 0 && g.link && (
            <p className="gal-more">
              See all photos: <Ext className="btn btn-red" href={g.link}>{g.linkLabel} <span aria-hidden="true">→</span></Ext>
            </p>
          )}
          {photos.length > 0 ? null : (
            <div className="empty" style={{ marginTop: 12 }}>
              <div className="art" aria-hidden="true"><img src={art.alpanaWhite} alt="" /></div>
              <div>
                <h3 className="serif" style={{ fontSize: 28, lineHeight: 1.15, marginBottom: 8 }}>The {year} album is being put together</h3>
                <p style={{ marginBottom: 16 }}>
                  {g.link
                    ? 'Until the photos are added here, the full set is in the shared folder.'
                    : 'Photos from this year will appear here once the committee uploads them.'}
                </p>
                {g.link && <Ext className="btn btn-red" href={g.link}>Open {g.linkLabel}</Ext>}
              </div>
            </div>
          )}
        </div>
      </section>

      {open >= 0 && photos[open] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photos[open].alt} onClick={() => setOpen(-1)}>
          <img src={photos[open].src} alt={photos[open].alt} onClick={(e) => e.stopPropagation()} />
          <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="Previous photo" onClick={() => setOpen((i) => (i - 1 + photos.length) % photos.length)}>‹</button>
            <button type="button" aria-label="Next photo" onClick={() => setOpen((i) => (i + 1) % photos.length)}>›</button>
            <button type="button" aria-label="Close" onClick={() => setOpen(-1)}>×</button>
          </div>
        </div>
      )}
    </>
  );
}
