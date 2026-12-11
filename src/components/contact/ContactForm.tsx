import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { images } from '../../data/images';
import { inquiries } from '../../data/inquiries';
import type { IconName, InquiryId } from '../../data/types';
import { copyText, INQUIRY_EVENT, mailtoUrl, validate, whatsappUrl, type ContactMessage, type Errors } from '../../lib/contact';
import { Icon } from '../ui/Icon';
import { Img } from '../ui/Img';

type Status = 'editing' | 'invalid' | 'handed-off';

const topicIcon: Record<InquiryId, IconName> = {
  software: 'code', collaboration: 'users', content: 'youtube', events: 'camera',
};

const empty = { name: '', email: '', message: '' };

/*
 * The site is static, so nothing is sent from the page itself. Submitting
 * opens the visitor's own email app with the message filled in, and the
 * status text says exactly that. It never claims the message was delivered.
 */
export function ContactForm() {
  const [inquiry, setInquiry] = useState<InquiryId>('software');
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('editing');
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const sent = status === 'handed-off';

  useEffect(() => { if (sent) done.current?.focus({ preventScroll: true }); }, [sent]);

  useEffect(() => {
    const choose = (e: Event) => {
      setInquiry((e as CustomEvent<InquiryId>).detail);
      setStatus('editing');
    };
    window.addEventListener(INQUIRY_EVENT, choose);
    return () => window.removeEventListener(INQUIRY_EVENT, choose);
  }, []);

  const message: ContactMessage = { ...fields, inquiry };
  const update = (key: keyof typeof empty, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(message);
    setErrors(found);
    const first = (Object.keys(found) as (keyof Errors)[])[0];
    if (first) {
      setStatus('invalid');
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus('handed-off');
    window.location.href = mailtoUrl(message);
  };

  const again = () => {
    setFields(empty);
    setCopied(false);
    setStatus('editing');
  };

  // A soft glow follows the pointer across the card.
  const glow = (e: PointerEvent<HTMLFormElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const props = (key: keyof typeof empty) => ({
    id: `cf-${key}`, name: key, value: fields[key], required: true, placeholder: ' ',
    'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `cf-${key}-err` : undefined,
  });
  const error = (key: keyof typeof empty) =>
    errors[key] && <p className="mfield__error" id={`cf-${key}-err`}><Icon name="alert" size={14} /> {errors[key]}</p>;

  return (
    <div className="post" data-rise>
      <form className={`mcard ${sent ? 'is-sent' : ''}`} ref={form} onSubmit={onSubmit} onPointerMove={glow} noValidate aria-label="Contact form">
        <div className="mcard__who">
          <span className="mcard__face"><Img image={images.aboutPortrait} alt="" sizes="58px" /><i aria-hidden="true" /></span>
          <div>
            <h3>Send me a message</h3>
            <p>It comes straight to Ahsan</p>
          </div>
        </div>

        <fieldset className="topics">
          <legend>What is it about?</legend>
          <div>
            {inquiries.map((i) => (
              <label key={i.id}>
                <input type="radio" name="inquiry" value={i.id} checked={inquiry === i.id} onChange={() => setInquiry(i.id)} />
                <span aria-hidden="true"><Icon name={topicIcon[i.id]} size={18} /></span>
                {i.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mcard__row">
          <div className="mfield">
            <input {...props('name')} type="text" autoComplete="name" onChange={(e) => update('name', e.target.value)} />
            <label htmlFor="cf-name">Your name</label>
            {error('name')}
          </div>
          <div className="mfield">
            <input {...props('email')} type="email" autoComplete="email" onChange={(e) => update('email', e.target.value)} />
            <label htmlFor="cf-email">Your email</label>
            {error('email')}
          </div>
        </div>
        <div className="mfield mfield--message">
          <textarea {...props('message')} onChange={(e) => update('message', e.target.value)} />
          <label htmlFor="cf-message">Your message</label>
          {error('message')}
        </div>

        <button type="submit" className="mcard__send">Send message <Icon name="send" size={19} /></button>
        <p className="mcard__note">Opens your email app with the message ready to send.</p>
        <p className="sr-only" role="status">{status === 'invalid' ? 'Fix the highlighted fields, then try again.' : ''}</p>
      </form>

      {sent && (
        <div className="sent" ref={done} tabIndex={-1} role="status">
          <span className="sent__tick" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          </span>
          <h3>Your email app is opening.</h3>
          <p>Press send there to deliver your message. It has not been sent from this page.</p>
          <p>Nothing opened?</p>
          <div className="sent__actions">
            <a className="sbtn" href={whatsappUrl(message)} target="_blank" rel="noopener"><Icon name="whatsapp" size={15} /> Send on WhatsApp</a>
            <button type="button" className="sbtn" onClick={async () => { setCopied(await copyText(`${message.message}\n\n${message.name}\n${message.email}`)); }}>
              <Icon name={copied ? 'check' : 'copy'} size={15} /> {copied ? 'Message copied' : 'Copy message'}
            </button>
            <button type="button" className="sbtn" onClick={again}>Write another</button>
          </div>
        </div>
      )}
    </div>
  );
}
