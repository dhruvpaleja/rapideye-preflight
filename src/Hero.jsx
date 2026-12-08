import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { easeOut, Arrow } from "./motion.jsx";
import { SEARCHES } from "./data.js";

const HITS = SEARCHES.flatMap((s) => s.hits.map(([t, p]) => ({ t, p, q: s.q })));

function Line({ children, d }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: d, ease: easeOut }}>
        {children}
      </motion.span>
    </span>
  );
}

// Live element: the real results, one at a time, with the host they pointed to.
function Results() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((x) => (x + 1) % HITS.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);
  const h = HITS[i];
  return (
    <div className="rounded-2xl border border-line bg-white/90 shadow-[0_30px_80px_-40px_#0a0e2740] backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="mono ml-2 truncate text-[11.5px] text-slate2">web search · {h.q}</span>
      </div>
      <div className="px-5 py-5 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: easeOut }}>
            <p className="mono break-all text-[12.5px]">
              <span className="rounded bg-red/10 px-1 text-red">rapideye-seo-tools.pages.dev</span>
              <span className="text-slate2">{h.p}</span>
            </p>
            <p className="mt-2 text-[19px] font-semibold leading-snug text-[#1a0dab]">{h.t}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[12.5px] text-slate2">
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2"><span className="ping absolute inset-0 rounded-full bg-red" /><span className="relative h-2 w-2 rounded-full bg-red" /></span>
            result {i + 1} of {HITS.length}
          </span>
          <span>on rapideyeinspections.com: <b className="text-ink">0</b></span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 70]);
  return (
    <section ref={ref} className="haze relative overflow-hidden">
      <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:pb-28 lg:pt-20 [&>*]:min-w-0">
        <motion.div style={{ y: y1 }}>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="text-[14px] font-medium text-steel2">
            Your robots.txt says it: “Being cited by LLMs is the goal.”
          </motion.p>
          <h1 className="kin mt-5 text-[clamp(2.8rem,6.8vw,5.9rem)]">
            <Line d={0.05}>Search for RapidEye.</Line>
            <Line d={0.17}>You'll find <span className="text-steel">a copy</span></Line>
            <Line d={0.29}>of your site.</Line>
          </h1>
          <motion.p initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.5, ease: easeOut }} className="mt-7 max-w-[560px] text-[17.5px] leading-relaxed text-slate">
            Every RapidEye link in two web searches pointed at rapideye-seo-tools.pages.dev, a full copy of your site that is open to crawlers.
            I wrote the short fix. Then I built something for the role itself: a check that tells a cleaner, before upload,
            that their video is too dark, too blurry or too fast.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.65, ease: easeOut }} className="mt-8 flex flex-wrap gap-3">
            <a href="#preflight" className="btn bg-steel text-white hover:bg-steel2">Try the video check <Arrow className="h-4 w-4" /></a>
            <a href="#copy" className="btn border border-line bg-white text-ink hover:border-ink">See the copy</a>
          </motion.div>
        </motion.div>
        <motion.div style={{ y: y2 }} initial={{ opacity: 0, y: 30, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.3, ease: easeOut }}>
          <Results />
          <p className="mt-3 text-[12px] text-slate2">Live: the real results from 8 Dec 2026, cycling.</p>
        </motion.div>
      </div>
    </section>
  );
}
