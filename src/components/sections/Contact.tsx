import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CircleCheck, Copy, LoaderCircle, Mail, MapPin, Send, TriangleAlert } from 'lucide-react';
import { contact } from '../../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

type Fields = { name: string; email: string; subject: string; message: string };
type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Set VITE_PREVIEW=true for hosts that block requests to other sites (such as a Claude preview link).
 * The form then explains that messages can't be sent from there, instead of failing.
 */
const sendingBlocked = import.meta.env.VITE_PREVIEW === 'true';

const empty: Fields = { name: '', email: '', subject: '', message: '' };
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!emailRe.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (f.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof Fields]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (sendingBlocked) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...fields,
          // FormSubmit options: email subject, reply-to the sender, readable layout, no captcha page.
          _subject: `Portfolio message: ${fields.subject}`,
          _replyto: fields.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(data.success) === 'false') throw new Error(String(res.status));
      setStatus('sent');
      setFields(empty);
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  const channels = [
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: LinkedinIcon, label: 'LinkedIn', value: 'Connect on LinkedIn', href: contact.linkedin },
    { icon: GithubIcon, label: 'GitHub', value: 'Browse my code', href: contact.github },
    { icon: MapPin, label: 'Location', value: contact.location },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s talk."
      intro="I’m exploring software engineering roles at product-based companies. Whether it’s an opportunity, a question or just a hello, my inbox is open."
      center
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr]">
        <Reveal className="glass flex flex-col p-8">
          <ul className="divide-y divide-line">
            {channels.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <Icon size={20} />
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block truncate font-medium">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center gap-4 py-4 transition-opacity hover:opacity-70">
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <button type="button" onClick={copyEmail} className="link mt-auto pt-6 text-[15px]">
            {copied ? <Check size={16} className="mr-1.5" /> : <Copy size={16} className="mr-1.5" />}
            {copied ? 'Email copied' : 'Copy email address'}
          </button>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass space-y-4 p-8 sm:p-10" aria-label="Contact form">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" value={fields.name} error={errors.name} onChange={onChange} autoComplete="name" />
              <Field label="Email" name="email" type="email" value={fields.email} error={errors.email} onChange={onChange} autoComplete="email" />
            </div>
            <Field label="Subject" name="subject" value={fields.subject} error={errors.subject} onChange={onChange} />
            <Field label="Message" name="message" value={fields.message} error={errors.message} onChange={onChange} textarea />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
                {status === 'sending' ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={15} />}
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <AnimatePresence>
                {status !== 'idle' && status !== 'sending' && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`flex items-center gap-2 text-sm ${status === 'error' ? 'text-[#e30000] dark:text-[#ff6961]' : 'text-[#248a3d] dark:text-[#30d158]'}`}
                  >
                    {status === 'error' ? <TriangleAlert size={16} className="shrink-0" /> : <CircleCheck size={16} className="shrink-0" />}
                    {status === 'sent' && 'Thanks! Your message has been sent. I’ll get back to you soon.'}
                    {status === 'error' &&
                      (sendingBlocked
                        ? `Messages can’t be sent from this preview. Please email me at ${contact.email}.`
                        : `Your message couldn’t be sent. Please email me directly at ${contact.email}.`)}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

type FieldProps = {
  label: string;
  name: keyof Fields;
  value: string;
  error?: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

function Field({ label, name, value, error, type = 'text', textarea, autoComplete, onChange }: FieldProps) {
  const id = `contact-${name}`;
  const cls = `w-full rounded-xl border bg-base px-4 py-3.5 text-[16px] text-fg placeholder:text-subtle outline-none transition focus:border-[var(--link)] focus:ring-4 focus:ring-[#0071e3]/15 ${
    error ? 'border-[#e30000]' : 'border-line-strong'
  }`;
  const common = {
    id,
    name,
    value,
    onChange,
    required: true,
    'aria-invalid': !!error,
    'aria-describedby': error ? `${id}-error` : undefined,
    className: cls,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-muted">
        {label}
      </label>
      {textarea ? (
        <textarea {...common} rows={5} placeholder="Tell me about the role or project…" className={`${cls} resize-y`} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} placeholder={label === 'Email' ? 'you@company.com' : label === 'Name' ? 'Your name' : 'What is this about?'} />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[#e30000] dark:text-[#ff6961]">
          {error}
        </p>
      )}
    </div>
  );
}
