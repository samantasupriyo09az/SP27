import { PageHead, art, initials } from '../components/common';
import { currentTeam, pastTeams, teamPhoto } from '../data/site';

export default function Teams() {
  return (
    <>
      <PageHead bn="আমাদের দল" title={`The ${currentTeam.year} committee`} seal>
        The students, faculty and staff who put the puja together, and the teams who did it before us.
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
        <figcaption className="small">The Saraswati Puja 2026 family.</figcaption>
      </figure>

      <section className="band">
        <div className="wrap team-grid">
          <div className="team lead">
            <img src={art.alpanaWhite} alt="" aria-hidden="true" />
            <div>
              <h3>President</h3>
              <p>{currentTeam.president}</p>
            </div>
          </div>
          {currentTeam.groups.map((g) => (
            <div className="team" key={g.role}>
              <h3>{g.role}</h3>
              <ul className="people">
                {g.people.map((p) => (
                  <li className="person" key={p}><span className="av" aria-hidden="true">{initials(p)}</span>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ maxWidth: 960 }}>
        <h2 className="h2" style={{ marginBottom: 12 }}>Past committees</h2>
        {pastTeams.map((t, i) => (
          <details className="past" key={t.year} open={i === 0}>
            <summary>Saraswati Puja {t.year}</summary>
            <table className="ptable">
              <tbody>
                {t.rows.map(([role, names]) => (
                  <tr key={role}><th scope="row">{role}</th><td>{names}</td></tr>
                ))}
              </tbody>
            </table>
          </details>
        ))}
      </section>
    </>
  );
}
