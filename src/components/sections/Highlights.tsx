import { Boxes, Database, Layers, Network, ShieldCheck, Zap } from 'lucide-react';
import { highlights } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

const iconMap = { api: Zap, events: Network, db: Database, micro: Boxes, fullstack: Layers, clean: ShieldCheck } as const;
const tints = ['#0071e3', '#bf5af2', '#30d158', '#ff9f0a', '#ff375f', '#64d2ff'];

export function Highlights() {
  return (
    <Section id="highlights" eyebrow="Engineering strengths" title="What I bring to a product team." center>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((h, i) => {
          const Icon = iconMap[h.icon];
          return (
            <Reveal key={h.title} delay={(i % 3) * 0.08}>
              <article className="glass glass-hover h-full p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl" style={{ background: `${tints[i]}1f`, color: tints[i] }}>
                  <Icon size={24} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{h.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
