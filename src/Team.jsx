import { useEffect } from 'react';
import { team } from './team-content';
import './team.css';

const teamUrl = '/team/';
const disclosure = 'Team profiles and portraits are illustrative.';

function Portrait({ person }) {
  return (
    <span className="team-portrait">
      <img src={person.image} alt="" width={person.width} height={person.height} loading="lazy" decoding="async" />
    </span>
  );
}

export function HomeTeam() {
  return (
    <section className="portfolio-team portfolio-team-home" id="meet-the-team" aria-labelledby="home-team-title">
      <div className="team-inner">
        <header className="team-intro">
          <div><h2 id="home-team-title">{team.title}</h2><p>{team.intro}</p></div>
          <a className="team-link" href={teamUrl}>Meet the team <span aria-hidden="true">↗</span></a>
        </header>
        <div className="team-roster">
          {team.people.map((person) => (
            <a key={person.id} className="team-card" href={teamUrl + '#' + person.id}>
              <Portrait person={person} />
              <span className="team-identity"><strong>{person.name}</strong><span className="team-role">{person.role}</span></span>
              <span className="team-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <p className="team-note">{disclosure}</p>
      </div>
    </section>
  );
}

export function TeamPage() {
  useEffect(() => {
    document.title = `Team | ${team.name}`;
    const person = team.people.find(({ id }) => '#' + id === window.location.hash);
    if (!person) return;
    const frame = requestAnimationFrame(() => {
      const profile = document.getElementById(person.id);
      profile?.focus({ preventScroll: true });
      profile?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team portfolio-team-page" aria-labelledby="team-page-title">
      <div className="team-inner">
        <header className="team-intro">
          <div><h1 id="team-page-title">{team.title}</h1><p>{team.intro}</p></div>
          <a className="team-link" href="/#meet-the-team"><span aria-hidden="true">←</span> Homepage team section</a>
        </header>
        <div className="team-profiles">
          {team.people.map((person) => (
            <article key={person.id} className="team-profile" id={person.id} tabIndex={-1} aria-labelledby={person.id + '-name'}>
              <Portrait person={person} />
              <div className="team-identity"><h2 id={person.id + '-name'}>{person.name}</h2><p className="team-role">{person.role}</p><p className="team-bio">{person.bio}</p></div>
            </article>
          ))}
        </div>
        <p className="team-note">{disclosure}</p>
      </div>
    </section>
  );
}
