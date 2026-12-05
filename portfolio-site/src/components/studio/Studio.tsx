// src/components/studio/Studio.tsx
//
// thomasosayi.com homepage, "the studio" direction: warm paper, ink type, one cobalt accent, and the
// real work doing the talking. Built from Motion Library parts (src/lib/patterns):
//   drift-gallery   hero: every project screenshot floating in depth; riffle, gather, burst intro;
//                   click a near frame to open that project (desktop; phones get a static collage)
//   sticky-index    selected work: a pinned block that steps through the five products
//   mosaic-assemble client work: nine sites thrown outward that lock into a mosaic as you scroll
//   curtain-menu    full-screen menu
//   dot-cursor      small dot cursor with a label ("Open", "Visit")
// React owns every node here; animation only sets transforms, styles and classes, never rewrites DOM,
// so the shared footer's full-page links stay safe.

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { Product, Client, Role } from "@/data/projects";
import type { DriftGallery, DriftItem } from "@/lib/patterns/drift-gallery";
import { stickyIndex } from "@/lib/patterns/sticky-index";
import { mosaicAssemble, type MosaicTile } from "@/lib/patterns/mosaic-assemble";
import { makeCurtainMenu } from "@/lib/patterns/curtain-menu";
import { makeDotCursor } from "@/lib/patterns/dot-cursor";

type Props = { products: Product[]; clients: Client[]; experience: Role[]; ringWords: string[]; email: string; calendly: string; children?: ReactNode };

const Arrow = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>;
const pad = (n: number) => String(n).padStart(2, "0");
// throw directions for the 9 mosaic tiles (outward from the centre tile)
const DIRS: [number, number][] = [[1.4, 1], [0, 1.3], [-1.4, 1], [1.6, 0], [0, 0.0001], [-1.6, 0], [1.4, -1], [0, -1.3], [-1.4, -1]]; // + = start left/up

export default function Studio({ products, clients, experience, ringWords, email, calendly, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [work, setWork] = useState(0);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("--:--");

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "America/Los_Angeles" }).format(new Date()));
    tick(); const t = setInterval(tick, 20000); return () => clearInterval(t);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const R = root.current!;
    const q = <T extends HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const qa = <T extends HTMLElement>(s: string) => Array.from(R.querySelectorAll<T>(s));
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 900px)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const seen = document.documentElement.classList.contains("seen");
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    try { sessionStorage.setItem("to-seen", "1"); } catch { /* storage blocked */ }

    // nav gets a backdrop once the page scrolls
    const onNav = () => R.classList.toggle("is-scrolled", scrollY > 40);
    onNav(); addEventListener("scroll", onNav, { passive: true });
    kills.push(() => removeEventListener("scroll", onNav));

    // reveal-on-view
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    qa(".pv-in").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    // count-up facts
    const cio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement; cio.unobserve(el);
      const to = +el.dataset.count!;
      if (RM) { el.textContent = String(to); return; }
      const st = { v: 0 };
      gsap.to(st, { v: to, duration: 2, ease: "expo.out", onUpdate: () => { el.textContent = String(Math.round(st.v)); } });
    }), { threshold: 0.6 });
    qa("[data-count]").forEach((c) => cio.observe(c));
    kills.push(() => cio.disconnect());

    // menu
    const menu = makeCurtainMenu({
      panel: q(".pv-menu"), rows: qa(".pv-menu-row"), extras: [q(".pv-menu-side")],
      burger: { el: q(".pv-burger"), top: q(".pv-bl-top"), bottom: q(".pv-bl-bot"), ring: q(".pv-burger-ring"), crossWrap: q(".pv-burger-x"), crossTop: q(".pv-bx-top"), crossBottom: q(".pv-bx-bot") },
      reduced: RM,
      onState: (open) => { R.classList.toggle("is-menu", open); if (lenis) { if (open) lenis.stop(); else lenis.start(); } },
    });
    const burger = q(".pv-burger");
    const onB = () => menu.toggle(); const onIn = () => menu.hoverIn(); const onOut = () => menu.hoverOut();
    burger.addEventListener("click", onB); burger.addEventListener("mouseenter", onIn); burger.addEventListener("mouseleave", onOut);
    const closeOnLink = (e: Event) => { if ((e.target as HTMLElement).closest(".pv-menu a")) menu.close(); };
    R.addEventListener("click", closeOnLink);
    kills.push(() => { burger.removeEventListener("click", onB); burger.removeEventListener("mouseenter", onIn); burger.removeEventListener("mouseleave", onOut); R.removeEventListener("click", closeOnLink); menu.kill(); });

    if (RM) { R.classList.add("is-still"); return () => kills.forEach((k) => k()); }

    // smooth scroll
    let raf = 0;
    if (fine) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      const onAnchor = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        const id = a?.getAttribute("href");
        if (!a || !id || id === "#") return;
        const t = R.querySelector(id);
        if (t) { e.preventDefault(); lenis!.scrollTo(t as HTMLElement, { duration: 1.4 }); }
      };
      R.addEventListener("click", onAnchor);
      kills.push(() => { R.removeEventListener("click", onAnchor); cancelAnimationFrame(raf); lenis?.destroy(); });
    }

    // cursor
    let cur: ReturnType<typeof makeDotCursor> | null = null;
    if (fine) { cur = makeDotCursor(R, { color: "#0c0c0d", dark: "#0c0c0d", zIndex: 400 }); cur.setTheme("dark"); kills.push(() => cur!.kill()); }

    // HERO: drift gallery on desktop (three.js loaded on demand), static collage on phones
    let g: DriftGallery | null = null;
    const hero = q(".pv-hero");
    if (desk) {
      let dead = false;
      (async () => {
        const { makeDriftGallery } = await import("@/lib/patterns/drift-gallery");
        if (dead) return;
        const items: DriftItem[] = [
          ...products.filter((p) => p.image).map((p) => ({ src: p.image!, w: 16, h: 10, near: true, framed: true, meta: { url: p.url ?? "#work", title: p.title } })),
          { src: "/work/nom-poster.jpg", w: 9, h: 19.5, near: true, framed: true, meta: { url: "#work", title: "NOM" } },
          ...clients.map((c, i) => ({ src: c.image, w: 16, h: 10, near: i < 5, framed: true, meta: { url: c.url, title: `${c.name}${c.accent}` } })),
        ];
        g = makeDriftGallery({ canvas: q<HTMLCanvasElement>(".pv-hero__gl"), items, frameColor: "#ffffff", framePad: 0.035, placeholder: "#e7e3da", clearCentre: 0.34, ghostAlpha: [0.1, 0.32], column: 2.2, follow: 0.55, seed: 7 });
        const flow = { v: 0 }; const flowTick = () => { flow.v += 0.0016; g?.setFlow(flow.v); };
        gsap.ticker.add(flowTick);
        const onScroll = () => { g?.setScroll(scrollY); const p = Math.min(1, scrollY / (hero.offsetHeight * 0.9)); g?.setAlpha(1 - p); };
        addEventListener("scroll", onScroll, { passive: true });
        const onMove = (e: PointerEvent) => { if (!g || (e.target as HTMLElement).closest("a,button")) { R.classList.remove("is-pick"); return; } const it = g.pick(e.clientX, e.clientY); R.classList.toggle("is-pick", !!it); cur?.setLabel(it ? `Open ${it.meta?.title ?? ""}` : ""); };
        const onClick = (e: MouseEvent) => {
          if (!g || (e.target as HTMLElement).closest("a,button")) return;
          const it = g.pick(e.clientX, e.clientY); const url = it?.meta?.url;
          if (!url) return;
          if (url.startsWith("#")) { const t = R.querySelector(url); if (t) (lenis ? lenis.scrollTo(t as HTMLElement) : t.scrollIntoView({ behavior: "smooth" })); }
          else window.open(url, "_blank", "noopener");
        };
        hero.addEventListener("pointermove", onMove); hero.addEventListener("click", onClick);
        const wv = { v: 0 };
        if (seen) { g.setIntro(2); g.setAlpha(1); }
        else {
          g.setIntro(0); g.setAlpha(0);
          const fa = { v: 0 };
          gsap.timeline({ delay: 0.15 })
            .to(fa, { v: 1, duration: 0.9, onUpdate: () => g?.setAlpha(fa.v) }, 0)
            .to(wv, { v: 1, duration: 1.1, ease: "power2.inOut", onUpdate: () => g?.setIntro(wv.v) }, 0.9)
            .to(wv, { v: 2, duration: 1.8, ease: "power3.out", onUpdate: () => g?.setIntro(wv.v) }, 2.05);
        }
        kills.push(() => { gsap.ticker.remove(flowTick); removeEventListener("scroll", onScroll); hero.removeEventListener("pointermove", onMove); hero.removeEventListener("click", onClick); g?.dispose(); });
      })();
      kills.push(() => { dead = true; });
    }

    const ctx = gsap.context(() => {
      // hero name rises on first paint is CSS; here it drifts apart on scroll
      gsap.to(".pv-name .ln:first-child", { xPercent: -14, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
      gsap.to(".pv-name .ln:last-child", { xPercent: 14, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
      gsap.to(".pv-hero__foot", { yPercent: -40, opacity: 0, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "60% top", scrub: 0.5 } });
      // nav flips to light text while it sits over the dark client section
      ScrollTrigger.create({ trigger: ".pv-clients", start: "top 40px", end: "bottom 40px", toggleClass: { targets: R, className: "is-dark" } });
      // statement words light up as you read
      gsap.fromTo(".pv-statement .w", { opacity: 0.16 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".pv-statement p", start: "top 80%", end: "bottom 45%", scrub: 0.5 } });
    }, R);
    kills.push(() => ctx.revert());

    // SELECTED WORK: sticky index (desktop pins; phones use a plain list)
    if (desk) {
      const st = stickyIndex({ trigger: q(".pv-work"), items: qa(".pv-work__item"), start: "top top", end: "bottom bottom", onIndex: (i) => setWork(i), onProgress: (p) => { q(".pv-work__bar i").style.transform = `scaleY(${p})`; } });
      kills.push(() => st.kill());
    }

    // CLIENTS: mosaic assembles while pinned
    if (desk) {
      const tiles = qa(".pv-tile");
      const mosaic = mosaicAssemble({
        tiles: (): MosaicTile[] => tiles.map((el, i) => ({ el, dir: DIRS[i % DIRS.length] })),
        startScale: 1.9, trigger: q(".pv-clients"), start: "top top", end: "bottom bottom", snapEndPx: 0,
        onUpdate: (e) => { q(".pv-clients").classList.toggle("is-locked", e > 0.98); q<HTMLElement>(".pv-clients__head").style.opacity = String(1 - Math.min(1, e * 1.6)); },
      });
      kills.push(() => mosaic.kill());
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, [products, clients]);

  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); } catch { /* blocked */ } setCopied(true); setTimeout(() => setCopied(false), 1800); };
  const statement = "I'm a CS student at LMU who builds full-stack products and runs a business on the side. SQWAD, the HoopGang creator portal, the NOM app and sites for health startups and LA businesses, all shipped while carrying a full course load.";
  const accent = new Set(["SQWAD,", "HoopGang", "NOM", "full"]);

  return (
    <div className="pv" ref={root}>
      <a className="pv-skip" href="#about">Skip to content</a>

      {/* NAV + curtain menu */}
      <header className="pv-nav">
        <a href="#top" className="pv-brand">Thomas Osayi</a>
        <div className="pv-nav__meta"><span><i className="pv-live" />Open to projects</span><span>LA {clock}</span></div>
        <a href="/start" className="pv-hire">Hire me <Arrow /></a>
        <button className="pv-burger" aria-label="Menu" type="button">
          <span className="pv-burger-x"><i className="pv-bx-top" /><i className="pv-bx-bot" /></span>
          <span className="pv-burger-ring" />
          <i className="pv-bl pv-bl-top" /><i className="pv-bl pv-bl-bot" />
        </button>
      </header>
      <div className="pv-menu" aria-label="Menu">
        <nav className="pv-menu__in">
          {[["#work", "Work"], ["#clients", "Clients"], ["#about", "About"], ["#contact", "Contact"]].map(([h, t], i) => (
            <a key={h} href={h} className="pv-menu-item"><span className="pv-menu-n">{pad(i + 1)}</span><span className="pv-menu-row"><span className="pv-menu-mask"><span className="pv-menu-word">{t}</span></span></span></a>
          ))}
        </nav>
        <div className="pv-menu-side">
          <a href="/start" className="pv-btn">Start a project <Arrow /></a>
          <a href={calendly} target="_blank" rel="noopener">Book a 30 min call</a>
          <a href="/services">Services</a>
          <a href="https://www.linkedin.com/in/thomas-osayi" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://github.com/ThomasOsayi" target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>

      <main>
        {/* HERO */}
        <section className="pv-hero" id="top">
          <canvas className="pv-hero__gl" aria-hidden="true" />
          <div className="pv-collage" aria-hidden="true">
            {[...products.filter((p) => p.image).map((p) => p.image!), ...clients.slice(0, 5).map((c) => c.image)].map((src, i) => <img key={src} src={src} alt="" className={`c${i}`} loading={i < 4 ? "eager" : "lazy"} />)}
          </div>
          <h1 className="pv-name"><span className="ln"><span>Thomas</span></span><span className="ln"><span>Osayi</span></span><span className="sr-only">, Full-Stack Developer and Entrepreneur in Los Angeles</span></h1>
          <div className="pv-hero__foot">
            <p className="pv-role">Full-stack developer<br />&amp; <em>founder</em> in Los Angeles</p>
            <p className="pv-hint pv-mono">Click a screen to open the project</p>
            <a href="#work" className="pv-scroll pv-mono">Scroll <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        {/* STATEMENT + FACTS */}
        <section className="pv-statement pv-wrap" id="about">
          <span className="pv-label">About</span>
          <p>{statement.split(" ").map((w, i) => <span key={i} className={`w${accent.has(w) ? " a" : ""}`}>{w} </span>)}</p>
          <div className="pv-facts">
            <div className="pv-in"><b><span data-count="20">20</span>+</b><span>Products and client sites shipped</span></div>
            <div className="pv-in"><b>$<span data-count="500">500</span>K+</b><span>Creator-attributed revenue tracked on SQWAD</span></div>
            <div className="pv-in"><b><span data-count="50">50</span>+</b><span>Creators managed on the HoopGang portal</span></div>
          </div>
        </section>

        {/* SELECTED WORK: sticky index */}
        <section className="pv-work" id="work" style={{ ["--n" as string]: products.length }}>
          <div className="pv-work__stage pv-wrap">
            <div className="pv-work__left">
              <span className="pv-label">Selected work · {pad(products.length)}</span>
              <h2 className="pv-h2">Products <em>I build</em></h2>
              <ol className="pv-work__list">
                {products.map((p, i) => (
                  <li key={p.title} className={`pv-work__item${work === i ? " is-active" : ""}`}>
                    <span className="pv-mono">{pad(i + 1)}</span>
                    <div><b>{p.title}</b><span className="pv-mono">{p.tag}</span><p>{p.desc}</p>{p.url && <a href={p.url} target="_blank" rel="noopener" className="pv-link">{p.urlLabel} <Arrow /></a>}</div>
                  </li>
                ))}
              </ol>
              <div className="pv-work__bar" aria-hidden="true"><i /></div>
            </div>
            <div className="pv-work__right" aria-hidden="true">
              {products.map((p, i) => (
                <figure key={p.title} className={`pv-shot${work === i ? " is-active" : ""}${p.kind === "nom" ? " is-nom" : ""}`}>
                  {p.kind === "nom"
                    ? <div className="pv-phone"><video muted loop playsInline autoPlay preload="none" poster="/work/nom-poster.jpg"><source src="/work/nom.mp4" type="video/mp4" /></video></div>
                    : <img src={p.image} alt="" loading="lazy" />}
                  <figcaption className="pv-mono">{pad(i + 1)} · {p.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CLIENTS: mosaic */}
        <section className="pv-clients" id="clients">
          <div className="pv-clients__stage">
            <div className="pv-clients__head"><span className="pv-label">Client work · {pad(clients.length)}</span><h2 className="pv-h2">Sites for <em>real businesses</em></h2></div>
            <div className="pv-mosaic">
              {clients.map((c, i) => (
                <a key={c.url} href={c.url} target="_blank" rel="noopener" className={`pv-tile t${i}`} data-cursor-label="Visit">
                  <img src={c.image} alt={`${c.name}${c.accent} website`} loading="lazy" />
                  <span className="pv-tile__cap"><b>{c.name} <em>{c.accent}</em></b><small>{c.desc}</small></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="pv-xp pv-wrap">
          <span className="pv-label">Experience</span>
          <h2 className="pv-h2">Where I <em>work</em></h2>
          <ul>
            {experience.map((r) => (
              <li key={r.org} className="pv-in"><span className="pv-mono">{r.when}</span><b>{r.org}<small>{r.role}</small></b><p>{r.what}</p></li>
            ))}
          </ul>
        </section>

        {/* STACK */}
        <section className="pv-stack" aria-label="Stack">
          <div className="pv-marquee"><div>{[...ringWords, ...ringWords].map((w, i) => <span key={i}>{w}<i>✳</i></span>)}</div></div>
          <p className="sr-only">{ringWords.join(", ")}</p>
        </section>

        {/* CONTACT */}
        <section className="pv-contact pv-wrap" id="contact">
          <span className="pv-label">Contact · open to new projects</span>
          <h2 className="pv-cta">Let&apos;s <em>build</em><br />something.</h2>
          <div className="pv-contact__row">
            <a href="/start" className="pv-btn pv-btn--lg">Start a project <Arrow /></a>
            <a href={calendly} target="_blank" rel="noopener" className="pv-btn pv-btn--ghost pv-btn--lg">Book a 30 min call <Arrow /></a>
            <button type="button" className="pv-email" onClick={copyEmail}>{copied ? "Email copied ✓" : email}</button>
          </div>
          <div className="pv-contact__links">
            <a href="https://www.linkedin.com/in/thomas-osayi" target="_blank" rel="noopener">LinkedIn <Arrow /></a>
            <a href="https://github.com/ThomasOsayi" target="_blank" rel="noopener">GitHub <Arrow /></a>
            <a href="https://joinsqwad.com" target="_blank" rel="noopener">SQWAD <Arrow /></a>
          </div>
        </section>
        <div className="pv-wrap pv-foot">{children}</div>
      </main>
    </div>
  );
}
