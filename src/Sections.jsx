import { Reveal, Arrow } from "./motion.jsx";
import { MAIL, REPO, CHECKED, SEARCHES, HEADERS, FIX_CODE, TEST_OUT, ROLE } from "./data.js";

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-ink px-4 py-2 text-center text-[12.5px] font-medium text-white">
      <span className="sm:hidden">Job sample by Dhruv Paleja · not RapidEye's site</span>
      <span className="hidden sm:inline">A job sample by Dhruv Paleja for RapidEye's Customer Success Engineer role. Not RapidEye's site, not affiliated.</span>
    </div>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-[34px] z-40 border-b border-line bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <img src="./img/logo.png" alt="" className="h-7 w-7" />
          <span className="text-[17px] font-medium">RapidEye</span>
          <span className="truncate text-[13px] text-slate2">× Dhruv Paleja</span>
        </a>
        <nav className="hidden items-center gap-7 text-[14.5px] text-slate md:flex">
          <a href="#copy" className="hover:text-ink">The copy</a>
          <a href="#fix" className="hover:text-ink">The fix</a>
          <a href="#preflight" className="hover:text-ink">Video check</a>
          <a href="#role" className="hover:text-ink">Role</a>
        </nav>
        <a href={MAIL} className="btn shrink-0 bg-steel !py-2 text-[14px] text-white hover:bg-steel2">Email Dhruv</a>
      </div>
    </header>
  );
}

const PHOTOS = [
  ["brightwater-barstools.jpg", "Barstools · Brightwater Residences"],
  ["thousandhills-nightstand.jpg", "Nightstand · Thousand Hills"],
  ["broken-glass-deck-after.jpg", "Hot tub deck · broken glass"],
  ["youtoocanhost-dryer-door.jpg", "Dryer door · You Too Can Host"],
];

export function Marquee() {
  const row = [...PHOTOS, ...PHOTOS, ...PHOTOS];
  return (
    <section aria-label="Turnover photos from RapidEye's site" className="border-y border-line bg-ice py-8">
      <p className="mx-auto mb-5 max-w-[1240px] px-5 text-[14px] text-slate sm:px-8">The photos your customers already send you. Every check on this page starts from them.</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <div className="marq flex w-max gap-4 pl-4">
          {row.map(([f, c], i) => (
            <figure key={i} className="w-[220px] shrink-0 sm:w-[260px]">
              <img src={`./img/${f}`} alt={c} loading="lazy" className="block aspect-[4/3] w-full rounded-xl object-cover" />
              <figcaption className="mt-2 text-[12.5px] text-slate2">{c}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Copy() {
  return (
    <section id="copy">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <Reveal className="max-w-[820px]">
          <p className="text-[14px] font-medium text-steel2">What I found</p>
          <h2 className="kin mt-3 text-[clamp(2.2rem,5vw,4.2rem)]">Two searches. Twelve links. All to the copy.</h2>
          <p className="mt-6 max-w-[640px] text-[16.5px] leading-relaxed text-slate">
            rapideye-seo-tools.pages.dev serves your whole site, blog, tools and research. It answers every page and tells crawlers to index it.
            Its canonical tags do point home, and Google treats those as a hint. But the web search I ran, the kind AI answers are built on, listed the copy every time.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
          {SEARCHES.map((s, si) => (
            <Reveal key={si} delay={si * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-white">
                <p className="mono border-b border-line px-5 py-3.5 text-[12px] text-slate2">search: {s.q}</p>
                <ul className="divide-y divide-line">
                  {s.hits.map(([t, p]) => (
                    <li key={p} className="px-5 py-3.5 transition-colors hover:bg-ice2">
                      <p className="mono truncate text-[11.5px]"><span className="text-red">rapideye-seo-tools.pages.dev</span><span className="text-slate2">{p}</span></p>
                      <p className="mt-1 text-[15px] font-semibold leading-snug text-[#1a0dab]">{t}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[620px] text-left text-[15px]">
              <thead className="bg-ice2 text-[12.5px] uppercase tracking-[0.06em] text-slate2">
                <tr><th className="px-5 py-3 font-medium">Checked {CHECKED}</th><th className="px-5 py-3 font-medium text-red">rapideye-seo-tools.pages.dev</th><th className="px-5 py-3 font-medium text-steel2">rapideyeinspections.com</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {HEADERS.map(([k, a, b]) => (
                  <tr key={k} className="hover:bg-ice2"><td className="px-5 py-3.5 font-semibold">{k}</td><td className="mono px-5 py-3.5 text-[13.5px]">{a}</td><td className="mono px-5 py-3.5 text-[13.5px]">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Fix() {
  return (
    <section id="fix" className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:py-28 [&>*]:min-w-0">
        <Reveal>
          <p className="text-[14px] font-medium text-steel">The fix</p>
          <h2 className="kin mt-3 text-[clamp(2.2rem,5vw,4rem)]">Send the copy home with a 301.</h2>
          <p className="mt-6 text-[16.5px] leading-relaxed text-white/75">
            One Pages Function in the project that serves the copy. Every path on rapideye-seo-tools.pages.dev moves to the same path on your domain, so any link
            or citation it has earned comes with it.
          </p>
          <p className="mt-4 text-[16.5px] leading-relaxed text-white/75">
            It only matches the exact pages.dev name, so preview deploys on their own subdomains keep working.
          </p>
          <a href={REPO} target="_blank" rel="noreferrer" className="btn mt-8 bg-steel text-white hover:bg-steel2">The code and tests <Arrow className="h-4 w-4" /></a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#11163a]">
            <pre className="mono scroll-thin overflow-x-auto px-5 py-5 text-[12.5px] leading-[1.7] text-white/85" data-lenis-prevent>{FIX_CODE}</pre>
            <pre className="mono scroll-thin overflow-x-auto border-t border-white/15 bg-black/25 px-5 py-4 text-[12px] leading-[1.7] text-green-300" data-lenis-prevent>{TEST_OUT}</pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Role() {
  return (
    <section id="role">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:py-28 [&>*]:min-w-0">
        <Reveal>
          <p className="text-[14px] font-medium text-steel2">Customer Success Engineer · remote</p>
          <h2 className="kin mt-3 text-[clamp(2.2rem,5vw,4rem)]">Why I'd be good at this.</h2>
          <p className="mt-6 text-[16.5px] leading-relaxed text-slate">I'm Dhruv, a web engineer and SEO from Mumbai. Your customers film homes on their phones. Most problems start there, and they're easy to fix early.</p>
        </Reveal>
        <div className="border-t border-ink">
          {ROLE.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.05}>
              <div className="grid gap-1.5 border-b border-line py-5 sm:grid-cols-[230px_1fr] sm:gap-6 [&>*]:min-w-0">
                <p className="text-[16.5px] font-bold">{k}</p>
                <p className="text-[15.5px] leading-relaxed text-slate">{v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="haze relative overflow-hidden border-t border-line">
      <div className="relative mx-auto max-w-[1240px] px-5 py-24 text-center sm:px-8 lg:py-32">
        <Reveal>
          <h2 className="kin mx-auto max-w-[900px] text-[clamp(2.6rem,6.4vw,5.4rem)]">Want the copy pointed home this week?</h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-relaxed text-slate">
            Happy to ship the redirect, wire the video check into your recorder, or start on whatever your customers ask about most.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={MAIL} className="btn bg-steel text-white hover:bg-steel2">chindhru@gmail.com <Arrow className="h-4 w-4" /></a>
            <a href={REPO} target="_blank" rel="noreferrer" className="btn border border-line bg-white text-ink hover:border-ink">The code on GitHub</a>
          </div>
          <p className="mt-14 text-[12.5px] text-slate2">Made by Dhruv Paleja as a job sample. Searches and checks run on {CHECKED}. Photos are from rapideyeinspections.com. Not affiliated with RapidEye.</p>
        </Reveal>
      </div>
    </section>
  );
}
