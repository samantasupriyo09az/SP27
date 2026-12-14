import { PageHead, art, initials } from '../components/common';
import { currentTeam, pastTeams, teamPhoto, memberPhotos } from '../data/site';
import { useSite } from '../i18n';
import Warli from '../components/Warli';

export default function Teams() {
  const { t } = useSite();
  const tr = t;
  return (
    <>
      <PageHead bn="আমাদের দল" title={t('The {year} committee', { year: currentTeam.year })} seal>
        {t('The students, faculty and staff who put the puja together, and the teams who did it before us.')}
      </PageHead>

      <figure className="wrap team-photo">
        <img
          src={teamPhoto.src}
          srcSet={`${teamPhoto.small} 1000w, ${teamPhoto.src} 1800w`}
          sizes="(max-width: 1240px) 92vw, 1140px"
          width={teamPhoto.w}
          height={teamPhoto.h}
          alt={teamPhoto.alt}
        />
        <figcaption className="small">{t('The Saraswati Puja {year} family.', { year: 2026 })}</figcaption>
      </figure>

      <section className="band">
        <div className="wrap team-grid">
          <div className="team lead">
            <img src={art.alpanaWhite} alt="" aria-hidden="true" />
            <div>
              <h3>{t('President')}</h3>
              <p>{currentTeam.president}</p>
            </div>
            {memberPhotos[currentTeam.president] && <img className="lead-photo" src={memberPhotos[currentTeam.president]} alt={currentTeam.president} width="104" height="104" />}
          </div>
          {currentTeam.groups.map((g) => (
            <div className="team has-warli" key={g.role}>
              <Warli role={g.role} />
              <h3>{t(g.role)}</h3>
              <ul className="people">
                {g.people.map((p) => (
                  <li className="person" key={p}>{memberPhotos[p] ? <img className="av av-photo" src={memberPhotos[p]} alt="" width="56" height="56" loading="lazy" /> : <span className="av" aria-hidden="true">{initials(p)}</span>}{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ maxWidth: 960 }}>
        <h2 className="h2" style={{ marginBottom: 12 }}>{t('Past committees')}</h2>
        {pastTeams.map((t, i) => (
          <details className="past" key={t.year} open={i === 0}>
            <summary>{tr('Saraswati Puja {year}', { year: t.year })}</summary>
            <table className="ptable">
              <tbody>
                {t.rows.map(([role, names]) => (
                  <tr key={role}><th scope="row">{tr(role)}</th><td>{names}</td></tr>
                ))}
              </tbody>
            </table>
          </details>
        ))}
      </section>
    </>
  );
}
