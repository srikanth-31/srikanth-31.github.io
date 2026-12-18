import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code } from 'lucide-react';
import type { CSSProperties, PointerEvent } from 'react';
import { profile } from '../data/portfolio';
import { isTooDark, skillLogos } from '../data/skillLogos';

/** Inner ring: the core stack. Outer ring: everything else in skillLogos. */
const inner = ['Java', 'Spring Boot', 'Kafka', 'React', 'Angular', 'PostgreSQL'];
const outer = Object.keys(skillLogos).filter((s) => !inner.includes(s));

type Ring = { skills: string[]; radius: number; tile: number; seconds: number; reverse?: boolean; offset?: number };

// radius and tile are % of the orbit's width, so it scales from phone to desktop.
const rings: Ring[] = [
  { skills: inner, radius: 25, tile: 12, seconds: 50 },
  { skills: outer, radius: 44, tile: 9.5, seconds: 80, reverse: true, offset: 10 },
];

/**
 * Skill logos orbiting your initials. Each ring spins with CSS; each logo spins
 * the opposite way at the same speed so it stays upright. Hover pauses everything.
 */
export function LogoOrbit() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 80, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 80, damping: 18 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className="orbit group mx-auto w-full max-w-[640px] [perspective:1400px]"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      role="img"
      aria-label={`Technologies I work with: ${[...inner, ...outer].join(', ')}`}
    >
      <motion.div style={{ rotateX, rotateY }} className="relative aspect-square w-full [transform-style:preserve-3d]">
        {/* Soft glow behind everything */}
        <div aria-hidden className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(41,151,255,0.22),rgba(122,92,255,0.14)_45%,transparent_70%)] blur-2xl" />

        {rings.map((ring, ri) => (
          <motion.div
            key={ri}
            aria-hidden
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 + ri * 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {/* Ring track */}
            <div
              className="absolute rounded-full border border-line-strong"
              style={{ inset: `${50 - ring.radius}%` }}
            />
            {/* Spinning layer */}
            <div className="spin absolute inset-0" style={{ '--spin': `${ring.seconds}s`, '--dir': ring.reverse ? 'reverse' : 'normal' } as CSSProperties}>
              {ring.skills.map((skill, i) => {
                const angle = ((360 / ring.skills.length) * i + (ring.offset ?? 0)) * (Math.PI / 180);
                return (
                  <div
                    key={skill}
                    className="absolute"
                    style={{
                      width: `${ring.tile}%`,
                      left: `${50 + ring.radius * Math.cos(angle) - ring.tile / 2}%`,
                      top: `${50 + ring.radius * Math.sin(angle) - ring.tile / 2}%`,
                    }}
                  >
                    {/* Counter-spin keeps the logo upright */}
                    <div className="spin" style={{ '--spin': `${ring.seconds}s`, '--dir': ring.reverse ? 'normal' : 'reverse' } as CSSProperties}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.4 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.5 + ri * 0.25 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <LogoTile name={skill} />
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* Centre: initials */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-[39%] grid place-items-center rounded-full bg-[linear-gradient(135deg,#2997ff,#7a5cff_55%,#e05fd0)] text-white shadow-[0_20px_60px_-15px_rgba(122,92,255,0.6)]"
        >
          <span className="pulse-ring absolute inset-0 rounded-full" aria-hidden />
          <span className="display text-[clamp(1.5rem,6vw,3rem)]">{profile.initials}</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

function LogoTile({ name }: { name: string }) {
  const logo = skillLogos[name] ?? { kind: 'icon' as const, Icon: Code, color: '#0071e3' };
  const color = isTooDark(logo.color) ? 'currentColor' : logo.color;
  return (
    <div
      title={name}
      className="grid aspect-square w-full place-items-center rounded-full border border-line bg-elev text-fg shadow-[0_8px_24px_-10px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-125"
    >
      {logo.kind === 'brand' ? (
        <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill={color}>
          <path d={logo.path} />
        </svg>
      ) : (
        <logo.Icon className="h-1/2 w-1/2" color={color} strokeWidth={1.8} />
      )}
    </div>
  );
}
