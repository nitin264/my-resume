import { education, skills } from '../data';
import Reveal from '../components/Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section section--tint" aria-labelledby="skills-title">
      <div className="wrap">
        <Reveal className="section__intro">
          <h2 id="skills-title" className="section__title">Skills and education</h2>
        </Reveal>

        <div className="skills">
          {skills.map((s) => (
            <Reveal className="skill-group" key={s.group}>
              <h3>{s.group}</h3>
              <ul className="chips">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal className="skill-group skill-group--edu">
            <h3>Education</h3>
            <ul className="edu">
              {education.map((e) => (
                <li key={e.degree}>
                  <strong>{e.degree}</strong>
                  <span>{e.school}</span>
                  <em>{e.period}</em>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
