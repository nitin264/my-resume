import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { contact } from '../data';

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap section__grid">
        <div className="section__head">
          <h2 id="contact-title" className="section__title">Contact</h2>
        </div>

        <div>
          <p className="contact__lead">Hiring for a backend role? I'd be glad to talk.</p>
          <a className="contact__email" href={`mailto:${contact.email}`}>{contact.email}</a>
          <div className="contact__links">
            <a className="btn btn--plain" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden /> {contact.linkedinHandle}
            </a>
            <a className="btn btn--plain" href={contact.github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden /> {contact.githubHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
