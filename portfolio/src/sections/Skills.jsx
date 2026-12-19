import { FaGraduationCap } from 'react-icons/fa';
import { education, skills } from '../data';
import Reveal from '../components/Reveal';
import Spotlight from '../components/Spotlight';
import TechIcon from '../components/TechIcon';

// Every tool once, for the moving strip at the top of the section
const strip = [...new Map(skills.flatMap((s) => s.items).map((it) => [it.name, it])).values()];

export default function Skills() {
  return (
    <section id="skills" className="stack" aria-labelledby="skills-title">
      <div className="hero__bg" aria-hidden="true" />

      <div className="wrap">
        <Reveal className="stack__intro">
          <h2 id="skills-title" className="section__title">Skills and education</h2>
          <p className="section__aside">The tools I use at work and on my own projects.</p>
        </Reveal>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...strip, ...strip].map((it, i) => (
            <span className="marquee__item" key={`${it.name}-${i}`}>
              <TechIcon name={it.icon} size={18} />
              {it.name}
            </span>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="bento">
          {skills.map((s, gi) => (
            <Reveal key={s.group} className={`bento__cell bento__cell--${gi}`}>
              <Spotlight className="skill-card">
                <div className="skill-card__head">
                  <span className="skill-card__icon"><TechIcon name={s.icon} size={18} /></span>
                  <div>
                    <h3>{s.group}</h3>
                    <p>{s.blurb}</p>
                  </div>
                </div>
                <ul className="chips">
                  {s.items.map((it, i) => (
                    <li key={it.name} style={{ '--i': i }}>
                      <TechIcon name={it.icon} size={14} />
                      {it.name}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>

        <Reveal className="edu">
          <h3 className="edu__title">Education</h3>
          <ol className="edu__track">
            {education.map((e, i) => (
              <li key={e.degree} style={{ '--i': i }}>
                <Spotlight className="edu-card">
                  <span className="edu-card__icon"><FaGraduationCap size={20} aria-hidden /></span>
                  <div className="edu-card__body">
                    <div className="edu-card__top">
                      <strong>{e.degree}</strong>
                      <span className={`edu-card__period ${e.current ? 'is-current' : ''}`}>
                        {e.current && <span className="hero__dot" aria-hidden="true" />}
                        {e.period}
                      </span>
                    </div>
                    <span className="edu-card__school">{e.school}</span>
                    {e.note && <span className="edu-card__note">{e.note}</span>}
                  </div>
                  <span className="edu-card__short" aria-hidden="true">{e.short}</span>
                </Spotlight>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
