import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CodeWindow } from './CodeWindow';

/**
 * A generic laptop silhouette that opens up as it scrolls into view,
 * with the animated code window on its "screen".
 */
export function Laptop() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.3, 1]);

  return (
    <div ref={ref} className="mx-auto w-full max-w-[880px] [perspective:1600px]">
      <motion.div style={{ rotateX, scale, opacity }} className="origin-bottom">
        {/* Screen */}
        <div className="rounded-[18px] border border-black/10 bg-[#1c1c1e] p-[1.2%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] sm:rounded-[26px] dark:border-white/10">
          <div className="relative overflow-hidden rounded-[10px] bg-[radial-gradient(120%_120%_at_20%_0%,#1d3b72_0%,#2b1a52_45%,#0b0b0f_100%)] p-3 sm:rounded-[16px] sm:p-8">
            <CodeWindow />
          </div>
        </div>
        {/* Base */}
        <div className="relative mx-auto h-3 w-[110%] -translate-x-[4.5%] rounded-b-[14px] bg-gradient-to-b from-[#d2d2d7] to-[#a1a1a6] sm:h-4 dark:from-[#3a3a3c] dark:to-[#1c1c1e]">
          <div className="absolute top-0 left-1/2 h-1.5 w-1/6 -translate-x-1/2 rounded-b-md bg-black/15" />
        </div>
      </motion.div>
    </div>
  );
}
