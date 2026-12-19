import { experience } from '../data';
import { withFigures } from '../lib/emphasis';
import Reveal from '../components/Reveal';

export default function Experience() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap section__grid">
        <Reveal className="section__head">
          <h2 id="work-title" className="section__title">Work</h2>
          <p className="section__aside">Client names are kept private.</p>
        </Reveal>

        <div>
          <Reveal className="employer">
            <h3>{experience.title}, {experience.company}</h3>
            <span>{experience.period}</span>
          </Reveal>
          <ol className="roles">
            {experience.roles.map((role) => (
              <Reveal as="li" className="role" key={role.client}>
                <div className="role__card">
                  <div className="role__head">
                    <h4 className="role__client">{role.client}</h4>
                    <span className="role__period">{role.period}</span>
                  </div>
                  <p className="role__focus">{role.focus}</p>
                  <ul className="points">
                    {role.points.map((p) => (
                      <li key={p}>{withFigures(p)}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="training">{experience.training}</p>
        </div>
      </div>
    </section>
  );
}
