import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, X } from 'lucide-react';
import { about, contact, education, experience, profile, skillGroups } from '../data/portfolio';

/**
 * Set VITE_PREVIEW=true for hosts that can't serve file downloads (such as a Claude preview link).
 * Resume buttons then open the resume in a window on the page instead of downloading the PDF.
 */
const inline = import.meta.env.VITE_PREVIEW === 'true';
const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeUrl.replace(/^\//, '')}`;
const OPEN_EVENT = 'open-resume';

/** A resume button: downloads the PDF, or opens the resume window when downloads aren't possible. */
export function ResumeLink({ className, children, onClick }: { className: string; children: ReactNode; onClick?: () => void }) {
  if (inline) {
    return (
      <button
        type="button"
        className={className}
        onClick={() => {
          onClick?.();
          window.dispatchEvent(new Event(OPEN_EVENT));
        }}
      >
        {children}
      </button>
    );
  }
  return (
    <a href={resumeHref} download className={className} onClick={onClick}>
      {children}
    </a>
  );
}

/** The resume window. Mounted once in App; only used when VITE_PREVIEW is on. */
export function ResumeModal() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener(OPEN_EVENT, show);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!inline) return null;

  const job = experience[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-title"
            initial={{ y: 24, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 24, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-elev p-6 shadow-2xl sm:p-10"
          >
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="icon-btn absolute top-4 right-4 h-10 w-10" aria-label="Close resume">
              <X size={18} />
            </button>

            <header className="border-b border-line pb-5 pr-10">
              <h2 id="resume-title" className="text-2xl font-bold sm:text-3xl">
                {profile.name}
              </h2>
              <p className="mt-1 font-semibold text-gradient">{profile.headline}</p>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <Mail size={14} /> {contact.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} /> {contact.location}
                </span>
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
                  LinkedIn
                </a>
                <a href={contact.github} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
                  GitHub
                </a>
              </p>
            </header>

            <ResumeSection title="Summary">
              <p className="text-sm leading-relaxed text-muted">{about.paragraphs[0]}</p>
            </ResumeSection>

            <ResumeSection title="Experience">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">
                  {job.role} · {job.company}
                </p>
                <p className="text-sm text-subtle">{job.period}</p>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </ResumeSection>

            <ResumeSection title="Skills">
              <dl className="space-y-1.5 text-sm">
                {skillGroups.map((g) => (
                  <div key={g.id} className="sm:flex sm:gap-2">
                    <dt className="shrink-0 font-semibold sm:w-44">{g.title}</dt>
                    <dd className="text-muted">{g.skills.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </ResumeSection>

            <ResumeSection title="Education">
              <p className="text-sm">
                <span className="font-semibold">
                  {education.degree} in {education.field}
                </span>
                <span className="text-muted"> · {education.institution}</span>
              </p>
            </ResumeSection>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h3 className="mb-2 text-xs font-semibold tracking-wider text-link uppercase">{title}</h3>
      {children}
    </section>
  );
}
