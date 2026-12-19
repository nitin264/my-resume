import { projects } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap section__grid">
        <div className="section__head">
          <h2 id="projects-title" className="section__title">Projects</h2>
          <p className="section__aside">Things I built outside client work.</p>
        </div>

        <div>
          {projects.map((p) => (
            <article className="project" key={p.title}>
              <div className="project__head">
                <h3 className="project__title">{p.title}</h3>
                {p.link && (
                  <a className="text-link" href={p.link.href} target="_blank" rel="noopener noreferrer">
                    {p.link.label}
                  </a>
                )}
              </div>
              <p className="project__summary">{p.summary}</p>
              <ul className="points">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ul className="tags" aria-label={`Built with`}>
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
