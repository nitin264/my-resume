import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { contact } from '../data';
import Reveal from '../components/Reveal';

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="hero__bg" aria-hidden="true" />
      <Reveal className="wrap contact__inner">
        <h2 id="contact-title" className="contact__lead">Hiring for a backend role? I'd be glad to talk.</h2>
        <a className="contact__email" href={`mailto:${contact.email}`}>{contact.email}</a>
        <div className="contact__links">
          <a className="btn btn--bright" href={`mailto:${contact.email}`}>
            <FaEnvelope aria-hidden /> Email me
          </a>
          <a className="btn btn--ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin aria-hidden /> {contact.linkedinHandle}
          </a>
          <a className="btn btn--ghost" href={contact.github} target="_blank" rel="noopener noreferrer">
            <FaGithub aria-hidden /> {contact.githubHandle}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
