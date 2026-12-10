import { useState } from 'react';
import { personal } from '../../data/personal';
import { socialLinks } from '../../data/social-links';
import { copyText } from '../../lib/contact';
import { useReveal } from '../../lib/useReveal';
import { Icon } from '../ui/Icon';
import { ContactForm } from './ContactForm';

export function Contact() {
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle');
  const onCopy = async () => {
    setCopy((await copyText(personal.email)) ? 'copied' : 'failed');
    window.setTimeout(() => setCopy('idle'), 2500);
  };
  const { availability, location } = personal;
  const grid = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid" ref={grid}>
        <div>
          <div className="contact__strokes" aria-hidden="true" data-rise />
          <h2 id="contact-title" className="contact__title" data-rise>Let’s build <em>something.</em></h2>
          <p className="contact__lead" data-rise>Have a project, an idea or a question? Send me a message, or email me directly.</p>

          <div className="contact__email" data-rise>
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
            <button type="button" className="sbtn" onClick={onCopy}>
              <Icon name={copy === 'copied' ? 'check' : 'copy'} size={15} />
              <span aria-live="polite">{copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Select the address to copy' : 'Copy email'}</span>
            </button>
          </div>

          <ul className="contact__socials">
            {socialLinks.map((s) => (
              <li key={s.id} data-rise>
                <a href={s.url} target="_blank" rel="noopener me" aria-label={s.label} title={s.label}><Icon name={s.icon} /></a>
              </li>
            ))}
          </ul>

          <p className={`contact__where ${availability.show && availability.open ? 'is-open' : ''}`} data-rise>
            <i aria-hidden="true" />
            {availability.show ? `${location} · ${availability.label}` : location}
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
