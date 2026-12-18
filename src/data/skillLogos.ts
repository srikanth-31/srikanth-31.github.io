import { Coffee, DatabaseZap, Infinity as InfinityIcon, Network, Webhook, type LucideIcon } from 'lucide-react';
import {
  siAngular,
  siApachekafka,
  siApachemaven,
  siCss,
  siDocker,
  siGit,
  siHtml5,
  siJavascript,
  siJenkins,
  siMongodb,
  siPostgresql,
  siReact,
  siSonarqubeserver,
  siSpringboot,
  siTypescript,
} from 'simple-icons';

/**
 * Logo for each skill name used in `skillGroups` (src/data/portfolio.ts).
 * Brand logos come from Simple Icons (https://simpleicons.org).
 * Skills without a brand logo use a Lucide icon instead.
 * A skill missing here falls back to a generic icon, so adding a new skill never breaks the page.
 */
export type SkillLogo =
  | { kind: 'brand'; path: string; color: string }
  | { kind: 'icon'; Icon: LucideIcon; color: string };

const brand = (icon: { path: string; hex: string }, color = `#${icon.hex}`): SkillLogo => ({
  kind: 'brand',
  path: icon.path,
  color,
});

export const skillLogos: Record<string, SkillLogo> = {
  // Backend
  // The Java logo isn't in Simple Icons (Oracle trademark), so it gets a coffee cup in Java orange.
  Java: { kind: 'icon', Icon: Coffee, color: '#E76F00' },
  'Spring Boot': brand(siSpringboot),
  'REST APIs': { kind: 'icon', Icon: Webhook, color: '#0EA5E9' },
  Microservices: { kind: 'icon', Icon: Network, color: '#8B5CF6' },
  Kafka: brand(siApachekafka), // near-black brand colour, shown in the text colour
  JDBC: { kind: 'icon', Icon: DatabaseZap, color: '#F97316' },
  // Frontend
  Angular: brand(siAngular, '#DD0031'),
  React: brand(siReact),
  TypeScript: brand(siTypescript),
  JavaScript: brand(siJavascript),
  HTML5: brand(siHtml5),
  CSS3: brand(siCss, '#1572B6'),
  // Databases
  PostgreSQL: brand(siPostgresql),
  MongoDB: brand(siMongodb),
  // Cloud & DevOps
  Docker: brand(siDocker, '#2496ED'),
  Jenkins: brand(siJenkins),
  'CI/CD': { kind: 'icon', Icon: InfinityIcon, color: '#6366F1' },
  // Tools
  Git: brand(siGit),
  Maven: brand(siApachemaven),
  SonarQube: brand(siSonarqubeserver),
};

/** Colours too dark to see on the dark theme are drawn in the current text colour instead. */
export function isTooDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
}
