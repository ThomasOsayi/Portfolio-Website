// src/components/landing2/HeroPortal.tsx
//
// Hero product shot: a self-running replica of the SQWAD admin "Ads" page (as built for
// TheHoopGang's portal: sidebar, KPI strip, creator list with filters + search, creator detail with
// their ad grid), restyled in the homepage's ice palette.
//
// Every figure is TheHoopGang's real all-time number (same as the previous homepage card). Creator
// handles and ad captions are illustrative, not real creators. Nothing is invented beyond that:
// the demo only reorders, filters and selects the real rows.
//
// A scripted GSAP loop moves a fake cursor: select a creator, switch to Top ROAS (the list reorders),
// pick the new leader, sync (commission toast), search "@mid" by typing, open that creator, reset.
// Runs only while on screen; reduced motion gets the first frame, still.

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

type Creator = { id: string; initial: string; handle: string; ads: number; roas: number; revenue: number; label: string };

const CREATORS: Creator[] = [
  { id: "m", initial: "M", handle: "@midrange.mike", ads: 290, roas: 3.5, revenue: 191.2, label: "$191.2K" },
  { id: "j", initial: "J", handle: "@jaybuckets", ads: 95, roas: 4.0, revenue: 67.1, label: "$67.1K" },
  { id: "c", initial: "C", handle: "@courtvision.cam", ads: 44, roas: 4.1, revenue: 54.5, label: "$54.5K" },
];
const MAX_REV = 191.2;
const CAPTIONS = ["POV: your sample just landed", "honest review after 30 days", "fit check before the run", "3 reasons I wear these", "get ready with me: game day", "rating it out of 10"];
const NAV: [string, string][] = [
  ["Dashboard", "M4 13h6V4H4zm10 7h6v-9h-6zM4 20h6v-5H4zm10-11h6V4h-6z"],
  ["Applications", "M4 4h16v12H4zm0 12 4 4h8l4-4"],
  ["Creators", "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 2.5-5 5-5s5 2 5 5m1-5c2.5 0 7 1 7 5"],
  ["Content", "M5 4h14v16H5zm4 5 6 3-6 3z"],
  ["Payouts", "M3 7h18v10H3zm9 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
  ["Ads", "M4 19V9m6 10V5m6 14v-7m4 7H2"],
];
const ROW = 56;

const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const Check = () => <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>;

type Props = { mode?: "auto" | "interactive"; chrome?: boolean };

export function HeroPortal({ mode = "auto", chrome = true }: Props) {
  const interactive = mode === "interactive";
  const root = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState("m");
  const [sort, setSort] = useState<"all" | "roas">("all");
  const [query, setQuery] = useState("");
  const [sync, setSync] = useState<"idle" | "busy" | "done">("idle");
  const [toast, setToast] = useState(false);

  const order = useMemo(() => {
    const list = [...CREATORS].sort((a, b) => (sort === "roas" ? b.roas - a.roas : b.revenue - a.revenue));
    return list.map((c) => c.id);
  }, [sort]);
  const visible = (c: Creator) => !query || c.handle.toLowerCase().includes(query.toLowerCase());
  const shown = order.filter((id) => visible(CREATORS.find((c) => c.id === id)!));
  const cur = CREATORS.find((c) => c.id === sel)!;

  // interactive: if a search hides the open creator, open the first match instead
  useEffect(() => {
    if (interactive && shown.length && !shown.includes(sel)) setSel(shown[0]);
  }, [interactive, shown, sel]);

  // detail tiles re-enter whenever the selected creator changes
  useEffect(() => {
    const R = root.current;
    if (!R || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(R.querySelectorAll(".pp-tile"), { y: 14, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power3.out", stagger: 0.05, overwrite: true });
    gsap.fromTo(R.querySelector(".pp-detail__head"), { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out", overwrite: true });
  }, [sel]);

  // the scripted loop
  useEffect(() => {
    const R = root.current!;
    if (interactive || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cursor = R.querySelector<HTMLElement>(".pp-cursor")!;
    const ring = R.querySelector<HTMLElement>(".pp-click")!;
    const at = (sel: string, dx = 0.5, dy = 0.5) => {
      const el = R.querySelector<HTMLElement>(sel);
      if (!el) return { x: 0, y: 0 };
      const a = R.getBoundingClientRect(), r = el.getBoundingClientRect();
      return { x: r.left - a.left + r.width * dx, y: r.top - a.top + r.height * dy };
    };
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true, defaults: { ease: "power3.inOut" }, onRepeat: () => { tl.invalidate(); } });
    const move = (sel: string, dur = 0.9, dx?: number, dy?: number) => tl.to(cursor, { x: () => at(sel, dx, dy).x, y: () => at(sel, dx, dy).y, duration: dur });
    const click = () => tl.set(ring, { x: () => Number(gsap.getProperty(cursor, "x")), y: () => Number(gsap.getProperty(cursor, "y")), scale: 0.2, opacity: 0.9 })
      .to(cursor, { scale: 0.86, duration: 0.08, ease: "power2.out" })
      .to(cursor, { scale: 1, duration: 0.18, ease: "back.out(3)" })
      .to(ring, { scale: 1.6, opacity: 0, duration: 0.45, ease: "power2.out" }, "<-0.1");
    const state = (fn: () => void) => tl.call(fn);

    tl.set(cursor, { x: () => at(".pp-kpis", 0.7, 1.6).x, y: () => at(".pp-kpis", 0.7, 1.6).y, opacity: 1 })
      .call(() => { setSel("m"); setSort("all"); setQuery(""); setSync("idle"); setToast(false); })
      .to({}, { duration: 1.2 });
    // 1. open @jaybuckets
    move('.pp-row[data-id="j"]', 1); click(); state(() => setSel("j")); tl.to({}, { duration: 1.6 });
    // 2. Top ROAS: the list reorders
    move('.pp-chip[data-k="roas"]', 0.9); click(); state(() => setSort("roas")); tl.to({}, { duration: 1.3 });
    // 3. open the new leader
    move('.pp-row[data-id="c"]', 0.8); click(); state(() => setSel("c")); tl.to({}, { duration: 1.4 });
    // 4. sync from Meta, commission lands
    move(".pp-sync", 1); click(); state(() => setSync("busy")); tl.to({}, { duration: 1.1 });
    state(() => { setSync("done"); setToast(true); }); tl.to({}, { duration: 2 }); state(() => setToast(false));
    // 5. search "@mid" and open the result
    move(".pp-search", 0.9, 0.3); click(); state(() => setSort("all"));
    const typed = { n: 0 }; const word = "@mid";
    tl.to(typed, { n: word.length, duration: 0.7, ease: "none", onUpdate: () => setQuery(word.slice(0, Math.round(typed.n))) });
    tl.to({}, { duration: 0.6 });
    move('.pp-row[data-id="m"]', 0.8); click(); state(() => setSel("m")); tl.to({}, { duration: 1.6 });
    // 6. clear and rest
    state(() => setQuery("")); move(".pp-kpis", 1.1, 0.7, 1.6); tl.to({}, { duration: 0.8 });

    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !document.hidden) tl.play(); else tl.pause(); }, { threshold: 0.25 });
    // start after the hero has settled
    const startT = window.setTimeout(() => io.observe(R), 1800);
    return () => { clearTimeout(startT); io.disconnect(); tl.kill(); };
  }, [interactive]);

  const doSync = () => {
    if (sync === "busy") return;
    setSync("busy");
    window.setTimeout(() => { setSync("done"); setToast(true); }, 1100);
    window.setTimeout(() => setToast(false), 3600);
  };

  return (
    <div className={chrome ? "pp sq-dash" : "pp pp--bare"} ref={root} {...(interactive ? {} : { role: "img", "aria-label": "TheHoopGang's SQWAD portal, Ads page: $500K+ revenue from tracked creator ads, 3.7x return on ad spend, $41.3K commission earned, 759 creator ads" })}>
      {/* window chrome */}
      {chrome && <div className="pp-bar">
        <span className="pp-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="pp-url sq-mono">portal / TheHoopGang / Ads</span>
        <button type="button" tabIndex={-1} className={`pp-sync sq-mono is-${sync}`}>
          <i />{sync === "busy" ? "Syncing from Meta" : sync === "done" ? "Synced just now" : "Synced 4m ago"}
        </button>
      </div>}

      <div className={chrome ? "pp-body" : "pp-body pp-body--bare"}>
        {chrome && <nav className="pp-side" aria-hidden="true">
          <span className="pp-brand">TH</span>
          {NAV.map(([l, d]) => <span key={l} className={`pp-nav${l === "Ads" ? " is-on" : ""}`}><Icon d={d} /><em>{l}</em></span>)}
        </nav>}

        <div className="pp-main">
          {!chrome && <div className="pp-pagehead"><h4>Ads</h4><button type="button" className={`pp-sync sq-mono is-${sync}`} onClick={doSync}><i />{sync === "busy" ? "Syncing from Meta" : sync === "done" ? "Synced just now" : "Sync from Meta"}</button></div>}
          <div className="pp-kpis">
            <div><span>Total revenue</span><b>$<span data-count="500">500</span>K+</b><small>From tracked ads</small></div>
            <div><span>Overall ROAS</span><b className="ice"><span data-count="3.7">3.7</span>x</b><small>Return on ad spend</small></div>
            <div><span>Commission earned</span><b>$<span data-count="41.3">41.3</span>K</b><small>Lifetime, before payouts</small></div>
            <div className="pp-k4"><span>Creator ads</span><b><span data-count="759">759</span></b><small>62 creators</small></div>
          </div>

          <div className="pp-split">
            <div className="pp-list">
              <div className="pp-tools">
                {interactive ? <>
                  <button type="button" className={`pp-chip${sort === "all" ? " is-on" : ""}`} onClick={() => setSort("all")}>All</button>
                  <button type="button" className={`pp-chip${sort === "roas" ? " is-on" : ""}`} onClick={() => setSort("roas")}>Top ROAS</button>
                  <label className="pp-search"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m21 21-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" /></svg><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search creators" aria-label="Search creators" /></label>
                </> : <>
                <span className={`pp-chip${sort === "all" ? " is-on" : ""}`} data-k="all">All</span>
                <span className={`pp-chip${sort === "roas" ? " is-on" : ""}`} data-k="roas">Top ROAS</span>
                <span className="pp-search"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m21 21-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" /></svg>{query ? <b>{query}<i className="pp-caret" /></b> : <em>Search</em>}</span>
                </>}
              </div>
              <div className="pp-rows" style={{ height: ROW * 3 }}>
                {CREATORS.map((c) => {
                  const idx = shown.indexOf(c.id);
                  const on = idx >= 0;
                  return (
                    <div key={c.id} data-id={c.id} onClick={interactive ? () => setSel(c.id) : undefined} className={`pp-row${interactive ? " is-click" : ""}${sel === c.id ? " is-sel" : ""}${on ? "" : " is-out"}`} style={{ transform: `translateY(${(on ? idx : order.indexOf(c.id)) * ROW}px)` }}>
                      <span className="pp-av">{c.initial}</span>
                      <span className="pp-who"><b>{c.handle}</b><span>{c.ads} ads · {c.roas.toFixed(1)}x ROAS</span></span>
                      <span className="pp-amt sq-mono">{c.label}</span>
                      <span className="pp-bar2"><i style={{ width: `${(c.revenue / MAX_REV) * 100}%` }} /></span>
                    </div>
                  );
                })}
              </div>
              <div className="pp-more sq-mono">+ 59 more creators</div>
            </div>

            <div className="pp-detail">
              <div className="pp-detail__head">
                <span className="pp-av lg">{cur.initial}</span>
                <span className="pp-who"><b>{cur.handle}</b><span>{cur.ads} ads tracked</span></span>
              </div>
              <div className="pp-mini">
                <div><span>Revenue</span><b className="ok">{cur.label}</b></div>
                <div><span>ROAS</span><b>{cur.roas.toFixed(1)}x</b></div>
                <div><span>Ads</span><b>{cur.ads}</b></div>
              </div>
              <div className="pp-seg sq-mono"><span className={sort === "roas" ? "" : "is-on"} onClick={interactive ? () => setSort("all") : undefined}>Revenue</span><span className={sort === "roas" ? "is-on" : ""} onClick={interactive ? () => setSort("roas") : undefined}>ROAS</span></div>
              <div className="pp-tiles">
                {CAPTIONS.map((t, i) => (
                  <div key={t} className={`pp-tile v${(i + cur.initial.charCodeAt(0)) % 4}`}>
                    <span className="pp-play" aria-hidden="true"><svg width="9" height="9" viewBox="0 0 24 24"><path d="M7 4v16l13-8z" fill="currentColor" /></svg></span>
                    <p>{t}</p>
                    <span className="pp-live">Live</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`pp-toast${toast ? " is-on" : ""}`} aria-hidden="true"><span><Check /></span>+$221.86 commission attributed</div>
      {!interactive && <span className="pp-click" aria-hidden="true" />}
      {!interactive && <svg className="pp-cursor" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l7 19 2.6-8.1L22 10z" fill="#eaf3ff" stroke="#04060a" strokeWidth="1.4" strokeLinejoin="round" /></svg>}
    </div>
  );
}
