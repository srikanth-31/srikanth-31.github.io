import { about } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';

/** Full-bleed black band with the key facts set large — always dark, in both themes. */
export function Statement() {
  return (
    <section aria-label="At a glance" className="bg-black py-24 text-[#f5f5f7] sm:py-32">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <Reveal>
          <h2 className="display max-w-4xl text-4xl sm:text-6xl lg:text-7xl">
            Three years. <span className="text-[#86868b]">One stack.</span> <span className="text-gradient">End to end.</span>
          </h2>
        </Reveal>
        <dl className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {about.quickFacts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08} className="border-t border-white/15 pt-5">
              <dt className="text-sm text-[#86868b]">{f.label}</dt>
              <dd className="display mt-2 text-2xl sm:text-3xl">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
