import { projects } from '../data';
import Reveal from '../components/Reveal';
import MarketChart from '../components/visuals/MarketChart';
import JobLog from '../components/visuals/JobLog';

const VISUALS = { chart: MarketChart, log: JobLog };

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <Reveal className="section__intro">
          <h2 id="projects-title" className="section__title">Projects</h2>
          <p className="section__aside">Things I built outside client work.</p>
        </Reveal>

        {projects.map((p, i) => {
          const Visual = VISUALS[p.visual];
          return (
            <Reveal as="article" className={`project ${i % 2 ? 'project--flip' : ''}`} key={p.title}>
              <div className="project__body">
                <h3 className="project__title">{p.title}</h3>
                <p className="project__summary">{p.summary}</p>
                <ul className="points">
                  {p.points.map((pt, j) => (
                    <li key={pt} style={{ '--i': j }}>{pt}</li>
                  ))}
                </ul>
                <ul className="tags" aria-label="Built with">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {p.link && (
                  <a className="btn btn--solid project__link" href={p.link.href} target="_blank" rel="noopener noreferrer">
                    {p.link.label}
                  </a>
                )}
              </div>
              {Visual && (
                <div className="project__visual">
                  <Visual />
                </div>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
