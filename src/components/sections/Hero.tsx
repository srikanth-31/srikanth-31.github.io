import { motion } from 'framer-motion';
import { ChevronRight, Download } from 'lucide-react';
import { contact, profile } from '../../data/portfolio';
import { ArchitectureFlow } from '../ArchitectureFlow';
import { ResumeLink } from '../Resume';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease },
});

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-base pt-28 pb-16 text-center sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <motion.p {...rise(0)} className="text-lg font-semibold text-muted sm:text-xl">
          {profile.headline.split(' | ')[0]}
        </motion.p>

        <motion.h1 {...rise(0.08)} className="display mt-2 text-[3.4rem] sm:text-7xl lg:text-[96px]">
          {profile.name}.
        </motion.h1>

        <motion.p {...rise(0.16)} className="display mx-auto mt-4 max-w-3xl text-2xl text-fg/90 sm:text-4xl">
          Java &amp; Spring Boot. React &amp; Angular. <span className="text-gradient">Built to scale.</span>
        </motion.p>

        <motion.p {...rise(0.24)} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-balance text-muted sm:text-xl">
          {profile.tagline}
        </motion.p>

        <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <a href="#projects" className="btn-primary">
            View my projects
          </a>
          <a href="#contact" className="link text-[17px]">
            Contact me <ChevronRight size={17} />
          </a>
          <ResumeLink className="link text-[17px]">
            <Download size={16} className="mr-1" /> Download resume
          </ResumeLink>
        </motion.div>

        <motion.div {...rise(0.4)} className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm text-subtle">
          <a href={contact.github} target="_blank" rel="noreferrer" className="icon-btn h-10 w-10" aria-label="GitHub profile">
            <GithubIcon size={18} />
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="icon-btn h-10 w-10" aria-label="LinkedIn profile">
            <LinkedinIcon size={18} />
          </a>
          <span className="inline-flex basis-full items-center justify-center gap-2 sm:ml-2 sm:basis-auto">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#30d158]" /> {profile.availability}
          </span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.5, ease }} className="mt-14 sm:mt-20">
          <ArchitectureFlow />
        </motion.div>
      </div>
    </section>
  );
}
