import { education } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="bg-alt py-16 sm:py-20">
      <Reveal className="mx-auto max-w-[1080px] px-5 text-center sm:px-8">
        <p className="text-sm font-semibold text-muted">Education</p>
        <h2 id="education-title" className="display mt-2 text-2xl sm:text-3xl">
          {education.degree} in {education.field}
        </h2>
        <p className="mt-2 text-muted">
          {education.institution}
          {education.period && ` · ${education.period}`}
        </p>
      </Reveal>
    </section>
  );
}
