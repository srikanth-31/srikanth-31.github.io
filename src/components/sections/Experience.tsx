import { experience } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

/** Spec-sheet style: role details on the left, what I do on the right, thin rules between. */
export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Building enterprise products at Phenom.">
      {experience.map((job) => (
        <article key={`${job.company}-${job.role}`} className="border-t border-line-strong">
          <div className="grid gap-10 py-10 md:grid-cols-[280px_1fr] md:gap-16">
            <Reveal>
              <p className="text-sm text-muted">{job.period}</p>
              <h3 className="display mt-2 text-3xl">{job.company}</h3>
              <p className="mt-1 text-lg font-semibold">{job.role}</p>
              <p className="mt-1 text-muted">{job.location}</p>
            </Reveal>
            <div>
              <Reveal>
                <p className="text-xl leading-relaxed sm:text-2xl sm:leading-snug">{job.summary}</p>
              </Reveal>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                {job.highlights.map((h, i) => (
                  <Reveal key={h} delay={i * 0.04} y={16}>
                    <li className="py-4 text-[17px] leading-relaxed text-muted">{h}</li>
                  </Reveal>
                ))}
              </ul>
              {job.impact.length > 0 && (
                <dl className="mt-10 grid gap-6 sm:grid-cols-3">
                  {job.impact.map((m) => (
                    <div key={m.label}>
                      <dt className="text-sm text-muted">{m.label}</dt>
                      <dd className="display mt-1 text-4xl">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="mt-8 text-sm text-subtle">{job.stack.join(' · ')}</p>
            </div>
          </div>
        </article>
      ))}
    </Section>
  );
}
