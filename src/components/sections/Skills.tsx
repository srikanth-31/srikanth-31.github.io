import { motion } from 'framer-motion';
import { Code } from 'lucide-react';
import { skillGroups } from '../../data/portfolio';
import { isTooDark, skillLogos } from '../../data/skillLogos';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

// Bento layout: first two tiles wide, then three.
const spans = ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2'];

export function Skills() {
  return (
    <Section id="skills" tone="alt" eyebrow="Technical skills" title="The whole stack. In one toolkit." intro="The technologies I use every day to design, build, ship and maintain production software.">
      <div className="grid gap-5 lg:grid-cols-6">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={(i % 3) * 0.08} className={spans[i]}>
            <article className="group h-full rounded-3xl bg-base p-8 transition-transform duration-500 hover:scale-[1.015]">
              <h3 className="display text-2xl sm:text-[28px]">{g.title}</h3>
              <p className="mt-2 text-muted">{g.description}</p>
              <ul className="mt-8 flex flex-wrap gap-x-2 gap-y-6">
                {g.skills.map((s, j) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + j * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="flex w-[64px] flex-col items-center gap-2 text-center"
                    title={s}
                  >
                    <Logo name={s} />
                    <span className="text-[11px] leading-tight text-muted">{s}</span>
                  </motion.li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Logo({ name }: { name: string }) {
  const logo = skillLogos[name] ?? { kind: 'icon' as const, Icon: Code, color: '#0071e3' };
  const color = isTooDark(logo.color) ? 'currentColor' : logo.color;
  return (
    <span aria-hidden className="grid h-12 w-12 place-items-center transition-transform duration-500 hover:-translate-y-1 hover:scale-110">
      {logo.kind === 'brand' ? (
        <svg viewBox="0 0 24 24" width={40} height={40} fill={color}>
          <path d={logo.path} />
        </svg>
      ) : (
        <logo.Icon size={40} color={color} strokeWidth={1.6} />
      )}
    </span>
  );
}
