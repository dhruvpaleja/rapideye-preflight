import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, easeOut } from "./motion.jsx";

// Thresholds tuned on test clips at a 144px-wide sample. A real rollout would tune them on
// RapidEye's own recordings.
const STEP = 0.25; // seconds between samples
const DARK = 45; // mean brightness, 0-255
const BLUR = 160; // variance of the Laplacian
const FAST = 25; // mean change between samples, 0-255

const SIZES = [
  ["Studio · 400 sq ft", 400],
  ["2 bedrooms · 900 sq ft", 900],
  ["3 bedrooms · 1,500 sq ft", 1500],
  ["Large home · 3,000 sq ft", 3000],
];

const LABEL = {
  ok: { c: "bg-green/70", t: "Clear" },
  dark: { c: "bg-ink", t: "Too dark" },
  blur: { c: "bg-amber", t: "Blurry" },
  fast: { c: "bg-red", t: "Turning too fast" },
};

const ADVICE = {
  dark: "Turn on every light in the room, then show it again. If it looks dark in your preview, it looks dark to RapidEye too.",
  blur: "Wipe the lens on your shirt and pause about a second on each view.",
  fast: "Slow down for the turn. Walking in a straight line doesn't blur; spinning the phone does.",
};

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const seek = (v, t) => new Promise((r) => { v.addEventListener("seeked", r, { once: true }); v.currentTime = t; });
// Wait until the seeked frame is actually painted, or drawImage can return the old frame.
const seekFrame = async (v, t) => {
  await seek(v, t);
  await Promise.race([
    new Promise((r) => (v.requestVideoFrameCallback ? v.requestVideoFrameCallback(() => r()) : r())),
    new Promise((r) => setTimeout(r, 250)),
  ]);
};

async function analyze(video, onProgress) {
  const W = 144;
  const H = Math.max(2, Math.round((W * video.videoHeight) / video.videoWidth));
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  const out = [];
  let prev = null;
  const dur = video.duration;
  for (let t = 0.05; t < dur - 0.05; t += STEP) {
    await seekFrame(video, t);
    ctx.drawImage(video, 0, 0, W, H);
    const d = ctx.getImageData(0, 0, W, H).data;
    const g = new Float32Array(W * H);
    let sum = 0;
    for (let i = 0; i < W * H; i++) { const v = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]; g[i] = v; sum += v; }
    const bright = sum / (W * H);
    let n = 0, m = 0, m2 = 0;
    for (let y = 1; y < H - 1; y += 2) for (let x = 1; x < W - 1; x += 2) {
      const i = y * W + x; const l = g[i - 1] + g[i + 1] + g[i - W] + g[i + W] - 4 * g[i];
      n++; m += l; m2 += l * l;
    }
    const sharp = m2 / n - (m / n) ** 2;
    let move = 0;
    if (prev) { for (let i = 0; i < g.length; i++) move += Math.abs(g[i] - prev[i]); move /= g.length; }
    prev = g;
    out.push({ t, bright, sharp, move });
    onProgress(Math.min(1, t / dur));
  }
  // Label each sample. A one-sample jump is a cut, not a turn, so "fast" needs two in a row.
  out.forEach((s, i) => {
    const fast = s.move > FAST && ((out[i - 1]?.move ?? 0) > FAST || (out[i + 1]?.move ?? 0) > FAST);
    s.kind = s.bright < DARK ? "dark" : fast ? "fast" : s.sharp < BLUR ? "blur" : "ok";
  });
  // A whip pan also blurs, so blurry samples sitting inside a fast stretch count as part of the turn.
  out.forEach((s, i) => {
    if (s.kind === "blur" && out.slice(Math.max(0, i - 2), i + 3).some((o) => o.kind === "fast")) s.kind = "fast2";
  });
  out.forEach((s) => { if (s.kind === "fast2") s.kind = "fast"; });
  const spans = [];
  for (const s of out) {
    const last = spans[spans.length - 1];
    if (last && last.kind === s.kind) last.end = s.t + STEP; else spans.push({ kind: s.kind, start: s.t, end: s.t + STEP });
  }
  // Join two stretches of the same problem when they are less than 1.5 s apart.
  const merged = [];
  for (const s of spans.filter((x) => x.kind !== "ok")) {
    const last = merged[merged.length - 1];
    if (last && last.kind === s.kind && s.start - last.end < 1.5) last.end = s.end; else merged.push({ ...s });
  }
  return { samples: out, spans: merged.filter((s) => s.end - s.start >= 0.75), dur };
}

export default function Preflight() {
  const vid = useRef(null);
  const [src, setSrc] = useState("./video/demo-walkthrough.mp4");
  const [isDemo, setIsDemo] = useState(true);
  const [size, setSize] = useState(400);
  const [busy, setBusy] = useState(false);
  const [pct, setPct] = useState(0);
  const [res, setRes] = useState(null);
  const [now, setNow] = useState(0);

  useEffect(() => { setRes(null); }, [src]);

  const run = async () => {
    const v = vid.current;
    if (!v || busy) return;
    if (v.readyState < 1) await new Promise((r) => v.addEventListener("loadedmetadata", r, { once: true }));
    v.pause(); setBusy(true); setPct(0);
    // Some servers can't serve byte ranges, so the video can't seek. A local blob always can.
    if (!v.src.startsWith("blob:") && (v.seekable.length === 0 || v.seekable.end(0) < v.duration - 0.5)) {
      const blob = await (await fetch(v.src)).blob();
      const url = URL.createObjectURL(blob);
      await new Promise((r) => { v.addEventListener("loadeddata", r, { once: true }); v.src = url; });
    }
    try { setRes(await analyze(v, setPct)); } finally { setBusy(false); await seek(v, 0); }
  };

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setSrc(URL.createObjectURL(f)); setIsDemo(false);
  };

  const expected = (size / 300) * 60;
  const short = res && res.dur < expected * 0.5;
  const verdict = res && (res.spans.length === 0 && !short ? "good" : "redo");

  return (
    <section id="preflight" className="border-y border-line bg-ice2">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end [&>*]:min-w-0">
          <div>
            <p className="text-[14px] font-medium text-steel2">For the job itself</p>
            <h2 className="kin mt-3 text-[clamp(2.2rem,5vw,4.2rem)]">Catch a bad video before it uploads.</h2>
          </div>
          <p className="max-w-[540px] text-[16.5px] leading-relaxed text-slate">
            Your recording guide already says what goes wrong: dark rooms, a dirty lens, spinning the phone, and videos that are too short for the home.
            This runs those checks on the phone, in the browser, in a few seconds. Nothing is uploaded.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[340px_1fr] [&>*]:min-w-0">
          <Reveal>
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-line bg-ink lg:mx-0">
              <video ref={vid} src={src} poster={isDemo ? "./img/demo-poster.jpg" : undefined} controls playsInline muted preload="auto"
                onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)} className="block aspect-[9/16] w-full object-cover" />
            </div>
            <p className="mx-auto mt-3 max-w-[300px] text-[12.5px] leading-relaxed text-slate2 lg:mx-0">
              {isDemo ? "Demo clip made from photos on your site, with a dark room, a fast turn and a blurry stretch added on purpose." : "Your video. It stays on this device."}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2 [&>*]:min-w-0">
                <label className="block">
                  <span className="text-[13px] font-medium text-slate">Home size</span>
                  <select value={size} onChange={(e) => setSize(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-[10px] border border-line bg-white px-3 py-2.5 text-[15px] outline-none focus:border-steel">
                    {SIZES.map(([l, v]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-slate">Video</span>
                  <span className="mt-1.5 flex gap-2">
                    <span className="relative flex-1 cursor-pointer rounded-[10px] border border-dashed border-mist px-3 py-2.5 text-center text-[14px] text-slate hover:border-steel">
                      Use my own video
                      <input type="file" accept="video/*" onChange={onFile} className="absolute inset-0 cursor-pointer opacity-0" />
                    </span>
                    {!isDemo && <button onClick={() => { setSrc("./video/demo-walkthrough.mp4"); setIsDemo(true); }} className="rounded-[10px] border border-line px-3 text-[13px] text-slate hover:border-ink">Demo</button>}
                  </span>
                </label>
              </div>

              <button onClick={run} disabled={busy} className="btn mt-5 w-full justify-center bg-steel text-white hover:bg-steel2 disabled:opacity-70">
                {busy ? `Checking… ${Math.round(pct * 100)}%` : res ? "Check again" : "Check this video"}
              </button>

              <div className="mt-6">
                <div className="flex items-center justify-between text-[12px] text-slate2">
                  <span>Timeline</span>
                  <span className="mono">{res ? `${fmt(res.dur)} long` : "not checked yet"}</span>
                </div>
                <div className="relative mt-2 flex h-9 overflow-hidden rounded-lg bg-ice">
                  {res?.samples.map((s, i) => (
                    <button key={i} title={`${fmt(s.t)} · ${LABEL[s.kind].t}`} onClick={() => seek(vid.current, s.t)}
                      className={`h-full flex-1 border-r border-white/40 ${LABEL[s.kind].c} hover:opacity-70`} />
                  ))}
                  {busy && <motion.div className="absolute inset-y-0 left-0 bg-steel/30" style={{ width: `${pct * 100}%` }} />}
                  {res && <span className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow" style={{ left: `${(now / res.dur) * 100}%` }} />}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-slate2">
                  {Object.entries(LABEL).map(([k, v]) => <span key={k} className="flex items-center gap-1.5"><i className={`inline-block h-2.5 w-2.5 rounded-sm ${v.c}`} />{v.t}</span>)}
                </div>
              </div>

              <AnimatePresence>
                {res && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: easeOut }} className="mt-6 border-t border-line pt-5">
                    <p className={`text-[20px] font-bold tracking-tight ${verdict === "good" ? "text-green" : "text-ink"}`}>
                      {verdict === "good" ? "Good to upload." : "Worth fixing before you press Done:"}
                    </p>
                    <ul className="mt-3 space-y-3">
                      {short && (
                        <li className="flex gap-3 text-[15px] leading-relaxed">
                          <i className="mt-2 inline-block h-2.5 w-2.5 shrink-0 rounded-sm bg-steel" />
                          <span><b>Too short for this home.</b> {fmt(res.dur)} for {size.toLocaleString()} sq ft. Aim for about a minute per 300 sq ft, around {fmt(expected)} here, and open every cabinet and closet on the way.</span>
                        </li>
                      )}
                      {res.spans.map((s, i) => (
                        <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                          <i className={`mt-2 inline-block h-2.5 w-2.5 shrink-0 rounded-sm ${LABEL[s.kind].c}`} />
                          <span>
                            <button onClick={() => seek(vid.current, s.start)} className="mono mr-1 text-[13px] text-steel2 underline underline-offset-2">{fmt(s.start)}–{fmt(s.end)}</button>
                            <b>{LABEL[s.kind].t}.</b> {ADVICE[s.kind]}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-slate2">
              How it works: it samples four frames a second at a small size and measures brightness, sharpness and how much the picture changes between frames.
              The advice lines come from your recording guide.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
