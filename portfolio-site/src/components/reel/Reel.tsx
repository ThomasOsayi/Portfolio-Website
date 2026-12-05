"use client";
// Homepage: "the reel". A director's showreel for Thomas's work.
//  - leader: a film-leader countdown that burns into the reel (first visit only, skipped on reduced motion)
//  - reel: a pinned WebGL film strip (lib/patterns/film-stack) scrubbed by page scroll, with the project
//    title set huge in serif and blended over the frame, plus timecode, frame counter and metadata
//  - intermission: the three real numbers
//  - credits: products, client work and experience set as end credits, with a cursor-following preview
//  - finale: contact, then the shared SEO footer passed in as children
// Copy comes from data/projects.ts.
import React, { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import type { Product, Client, Role } from "@/data/projects";
import type { FilmStack } from "@/lib/patterns/film-stack";

type Item = { title: string; accent?: string; kind: string; tag: string; desc: string; url?: string; urlLabel?: string; image: string };

type Props = {
  products: Product[];
  clients: Client[];
  experience: Role[];
  ringWords: string[];
  email: string;
  calendly: string;
  children?: ReactNode;
};

const firstSentence = (s: string) => s.split(". ")[0].replace(/\.$/, "");
const pad = (n: number) => String(n).padStart(2, "0");
// each frame dwells on screen, then moves: the scroll between frames is eased, with a flat hold in the middle
const dwell = (t: number) => (t < 0.28 ? 0 : t > 0.72 ? 1 : ((u) => u * u * (3 - 2 * u))((t - 0.28) / 0.44));

export default function Reel({ products, clients, experience, ringWords, email, calendly, children }: Props) {
  const items: Item[] = useMemo(
    () => [
      ...products.map((p) => ({
        title: p.title, kind: "Product", tag: p.tag, desc: p.desc, url: p.url, urlLabel: p.urlLabel,
        image: p.kind === "nom" ? "/work/nom-frame.jpg" : p.image!,
      })),
      ...clients.map((c) => ({
        title: c.name, accent: c.accent, kind: "Client", tag: firstSentence(c.desc), desc: c.desc, url: c.url,
        urlLabel: c.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), image: c.image,
      })),
    ],
    [products, clients]
  );
  const N = items.length;

  const root = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const hit = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [mode, setMode] = useState<"init" | "gl" | "static">("init");
  const [leader, setLeader] = useState(false);
  const [count, setCount] = useState(3);
  const [preImg, setPreImg] = useState<string | null>(null);
  const [preOn, setPreOn] = useState(false);

  useEffect(() => {
    const R = root.current!, S = reel.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 760px)").matches;
    let gl = true;
    try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; }
    if (RM || !gl) { setMode("static"); R.classList.add("is-ready"); return; }
    setMode("gl");

    const kills: (() => void)[] = [];
    let stack: FilmStack | null = null;
    let dead = false;
    const lenis = new Lenis({ lerp: 0.1 });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); tick(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    kills.push(() => { cancelAnimationFrame(raf); lenis.destroy(); });

    // anchors scroll smoothly
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      const t = id === "#top" ? 0 : document.querySelector(id);
      if (t === null) return;
      e.preventDefault();
      lenis.scrollTo(t as HTMLElement | number, { duration: 1.6 });
    };
    R.addEventListener("click", onAnchor);
    kills.push(() => R.removeEventListener("click", onAnchor));

    // scroll position inside the pinned reel drives the film
    let lastPos = -1;
    function tick() {
      const rect = S.getBoundingClientRect();
      const vh = innerHeight;
      const open = vh * 0.55;
      const total = S.offsetHeight - vh;
      const px = Math.max(0, Math.min(total, -rect.top));
      R.style.setProperty("--open", String(Math.max(0, 1 - px / open)));
      const x = Math.max(0, Math.min(N - 1, ((px - open) / Math.max(1, total - open)) * (N - 1)));
      const f = Math.floor(x), pos = Math.min(N - 1, f + dwell(x - f));
      if (bar.current) bar.current.style.transform = `scaleY(${(x / (N - 1)).toFixed(4)})`;
      if (stack && Math.abs(pos - lastPos) > 1e-4) { stack.scrub(pos); lastPos = pos; }
    }

    (async () => {
      const { makeFilmStack } = await import("@/lib/patterns/film-stack");
      if (dead) return;
      stack = makeFilmStack(canvas.current!, {
        images: items.map((i) => i.image),
        layout: (vw, vh) => {
          if (vw <= 760) { const w = vw - 32, h = w * 0.625; return { w, h, step: Math.max(h + 22, vh * 0.74), radius: 10, y: -vh * 0.03 }; }
          const w = Math.min(vw * 0.5, 980, (vh * 0.62) / 0.625), h = w * 0.625;
          return { w, h, step: h + vh * 0.09, radius: 14, y: 0 };
        },
        dpr: phone ? 1.25 : 1.5,
        bg: [0.051, 0.043, 0.035],
        bulge: 0.05,
        grain: 0.08,
        vignette: 0.6,
        speedFx: 1.1,
        ease: 0.085,
        onIndex: (i) => setIdx(i),
        onFrame: (s) => {
          // timecode at 24 fps, one second of film per frame of the reel
          const fr = Math.max(0, Math.round(s.pos * 24 * 4));
          if (tc.current) tc.current.textContent = `00:${pad(Math.floor(fr / 1440) % 60)}:${pad(Math.floor(fr / 24) % 60)}:${pad(fr % 24)}`;
          // the clickable area follows the centre frame's size
          if (hit.current) { hit.current.style.width = `${s.layout.w}px`; hit.current.style.height = `${s.layout.h}px`; hit.current.style.marginTop = `${s.layout.y ?? 0}px`; }
        },
      });
      stack.setEnabled(false); // page scroll owns the reel: no wheel or key capture
      kills.push(() => stack?.destroy());

      const seen = document.documentElement.classList.contains("seen");
      if (seen) {
        // returning visitor: a short light-struck fade
        stack.burn = 1;
        const t0 = performance.now();
        const fade = (t: number) => { const k = Math.min(1, (t - t0) / 700); if (stack) stack.burn = 1 - k; if (k < 1 && !dead) requestAnimationFrame(fade); };
        requestAnimationFrame(fade);
        R.classList.add("is-ready");
        return;
      }
      // first visit: film leader 3, 2, 1, then burn and roll into the reel
      lenis.stop();
      setLeader(true);
      stack.burn = 1;
      let skip = false;
      const finish = () => {
        if (skip || dead) return; skip = true;
        setLeader(false);
        R.classList.add("is-ready");
        stack!.whoosh(1, 2200, 0);
        const t0 = performance.now();
        const fade = (t: number) => { const k = Math.min(1, (t - t0) / 1300); if (stack) stack.burn = Math.pow(1 - k, 2); if (k < 1 && !dead) requestAnimationFrame(fade); };
        requestAnimationFrame(fade);
        setTimeout(() => { if (!dead) lenis.start(); }, 900);
      };
      const timers = [setTimeout(() => setCount(2), 520), setTimeout(() => setCount(1), 1040), setTimeout(finish, 1560)];
      const onSkip = () => finish();
      window.addEventListener("pointerdown", onSkip, { once: true });
      window.addEventListener("keydown", onSkip, { once: true });
      kills.push(() => { timers.forEach(clearTimeout); window.removeEventListener("pointerdown", onSkip); window.removeEventListener("keydown", onSkip); });
    })();

    // cursor: a small ring that grows into a label over links that open a site
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const C = cursor.current!, P = preview.current!;
      let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, px = mx, py = my, cr = 0;
      const onMove = (e: PointerEvent) => {
        mx = e.clientX; my = e.clientY;
        const t = (e.target as HTMLElement).closest("[data-cursor]") as HTMLElement | null;
        C.dataset.label = t?.dataset.cursor ?? "";
        C.classList.toggle("is-on", !!t);
      };
      const spin = () => {
        cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
        const dx = mx - px; px += dx * 0.12; py += (my - py) * 0.12; cr += (Math.max(-12, Math.min(12, dx * 0.15)) - cr) * 0.1;
        C.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        P.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${cr}deg)`;
        if (!dead) requestAnimationFrame(spin);
      };
      window.addEventListener("pointermove", onMove);
      requestAnimationFrame(spin);
      R.classList.add("has-cursor");
      kills.push(() => window.removeEventListener("pointermove", onMove));
    }

    // credits and other blocks rise in as they enter
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    R.querySelectorAll(".rl-rise").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    return () => { dead = true; kills.forEach((k) => k()); };
  }, [items, N]);

  const cur = items[idx];
  const credits: { group: string; rows: { role: string; name: ReactNode; url?: string; image?: string; key: string }[] }[] = [
    { group: "Products", rows: items.filter((i) => i.kind === "Product").map((i) => ({ role: i.tag, name: i.title, url: i.url, image: i.image, key: i.title })) },
    { group: "Client work", rows: items.filter((i) => i.kind === "Client").map((i) => ({ role: i.tag, name: <>{i.title}<em>{i.accent}</em></>, url: i.url, image: i.image, key: i.title })) },
    { group: "Experience", rows: experience.map((r) => ({ role: `${r.role}, ${r.when}`, name: r.org, key: r.org })) },
  ];

  return (
    <div className="rl" data-mode={mode} ref={root} id="top">
      <div className="rl-grain" aria-hidden />

      {leader && (
        <div className="rl-leader" aria-hidden>
          <div className="rl-leader-ring" key={count}>
            <span className="rl-leader-sweep" />
            <i className="rl-leader-h" /><i className="rl-leader-v" />
            <b>{count}</b>
          </div>
          <p>Thomas Osayi · Showreel · Click to skip</p>
        </div>
      )}

      <header className="rl-nav">
        <a href="#top" className="rl-mark">Thomas Osayi</a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#credits">Credits</a>
          <a href="#contact">Contact</a>
          <a href={calendly} target="_blank" rel="noopener" className="rl-nav-cta" data-cursor="Book">Book a call</a>
        </nav>
      </header>

      <section id="work" className="rl-reel" ref={reel} style={{ height: mode === "static" ? undefined : `${N * 55 + 75}vh` }} aria-label="Selected work">
        {mode !== "static" && (
          <div className="rl-stage">
            <canvas ref={canvas} className="rl-canvas" aria-hidden />
            {cur.url ? (
              <a ref={hit as React.RefObject<HTMLAnchorElement>} className="rl-hit" href={cur.url} target="_blank" rel="noopener" data-cursor="Visit" aria-label={`Visit ${cur.title}${cur.accent ?? ""}`} />
            ) : (
              <span ref={hit as React.RefObject<HTMLSpanElement>} className="rl-hit" data-cursor="Internal" />
            )}

            <div className="rl-open" aria-hidden={false}>
              <p className="rl-kicker">Showreel <span>/ 2026</span></p>
              <h1 className="rl-h1">
                <span>Thomas</span> <em>Osayi</em><span className="rl-sr">, full-stack Next.js developer and founder in Los Angeles</span>
              </h1>
              <p className="rl-open-sub">Software engineer and founder in Los Angeles. Products, portals and sites, built to be remembered. Scroll to roll the reel.</p>
            </div>

            <div className="rl-titles" aria-live="polite">
              {items.map((it, i) => (
                <h2 key={it.title} className={`rl-title ${i === idx ? "is-on" : i < idx ? "is-up" : "is-down"}`} aria-hidden={i !== idx}>
                  {it.title.split(" ").map((word, wi, arr) => {
                    const start = arr.slice(0, wi).join(" ").length + (wi ? 1 : 0);
                    return (<span className="w" key={wi}>{Array.from(word).map((ch, k) => <span key={k} style={{ ["--i" as string]: start + k }}>{ch}</span>)}{wi < arr.length - 1 ? "\u00a0" : ""}</span>);
                  })}
                  {it.accent && <em>{Array.from(it.accent).map((ch, k) => <span key={k} style={{ ["--i" as string]: k + it.title.length }}>{ch}</span>)}</em>}
                </h2>
              ))}
            </div>

            <aside className="rl-meta" key={idx}>
              <p className="rl-meta-no"><b>{pad(idx + 1)}</b> / {pad(N)} · {cur.kind}</p>
              <p className="rl-meta-tag">{cur.tag}</p>
              <p className="rl-meta-desc">{cur.desc}</p>
              {cur.url ? <a href={cur.url} target="_blank" rel="noopener" className="rl-meta-link" data-cursor="Visit">{cur.urlLabel} ↗</a> : <span className="rl-meta-link is-off">Private build</span>}
            </aside>

            <div className="rl-hud" aria-hidden>
              <span className="rl-rec"><i /> TC <span ref={tc}>00:00:00:00</span></span>
            </div>
            <a href="#credits" className="rl-skip">Skip to credits ↓</a>
            <div className="rl-rail" aria-hidden>
              <span className="rl-rail-fill" ref={bar} />
              {items.map((_, i) => <i key={i} className={i === idx ? "is-on" : ""} />)}
            </div>
          </div>
        )}

        {mode === "static" && (
          <div className="rl-static">
            <div className="rl-open is-static">
              <p className="rl-kicker">Showreel <span>/ 2026</span></p>
              <h1 className="rl-h1"><span>Thomas</span> <em>Osayi</em><span className="rl-sr">, full-stack Next.js developer and founder in Los Angeles</span></h1>
              <p className="rl-open-sub">Software engineer and founder in Los Angeles. Products, portals and sites, built to be remembered.</p>
            </div>
            {items.map((it, i) => (
              <article key={it.title} className="rl-scard">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.image} alt={`${it.title}${it.accent ?? ""}`} loading={i < 2 ? "eager" : "lazy"} />
                <div>
                  <p className="rl-meta-no"><b>{pad(i + 1)}</b> / {pad(N)} · {it.kind}</p>
                  <h2 className="rl-stitle">{it.title}{it.accent && <em>{it.accent}</em>}</h2>
                  <p className="rl-meta-desc">{it.desc}</p>
                  {it.url && <a href={it.url} target="_blank" rel="noopener" className="rl-meta-link">{it.urlLabel} ↗</a>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="rl-inter" aria-label="By the numbers">
        <p className="rl-kicker rl-rise">Intermission</p>
        <div className="rl-nums">
          <div className="rl-rise"><b>20<em>+</em></b><span>products and sites shipped</span></div>
          <div className="rl-rise"><b><em>$</em>500K<em>+</em></b><span>creator-attributed revenue tracked on SQWAD</span></div>
          <div className="rl-rise"><b>50<em>+</em></b><span>creators run through the HoopGang portal</span></div>
        </div>
      </section>

      <section id="credits" className="rl-credits" aria-label="Credits">
        <div className="rl-credits-head rl-rise">
          <p className="rl-kicker">End credits</p>
          <p className="rl-credits-lead">Written, designed and engineered by</p>
          <p className="rl-credits-name">Thomas <em>Osayi</em></p>
        </div>
        {credits.map((g) => (
          <div key={g.group} className="rl-cgroup">
            <h3 className="rl-cgroup-h rl-rise">{g.group}</h3>
            <ul>
              {g.rows.map((r) => {
                const inner = (<><span className="rl-crole">{r.role}</span><span className="rl-cname">{r.name}</span></>);
                return (
                  <li key={r.key} className="rl-rise"
                    onPointerEnter={() => { if (r.image) { setPreImg(r.image); setPreOn(true); } }}
                    onPointerLeave={() => setPreOn(false)}>
                    {r.url ? <a href={r.url} target="_blank" rel="noopener" data-cursor="Visit">{inner}</a> : <div>{inner}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div className="rl-cgroup">
          <h3 className="rl-cgroup-h rl-rise">Shot on</h3>
          <p className="rl-kit rl-rise">{ringWords.join("  ·  ")}</p>
        </div>
      </section>

      <section id="contact" className="rl-fin" aria-label="Contact">
        <p className="rl-kicker rl-rise">Now casting</p>
        <h2 className="rl-fin-h rl-rise">Let&rsquo;s make<br /><em>the next one.</em></h2>
        <div className="rl-fin-cta rl-rise">
          <a href={calendly} target="_blank" rel="noopener" className="rl-btn" data-cursor="Book">Book a call</a>
          <a href={`mailto:${email}`} className="rl-btn is-ghost" data-cursor="Write">{email}</a>
        </div>
        <p className="rl-fin-end rl-rise" aria-hidden>Fin.</p>
      </section>

      {children}

      <div className={`rl-preview${preOn ? " is-on" : ""}`} ref={preview} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {preImg && <img src={preImg} alt="" />}
      </div>
      <div className="rl-cursor" ref={cursor} aria-hidden />
    </div>
  );
}
