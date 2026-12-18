import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type Props = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** 'alt' uses the soft grey band, like a product page section break. */
  tone?: 'base' | 'alt';
  center?: boolean;
};

export function Section({ id, eyebrow, title, intro, children, className = '', tone = 'base', center = false }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-24 sm:py-32 ${tone === 'alt' ? 'bg-alt' : 'bg-base'} ${className}`}
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <Reveal className={`mb-12 sm:mb-16 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
          {eyebrow && <p className="mb-3 text-lg font-semibold text-muted sm:text-xl">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="display text-4xl sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          {intro && <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
