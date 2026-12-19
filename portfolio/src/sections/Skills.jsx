import { education, skills } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap section__grid">
        <div className="section__head">
          <h2 id="skills-title" className="section__title">Skills and education</h2>
        </div>

        <div>
          <dl className="ledger">
            {skills.map((s) => (
              <div className="ledger__row" key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
          <dl className="ledger">
            {education.map((e) => (
              <div className="ledger__row" key={e.degree}>
                <dt>{e.period}</dt>
                <dd>
                  {e.degree}
                  <small>{e.school}</small>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
