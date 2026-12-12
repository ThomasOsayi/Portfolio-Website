"use client";
// Homepage: "walk in". You start outside a white gallery room floating in the dark, walk in as you
// scroll, and the rest of the site happens inside it, on white walls.
//  - hero: lib/patterns/gallery-room in "dolly" mode. No copy, only the "now showing" caption. Scroll
//    walks the camera in until the room fills the frame, then into the screen's light: a white-out.
//  - intro: lib/patterns/role-rotator, a two-line title cycling what I build, with letter-lift
//  - collection: lib/patterns/depth-cloud, the work flying past as you keep walking
//  - the wall: every client site hung with a museum placard, plus one empty frame
//  - please touch: working replicas lifted from the real repos, built in by an agent swarm (Exhibits.tsx)
//  - follow the line: lib/patterns/scroll-snake, a floor line that draws through the four steps
//  - questions, and the way out; lib/patterns/dot-cursor
// Copy and project data come from data/projects.ts.
import React, { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product, Client } from "@/data/projects";
import { roleRotator, letterLift } from "@/lib/patterns/role-rotator";
import { depthCloud } from "@/lib/patterns/depth-cloud";
import { scrollSnake, snakeStatic } from "@/lib/patterns/scroll-snake";
import { makeDotCursor } from "@/lib/patterns/dot-cursor";
import type { Room } from "@/lib/patterns/gallery-room";
import Exhibits from "./Exhibits";

gsap.registerPlugin(ScrollTrigger);

type Props = { products: Product[]; clients: Client[]; email: string; calendly: string; children?: ReactNode };

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const ROLES = [["Brand", "websites"], ["Online", "stores"], ["Booking", "systems"], ["Client", "portals"], ["Custom", "web apps"]];
// x, y (% of the stage), depth 0 far .. 1 near, width px
const CLOUD: [number, number, number, number][] = [
  [12, 16, 0.6, 230], [80, 12, 0.9, 270], [28, 44, 0.4, 190], [72, 50, 0.7, 230], [8, 74, 1, 310], [90, 66, 0.5, 250], [40, 86, 0.8, 270],
  [60, 20, 0.3, 170], [54, 72, 0.55, 210], [22, 28, 0.25, 160], [86, 36, 0.35, 190], [34, 64, 0.45, 170], [68, 84, 0.65, 220], [44, 10, 0.5, 200],
];
const STEPS = [
  { t: "Intro call", d: "We talk goals, audience and budget. You leave knowing exactly what we would build." },
  { t: "Direction", d: "A design direction and page plan before any code is written, so nothing is a surprise." },
  { t: "Build", d: "Development with live progress links you can click through as the site comes together." },
  { t: "Opening night", d: "Speed and SEO checks, launch, and support once you are live." },
];
const STOPS = [0.07, 0.34, 0.62, 0.9];
const FAQS = [
  { q: "How much does a website cost?", a: "It depends on the scope. Every project gets a clear quote after a short intro call, before any work starts." },
  { q: "How long does it take?", a: "It depends on the size of the project. We agree on a timeline on the intro call, and you get progress links the whole way." },
  { q: "Who will I actually work with?", a: "Me. No account managers or hand-offs. The person you talk to is the person designing and building your site." },
  { q: "Can you fix or redesign the site I already have?", a: "Yes. I audit what you have, keep what works, and rebuild the rest so it is fast and easy to grow." },
];

export default function Gallery({ products, clients, email, calendly, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [showing, setShowing] = useState(0);
  const [mode, setMode] = useState<"init" | "gl" | "still">("init");
  const [open, setOpen] = useState<number | null>(0);
  const ans = useRef<(HTMLDivElement | null)[]>([]);
  const [hs, setHs] = useState<number[]>([]);

  const film = [
    ...clients.map((c) => ({ name: `${c.name}${c.accent}`, img: c.image, url: c.url as string | undefined })),
    ...products.map((p) => ({ name: p.title, img: p.kind === "nom" ? "/work/nom-frame.jpg" : p.image!, url: p.url })),
  ];
  const now = film[showing % film.length];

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

    /* smooth scroll on gsap's ticker so ScrollTrigger stays in sync */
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

    /* ---------- hero: walk into the room ---------- */
    const hero = R.querySelector<HTMLElement>(".wk-hero")!;
    let room: Room | null = null;
    let gl = !RM;
    if (gl) { try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; } }
    const apply = (p: number) => {
      room?.setScroll(p);
      R.style.setProperty("--white", clamp((p - 0.86) / 0.13).toFixed(3));
      R.style.setProperty("--cap", (1 - clamp((p - 0.5) / 0.16)).toFixed(3));
      R.style.setProperty("--cue", (1 - clamp(p / 0.06)).toFixed(3));
      R.classList.toggle("is-inside", p > 0.93);
      R.classList.toggle("no-cap", p > 0.6);
    };
    if (!gl) { setMode("still"); R.classList.add("is-ready", "is-inside"); }
    else {
      setMode("gl");
      const st = ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom bottom", onUpdate: (s) => apply(s.progress), onRefresh: (s) => apply(s.progress) });
      kills.push(() => st.kill());
      (async () => {
        const { makeRoom } = await import("@/lib/patterns/gallery-room");
        if (!alive) return;
        room = await makeRoom(canvas.current!, { images: film.map((f) => f.img), grade: null, shot: 3.6, scroll: "dolly", roomAt: 0.66, onShot: (i) => setShowing(i) });
        if (!alive) { room.kill(); return; }
        room.start(false, scrollY < 40);
        apply(st.progress);
        R.classList.add("is-ready");
        const onMove = (e: PointerEvent) => room?.pointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
        if (fine) addEventListener("pointermove", onMove);
        kills.push(() => { removeEventListener("pointermove", onMove); room?.kill(); });
      })();
    }

    /* ---------- intro: role rotator ---------- */
    const roleEl = R.querySelector<HTMLElement>(".role")!;
    const rot = roleRotator(roleEl, { roles: ROLES, hold: 2600, motion: () => !RM });
    rot.hide();
    const introIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { rot.intro(); introIo.disconnect(); } }, { threshold: 0.35 });
    introIo.observe(roleEl);
    kills.push(() => { rot.kill(); introIo.disconnect(); });
    kills.push(letterLift(R.querySelector<HTMLElement>(".wk-intro")!, ".role .rl", () => !RM));
    kills.push(letterLift(R.querySelector<HTMLElement>(".wk-exit")!, ".wk-exit-line > span", () => !RM));

    /* ---------- collection: depth cloud ---------- */
    if (!RM) kills.push(depthCloud(R.querySelector<HTMLElement>(".wk-cloud-stage")!, {
      items: ".wk-cphoto", title: ".wk-cloud-txt", trigger: R.querySelector<HTMLElement>(".wk-cloud")!, start: "top top", end: "bottom bottom", scrub: 0.6, farOpacity: 0.35,
    }));

    /* ---------- follow the line: scroll snake ---------- */
    const box = R.querySelector<HTMLElement>(".wk-line")!;
    const svg = box.querySelector("svg")!, path = box.querySelector<SVGPathElement>("path")!;
    const stops = [...box.querySelectorAll<HTMLElement>(".wk-stop, .wk-obj")];
    let snakeKill: (() => void) | null = null;
    const buildLine = () => {
      snakeKill?.();
      const w = box.clientWidth, h = box.clientHeight;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      if (w < 760) path.setAttribute("d", `M 14 0 V ${h}`);
      else {
        // floor tape: down one side past a stop, across the room between stops, down the other side
        const x1 = w * 0.08, x2 = w * 0.92, y = STOPS.map((f) => f * h), r = 70;
        const m = [0, 1, 2].map((i) => (y[i] + y[i + 1]) / 2 + 30);
        const cross = (xa: number, xb: number, my: number) => {
          const s = xb > xa ? 1 : -1;
          return `V ${my - r} Q ${xa} ${my}, ${xa + s * r} ${my} H ${xb - s * r} Q ${xb} ${my}, ${xb} ${my + r}`;
        };
        path.setAttribute("d", `M ${x1} 0 ${cross(x1, x2, m[0])} ${cross(x2, x1, m[1])} ${cross(x1, x2, m[2])} V ${h}`);
      }
      if (RM) { snakeStatic([path]); stops.forEach((s) => s.classList.add("is-on")); return; }
      const L = path.getTotalLength(), you = box.querySelector<HTMLElement>(".wk-you")!;
      snakeKill = scrollSnake(box, [path], {
        line: 0.62, min: 0, ease: 0.09,
        // a "You" cursor rides the head of the line, so the visitor is the one walking the route
        onUpdate: (d) => {
          const pt = path.getPointAtLength(Math.max(0.001, d) * L);
          you.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0)`;
          you.classList.toggle("is-on", d > 0.004 && d < 0.996);
          you.classList.toggle("is-flip", pt.x < box.clientWidth / 2); // label goes toward the wall, away from the copy
        },
      });
    };
    buildLine();
    let lw = box.clientWidth;
    const lro = new ResizeObserver(() => { if (box.clientWidth !== lw) { lw = box.clientWidth; buildLine(); } });
    lro.observe(box);
    const stopIo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-on"); }), { rootMargin: "0px 0px -36% 0px" });
    stops.forEach((s) => stopIo.observe(s));
    kills.push(() => { snakeKill?.(); lro.disconnect(); stopIo.disconnect(); });

    /* ---------- the wall: frames drift at slightly different speeds ---------- */
    if (!RM && innerWidth >= 900) {
      const tw = gsap.utils.toArray<HTMLElement>(".wk-piece").map((el, i) => gsap.fromTo(el, { y: (i % 3) * 26 + 20 }, { y: -((i % 3) * 26 + 20), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }));
      kills.push(() => tw.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); }));
    }

    /* reveals */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    R.querySelectorAll(".wk-rise").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    /* cursor (blends, so it reads on the dark hero and the white walls) */
    if (fine && !RM) { const cur = makeDotCursor(R, { color: "#fff", zIndex: 95 }); kills.push(() => cur.kill()); }

    document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    return () => { alive = false; kills.forEach((k) => k()); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const wallSpan = (i: number) => ["is-wide", "is-tall", "is-s", "is-s", "is-s"][i % 5];

  return (
    <div className="wk" data-mode={mode} ref={root} id="top">
      <header className="wk-nav">
        <a href="#top" className="wk-mark">Thomas Osayi</a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="/start" className="wk-navbtn">Start a project</a>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section className="wk-hero" aria-label="Showreel">
          <div className="wk-stage">
            <canvas ref={canvas} className="wk-canvas" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {mode === "still" && <img className="wk-still" src={film[0].img} alt="" />}
            <a className="wk-now" href={now.url ?? "#work"} target={now.url ? "_blank" : undefined} rel="noopener" data-cursor-label="Visit">
              <span className="wk-label"><i /> Now showing</span>
              <b key={showing}>{now.name}</b>
              <span className="wk-now-host">{now.url ? host(now.url) : "Private build"}</span>
            </a>
            <p className="wk-cue wk-label" aria-hidden>Scroll to walk in</p>
            <div className="wk-white" aria-hidden />
          </div>
        </section>

        {/* ---------- intro ---------- */}
        <section className="wk-intro" aria-label="Introduction">
          <h1 className="wk-sr">Thomas Osayi, web designer and developer in Los Angeles. Custom websites, online stores, booking systems, client portals and web apps.</h1>
          <p className="wk-label">Thomas Osayi · Web design and development · Los Angeles</p>
          <p className="wk-lead-in" aria-hidden>I design and build</p>
          <div className="role" aria-hidden />
          <div className="wk-intro-foot">
            <p>For businesses that refuse to look average. One person, from the first call to launch: strategy, design, code and everything after.</p>
            <div className="wk-ctas">
              <a href="/start" className="wk-btn"><i />Start a project<i /></a>
              <a href={calendly} target="_blank" rel="noopener" className="wk-btn wk-btn-line"><i />Book an intro call<i /></a>
            </div>
          </div>
        </section>

        {/* ---------- collection: depth cloud ---------- */}
        <section id="work" className="wk-cloud" aria-label="The collection">
          <div className="wk-cloud-stage">
            {CLOUD.map(([x, y, d, w], i) => {
              const f = film[i % film.length];
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} className="wk-cphoto" data-x={x} data-y={y} data-d={d} src={f.img} alt="" loading="lazy"
                  style={{ left: `${x}%`, top: `${y}%`, ["--w" as string]: w, zIndex: Math.round(d * 10) }} />
              );
            })}
            <div className="wk-cloud-txt">
              <p className="wk-label">The collection</p>
              <h2>{clients.length} client sites.<br />{products.length} products of my own.</h2>
              <p className="wk-label">Keep walking</p>
            </div>
          </div>
        </section>

        {/* ---------- the wall ---------- */}
        <section className="wk-wall" aria-label="Client work">
          <div className="wk-wall-head">
            <p className="wk-label wk-rise">On the wall</p>
            <h2 className="wk-h2 wk-rise">Client work</h2>
          </div>
          <div className="wk-hang">
            {clients.map((c, i) => (
              <a key={c.name} href={c.url} target="_blank" rel="noopener" className={`wk-piece ${wallSpan(i)}`} data-cursor-label="Visit">
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={`${c.name}${c.accent} website`} loading="lazy" />
                </figure>
                <span className="wk-placard">
                  <span className="wk-label">No. {pad(i + 1)}</span>
                  <b>{c.name}{c.accent}</b>
                  <span>{c.desc}</span>
                  <em>{host(c.url)} ↗</em>
                </span>
              </a>
            ))}
            <a href="/start" className="wk-piece is-s is-empty" data-cursor-label="Start">
              <figure><span>Reserved</span></figure>
              <span className="wk-placard">
                <span className="wk-label">No. {pad(clients.length + 1)}</span>
                <b>Your business</b>
                <span>This frame is empty on purpose.</span>
                <em>Start a project ↗</em>
              </span>
            </a>
          </div>
          <ul className="wk-own">
            <li className="wk-label">Also in the collection, my own products</li>
            {products.map((p) => (
              <li key={p.title}>
                {p.url ? <a href={p.url} target="_blank" rel="noopener" data-cursor-label="Visit"><b>{p.title}</b><span>{p.tag}</span><em>↗</em></a> : <div><b>{p.title}</b><span>{p.tag}</span><em /></div>}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- please touch: the working collection ---------- */}
        <Exhibits clients={clients} />

        {/* ---------- follow the line ---------- */}
        <section id="process" className="wk-proc" aria-label="Process">
          <div className="wk-wall-head">
            <p className="wk-label wk-rise">Process</p>
            <h2 className="wk-h2 wk-rise">Follow the line.</h2>
          </div>
          <div className="wk-line">
            <svg aria-hidden preserveAspectRatio="none"><path fill="none" /></svg>
            <span className="wk-you" aria-hidden><svg viewBox="0 0 14 20"><path d="M1 1 L1 16.5 L5 12.8 L8 19 L10.6 17.8 L7.7 11.7 L13 11.7 Z" strokeLinejoin="round" /></svg><b>You</b></span>
            {/* the object waiting at each stop, on the empty side of the room */}
            <div className="wk-obj is-right" style={{ top: `${STOPS[0] * 100}%` }}>
              <div className="ob-cal">
                <p className="ob-k">Calendar invite</p>
                <p className="ob-t">Intro call with Thomas</p>
                <p className="ob-s">Video call · your goals, audience and budget</p>
                <div className="ob-days" aria-hidden>{["M", "T", "W", "T", "F"].map((d, i) => <span key={i} className={i === 2 ? "is-on" : ""}>{d}</span>)}</div>
                <a href={calendly} target="_blank" rel="noopener" className="ob-btn" data-cursor-label="Book">Pick a time ↗</a>
              </div>
            </div>
            <div className="wk-obj is-left" style={{ top: `${STOPS[1] * 100}%` }}>
              <div className="ob-plan">
                <p className="ob-k">Page plan · before any code</p>
                <div className="ob-wire" aria-hidden>
                  <i className="w-nav" /><i className="w-hero"><b>Hero</b></i>
                  <i className="w-a"><b>Services</b></i><i className="w-b"><b>Work</b></i>
                  <i className="w-c"><b>Contact</b></i>
                </div>
              </div>
            </div>
            <div className="wk-obj is-right" style={{ top: `${STOPS[2] * 100}%` }}>
              <div className="ob-prev">
                <p className="ob-k">Progress link</p>
                <div className="ob-url"><span className="ob-dot" />yourbusiness-preview.vercel.app</div>
                <ul aria-hidden>
                  <li><i />Homepage</li><li><i />Services pages</li><li><i />Booking form</li><li className="is-wip"><i />Gallery</li>
                </ul>
                <p className="ob-s">Example link. You get a real one on day one of the build.</p>
              </div>
            </div>
            <div className="wk-obj is-left" style={{ top: `${STOPS[3] * 100}%` }}>
              <div className="ob-launch">
                <p className="ob-k">Opening night checklist</p>
                <ul>
                  <li><i />Speed check</li><li><i />SEO check</li><li><i />Domain connected</li><li><i />Live</li>
                </ul>
                <p className="ob-live">Doors open</p>
              </div>
            </div>
            {STEPS.map((s, i) => (
              <div key={s.t} className={`wk-stop ${i % 2 ? "is-right" : "is-left"}`} style={{ top: `${STOPS[i] * 100}%` }}>
                <i />
                <span className="wk-label">Stop {pad(i + 1)}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- questions ---------- */}
        <section className="wk-faq" aria-label="Questions">
          <div>
            <p className="wk-label wk-rise">Front desk</p>
            <h2 className="wk-h2 wk-rise">Questions</h2>
          </div>
          <div className="wk-faq-list wk-rise">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`wk-qa${open === i ? " is-open" : ""}`}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><span>{f.q}</span><i aria-hidden /></button>
                <div className="wk-qa-a" style={{ height: open === i ? (hs[i] ?? "auto") : 0 }}>
                  <div ref={(el) => { ans.current[i] = el; }}><p>{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- the way out ---------- */}
        <section id="contact" className="wk-exit" aria-label="Contact">
          <p className="wk-label wk-rise"><i /> Taking new projects</p>
          <a href="/start" className="wk-exit-big" aria-label="Start a project" data-cursor-label="Start">
            {["Start a", "project"].map((line) => (
              <span className="wk-exit-line" key={line} aria-hidden>{Array.from(line).map((ch, k) => <span key={k}>{ch === " " ? " " : ch}</span>)}</span>
            ))}
          </a>
          <div className="wk-exit-row wk-rise">
            <a href={calendly} target="_blank" rel="noopener" className="wk-btn wk-btn-line"><i />Book an intro call<i /></a>
            <a href={`mailto:${email}`} className="wk-mail">{email}</a>
          </div>
        </section>
      </main>

      {children}
    </div>
  );
}
