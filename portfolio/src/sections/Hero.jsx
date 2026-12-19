import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { facts, hero, results } from '../data';
import PolicyFlow from '../components/visuals/PolicyFlow';
import CountUp from '../components/CountUp';

export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <div className="hero__bg" aria-hidden="true" />
        <div className="wrap hero__inner">
          <div className="hero__grid">
            <div>
              <div className="reveal" style={{ '--i': 0 }}>
                <p className="hero__badge">
                  <span className="hero__dot" /> Open to backend roles in Hyderabad and Pune
                </p>
                <h1 id="hero-name" className="hero__name">{hero.name}</h1>
                <p className="hero__role">{hero.role}</p>
              </div>
              <p className="hero__statement" aria-label={hero.statement}>
                {hero.statement.split(' ').map((w, i) => (
                  <span className="word" aria-hidden="true" style={{ '--w': i }} key={i}>
                    {w}{' '}
                  </span>
                ))}
              </p>
              <p className="hero__intro reveal" style={{ '--i': 2 }}>{hero.intro}</p>
              <div className="hero__actions reveal" style={{ '--i': 3 }}>
                <a className="btn btn--bright" href={`mailto:${hero.email}`}>
                  <FaEnvelope aria-hidden /> Email me
                </a>
                <a className="btn btn--ghost" href={hero.linkedin} target="_blank" rel="noopener noreferrer">
                  <FaLinkedin aria-hidden /> LinkedIn
                </a>
                <a className="btn btn--ghost" href={hero.github} target="_blank" rel="noopener noreferrer">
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

          <div className="reveal" style={{ '--i': 4 }}>
            <PolicyFlow />
          </div>
        </div>
      </section>

      <div className="wrap">
        <ul className="results" aria-label="Results">
          {results.map((r) => (
            <li key={r.text}>
              <span className="results__figure"><CountUp value={r.figure} /></span>
              <span className="results__text">{r.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
