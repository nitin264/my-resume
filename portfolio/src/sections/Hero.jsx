import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { facts, hero, results } from '../data';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="wrap">
        <div className="hero__grid">
          <div>
            <div className="reveal" style={{ '--i': 0 }}>
              <h1 id="hero-name" className="hero__name">{hero.name}</h1>
              <p className="hero__role">{hero.role}</p>
            </div>
            <p className="hero__statement reveal" style={{ '--i': 1 }}>{hero.statement}</p>
            <p className="hero__intro reveal" style={{ '--i': 2 }}>{hero.intro}</p>
            <div className="hero__actions reveal" style={{ '--i': 3 }}>
              <a className="btn btn--solid" href={`mailto:${hero.email}`}>
                <FaEnvelope aria-hidden /> Email me
              </a>
              <a className="btn btn--plain" href={hero.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin aria-hidden /> LinkedIn
              </a>
              <a className="btn btn--plain" href={hero.github} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden /> GitHub
              </a>
            </div>
          </div>

          <aside className="schedule reveal" style={{ '--i': 2 }} aria-label="Profile summary">
            <div className="schedule__caption">
              <strong>Profile summary</strong>
              <span>Updated Dec 2026</span>
            </div>
            <dl>
              {facts.map((f) => (
                <div className="schedule__row" key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <ul className="results reveal" style={{ '--i': 4 }} aria-label="Results">
          {results.map((r) => (
            <li key={r.text}>
              <span className="results__figure">{r.figure}</span>
              <span className="results__text">{r.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
