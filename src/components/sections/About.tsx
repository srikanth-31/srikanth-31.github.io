import { BrainCircuit, Code, Gauge, Rocket, Users, Workflow } from 'lucide-react';
import { about } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { ScrollText } from '../ui/ScrollText';

const focusIcons = [Rocket, Code, Workflow, Gauge, BrainCircuit, Users];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-base py-24 sm:py-32">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <Reveal>
          <h2 id="about-title" className="text-lg font-semibold text-muted sm:text-xl">
            About me
          </h2>
        </Reveal>
        <ScrollText text={about.paragraphs[0]} className="display mt-4 text-3xl leading-[1.15] sm:text-5xl sm:leading-[1.1]" />

        <div className="mt-20 grid gap-10 md:grid-cols-2">
          {about.paragraphs.slice(1).map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-lg leading-relaxed text-muted sm:text-xl">{p}</p>
            </Reveal>
          ))}
        </div>

        <ul className="mt-20 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {about.focusAreas.map((a, i) => {
            const Icon = focusIcons[i % focusIcons.length];
            return (
              <Reveal key={a.title} delay={(i % 3) * 0.08}>
                <li className="list-none">
                  <Icon size={30} strokeWidth={1.6} className="text-link" />
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">{a.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{a.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
