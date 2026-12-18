import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Tiny token format: [className, text] pairs per line — no syntax-highlighting dependency.
type Tok = [string, string];
const k = 'text-violet-400'; // keyword
const t = 'text-sky-300'; // type
const s = 'text-emerald-300'; // string
const a = 'text-amber-300'; // annotation
const f = 'text-blue-300'; // function
const c = 'text-slate-500 italic'; // comment
const p = 'text-slate-300'; // plain

const files: { name: string; lang: string; lines: Tok[][] }[] = [
  {
    name: 'RoleController.java',
    lang: 'Java',
    lines: [
      [[a, '@RestController']],
      [[a, '@RequestMapping'], [p, '('], [s, '"/api/v1/roles"'], [p, ')']],
      [[k, 'public class '], [t, 'RoleController'], [p, ' {']],
      [[p, '  '], [k, 'private final '], [t, 'RoleService'], [p, ' service;']],
      [],
      [[p, '  '], [a, '@GetMapping'], [p, '('], [s, '"/{id}/skills"'], [p, ')']],
      [[p, '  '], [k, 'public '], [t, 'Page'], [p, '<'], [t, 'SkillDto'], [p, '> '], [f, 'skills'], [p, '(']],
      [[p, '      '], [a, '@PathVariable '], [t, 'UUID'], [p, ' id, '], [t, 'Pageable'], [p, ' page) {']],
      [[p, '    '], [k, 'return '], [p, 'service.'], [f, 'findSkills'], [p, '(id, page);']],
      [[p, '  }']],
      [[p, '}']],
    ],
  },
  {
    name: 'ProfileSyncListener.java',
    lang: 'Kafka',
    lines: [
      [[a, '@Component']],
      [[k, 'public class '], [t, 'ProfileSyncListener'], [p, ' {']],
      [],
      [[p, '  '], [a, '@KafkaListener'], [p, '(topics = '], [s, '"profile.updated"'], [p, ')']],
      [[p, '  '], [k, 'public void '], [f, 'onEvent'], [p, '('], [t, 'ProfileEvent'], [p, ' event) {']],
      [[p, '    '], [c, '// idempotent: skip already-processed events']],
      [[p, '    '], [k, 'if '], [p, '(store.'], [f, 'seen'], [p, '(event.'], [f, 'id'], [p, '())) '], [k, 'return'], [p, ';']],
      [[p, '    '], [p, 'profiles.'], [f, 'upsert'], [p, '(event.'], [f, 'payload'], [p, '());']],
      [[p, '    '], [p, 'store.'], [f, 'markSeen'], [p, '(event.'], [f, 'id'], [p, '());']],
      [[p, '  }']],
      [[p, '}']],
    ],
  },
  {
    name: 'SkillGraph.tsx',
    lang: 'React',
    lines: [
      [[k, 'export function '], [f, 'SkillGraph'], [p, '({ roleId }: '], [t, 'Props'], [p, ') {']],
      [[p, '  '], [k, 'const '], [p, '{ data, isLoading } = '], [f, 'useSkills'], [p, '(roleId);']],
      [],
      [[p, '  '], [k, 'if '], [p, '(isLoading) '], [k, 'return '], [p, '<'], [t, 'Skeleton'], [p, ' />;']],
      [[p, '  '], [k, 'return '], [p, '(']],
      [[p, '    <'], [t, 'Tree'], [p, ' nodes={data} onSelect={'], [f, 'open'], [p, '} />']],
      [[p, '  );']],
      [[p, '}']],
    ],
  },
];

export function CodeWindow() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [auto, setAuto] = useState(true);
  const file = files[active];

  // Reveal lines one at a time, then rotate to the next file while auto-play is on.
  useEffect(() => {
    if (shown < file.lines.length) {
      const id = window.setTimeout(() => setShown((n) => n + 1), 140);
      return () => window.clearTimeout(id);
    }
    if (!auto) return;
    const id = window.setTimeout(() => {
      setActive((i) => (i + 1) % files.length);
      setShown(0);
    }, 3800);
    return () => window.clearTimeout(id);
  }, [shown, file.lines.length, auto]);

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
    setShown(0);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[var(--code-bg)] shadow-2xl shadow-indigo-950/40">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <div role="tablist" aria-label="Code samples" className="ml-3 flex gap-1 overflow-x-auto">
          {files.map((fl, i) => (
            <button
              key={fl.name}
              role="tab"
              aria-selected={i === active}
              onClick={() => select(i)}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                i === active ? 'bg-white/10 text-slate-100' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {fl.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative min-h-[300px] px-4 py-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
        <AnimatePresence mode="wait">
          <motion.pre
            key={file.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-x-auto"
            aria-label={`${file.lang} code sample`}
          >
            {file.lines.map((line, i) => (
              <div
                key={i}
                className={`flex transition-all duration-300 ${i < shown ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'}`}
              >
                <span className="mr-4 w-5 shrink-0 text-right text-slate-600 select-none">{i + 1}</span>
                <code>
                  {line.map(([cls, txt], j) => (
                    <span key={j} className={cls}>
                      {txt}
                    </span>
                  ))}
                  {i === Math.min(shown, file.lines.length) - 1 && (
                    <span className="caret ml-0.5 inline-block h-4 w-[7px] translate-y-[3px] bg-violet-400" />
                  )}
                </code>
              </div>
            ))}
          </motion.pre>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-slate-500">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> build passing
        </span>
        <span>{file.lang} · UTF-8</span>
      </div>
    </div>
  );
}
