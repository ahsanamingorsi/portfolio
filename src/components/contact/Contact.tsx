import { useState } from 'react';
import { personal } from '../../data/personal';
import { socialLink } from '../../data/social-links';
import type { IconName } from '../../data/types';
import { copyText } from '../../lib/contact';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import { ContactForm } from './ContactForm';

const host = new URL(personal.siteUrl).host;

const routes: { icon: IconName; label: string; value: string; url: string }[] = [
  ...(['linkedin', 'github', 'instagram', 'twitter', 'youtube', 'whatsapp'] as const).map((id) => {
    const s = socialLink(id);
    return { icon: s.icon, label: s.label, value: s.handle, url: s.url };
  }),
  { icon: 'globe', label: 'Website', value: host, url: `${personal.siteUrl}/` },
];

export function Contact() {
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle');
  const onCopy = async () => {
    setCopy((await copyText(personal.email)) ? 'copied' : 'failed');
    window.setTimeout(() => setCopy('idle'), 2500);
  };

  return (
    <Section id="contact" title="Get in touch" lead="For a project, a collaboration or a question. Use email, a message form or any of the profiles below." tone="brand">
      <div className="contact">
        <div className="contact__direct">
          <div className="contact__email">
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
            <button className="btn btn--small" onClick={onCopy}>
              <Icon name={copy === 'copied' ? 'check' : 'copy'} size={14} />
              <span aria-live="polite">{copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed, select the address' : 'Copy email'}</span>
            </button>
          </div>

          <ul className="contact__routes">
            {routes.map((r) => (
              <li key={r.label}>
                <a
                  href={r.url}
                  {...(r.label === 'Website' ? {} : { target: '_blank', rel: 'noopener me' })}
                >
                  <Icon name={r.icon} /> <span><strong>{r.label}</strong>{r.value}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="contact__location"><Icon name="mapPin" size={16} /> {personal.location}</p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
