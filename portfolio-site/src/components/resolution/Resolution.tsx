"use client";
// Homepage: "full resolution". The whole page sits on one LED video wall (lib/patterns/led-wall, a
// shader written for this site). Client work plays on it as glowing diodes.
//  - hero: the wall starts as a dozen huge cells of colour. Scrolling shrinks the cells until the
//    picture is a sharp client site. The cursor is a lens onto the full-resolution picture.
//  - statement: words fill in as you read, the wall falls back to ambient colour
//  - work: a sticky index. The row in the middle is the one on the wall (lib/patterns/sticky-index)
//  - numbers set in dot-matrix (lib/patterns/count-up)
//  - please touch: the working exhibits from the gallery build (components/gallery/Exhibits)
//  - process: four steps named for resolutions, each preview sharper than the last
//  - questions on glass, then the wall becomes a ticker that says what to do next
// Type: Instrument Serif for display, Inter Tight for interface, JetBrains Mono for readouts.
import React, { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product, Client } from "@/data/projects";
import { makeLedWall, type LedWall } from "@/lib/patterns/led-wall";
import { countUp } from "@/lib/patterns/count-up";
import { lineRise } from "@/lib/patterns/line-rise";
import { makeDotCursor } from "@/lib/patterns/dot-cursor";
import Exhibits from "../gallery/Exhibits";

gsap.registerPlugin(ScrollTrigger);

type Props = { products: Product[]; clients: Client[]; email: string; calendly: string; children?: ReactNode };

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const CELL0 = 104, CELL1 = 3; // hero: cell size (css px) at the top, and once it is sharp

const SAY = "Most websites ship blurry. The idea was sharp and the result is not. I take a business from a rough idea to full resolution: strategy, design, code and everything after. One person, from the first call to launch.";
// Same figures and wording as the live site and SQWAD's published TheHoopGang case study.
const NUMS: { n: number; pre?: string; suf?: string; dec?: number; t: string }[] = [
  { n: 20, suf: "+", t: "products and sites shipped" },
  { n: 500, pre: "$", suf: "K+", t: "creator-attributed revenue tracked on SQWAD" },
  { n: 50, suf: "+", t: "creators run through the HoopGang portal" },
  { n: 3.7, suf: "x", dec: 1, t: "return on ad spend across 759 creator ads, from SQWAD's published TheHoopGang case study" },
];
const fmtNum = (x: (typeof NUMS)[number]) => `${x.pre ?? ""}${x.n.toLocaleString("en-US", { minimumFractionDigits: x.dec ?? 0 })}${x.suf ?? ""}`;
// res: how many pixels wide the step's preview is drawn (0 = the real picture)
const STEPS = [
  { r: "144p", res: 14, t: "Intro call", d: "We talk goals, audience and budget. You leave knowing exactly what we would build." },
  { r: "480p", res: 44, t: "Direction", d: "A design direction and page plan before any code is written, so nothing is a surprise." },
  { r: "1080p", res: 150, t: "Build", d: "Development with live progress links you can click through as the site comes together." },
  { r: "4K", res: 0, t: "Launch", d: "Speed and SEO checks, launch, and support once you are live." },
];
const FAQS = [
  { q: "How much does a website cost?", a: "It depends on the scope. Every project gets a clear quote after a short intro call, before any work starts." },
  { q: "How long does it take?", a: "It depends on the size of the project. We agree on a timeline on the intro call, and you get progress links the whole way." },
  { q: "Who will I actually work with?", a: "Me. No account managers or hand-offs. The person you talk to is the person designing and building your site." },
  { q: "Can you fix or redesign the site I already have?", a: "Yes. I audit what you have, keep what works, and rebuild the rest so it is fast and easy to grow." },
];
// wall settings per section: cell (css px per diode), brightness, and whether the diodes shimmer
const ZONES: Record<string, { cell: number; dim: number; live?: boolean }> = {
  say: { cell: 58, dim: 0.3 }, work: { cell: 6, dim: 0.66 }, nums: { cell: 36, dim: 0.26 }, touch: { cell: 74, dim: 0.14 },
  proc: { cell: 24, dim: 0.24 }, faq: { cell: 92, dim: 0.2 }, exit: { cell: 11, dim: 0.95, live: true },
};

/** the strip the wall scrolls at the end */
function tickerStrip(fam: string) {
  const c = document.createElement("canvas"); c.width = 2560; c.height = 640;
  const g = c.getContext("2d")!;
  g.fillStyle = "#08080a"; g.fillRect(0, 0, c.width, c.height);
  g.textBaseline = "middle"; g.textAlign = "left";
  try { (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "-6px"; } catch { /* older browsers */ }
  for (let k = 0; k < 2; k++) {
    const x = k * 1280;
    g.fillStyle = "#f6f4ee"; g.font = `700 150px ${fam}`;
    g.fillText("START A PROJECT", x + 40, 238);
    g.fillStyle = "#ff3b1f"; g.beginPath(); g.arc(x + 1205, 238, 30, 0, Math.PI * 2); g.fill();
  }
  return c;
}

export default function Resolution({ products, clients, email, calendly, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [showing, setShowing] = useState(0);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const ans = useRef<(HTMLDivElement | null)[]>([]);
  const [hs, setHs] = useState<number[]>([]);

  const film = [
    ...clients.map((c) => ({ name: `${c.name}${c.accent}`, img: c.image, url: c.url as string | undefined, kind: "Client site", desc: c.desc })),
    ...products.map((p) => ({ name: p.title, img: p.kind === "nom" ? "/work/nom-frame.jpg" : p.image!, url: p.url, kind: "My own product", desc: p.tag })),
  ];
  // the hero reel opens on the darker, richer pieces: they read best as light
  const REEL = ["PacificHarbor", "New YorkNook", "LACEUP", "SCOPROCreators", "VenCare", "Astiglow", "ArtisticPrinting", "SQWAD", "SerenityInstitute", "TheHoopGang"]
    .map((n) => film.findIndex((f) => f.name === n)).filter((i) => i >= 0);
  const reelOrder = REEL.length ? REEL : film.map((_, i) => i);
  const now = film[reelOrder[showing % reelOrder.length]];
  const act = film[active % film.length];

  useEffect(() => {
    const measure = () => setHs(ans.current.map((el) => el?.scrollHeight ?? 0));
    measure();
    const ro = new ResizeObserver(measure);
    ans.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    R.classList.add("is-js");

    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis?.destroy(); });
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      const t = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (t === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else if (typeof t === "number") scrollTo({ top: 0 }); else t.scrollIntoView();
    };
    R.addEventListener("click", onAnchor);
    kills.push(() => R.removeEventListener("click", onAnchor));

    /* ---------- the wall ---------- */
    const wall: LedWall | null = RM ? null : makeLedWall(canvas.current!);
    if (!wall) R.classList.add("no-wall");
    kills.push(() => wall?.kill());
    const imgs = new Map<string, HTMLImageElement>();
    const load = (src: string) => new Promise<HTMLImageElement>((res) => {
      const got = imgs.get(src); if (got?.complete && got.naturalWidth) return res(got);
      const im = got ?? new Image(); im.decoding = "async";
      im.addEventListener("load", () => res(im), { once: true }); im.addEventListener("error", () => res(im), { once: true });
      if (!got) { imgs.set(src, im); im.src = src; }
    });
    let ticker: HTMLCanvasElement | null = null;
    let onWall = "", req = 0, filmI = 0, workI = 0, zone = "hero", heroP = 0, lastPt: [number, number] | null = null;
    const put = async (key: string, opts: { instant?: boolean; duration?: number } = {}) => {
      if (!wall || key === onWall) return;
      onWall = key; const my = ++req;
      if (key === "ticker") {
        if (!ticker) {
          const fam = getComputedStyle(R).getPropertyValue("--f-display").trim() || "sans-serif";
          try { await document.fonts.load(`700 150px ${fam}`); } catch { /* use what is loaded */ }
          ticker = tickerStrip(fam);
        }
        if (my === req) wall.setImage(ticker, { ticker: true, duration: 1.3 });
        return;
      }
      const im = await load(key);
      if (my === req && alive && im.naturalWidth) wall.setImage(im, opts);
    };
    // what the wall should be doing right now, from the section under the reader and the hero's progress
    const meter = R.querySelector<HTMLElement>(".rs-meter b")!, bar = R.querySelector<HTMLElement>(".rs-meter i")!;
    const sync = () => {
      if (!wall) return;
      if (zone === "hero") {
        const k = clamp(heroP / 0.8);
        wall.set({ cell: CELL0 * Math.pow(CELL1 / CELL0, k), dim: 0.62 + 0.38 * smooth(k), focus: heroP > 0.8 ? 1 : 0, ticker: 0, live: true });
        put(film[reelOrder[filmI]].img);
      } else {
        if (lastPt) wall.lens(lastPt[0], lastPt[1], zone === "exit", 120);
        const z = ZONES[zone] ?? ZONES.say;
        wall.set({ cell: z.cell, dim: z.dim, focus: 0, ticker: zone === "exit" ? 0.03 : 0, live: !!z.live });
        if (zone === "exit") put("ticker");
        else if (zone === "work") put(film[workI].img, { duration: 0.75 });
        else if (onWall === "ticker" || !onWall) put(film[workI].img);
      }
    };
    put(film[reelOrder[0]].img, { instant: true });
    // warm the rest of the reel once the page is settled
    const warm = setTimeout(() => film.forEach((f) => load(f.img)), 2500);
    kills.push(() => clearTimeout(warm));

    /* hero: scroll is resolution */
    const hero = R.querySelector<HTMLElement>(".rs-hero")!;
    const applyHero = (p: number) => {
      heroP = p;
      R.style.setProperty("--hp", p.toFixed(4));
      R.style.setProperty("--title", (1 - clamp((p - 0.3) / 0.28)).toFixed(3));
      R.style.setProperty("--cap", clamp((p - 0.66) / 0.16).toFixed(3));
      const pct = Math.round(clamp(p / 0.8) * 100);
      meter.textContent = pct >= 100 ? "Full res" : `${pad(Math.max(1, pct))}%`;
      bar.style.transform = `scaleX(${clamp(p / 0.8).toFixed(3)})`;
      R.classList.toggle("is-sharp", p > 0.8);
      if (zone === "hero") sync();
    };
    const hst = ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom bottom", onUpdate: (s) => applyHero(s.progress), onRefresh: (s) => applyHero(s.progress) });
    kills.push(() => hst.kill());
    // the reel keeps playing on the wall while you are in the hero
    const reel = setInterval(() => {
      if (zone !== "hero" || document.hidden) return;
      filmI = (filmI + 1) % reelOrder.length; setShowing(filmI); sync();
    }, 4600);
    kills.push(() => clearInterval(reel));

    /* which section is under the reader */
    const zones = [...R.querySelectorAll<HTMLElement>("[data-zone]")];
    let zraf = 0;
    const findZone = () => {
      zraf = 0;
      const mid = innerHeight * 0.55;
      let z = zone;
      for (const el of zones) { const b = el.getBoundingClientRect(); if (b.top <= mid && b.bottom > mid) { z = el.dataset.zone!; break; } }
      if (z !== zone) { zone = z; R.dataset.zone = z; sync(); }
    };
    const onScroll = () => { if (!zraf) zraf = requestAnimationFrame(findZone); };
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => { removeEventListener("scroll", onScroll); cancelAnimationFrame(zraf); });
    R.dataset.zone = zone;

    /* the lens: in the hero and at the exit the cursor shows the sharp picture under the diodes */
    if (fine && wall) {
      const mv = (e: PointerEvent) => { lastPt = [e.clientX, e.clientY]; wall.lens(e.clientX, e.clientY, zone === "hero" || zone === "exit", zone === "exit" ? 120 : 170); };
      addEventListener("pointermove", mv);
      kills.push(() => removeEventListener("pointermove", mv));
    }

    /* statement: words fill in as they pass */
    const say = R.querySelector<HTMLElement>(".rs-say-text")!;
    const words = [...say.querySelectorAll<HTMLElement>("span")];
    if (!RM) {
      const st = ScrollTrigger.create({
        trigger: say, start: "top 82%", end: "bottom 42%",
        onUpdate: (s) => { const x = s.progress * (words.length + 4); words.forEach((w, i) => { w.style.opacity = (0.16 + 0.84 * clamp(x - i)).toFixed(2); }); },
      });
      words.forEach((w) => { w.style.opacity = "0.16"; });
      kills.push(() => st.kill());
    }

    /* work: the row in the middle of the index is the one on the wall */
    const work = R.querySelector<HTMLElement>(".rs-work")!;
    const wst = ScrollTrigger.create({
      trigger: work, start: "top top", end: "bottom bottom",
      onUpdate: (s) => {
        const i = Math.min(film.length - 1, Math.floor(s.progress * film.length));
        if (i !== workI) { workI = i; setActive(i); if (zone === "work") sync(); }
      },
    });
    kills.push(() => wst.kill());

    /* numbers, titles */
    if (!RM) kills.push(countUp(R.querySelector<HTMLElement>(".rs-nums")!, { duration: 1.8, threshold: 0.5 }));
    kills.push(lineRise(R, { selector: "[data-rise]", duration: 1.15, amount: 0.16, enter: 0.9 }));

    /* process: the same picture, drawn at each step's resolution */
    load(film[0].img).then((im) => {
      if (!alive || !im.naturalWidth) return;
      R.querySelectorAll<HTMLCanvasElement>("canvas[data-res]").forEach((c) => {
        const w = +c.dataset.res!; c.width = w; c.height = Math.round(w * 0.625);
        const g = c.getContext("2d")!; g.imageSmoothingEnabled = true; g.drawImage(im, 0, 0, c.width, c.height);
      });
    });

    /* reveals */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    R.querySelectorAll(".rs-rise").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    if (fine && !RM) { const cur = makeDotCursor(R, { color: "#fff", zIndex: 95 }); kills.push(() => cur.kill()); }

    R.classList.add("is-ready");
    document.fonts.ready.then(() => { if (alive) { ScrollTrigger.refresh(); findZone(); } });
    return () => { alive = false; kills.forEach((k) => k()); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="rs" ref={root} id="top">
      <canvas ref={canvas} className="rs-wall" aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="rs-still" src={film[0].img} alt="" aria-hidden />

      <header className="rs-nav glass">
        <a href="#top" className="rs-mark">Thomas <em>Osayi</em></a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="/start" className="rs-btn rs-btn-s">Start a project</a>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section className="rs-hero" data-zone="hero" aria-label="Introduction">
          <div className="rs-stage">
            <h1 className="rs-sr">Thomas Osayi, web designer and developer in Los Angeles. Custom websites, online stores, booking systems, client portals and web apps.</h1>
            <div className="rs-title" aria-hidden>
              <p className="rs-t1">Websites at</p>
              <p className="rs-t2"><em>full resolution.</em></p>
            </div>
            <div className="rs-hero-foot">
              <div className="rs-hero-copy">
                <p>Thomas Osayi designs and builds websites, stores, booking systems and client portals for businesses that refuse to look average.</p>
                <div className="rs-ctas">
                  <a href="/start" className="rs-btn">Start a project</a>
                  <a href={calendly} target="_blank" rel="noopener" className="rs-btn rs-btn-glass">Book an intro call</a>
                </div>
              </div>
              <div className="rs-meter glass" aria-hidden>
                <span>Resolution</span><b>01%</b>
                <u><i /></u>
                <em>Scroll to sharpen</em>
              </div>
            </div>
            <a className="rs-now glass" href={now.url ?? "#work"} target={now.url ? "_blank" : undefined} rel="noopener" data-cursor-label="Visit">
              <span className="rs-k"><i /> On the wall</span>
              <b key={showing}>{now.name}</b>
              <span className="rs-now-host">{now.url ? host(now.url) : "Private build"} ↗</span>
            </a>
          </div>
        </section>

        {/* ---------- statement ---------- */}
        <section className="rs-say" data-zone="say" aria-label="What I do">
          <p className="rs-say-text" aria-label={SAY}>
            {SAY.split(" ").map((w, i) => <span key={i} aria-hidden>{w} </span>)}
          </p>
          <div className="rs-ctas rs-rise">
            <a href="/start" className="rs-btn">Start a project</a>
            <a href={calendly} target="_blank" rel="noopener" className="rs-btn rs-btn-glass">Book an intro call</a>
          </div>
        </section>

        {/* ---------- work index ---------- */}
        <section id="work" className="rs-work" data-zone="work" aria-label="Selected work" style={{ height: `${film.length * 30 + 100}vh` }}>
          <div className="rs-work-stage">
            <h2 className="rs-h2 rs-work-h">Selected <em>work</em></h2>
            <div className="rs-list-mask">
              <ol className="rs-list" style={{ ["--i" as string]: active }}>
                {film.map((f, i) => (
                  <li key={f.name} className={i === active ? "is-on" : ""}>
                    <a href={f.url ?? "#work"} target={f.url ? "_blank" : undefined} rel="noopener" data-cursor-label={f.url ? "Visit" : undefined}>
                      <span>{pad(i + 1)}</span><b>{f.name}</b>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="rs-card glass" aria-live="polite">
              <span className="rs-k"><i /> {act.kind} · {pad(active + 1)} / {pad(film.length)}</span>
              <b key={active}>{act.name}</b>
              <p key={`d${active}`}>{act.desc}</p>
              {act.url
                ? <a href={act.url} target="_blank" rel="noopener" className="rs-link">{host(act.url)} ↗</a>
                : <span className="rs-link is-off">Private build</span>}
            </aside>
          </div>
        </section>

        {/* ---------- numbers ---------- */}
        <section className="rs-nums" data-zone="nums" aria-label="By the numbers">
          <h2 className="rs-h2" data-rise>By the <em>numbers</em></h2>
          <div className="rs-nums-grid">
            {NUMS.map((x) => (
              <div key={x.t} className="glass rs-rise">
                <b data-count={x.n} data-pre={x.pre} data-suf={x.suf} data-dec={x.dec}>{fmtNum(x)}</b>
                <span>{x.t}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- please touch ---------- */}
        <div className="wk rs-wk" data-zone="touch">
          <Exhibits clients={clients} />
        </div>

        {/* ---------- process ---------- */}
        <section id="process" className="rs-proc" data-zone="proc" aria-label="Process">
          <h2 className="rs-h2" data-rise>From a rough idea<br />to <em>full resolution.</em></h2>
          <ol className="rs-steps">
            {STEPS.map((s, i) => (
              <li key={s.t} className="glass rs-rise" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="rs-step-pic">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {s.res ? <canvas data-res={s.res} aria-hidden /> : <img src={film[0].img} alt="" loading="lazy" />}
                  <span>{s.r}</span>
                </div>
                <span className="rs-k">Step {pad(i + 1)}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- questions ---------- */}
        <section className="rs-faq" data-zone="faq" aria-label="Questions">
          <div className="rs-faq-head">
            <h2 className="rs-h2" data-rise>Ask <em>anything.</em></h2>
            <p className="rs-rise">Not on the list? <a href={`mailto:${email}`} className="rs-link">{email}</a></p>
          </div>
          <div className="rs-faq-list glass rs-rise">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`rs-qa${open === i ? " is-open" : ""}`}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><em aria-hidden>{pad(i + 1)}</em><span>{f.q}</span><i aria-hidden /></button>
                <div className="rs-qa-a" style={{ height: open === i ? (hs[i] ?? "auto") : 0 }}>
                  <div ref={(el) => { ans.current[i] = el; }}><p>{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- the ticker ---------- */}
        <section id="contact" className="rs-exit" data-zone="exit" aria-label="Contact">
          <h2 className="rs-sr">Start a project</h2>
          <div className="rs-exit-card glass rs-rise">
            <p>Your business, <em>at full resolution.</em></p>
            <div className="rs-ctas">
              <a href="/start" className="rs-btn">Start a project</a>
              <a href={calendly} target="_blank" rel="noopener" className="rs-btn rs-btn-glass">Book an intro call</a>
            </div>
            <a href={`mailto:${email}`} className="rs-link">{email}</a>
          </div>
        </section>
      </main>

      {children}
    </div>
  );
}
