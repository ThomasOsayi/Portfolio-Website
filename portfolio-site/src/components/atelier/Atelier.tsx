"use client";
// Homepage: "atelier". A premium independent studio site aimed at businesses hiring someone to
// build their website. Ivory paper, ink, one brass accent, a big serif voice and quiet, expensive
// motion: a drifting gallery of live client sites, case studies that unveil on scroll, a project
// index with a cursor preview, numbered services, a process line that draws itself, FAQ and a
// closing call. Copy and project data come from data/projects.ts.
import React, { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import type { Product, Client } from "@/data/projects";

type Props = { products: Product[]; clients: Client[]; email: string; calendly: string; children?: ReactNode };

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");

const SERVICES = [
  { t: "Websites", d: "Custom marketing sites that load fast, rank in search and turn visitors into booked calls.", l: ["Strategy and sitemap", "Custom design", "Development", "SEO foundations", "Launch"] },
  { t: "E-commerce", d: "Storefronts that feel like your brand instead of a theme, with product pages built to sell.", l: ["Store design", "Product and collection pages", "Checkout", "Inventory and admin"] },
  { t: "Web apps and portals", d: "Booking, ordering, client portals and dashboards built around how your business actually runs.", l: ["Booking and ordering", "Client and team portals", "Dashboards", "Integrations"] },
  { t: "Rescue and redesign", d: "Slow, dated or AI-built site that is falling apart? I rebuild it properly and keep what works.", l: ["Audit", "Speed and SEO fixes", "Redesign", "Rebuild"] },
];

const STEPS = [
  { t: "Intro call", d: "We talk goals, audience and budget. You leave knowing exactly what we would build." },
  { t: "Direction", d: "A design direction and page plan before any code is written, so there are no surprises." },
  { t: "Build", d: "Development with live progress links you can click through as the site comes together." },
  { t: "Launch and after", d: "Speed and SEO checks, launch, and support once you are live." },
];

const WHY = [
  { t: "No templates", d: "Every site is designed for your business from a blank page." },
  { t: "Built for speed", d: "Modern code that loads fast on phones, which search engines and customers both reward." },
  { t: "Built to convert", d: "Clear paths to book, buy or call on every page." },
  { t: "One direct line", d: "The person on the call is the person designing and building your site." },
];

const FAQS = [
  { q: "How much does a website cost?", a: "It depends on the scope. Every project gets a clear quote after a short intro call, before any work starts." },
  { q: "How long does it take?", a: "It depends on the size of the project. We agree on a timeline on the intro call, and you get progress links the whole way." },
  { q: "Do I need my copy and photos ready?", a: "It helps, but it is not required. We can start from what you have and plan the rest together." },
  { q: "Who will I actually work with?", a: "Me. No account managers or hand-offs. The person you talk to is the person building your site." },
  { q: "Can you fix or redesign the site I already have?", a: "Yes. I can audit what you have, keep what works, and rebuild the rest so it is fast and easy to grow." },
];

export default function Atelier({ products, clients, email, calendly, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [pre, setPre] = useState<string | null>(null);
  const [preOn, setPreOn] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const ans = useRef<(HTMLDivElement | null)[]>([]);
  const [hs, setHs] = useState<number[]>([]);

  const featured = clients.slice(0, 3);
  const rail = [...clients.map((c) => ({ img: c.image, name: c.name + c.accent })), ...products.filter((p) => p.image).map((p) => ({ img: p.image!, name: p.title }))];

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
    R.classList.add("is-js");
    requestAnimationFrame(() => requestAnimationFrame(() => R.classList.add("is-ready")));

    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ lerp: 0.085 });
      let raf = 0;
      const loop = (t: number) => { lenis!.raf(t); tick(); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      kills.push(() => { cancelAnimationFrame(raf); lenis?.destroy(); });
    } else {
      const s = () => tick(); addEventListener("scroll", s, { passive: true }); kills.push(() => removeEventListener("scroll", s));
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const t = a.getAttribute("href") === "#top" ? 0 : document.querySelector(a.getAttribute("href")!);
      if (t === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t as HTMLElement | number, { offset: -20, duration: 1.4 }); else if (t instanceof HTMLElement) t.scrollIntoView();
    };
    R.addEventListener("click", onAnchor);
    kills.push(() => R.removeEventListener("click", onAnchor));

    const nav = R.querySelector(".at-nav") as HTMLElement;
    const proc = R.querySelector(".at-proc") as HTMLElement;
    const pars = [...R.querySelectorAll<HTMLElement>("[data-par]")];
    function tick() {
      nav.classList.toggle("is-scrolled", scrollY > 30);
      const r = proc.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.1)));
      proc.style.setProperty("--p", p.toFixed(3));
      if (!RM) pars.forEach((el) => {
        const b = el.getBoundingClientRect();
        const k = (b.top + b.height / 2 - innerHeight / 2) / innerHeight;
        el.style.setProperty("--py", `${(k * -40 * Number(el.dataset.par)).toFixed(1)}px`);
      });
    }
    tick();

    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
    R.querySelectorAll(".at-rise, .at-case").forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    if (fine && !RM) {
      const P = preview.current!;
      let mx = 0, my = 0, px = 0, py = 0, raf = 0;
      const mv = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
      const lp = () => { px += (mx - px) * 0.14; py += (my - py) * 0.14; P.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`; raf = requestAnimationFrame(lp); };
      addEventListener("pointermove", mv); raf = requestAnimationFrame(lp);
      const mags = [...R.querySelectorAll<HTMLElement>(".at-mag")];
      const mk = mags.map((m) => {
        const f = (e: PointerEvent) => { const b = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.22}px, ${(e.clientY - b.top - b.height / 2) * 0.3}px)`; };
        const l = () => { m.style.transform = ""; };
        m.addEventListener("pointermove", f); m.addEventListener("pointerleave", l);
        return () => { m.removeEventListener("pointermove", f); m.removeEventListener("pointerleave", l); };
      });
      kills.push(() => { removeEventListener("pointermove", mv); cancelAnimationFrame(raf); mk.forEach((k) => k()); });
    }
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="at" ref={root} id="top">
      <header className="at-nav">
        <a href="#top" className="at-mark">Thomas Osayi<span>Studio</span></a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="/start" className="at-btn at-btn-sm">Start a project</a>
      </header>

      <main>
        {/* hero */}
        <section className="at-hero">
          <p className="at-kicker at-in" style={{ ["--d" as string]: "0ms" }}><i /> Web design and development · Los Angeles · Taking new projects</p>
          <h1 className="at-h1">
            <span className="at-l"><span style={{ ["--d" as string]: "80ms" }}>Websites that make</span></span>
            <span className="at-l"><span style={{ ["--d" as string]: "170ms" }}>your business the</span></span>
            <span className="at-l"><span style={{ ["--d" as string]: "260ms" }}><em>obvious choice.</em></span></span>
            <span className="at-sr"> Thomas Osayi, web designer and developer in Los Angeles</span>
          </h1>
          <div className="at-hero-foot">
            <p className="at-lead at-in" style={{ ["--d" as string]: "420ms" }}>I design and build custom websites, stores and web apps for businesses that want to look as good as the work they do. Strategy, design, code and launch, handled by one person from the first call to the live site.</p>
            <div className="at-ctas at-in" style={{ ["--d" as string]: "520ms" }}>
              <a href="/start" className="at-btn at-mag">Start a project <b>→</b></a>
              <a href={calendly} target="_blank" rel="noopener" className="at-btn at-btn-line">Book an intro call</a>
            </div>
          </div>
        </section>

        {/* drifting gallery of live work */}
        <div className="at-rail at-in" style={{ ["--d" as string]: "650ms" }} aria-label="Recent websites">
          <div className="at-rail-track">
            {[0, 1].map((k) => (
              <div className="at-rail-set" key={k} aria-hidden={k === 1}>
                {rail.map((r, i) => (
                  <figure key={i} className="at-shot" style={{ ["--o" as string]: i % 2 ? "28px" : "0px" }}>
                    <div className="at-shot-bar"><i /><i /><i /></div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.img} alt={k === 0 ? `${r.name} website` : ""} loading={i < 4 ? "eager" : "lazy"} />
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* numbers */}
        <section className="at-nums" aria-label="At a glance">
          <div className="at-rise"><b>20<em>+</em></b><span>websites and products shipped</span></div>
          <div className="at-rise"><b>{clients.length}</b><span>client sites live right now</span></div>
          <div className="at-rise"><b><em>$</em>500K<em>+</em></b><span>in sales tracked through software I built</span></div>
          <div className="at-rise"><b>1</b><span>person from first call to launch</span></div>
        </section>

        {/* featured work */}
        <section id="work" className="at-work">
          <div className="at-head">
            <p className="at-kicker at-rise">Selected work</p>
            <h2 className="at-h2 at-rise">Built for businesses <em>that take their image seriously.</em></h2>
          </div>
          {featured.map((c, i) => (
            <article key={c.name} className={`at-case${i % 2 ? " is-flip" : ""}`}>
              <a href={c.url} target="_blank" rel="noopener" className="at-case-img" aria-label={`Visit ${c.name}${c.accent}`}>
                <div className="at-case-frame" data-par="1">
                  <div className="at-shot-bar"><i /><i /><i /><span>{host(c.url)}</span></div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={`${c.name}${c.accent} website`} loading="lazy" />
                </div>
                <span className="at-case-cover" aria-hidden />
              </a>
              <div className="at-case-copy">
                <p className="at-case-n">{pad(i + 1)} / {pad(featured.length)}</p>
                <h3>{c.name}<em>{c.accent}</em></h3>
                <p>{c.desc}</p>
                <a href={c.url} target="_blank" rel="noopener" className="at-link">Visit the live site <b>↗</b></a>
              </div>
            </article>
          ))}

          <div className="at-index">
            <p className="at-kicker at-rise">More client work</p>
            <ul>
              {clients.slice(3).map((c, i) => (
                <li key={c.name} className="at-rise">
                  <a href={c.url} target="_blank" rel="noopener"
                    onPointerEnter={() => { setPre(c.image); setPreOn(true); }} onPointerLeave={() => setPreOn(false)}>
                    <span className="at-index-n">{pad(i + 4)}</span>
                    <span className="at-index-name">{c.name}<em>{c.accent}</em></span>
                    <span className="at-index-desc">{c.desc}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="at-index-thumb" src={c.image} alt="" loading="lazy" />
                    <span className="at-index-go">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* services */}
        <section id="services" className="at-services">
          <div className="at-head">
            <p className="at-kicker at-rise">Services</p>
            <h2 className="at-h2 at-rise">Everything it takes <em>to launch it right.</em></h2>
          </div>
          <div className="at-svc">
            {SERVICES.map((s, i) => (
              <article key={s.t} className="at-svc-row at-rise">
                <span className="at-svc-n">{pad(i + 1)}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <ul>{s.l.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        {/* process */}
        <section id="process" className="at-proc">
          <div className="at-head">
            <p className="at-kicker at-rise">Process</p>
            <h2 className="at-h2 at-rise">Clear from the first call <em>to the last pixel.</em></h2>
          </div>
          <div className="at-proc-line"><i /></div>
          <ol className="at-proc-steps">
            {STEPS.map((s, i) => (
              <li key={s.t} style={{ ["--at" as string]: i / (STEPS.length - 1) }}>
                <span className="at-proc-dot" />
                <span className="at-proc-n">Step {pad(i + 1)}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* why */}
        <section className="at-why">
          <div className="at-head">
            <p className="at-kicker at-rise">Why work with me</p>
            <h2 className="at-h2 at-rise">Studio quality, <em>without the studio overhead.</em></h2>
          </div>
          <div className="at-why-grid">
            {WHY.map((w) => (
              <div key={w.t} className="at-why-card at-rise"><h3>{w.t}</h3><p>{w.d}</p></div>
            ))}
          </div>
        </section>

        {/* products */}
        <section className="at-prod">
          <div className="at-head">
            <p className="at-kicker at-rise">Beyond client work</p>
            <h2 className="at-h2 at-rise">I also build and run <em>my own products.</em></h2>
            <p className="at-sub at-rise">The same care goes into client sites as into the software I run my own businesses on.</p>
          </div>
          <div className="at-prod-grid">
            {products.filter((p) => p.image).map((p) => {
              const inner = (
                <>
                  <div className="at-prod-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.alt ?? p.title} loading="lazy" />
                  </div>
                  <p className="at-prod-tag">{p.tag}</p>
                  <h3>{p.title}</h3>
                  <p className="at-prod-desc">{p.desc}</p>
                </>
              );
              return p.url
                ? <a key={p.title} href={p.url} target="_blank" rel="noopener" className="at-prod-card at-rise">{inner}</a>
                : <div key={p.title} className="at-prod-card at-rise">{inner}</div>;
            })}
          </div>
        </section>

        {/* faq */}
        <section id="faq" className="at-faq">
          <div className="at-head">
            <p className="at-kicker at-rise">Questions</p>
            <h2 className="at-h2 at-rise">Before <em>we talk.</em></h2>
          </div>
          <div className="at-faq-list at-rise">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`at-qa${open === i ? " is-open" : ""}`}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><span>{f.q}</span><i aria-hidden /></button>
                <div className="at-qa-a" style={{ height: open === i ? (hs[i] ?? "auto") : 0 }}>
                  <div ref={(el) => { ans.current[i] = el; }}><p>{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="at-final">
          <p className="at-kicker at-rise"><i /> Taking new projects</p>
          <h2 className="at-final-h at-rise">Let&rsquo;s build the site <em>your business deserves.</em></h2>
          <div className="at-ctas is-center at-rise">
            <a href="/start" className="at-btn at-btn-xl at-mag">Start a project <b>→</b></a>
            <a href={calendly} target="_blank" rel="noopener" className="at-btn at-btn-line at-btn-xl">Book an intro call</a>
          </div>
          <p className="at-final-mail at-rise">Or write to <a href={`mailto:${email}`}>{email}</a></p>
        </section>
      </main>

      {children}

      <div className={`at-preview${preOn ? " is-on" : ""}`} ref={preview} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {pre && <img src={pre} alt="" />}
      </div>
    </div>
  );
}
