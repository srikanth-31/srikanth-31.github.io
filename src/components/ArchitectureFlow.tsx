import { motion } from 'framer-motion';
import { Globe, Webhook, type LucideIcon } from 'lucide-react';
import { useId } from 'react';
import { skillLogos } from '../data/skillLogos';

/**
 * Animated diagram of a typical event-driven system: web app → REST API →
 * Spring Boot services → PostgreSQL, and Kafka events → MongoDB.
 * Generic on purpose: no employer details. Edit NODES / EDGES to change it.
 */

type NodeId = 'web' | 'api' | 'skills' | 'profile' | 'kafka' | 'postgres' | 'mongo';
type Kind = 'request' | 'event' | 'write';

const NODES: Record<NodeId, { title: string; sub: string; logos: string[]; icon?: LucideIcon }> = {
  web: { title: 'Web App', sub: 'React · Angular', logos: ['React', 'Angular'] },
  api: { title: 'REST APIs', sub: 'JSON over HTTPS', logos: [], icon: Webhook },
  skills: { title: 'Skills Service', sub: 'Spring Boot', logos: ['Spring Boot'] },
  profile: { title: 'Profile Service', sub: 'Spring Boot', logos: ['Spring Boot'] },
  kafka: { title: 'Kafka', sub: 'profile.updated', logos: ['Kafka'] },
  postgres: { title: 'PostgreSQL', sub: 'roles · skills', logos: ['PostgreSQL'] },
  mongo: { title: 'MongoDB', sub: 'profile views', logos: ['MongoDB'] },
};

const EDGES: { from: NodeId; to: NodeId; kind: Kind; seconds: number }[] = [
  { from: 'web', to: 'api', kind: 'request', seconds: 1.8 },
  { from: 'api', to: 'skills', kind: 'request', seconds: 2.0 },
  { from: 'api', to: 'profile', kind: 'request', seconds: 2.2 },
  { from: 'skills', to: 'postgres', kind: 'write', seconds: 2.4 },
  { from: 'profile', to: 'kafka', kind: 'event', seconds: 1.9 },
  { from: 'kafka', to: 'mongo', kind: 'event', seconds: 1.9 },
];

const COLORS: Record<Kind, string> = { request: '#0071e3', event: '#bf5af2', write: '#30d158' };
const LEGEND: { kind: Kind; label: string }[] = [
  { kind: 'request', label: 'API request' },
  { kind: 'event', label: 'Kafka event' },
  { kind: 'write', label: 'Database write' },
];

type Layout = {
  width: number;
  height: number;
  node: { w: number; h: number };
  pos: Record<NodeId, [number, number]>;
  direction: 'horizontal' | 'vertical';
  /** Icon size, inner padding and title size, in diagram units. */
  type: { icon: number; pad: number; title: number; sub: number };
};

// Desktop: left to right.
const WIDE: Layout = {
  width: 1040,
  height: 300,
  node: { w: 180, h: 84 },
  direction: 'horizontal',
  type: { icon: 26, pad: 14, title: 15, sub: 12 },
  pos: { web: [0, 108], api: [215, 108], skills: [430, 0], profile: [430, 216], kafka: [645, 216], postgres: [860, 0], mongo: [860, 216] },
};

// Phone: top to bottom, so the text stays readable.
const TALL: Layout = {
  width: 360,
  height: 600,
  node: { w: 156, h: 76 },
  direction: 'vertical',
  type: { icon: 22, pad: 12, title: 14, sub: 11.5 },
  pos: { web: [102, 8], api: [102, 132], skills: [8, 262], profile: [196, 262], kafka: [196, 392], postgres: [8, 516], mongo: [196, 516] },
};

function edgePath(l: Layout, from: NodeId, to: NodeId) {
  const [fx, fy] = l.pos[from];
  const [tx, ty] = l.pos[to];
  const { w, h } = l.node;
  if (l.direction === 'horizontal') {
    const x1 = fx + w, y1 = fy + h / 2, x2 = tx, y2 = ty + h / 2, mx = (x1 + x2) / 2;
    return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
  }
  const x1 = fx + w / 2, y1 = fy + h, x2 = tx + w / 2, y2 = ty, my = (y1 + y2) / 2;
  return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
}

export function ArchitectureFlow() {
  return (
    <figure className="mx-auto w-full max-w-[1040px]">
      <div className="rounded-[28px] bg-alt p-4 sm:p-8">
        <Diagram layout={WIDE} className="hidden md:block" />
        <Diagram layout={TALL} className="mx-auto block max-w-[420px] md:hidden" />
      </div>
      <figcaption className="mx-auto mt-5 max-w-2xl text-sm text-muted">
        <span className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {LEGEND.map((l) => (
            <span key={l.kind} className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: COLORS[l.kind] }} />
              {l.label}
            </span>
          ))}
        </span>
        <span className="mt-3 block text-balance">
          A typical event-driven system I build: React and Angular front ends, Spring Boot services behind REST APIs, Kafka events, PostgreSQL and MongoDB.
        </span>
      </figcaption>
    </figure>
  );
}

function Diagram({ layout: l, className }: { layout: Layout; className: string }) {
  const uid = useId().replace(/:/g, '');
  const order: NodeId[] = ['web', 'api', 'skills', 'profile', 'kafka', 'postgres', 'mongo'];

  return (
    <motion.svg
      viewBox={`-6 -6 ${l.width + 12} ${l.height + 12}`}
      className={`h-auto w-full overflow-visible ${className}`}
      role="img"
      aria-label="Architecture diagram: a web app calls REST APIs, which route to Spring Boot services; the skills service writes to PostgreSQL, the profile service publishes Kafka events that are written to MongoDB."
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
    >
      {/* Connections: draw in, then dots travel along them */}
      {EDGES.map((e, i) => {
        const d = edgePath(l, e.from, e.to);
        const id = `${uid}-e${i}`;
        return (
          <g key={id}>
            <motion.path
              id={id}
              d={d}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth={2}
              variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
              transition={{ duration: 0.8, delay: 0.5 + i * 0.15, ease: 'easeInOut' }}
            />
            {[0, 0.5].map((phase) => (
              <circle key={phase} r={5} fill={COLORS[e.kind]} className="flow-dot" opacity={0}>
                <animateMotion dur={`${e.seconds}s`} begin={`${1.6 + i * 0.15 + phase * e.seconds}s`} repeatCount="indefinite" rotate="auto">
                  <mpath href={`#${id}`} />
                </animateMotion>
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={`${e.seconds}s`} begin={`${1.6 + i * 0.15 + phase * e.seconds}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </g>
        );
      })}

      {/* Nodes */}
      {order.map((id, i) => (
        <motion.g
          key={id}
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <Node layout={l} id={id} />
        </motion.g>
      ))}
    </motion.svg>
  );
}

function Node({ layout: l, id }: { layout: Layout; id: NodeId }) {
  const n = NODES[id];
  const [x, y] = l.pos[id];
  const { w, h } = l.node;
  const { icon, pad, title, sub } = l.type;
  const iconsW = Math.max(1, n.logos.length || 1) * (icon + 4) - 4;

  return (
    <g className="arch-node">
      <title>{`${n.title}: ${n.sub}`}</title>
      <rect x={x} y={y} width={w} height={h} rx={18} fill="var(--bg-elev)" stroke="var(--border)" className="arch-box" />
      {/* Icons */}
      <g transform={`translate(${x + pad}, ${y + (h - icon) / 2})`}>
        {n.icon ? (
          <n.icon x={0} y={0} width={icon} height={icon} color="#0071e3" strokeWidth={1.8} />
        ) : n.logos.length ? (
          n.logos.map((name, i) => <BrandLogo key={name} name={name} x={i * (icon + 4)} size={icon} />)
        ) : (
          <Globe x={0} y={0} width={icon} height={icon} color="#0071e3" />
        )}
      </g>
      <text x={x + pad + iconsW + 10} y={y + h / 2 - 3} className="fill-[var(--fg)] font-semibold" style={{ fontSize: title, letterSpacing: '-0.01em' }}>
        {n.title}
      </text>
      <text x={x + pad + iconsW + 10} y={y + h / 2 + 15} className="fill-[var(--muted)]" style={{ fontSize: sub }}>
        {n.sub}
      </text>
    </g>
  );
}

function BrandLogo({ name, x, size }: { name: string; x: number; size: number }) {
  const logo = skillLogos[name];
  if (!logo || logo.kind !== 'brand') return null;
  // Kafka's brand colour is near-black, so it follows the text colour.
  const fill = name === 'Kafka' ? 'var(--fg)' : logo.color;
  return (
    <svg x={x} y={0} width={size} height={size} viewBox="0 0 24 24">
      <path d={logo.path} fill={fill} />
    </svg>
  );
}
