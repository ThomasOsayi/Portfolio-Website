"use client";
// "Please touch": the services section as an exhibition of things I actually built, each one a working
// replica lifted from its repo, and the whole room is assembled by a swarm of agent cursors as you
// scroll in (lib/patterns/agent-swarm, the cursor-agents pattern from the Margin replica).
//  A. SQWAD, the creator portal built for TheHoopGang (Sqwad-HQ landing2/PortalDemo + HeroPortal):
//     brand side (applications, content review, ads with TheHoopGang's real figures) and creator side.
//  B. TheHoopGang creator portal, "Request new product" (thehoopgang-creator-portal
//     creator/request-product): its real copy, sizes, terms and the real product shot.
//  C. Client websites: every live client site in one browser, with tabs.
//  D. THG Brain, the operating brain I built for TheHoopGang: real tool names, sample answers.
// Everything that is sample data says so on the exhibit.
import { useEffect, useRef, useState } from "react";
import type { Client } from "@/data/projects";
import { Swarm, type Block } from "@/lib/patterns/agent-swarm";
import { softGlow } from "@/lib/patterns/glow-field";
import { PortalDemo } from "./exhibits/PortalDemo";
import "./exhibits/exhibits.css";

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/* ---------- B. TheHoopGang: request new product ---------- */
const SIZES = ["S", "M", "L", "XL", "XXL"];
const PAST = [["Reversible Mesh Shorts", "M"], ["Shooting Shirt", "L"]];
function RequestProduct() {
  const [size, setSize] = useState("M");
  const [product, setProduct] = useState("Reversible Mesh Shorts");
  const [agree, setAgree] = useState(false);
  const [state, setState] = useState<"form" | "sending" | "sent">("form");
  const send = () => {
    if (!agree || !product.trim()) return;
    setState("sending");
    setTimeout(() => setState("sent"), 900);
  };
  return (
    <div className="hg">
      <div className="hg-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/exhibit/thg-logo-white.png" alt="TheHoopGang" className="hg-logo" />
        <span className="hg-chip">Collab #3</span>
        <span className="hg-chip is-ok">Eligible</span>
      </div>
      {state === "sent" ? (
        <div className="hg-sent">
          <span className="hg-sent-ic">✓</span>
          <h4>Request sent</h4>
          <p>{product}, size {size}. The team reviews every request. You&apos;ll be notified when it&apos;s approved.</p>
          <button className="hg-quiet" onClick={() => { setState("form"); setAgree(false); }}>Request another</button>
        </div>
      ) : (
        <div className="hg-body">
          <div className="hg-head">
            <h4>Request new product</h4>
            <p>Ready for another collab? Pick your next piece of gear.</p>
          </div>
          <div className="hg-prev">
            <span className="hg-lbl">Previous products</span>
            {PAST.map(([p, s]) => <span key={p} className="hg-past">{p}<em>{s}</em></span>)}
          </div>
          <section className="hg-step">
            <header><b>1</b>Choose your product</header>
            <div className="hg-prod">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/exhibit/thg-product.jpg" alt="TheHoopGang product" />
              <div>
                <label className="hg-lbl" htmlFor="hg-p">Product name</label>
                <input id="hg-p" className="hg-field" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. Reversible Mesh Shorts" />
                <span className="hg-lbl">Size</span>
                <div className="hg-sizes" role="radiogroup" aria-label="Size">
                  {SIZES.map((s) => <button key={s} role="radio" aria-checked={size === s} className={size === s ? "is-on" : ""} onClick={() => setSize(s)}>{s}</button>)}
                </div>
              </div>
            </div>
          </section>
          <section className="hg-step">
            <header><b>2</b>Confirm shipping address</header>
            <p className="hg-addr">Sarah H.<br />1200 Sample St, Apt 4<br />Atlanta, GA 30303</p>
          </section>
          <label className="hg-terms">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>You agree to post <b>1 video</b> featuring your HoopGang gear within <b>14 days</b> of receiving it. You can also submit more videos to climb the leaderboard and earn rewards.</span>
          </label>
          <button className="hg-btn" disabled={!agree || !product.trim() || state === "sending"} onClick={send}>{state === "sending" ? "Submitting…" : "Request product"}</button>
        </div>
      )}
    </div>
  );
}

/* ---------- C. client websites ---------- */
function ClientBrowser({ clients }: { clients: Client[] }) {
  const [i, setI] = useState(0);
  const [phone, setPhone] = useState(false);
  const c = clients[i];
  return (
    <div className={`cb${phone ? " is-phone" : ""}`}>
      <div className="cb-tabs" role="tablist" aria-label="Client sites">
        {clients.map((x, k) => (
          <button key={x.name} role="tab" aria-selected={k === i} className={k === i ? "is-on" : ""} onClick={() => setI(k)}>{x.name}{x.accent}</button>
        ))}
      </div>
      <div className="cb-bar">
        <span className="cb-dots"><i /><i /><i /></span>
        <span className="cb-url">{host(c.url)}</span>
        <div className="cb-dev" role="group" aria-label="Viewport">
          <button aria-pressed={!phone} className={!phone ? "is-on" : ""} onClick={() => setPhone(false)}>Desktop</button>
          <button aria-pressed={phone} className={phone ? "is-on" : ""} onClick={() => setPhone(true)}>Phone</button>
        </div>
      </div>
      <div className="cb-view">
        <div className="cb-page" key={c.name + phone}>
          {phone ? (
            <iframe src={c.url} title={`${c.name}${c.accent}, live on a phone`} loading="lazy" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.image} alt={`${c.name}${c.accent} website`} />
          )}
        </div>
      </div>
      <div className="cb-foot">
        <p>{c.desc}</p>
        <a href={c.url} target="_blank" rel="noopener" data-cursor-label="Visit">Open the live site ↗</a>
      </div>
    </div>
  );
}

/* ---------- D. THG Brain ---------- */
const BRAIN: { q: string; tool: string; a: { k: string; v: string }[]; note: string }[] = [
  { q: "How did last week go?", tool: "weekly_update", a: [{ k: "Revenue", v: "+12% wk/wk" }, { k: "Top channel", v: "Meta" }, { k: "Best SKU", v: "Mesh Shorts" }], note: "Pulls Shopify, Meta, Google Ads and email into one summary." },
  { q: "Which creators are carrying us?", tool: "creator_scorecard", a: [{ k: "#1", v: "@midrange.mike" }, { k: "ROAS", v: "3.5x" }, { k: "Ads live", v: "290" }], note: "Ranks every creator by the sales their ads drove." },
  { q: "Are any ads wearing out?", tool: "creative_fatigue", a: [{ k: "Fatigued", v: "4 ads" }, { k: "CTR drop", v: "-38%" }, { k: "Swap in", v: "3 fresh cuts" }], note: "Flags creatives whose click-through is falling off." },
  { q: "What will we sell next month?", tool: "forecast_revenue", a: [{ k: "Forecast", v: "$48K to $56K" }, { k: "Confidence", v: "80%" }, { k: "Driver", v: "Drop on the 15th" }], note: "Forecasts from sales history, spend plans and launches." },
  { q: "What did stockouts cost us?", tool: "stockout_losses", a: [{ k: "Lost sales", v: "$2.1K" }, { k: "SKU", v: "Shorts, size L" }, { k: "Reorder", v: "120 units" }], note: "Estimates demand you missed while a size was out." },
];
function Brain() {
  const [k, setK] = useState<number | null>(null);
  const [phase, setPhase] = useState<"idle" | "calling" | "done">("idle");
  const t = useRef(0);
  const ask = (i: number) => {
    setK(i); setPhase("calling");
    clearTimeout(t.current);
    t.current = window.setTimeout(() => setPhase("done"), 1100);
  };
  useEffect(() => () => clearTimeout(t.current), []);
  const cur = k === null ? null : BRAIN[k];
  return (
    <div className="br">
      <div className="br-chips">
        {BRAIN.map((b, i) => <button key={b.tool} className={k === i ? "is-on" : ""} onClick={() => ask(i)}>{b.q}</button>)}
      </div>
      <div className="br-log" aria-live="polite">
        {!cur && <p className="br-hint">Ask it something. It answers from TheHoopGang&apos;s connected data; the numbers here are samples.</p>}
        {cur && (
          <div key={k}>
            <p className="br-q">{cur.q}</p>
            <p className="br-call"><span className={phase === "calling" ? "is-spin" : ""} />{phase === "calling" ? "calling" : "called"} <b>{cur.tool}</b></p>
            {phase === "done" && (
              <div className="br-ans">
                <div className="br-kpis">{cur.a.map((x) => <div key={x.k}><span>{x.k}</span><b>{x.v}</b></div>)}</div>
                <p>{cur.note}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- the room ---------- */
export default function Exhibits({ clients }: { clients: Client[] }) {
  const root = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!, L = layer.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = new Swarm(R, L, { label: "AGENT", pace: 2.4 });
    const els = Array.from(R.querySelectorAll<HTMLElement>("[data-build]"));
    const blocks = new Map<HTMLElement, Block>();
    els.forEach((el) => blocks.set(el, s.split(el)));
    R.classList.add("is-armed");
    // the light each screen throws on the dark wall, in its own colour
    const LIT = ["#5fb8ff", "#f27a2a", "#dfe6ff", "#5fb8ff"];
    R.querySelectorAll<HTMLElement>(".ex-glow").forEach((g, i) => g.style.setProperty("--glow", softGlow(LIT[i % LIT.length], 0.3)));

    // each exhibit's screen unveils once its title has been written
    R.querySelectorAll<HTMLElement>(".ex").forEach((ex) => {
      const title = ex.querySelector<HTMLElement>("h3[data-build]");
      const b = title && blocks.get(title);
      if (b) b.onDone = () => {
        ex.classList.add("is-built");
        // a few more agents drift over the screen as it settles
        const rr = ex.getBoundingClientRect(), o = R.getBoundingClientRect();
        s.wander({ x: rr.left - o.left + rr.width * 0.1, y: rr.top - o.top + rr.height * 0.35, w: rr.width * 0.8, h: rr.height * 0.5 }, innerWidth < 768 ? 2 : 4);
      };
    });

    let io: IntersectionObserver | null = null;
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (RM) { blocks.forEach((b) => s.finish(b)); R.querySelectorAll(".ex").forEach((e) => e.classList.add("is-built")); }
    else {
      io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io?.unobserve(e.target);
        const b = blocks.get(e.target as HTMLElement)!;
        s.write(b, Math.random() * 140);
        // failsafe: if the frame loop is throttled (background tab, low power), land the text anyway
        timers.push(setTimeout(() => { if (!b.done) s.finish(b); }, 6000));
      }), { rootMargin: "0px 0px -12% 0px" });
      els.forEach((e) => io!.observe(e));
    }
    // failsafe: a jump (anchor link, fast fling) can carry a block past the viewport without it ever
    // intersecting. Anything already above the screen is finished instantly so no exhibit stays hidden.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      blocks.forEach((b, el) => {
        if (b.done) return;
        if (el.getBoundingClientRect().bottom < 0) { io?.unobserve(el); s.finish(b); }
      });
    };
    const onScroll = () => { if (!raf) raf = window.setTimeout(sweep, 80); };
    if (!RM) { addEventListener("scroll", onScroll, { passive: true }); sweep(); }
    return () => { io?.disconnect(); removeEventListener("scroll", onScroll); clearTimeout(raf); timers.forEach(clearTimeout); s.destroy(); };
  }, []);

  return (
    <section id="services" className="wk-touch" aria-label="Services" ref={root}>
      <div className="ex-layer" ref={layer} aria-hidden />
      <div className="wk-wall-head">
        <p className="wk-label" data-build>Services · the working collection</p>
        <h2 className="wk-h2" data-build>Please<br /><em>touch.</em></h2>
        <p className="wk-sub" data-build>Most galleries ask you not to. Everything in this room is a working piece of something I actually built and shipped, lifted from its code. Go ahead.</p>
      </div>

      <div className="ex-grid">
        <article className="ex ex-a">
          <header className="ex-head">
            <span className="wk-label" data-build>Exhibit A · Web app and portals · SQWAD, built for TheHoopGang</span>
            <h3 data-build>A creator program, run from one portal.</h3>
            <p data-build>The brand approves creators, reviews their videos and sees which ads made money. Creators get samples, post, climb a leaderboard and get paid. Switch sides and click around: the Ads page shows TheHoopGang&apos;s real numbers, the rest is sample data.</p>
          </header>
          <div className="ex-frame-wrap"><i className="ex-glow" aria-hidden /><div className="ex-frame ex-screen"><PortalDemo /></div></div>
        </article>

        <article className="ex ex-b">
          <header className="ex-head">
            <span className="wk-label" data-build>Exhibit B · Stores and ordering · TheHoopGang creator portal</span>
            <h3 data-build>Gear, requested in two steps.</h3>
            <p data-build>The real request flow from TheHoopGang&apos;s creator portal, same copy and terms. Pick a size, accept the terms, send it.</p>
          </header>
          <div className="ex-frame-wrap"><i className="ex-glow" aria-hidden /><div className="ex-frame"><RequestProduct /></div></div>
        </article>

        <article className="ex ex-c">
          <header className="ex-head">
            <span className="wk-label" data-build>Exhibit C · Websites · {clients.length} live client sites</span>
            <h3 data-build>Every client site, in one browser.</h3>
            <p data-build>Each one designed from a blank page around the business. Switch tabs, then flip to Phone to load the live site at phone size.</p>
          </header>
          <div className="ex-frame-wrap"><i className="ex-glow" aria-hidden /><div className="ex-frame"><ClientBrowser clients={clients} /></div></div>
        </article>

        <article className="ex ex-d">
          <header className="ex-head">
            <span className="wk-label" data-build>Exhibit D · Internal tools · THG Brain</span>
            <h3 data-build>A business that answers questions.</h3>
            <p data-build>The operating brain I built for TheHoopGang connects its store, ads and email, and answers in plain English. The tool names are the real ones; the figures here are samples.</p>
          </header>
          <div className="ex-frame-wrap"><i className="ex-glow" aria-hidden /><div className="ex-frame ex-screen ex-brain"><Brain /></div></div>
        </article>
      </div>
    </section>
  );
}
