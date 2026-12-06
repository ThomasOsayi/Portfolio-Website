"use client";
// Homepage: "the screening room". The work is shown the way a gallery shows a film.
//  - hero: a white gallery room in a black void (lib/patterns/gallery-room) whose screen plays the client
//    sites; a "now showing" caption follows the film, the camera leans with the pointer and lifts on scroll
//  - statement: lines that ink in as you read (lib/patterns/line-fill)
//  - work: a sticky full-screen stage where client names queue on the right and hand over one per scroll
//    step while each site wipes up behind (lib/patterns/name-stack)
//  - services: a list that sticks at a line and hands each item to a twin on the left (lib/patterns/scale-handoff)
//  - products: two rows of screenshots sliding opposite ways (lib/patterns/counter-rows)
//  - programme, questions, and a closing call; dot cursor (lib/patterns/dot-cursor)
// Copy and project data come from data/projects.ts.
import React, { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product, Client } from "@/data/projects";
import { nameStack } from "@/lib/patterns/name-stack";
import { scaleHandoff } from "@/lib/patterns/scale-handoff";
import { lineFill } from "@/lib/patterns/line-fill";
import { counterRows } from "@/lib/patterns/counter-rows";
import { makeDotCursor } from "@/lib/patterns/dot-cursor";
import type { Room } from "@/lib/patterns/gallery-room";

gsap.registerPlugin(ScrollTrigger);

type Props = { products: Product[]; clients: Client[]; email: string; calendly: string; children?: ReactNode };

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");

const SERVICES = ["Brand websites", "E-commerce stores", "Booking systems", "Client portals", "Web apps", "SEO and speed", "Redesigns", "Site rescues"];
const SERVICE_DETAIL = [
  { t: "Websites", d: "Custom marketing sites designed from a blank page, built to load fast, rank and turn visitors into booked calls." },
  { t: "Stores", d: "E-commerce that feels like your brand instead of a theme, with product pages built to sell." },
  { t: "Systems", d: "Booking, ordering, quotes, client portals and dashboards built around how your business runs." },
  { t: "Rescues", d: "Slow, dated or AI-built site falling apart? I audit it, keep what works and rebuild the rest properly." },
];
const PROGRAMME = [
  { t: "Intro call", d: "We talk goals, audience and budget. You leave knowing exactly what we would build." },
  { t: "Direction", d: "A design direction and page plan before any code is written, so nothing is a surprise." },
  { t: "Build", d: "Development with live progress links you can click through as the site comes together." },
  { t: "Premiere", d: "Speed and SEO checks, launch, and support once you are live." },
];
const FAQS = [
  { q: "How much does a website cost?", a: "It depends on the scope. Every project gets a clear quote after a short intro call, before any work starts." },
  { q: "How long does it take?", a: "It depends on the size of the project. We agree on a timeline on the intro call, and you get progress links the whole way." },
  { q: "Who will I actually work with?", a: "Me. No account managers or hand-offs. The person you talk to is the person designing and building your site." },
  { q: "Can you fix or redesign the site I already have?", a: "Yes. I audit what you have, keep what works, and rebuild the rest so it is fast and easy to grow." },
];

export default function Screening({ products, clients, email, calendly, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [showing, setShowing] = useState(0);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const [mode, setMode] = useState<"init" | "gl" | "still">("init");
  const ans = useRef<(HTMLDivElement | null)[]>([]);
  const [hs, setHs] = useState<number[]>([]);

  // the film on the screen: client sites first, then products
  const reel = [
    ...clients.map((c) => ({ name: `${c.name}${c.accent}`, img: c.image, url: c.url as string | undefined })),
    ...products.filter((p) => p.image).map((p) => ({ name: p.title, img: p.image!, url: p.url })),
  ];
  const now = reel[showing % reel.length];
  const cur = clients[active];
  const rowA = [products[0], clients[1], products[1], clients[4], products[2]].filter(Boolean);
  const rowB = [clients[5], products[4], clients[0], clients[6], clients[3]].filter(Boolean);
  const imgOf = (x: Product | Client) => ("image" in x && x.image ? x.image : "");
  const sizes = [[640, 400], [480, 300], [560, 350], [420, 262], [600, 375]];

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

    /* smooth scroll driven by gsap's ticker so ScrollTrigger stays in sync */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis?.destroy(); });
    }
    const go = (t: HTMLElement | number) => { if (lenis) lenis.scrollTo(t, { duration: 1.5 }); else scrollTo({ top: typeof t === "number" ? t : t.getBoundingClientRect().top + scrollY, behavior: "smooth" }); };
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      const t = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (t === null) return;
      e.preventDefault(); go(t);
    };
    R.addEventListener("click", onAnchor);
    kills.push(() => R.removeEventListener("click", onAnchor));

    /* nav: solid once past the hero */
    const nav = R.querySelector(".sr-nav") as HTMLElement;
    const onS = () => nav.classList.toggle("is-solid", scrollY > innerHeight * 0.8);
    addEventListener("scroll", onS, { passive: true }); onS();
    kills.push(() => removeEventListener("scroll", onS));

    /* hero: the gallery room */
    let room: Room | null = null;
    let gl = true;
    try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; }
    if (!gl) { setMode("still"); R.classList.add("is-ready"); }
    else {
      setMode("gl");
      (async () => {
        const { makeRoom } = await import("@/lib/patterns/gallery-room");
        if (!alive) return;
        room = await makeRoom(canvas.current!, { images: reel.map((r) => r.img), grade: null, shot: 3.6, still: RM, onShot: (i) => setShowing(i) });
        if (!alive) { room.kill(); return; }
        room.start(false, true);
        R.classList.add("is-ready");
        const onScroll = () => room?.setScroll(innerWidth >= 768 ? scrollY / Math.min(innerHeight * 1.2, 800) : 0);
        addEventListener("scroll", onScroll, { passive: true });
        const onMove = (e: PointerEvent) => room?.pointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
        if (fine) addEventListener("pointermove", onMove);
        kills.push(() => { removeEventListener("scroll", onScroll); removeEventListener("pointermove", onMove); room?.kill(); });
      })();
    }

    /* statement inks in line by line */
    kills.push(lineFill(R.querySelector<HTMLElement>(".sr-statement")!, { selector: "p", dim: "rgba(242,242,240,.16)", ink: "#f2f2f0", start: "top 75%", end: "bottom 45%" }));

    /* work: name stack */
    const hero = R.querySelector<HTMLElement>(".sr-stack")!;
    const assets = [...R.querySelectorAll<HTMLElement>(".sr-asset")];
    const ns = nameStack({
      hero,
      triggers: [...R.querySelectorAll<HTMLElement>(".sr-trigger")],
      titles: [...R.querySelectorAll<HTMLElement>(".sr-title")],
      rest: [...R.querySelectorAll<HTMLElement>(".sr-rest-item")],
      assets: assets.map((wrap) => ({ wrap, fig: wrap.firstElementChild as HTMLElement })),
      onActive: (i) => { setActive(i); assets.forEach((a, k) => (a.dataset.on = Math.abs(k - i) <= 1 ? "1" : "0")); },
      // only settle while the stage actually fills the screen (the pattern assumes it is the page hero)
      snapTo: (el) => { const r = hero.getBoundingClientRect(); if (r.top <= 1 && r.bottom >= innerHeight - 1) go(el.getBoundingClientRect().top + scrollY); },
    });
    kills.push(() => ns.kill());

    /* services: scale handoff */
    kills.push(scaleHandoff({
      left: [...R.querySelectorAll<HTMLElement>(".sr-svc-left li")],
      right: [...R.querySelectorAll<HTMLElement>(".sr-svc-right li > span")],
      markers: [...R.querySelectorAll<HTMLElement>(".sr-svc-mark li")],
      line: 0.52,
    }));

    /* products: counter rows */
    if (!RM) kills.push(counterRows(R.querySelector<HTMLElement>(".sr-rows")!, { rows: ".sr-row", photo: "img", firstDir: -1 }));

    /* reveals */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    R.querySelectorAll(".sr-rise").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    /* cursor */
    if (fine && !RM) {
      const cur = makeDotCursor(R, { color: "#f2f2f0", dark: "#050505", zIndex: 90 });
      kills.push(() => cur.kill());
    }

    document.fonts.ready.then(() => { if (!alive) return; ns.play(); ScrollTrigger.refresh(); });

    return () => { alive = false; kills.forEach((k) => k()); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`sr sr-${mode}`} ref={root} id="top">
      <header className="sr-nav">
        <a href="#top" className="sr-mark">Thomas Osayi</a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#programme">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="/start" className="sr-btn sr-btn-sm" data-cursor="ring"><i />Start a project<i /></a>
      </header>

      <main>
        {/* hero: the room */}
        <section className="sr-hero">
          <canvas ref={canvas} className="sr-canvas" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {mode === "still" && <img className="sr-still" src={reel[0].img} alt="" />}
          <div className="sr-hero-copy">
            <p className="sr-label">Web design and development · Los Angeles</p>
            <h1 className="sr-h1">
              <span className="sr-l"><span>Be the best</span></span>
              <span className="sr-l"><span>in the room.</span></span>
              <span className="sr-sr"> Thomas Osayi, web designer and developer in Los Angeles</span>
            </h1>
            <p className="sr-hero-sub">Custom websites, stores and web apps for businesses that refuse to look average. Designed and built by one person, from the first call to launch.</p>
            <div className="sr-ctas">
              <a href="/start" className="sr-btn" data-cursor="ring"><i />Start a project<i /></a>
              <a href={calendly} target="_blank" rel="noopener" className="sr-btn sr-btn-ghost" data-cursor="ring"><i />Book an intro call<i /></a>
            </div>
          </div>
          <a className="sr-now" href={now.url ?? "#work"} target={now.url ? "_blank" : undefined} rel="noopener" data-cursor="ring" data-cursor-label="Visit">
            <span className="sr-label"><i /> Now showing</span>
            <b key={showing}>{now.name}</b>
            <span className="sr-now-host">{now.url ? host(now.url) : "Private build"}</span>
          </a>
          <p className="sr-scroll sr-label" aria-hidden>Scroll</p>
        </section>

        {/* statement */}
        <section className="sr-statement" aria-label="Approach">
          <p className="sr-label">The approach</p>
          <p>Most websites look like templates because they are.</p>
          <p>Every site I build starts from a blank page, is designed around how your customers decide, and is engineered to load fast and rank.</p>
          <p>The result looks expensive because it was built with care.</p>
        </section>

        {/* work: name stack */}
        <section id="work" className="sr-stack" aria-label="Client work">
          <div className="sr-stack-wrap">
            <div className="sr-triggers">{clients.map((c) => <div key={c.name} className="sr-trigger" />)}</div>
            <div className="sr-stack-inner">
              <div className="sr-stack-sticky">
                <div className="sr-titles">
                  <div className="sr-titles-wrap">
                    {clients.map((c) => (
                      <div key={c.name} className="sr-title"><span className="sr-name">{c.name} {c.accent}</span></div>
                    ))}
                  </div>
                </div>
                <div className="sr-rest">
                  <ul>{clients.slice(1).map((c) => <li key={c.name} className="sr-rest-item sr-name">{c.name} {c.accent}</li>)}</ul>
                </div>
                <div className="sr-assets">
                  {clients.map((c, i) => (
                    <div key={c.name} className="sr-asset" data-on={i < 2 ? "1" : "0"}>
                      <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.image} alt={`${c.name}${c.accent} website`} loading={i < 2 ? "eager" : "lazy"} />
                      </figure>
                    </div>
                  ))}
                </div>
                <div className="sr-caption">
                  <p className="sr-label">Selected work · {pad(active + 1)} / {pad(clients.length)}</p>
                  <p className="sr-caption-d" key={active}>{cur.desc}</p>
                  <a href={cur.url} target="_blank" rel="noopener" className="sr-link" data-cursor="ring" data-cursor-label="Visit">{host(cur.url)} ↗</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* services */}
        <section id="services" className="sr-services" aria-label="Services">
          <div className="sr-reel-wrap" aria-hidden>
            <div className="sr-reel-inner">
              <figure className="sr-reel">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={products[1]?.image ?? clients[0].image} alt="" loading="lazy" />
              </figure>
            </div>
          </div>
          <p className="sr-label sr-svc-label">Services</p>
          <ul className="sr-svc sr-svc-left" aria-hidden>{SERVICES.map((s) => <li key={s}><span>{s}</span></li>)}</ul>
          <ul className="sr-svc sr-svc-right">
            {SERVICES.map((s) => <li key={s}><span>{s}</span></li>)}
            <li className="sr-svc-spacer" aria-hidden>&nbsp;</li>
          </ul>
          <ul className="sr-svc sr-svc-mark" aria-hidden>{SERVICES.map((s) => <li key={s}><span>{s}</span></li>)}</ul>
        </section>
        <section className="sr-detail" aria-label="What each service covers">
          {SERVICE_DETAIL.map((s, i) => (
            <div key={s.t} className="sr-detail-col sr-rise" style={{ transitionDelay: `${i * 0.07}s` }}>
              <p className="sr-label">{pad(i + 1)}</p>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </section>

        {/* products: counter rows */}
        <section className="sr-prod" aria-label="My own products">
          <div className="sr-prod-head">
            <p className="sr-label sr-rise">Beyond client work</p>
            <h2 className="sr-h2 sr-rise">I build and run my own products too.</h2>
          </div>
          <div className="sr-rows">
            {[rowA, rowB].map((row, r) => (
              <div key={r} className={`sr-row sr-row-${r}`}>
                {row.map((x, i) => {
                  const [w, h] = sizes[(i + r * 2) % sizes.length];
                  return (
                    <figure key={i} style={{ ["--w" as string]: w, ["--h" as string]: h }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imgOf(x)} alt="" loading="lazy" />
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
          <ul className="sr-prod-list">
            {products.map((p) => (
              <li key={p.title} className="sr-rise">
                {p.url ? <a href={p.url} target="_blank" rel="noopener" data-cursor="ring" data-cursor-label="Visit"><b>{p.title}</b><span>{p.tag}</span><em>↗</em></a>
                  : <div><b>{p.title}</b><span>{p.tag}</span><em /></div>}
              </li>
            ))}
          </ul>
        </section>

        {/* programme */}
        <section id="programme" className="sr-prog" aria-label="Process">
          <p className="sr-label sr-rise">The programme</p>
          <ol>
            {PROGRAMME.map((s, i) => (
              <li key={s.t} className="sr-rise">
                <span className="sr-prog-n">{pad(i + 1)}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* questions */}
        <section id="faq" className="sr-faq" aria-label="Questions">
          <p className="sr-label sr-rise">Questions</p>
          <div className="sr-faq-list sr-rise">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`sr-qa${open === i ? " is-open" : ""}`}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><span>{f.q}</span><i aria-hidden /></button>
                <div className="sr-qa-a" style={{ height: open === i ? (hs[i] ?? "auto") : 0 }}>
                  <div ref={(el) => { ans.current[i] = el; }}><p>{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="sr-final" aria-label="Contact">
          <p className="sr-label sr-rise"><i className="sr-live" /> Taking new projects</p>
          <a href="/start" className="sr-final-big sr-rise" data-cursor="ring" data-cursor-label="Start">Start a project</a>
          <div className="sr-final-row sr-rise">
            <a href={calendly} target="_blank" rel="noopener" className="sr-btn sr-btn-ghost" data-cursor="ring"><i />Book an intro call<i /></a>
            <a href={`mailto:${email}`} className="sr-link">{email}</a>
          </div>
        </section>
      </main>

      {children}
    </div>
  );
}
