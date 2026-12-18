import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Plus, X } from 'lucide-react';
import { projects, type Project, type ProjectCategory } from '../../data/portfolio';
import { GithubIcon } from '../ui/BrandIcons';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

type Filter = 'All' | ProjectCategory;

// One gradient "artwork" per project card.
const art = [
  'radial-gradient(120% 90% at 10% 0%, #2997ff 0%, #1b3c8c 45%, #0b0b0f 100%)',
  'radial-gradient(120% 90% at 90% 0%, #30d158 0%, #0c5a4a 45%, #0b0b0f 100%)',
  'radial-gradient(120% 90% at 50% 0%, #bf5af2 0%, #5a2a9e 45%, #0b0b0f 100%)',
];

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const track = useRef<HTMLUListElement>(null);
  const filters = useMemo<Filter[]>(() => ['All', ...new Set(projects.map((p) => p.category))], []);
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => track.current?.scrollTo({ left: 0, behavior: 'smooth' }), [filter]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 360) + 20), behavior: 'smooth' });
  };

  return (
    <Section id="projects" tone="alt" eyebrow="Featured projects" title="Selected work." intro="Representative systems I've worked on. Tap + on a card for the architecture and the hardest problem it solved.">
      <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter projects by category" className="inline-flex rounded-full bg-base p-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${filter === f ? 'text-base' : 'text-muted hover:text-fg'}`}
            >
              {filter === f && <motion.span layoutId="apple-filter" className="absolute inset-0 -z-0 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => scrollBy(-1)} className="icon-btn h-10 w-10 bg-base" aria-label="Previous projects">
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => scrollBy(1)} className="icon-btn h-10 w-10 bg-base" aria-label="Next projects">
            <ChevronRight size={20} />
          </button>
        </div>
      </Reveal>

      <ul
        ref={track}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') scrollBy(1);
          if (e.key === 'ArrowLeft') scrollBy(-1);
        }}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="w-[82vw] max-w-[400px] shrink-0 snap-start"
            >
              <button
                type="button"
                onClick={() => setOpenProject(p)}
                className="group relative flex h-[520px] w-full flex-col overflow-hidden rounded-3xl p-8 text-left text-white transition-transform duration-500 hover:scale-[1.015]"
                style={{ background: art[projects.indexOf(p) % art.length] }}
                aria-label={`${p.title}: show details`}
              >
                <span className="text-sm font-semibold text-white/70">{p.category}</span>
                <h3 className="display mt-2 text-[28px]">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-white/80">{p.description}</p>
                <span className="mt-auto flex flex-wrap gap-1.5 pr-12">
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s} className="rounded-full bg-white/15 px-2.5 py-1 text-xs backdrop-blur">
                      {s}
                    </span>
                  ))}
                </span>
                <span className="absolute right-6 bottom-6 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-black transition-transform duration-300 group-hover:scale-110">
                  <Plus size={20} />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
    </Section>
  );
}

function ProjectModal({ project: p, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!p) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [p, onClose]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-[60] overflow-y-auto bg-black/50 px-4 py-10 backdrop-blur-md sm:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto max-w-3xl rounded-3xl bg-elev p-8 sm:p-14"
          >
            <button ref={closeRef} type="button" onClick={onClose} className="icon-btn absolute top-5 right-5 h-9 w-9" aria-label="Close">
              <X size={18} />
            </button>
            <p className="text-sm font-semibold text-muted">{p.category}</p>
            <h3 id="project-title" className="display mt-2 pr-8 text-3xl sm:text-5xl">
              {p.title}
            </h3>
            <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">{p.description}</p>

            <div className="mt-10 rounded-2xl bg-card p-6 sm:p-8">
              <h4 className="text-lg font-semibold">Architecture</h4>
              <ul className="mt-3 space-y-2 text-muted">
                {p.architecture.map((a) => (
                  <li key={a} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-link" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 rounded-2xl bg-card p-6 sm:p-8">
              <h4 className="text-lg font-semibold">The hard part</h4>
              <p className="mt-3 leading-relaxed text-muted">{p.challenge}</p>
            </div>

            <p className="mt-8 text-sm text-subtle">{p.stack.join(' · ')}</p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {p.github ? (
                <a href={p.github} target="_blank" rel="noreferrer" className="link">
                  <GithubIcon size={16} /> <span className="ml-1">View code</span>
                </a>
              ) : (
                <span className="text-sm text-subtle">Code is private (employer project)</span>
              )}
              {p.demo ? (
                <a href={p.demo} target="_blank" rel="noreferrer" className="link">
                  Live demo <ExternalLink size={14} className="ml-1" />
                </a>
              ) : (
                <span className="text-sm text-subtle">Demo available on request</span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
