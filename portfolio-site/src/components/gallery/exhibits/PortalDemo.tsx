// src/components/landing2/PortalDemo.tsx
//
// "Try the portal": a clickable replica of SQWAD as built for TheHoopGang, in the homepage's ice palette.
// A pill switches between the brand side (Applications, Content, Ads) and the creator side
// (Dashboard, Submit, Leaderboard, Earnings). Page names and layout follow the real portal.
//
// Data honesty: the Ads page shows TheHoopGang's real all-time figures (via HeroPortal). Everything
// else (applicants, uploads, creator earnings, leaderboard) is sample data and the window says so.

"use client";

import { useEffect, useRef, useState } from "react";
import { HeroPortal } from "./HeroPortal";

type Side = "brand" | "creator";
type Page = "applications" | "content" | "ads" | "home" | "submit" | "board" | "earnings";

const I = {
  inbox: "M4 4h16v12H4zm0 12 4 4h8l4-4",
  video: "M5 4h14v16H5zm4 5 6 3-6 3z",
  ads: "M4 19V9m6 10V5m6 14v-7m4 7H2",
  home: "M3 11 12 4l9 7v9h-6v-6H9v6H3z",
  upload: "M12 16V4m-5 5 5-5 5 5M4 20h16",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0zm-4 1h4M16 5h4M10 17h4M12 13v4m-4 3h8",
  money: "M3 7h18v10H3zm9 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
};
const Ico = ({ d, s = 14 }: { d: string; s?: number }) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const Check = () => <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>;

const NAVS: Record<Side, [Page, string, string][]> = {
  brand: [["applications", "Applications", I.inbox], ["content", "Content", I.video], ["ads", "Ads", I.ads]],
  creator: [["home", "Dashboard", I.home], ["submit", "Submit", I.upload], ["board", "Leaderboard", I.trophy], ["earnings", "Earnings", I.money]],
};

/* ---------- sample data ---------- */
type App = { h: string; plat: string; reach: string; size: string; city: string; why: string; status: "pending" | "approved" | "declined" };
const APPS0: App[] = [
  { h: "@nia.creates", plat: "TikTok", reach: "48.2K", size: "M", city: "Atlanta, GA", why: "Hoops training clips, posts daily", status: "pending" },
  { h: "@tori.trains", plat: "TikTok", reach: "103K", size: "S", city: "Austin, TX", why: "Game-day fit checks and vlogs", status: "pending" },
  { h: "@deshawn.films", plat: "Instagram", reach: "12.9K", size: "L", city: "Chicago, IL", why: "Cinematic edits of pickup runs", status: "pending" },
  { h: "@marco.mp4", plat: "TikTok", reach: "7.4K", size: "M", city: "Phoenix, AZ", why: "Honest reviews, small but loyal", status: "pending" },
  { h: "@kayla.k", plat: "Instagram", reach: "31.6K", size: "M", city: "Seattle, WA", why: "Women's league content", status: "pending" },
];
type Clip = { id: number; h: string; type: string; cap: string; status: "review" | "approved" | "changes" };
const CLIPS0: Clip[] = [
  { id: 1, h: "@sarahhoops", type: "TikTok", cap: "POV: your sample just landed", status: "review" },
  { id: 2, h: "@omar.hoops", type: "Reel", cap: "fit check before the run", status: "review" },
  { id: 3, h: "@jules.ugc", type: "Raw", cap: "unboxing, uncut", status: "review" },
  { id: 4, h: "@tori.trains", type: "TikTok", cap: "3 reasons I wear these", status: "review" },
  { id: 5, h: "@andre.vlogs", type: "Slides", cap: "rating it out of 10", status: "review" },
  { id: 6, h: "@ivy.daily", type: "Reel", cap: "get ready with me: game day", status: "approved" },
];
const BOARD: [string, number][] = [["@tori.trains", 24], ["@omar.hoops", 19], ["@kayla.k", 17], ["@sarahhoops", 15], ["@andre.vlogs", 12], ["@jules.ugc", 9]];
const EARN: [string, string, string][] = [["fit check before the run", "Live as ad", "$148.20"], ["POV: your sample just landed", "Live as ad", "$221.86"], ["honest review after 30 days", "Live as ad", "$42.44"]];

export function PortalDemo() {
  const [side, setSide] = useState<Side>("brand");
  const [page, setPage] = useState<Page>("applications");
  const [toast, setToast] = useState<string | null>(null);
  const toastT = useRef(0);
  const say = (t: string) => { setToast(t); clearTimeout(toastT.current); toastT.current = window.setTimeout(() => setToast(null), 2600); };
  const switchSide = (s: Side) => { setSide(s); setPage(s === "brand" ? "applications" : "home"); };
  const sample = !(side === "brand" && page === "ads");
  const url = `${side === "brand" ? "portal" : "creators"} / TheHoopGang / ${NAVS[side].find((n) => n[0] === page)?.[1]}`;

  return (
    <div className="pd">
      <div className="pd-switch" role="tablist" aria-label="Portal side">
        <span className={`pd-switch__thumb${side === "creator" ? " is-right" : ""}`} aria-hidden="true" />
        <button role="tab" aria-selected={side === "brand"} onClick={() => switchSide("brand")}>Brand view</button>
        <button role="tab" aria-selected={side === "creator"} onClick={() => switchSide("creator")}>Creator view</button>
      </div>

      <div className={`pd-win is-${side}`}>
        <div className="pp-bar">
          <span className="pp-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="pp-url sq-mono">{url}</span>
          <span className={`pd-tag sq-mono${sample ? "" : " is-real"}`}>{sample ? "Sample data" : "TheHoopGang real numbers"}</span>
        </div>
        <div className="pd-body">
          <nav className="pd-side" aria-label={side === "brand" ? "Brand portal" : "Creator portal"}>
            <span className="pp-brand">{side === "brand" ? "TH" : "S"}</span>
            {NAVS[side].map(([k, l, d]) => (
              <button key={k} type="button" className={`pp-nav${page === k ? " is-on" : ""}`} onClick={() => setPage(k)} aria-current={page === k ? "page" : undefined}><Ico d={d} /><em>{l}</em></button>
            ))}
          </nav>
          <div className="pd-page" key={`${side}-${page}`}>
            {page === "applications" && <Applications say={say} />}
            {page === "content" && <Content say={say} />}
            {page === "ads" && <HeroPortal mode="interactive" chrome={false} />}
            {page === "home" && <CreatorHome go={setPage} say={say} />}
            {page === "submit" && <Submit say={say} />}
            {page === "board" && <Board go={setPage} />}
            {page === "earnings" && <Earnings say={say} />}
          </div>
        </div>
        <div className={`pp-toast${toast ? " is-on" : ""}`} role="status"><span><Check /></span>{toast}</div>
      </div>
    </div>
  );
}

/* ---------- brand: applications ---------- */
function Applications({ say }: { say: (t: string) => void }) {
  const [apps, setApps] = useState(APPS0);
  const [tab, setTab] = useState<"pending" | "approved">("pending");
  const [sel, setSel] = useState(0);
  const list = apps.map((a, i) => ({ a, i })).filter(({ a }) => (tab === "pending" ? a.status === "pending" : a.status === "approved"));
  const cur = apps[sel];
  const act = (st: "approved" | "declined") => {
    setApps((xs) => xs.map((x, i) => (i === sel ? { ...x, status: st } : x)));
    say(st === "approved" ? `Approved ${cur.h} · sample order created in Shopify` : `Declined ${cur.h}`);
    const next = apps.findIndex((x, i) => i !== sel && x.status === "pending");
    if (next >= 0) setSel(next);
  };
  const pend = apps.filter((a) => a.status === "pending").length, appr = apps.filter((a) => a.status === "approved").length;
  return (
    <div className="pd-cols">
      <div className="pd-panel">
        <div className="pd-head"><h4>Applications</h4><div className="pd-tabs"><button className={tab === "pending" ? "is-on" : ""} onClick={() => setTab("pending")}>Pending <b>{pend}</b></button><button className={tab === "approved" ? "is-on" : ""} onClick={() => setTab("approved")}>Approved <b>{appr}</b></button></div></div>
        <ul className="pd-list">
          {list.length === 0 && <li className="pd-empty">{tab === "pending" ? "Inbox zero. Every application handled." : "Nobody approved yet. Try approving one."}</li>}
          {list.map(({ a, i }) => (
            <li key={a.h}><button type="button" className={`pd-item${i === sel ? " is-sel" : ""}`} onClick={() => setSel(i)}>
              <span className="pp-av">{a.h[1].toUpperCase()}</span>
              <span className="pp-who"><b>{a.h}</b><span>{a.plat} · {a.reach} followers</span></span>
              <span className={`pd-st s-${a.status}`}>{a.status === "pending" ? "New" : "Approved"}</span>
            </button></li>
          ))}
        </ul>
      </div>
      <div className="pd-panel pd-detail">
        <div className="pd-prof"><span className="pp-av lg">{cur.h[1].toUpperCase()}</span><span className="pp-who"><b>{cur.h}</b><span>{cur.plat} · applied 2h ago</span></span></div>
        <dl className="pd-dl"><div><dt>Followers</dt><dd>{cur.reach}</dd></div><div><dt>Size</dt><dd>{cur.size}</dd></div><div><dt>Ships to</dt><dd>{cur.city}</dd></div><div><dt>Platform</dt><dd>{cur.plat}</dd></div></dl>
        <p className="pd-why">“{cur.why}”</p>
        {cur.status === "pending" ? (
          <div className="pd-actions"><button className="pd-btn pd-btn--ice" onClick={() => act("approved")}><Check /> Approve and ship sample</button><button className="pd-btn" onClick={() => act("declined")}>Decline</button></div>
        ) : <p className={`pd-done s-${cur.status}`}>{cur.status === "approved" ? "Approved. Sample order created, tracking syncs to their dashboard." : "Declined."}</p>}
      </div>
    </div>
  );
}

/* ---------- brand: content review ---------- */
function Content({ say }: { say: (t: string) => void }) {
  const [clips, setClips] = useState(CLIPS0);
  const [tab, setTab] = useState<"review" | "library">("review");
  const [sel, setSel] = useState(1);
  const list = clips.filter((c) => (tab === "review" ? c.status === "review" || c.status === "changes" : c.status === "approved"));
  const cur = clips.find((c) => c.id === sel) ?? clips[0];
  const set = (st: Clip["status"]) => {
    setClips((xs) => xs.map((x) => (x.id === cur.id ? { ...x, status: st } : x)));
    say(st === "approved" ? `Approved ${cur.h}'s video · ready to run as an ad` : `Changes requested from ${cur.h}`);
    const next = clips.find((x) => x.id !== cur.id && x.status === "review");
    if (next) setSel(next.id);
  };
  const n = clips.filter((c) => c.status !== "approved").length;
  return (
    <div className="pd-cols pd-cols--content">
      <div className="pd-panel">
        <div className="pd-head"><h4>Content</h4><div className="pd-tabs"><button className={tab === "review" ? "is-on" : ""} onClick={() => setTab("review")}>Needs review <b>{n}</b></button><button className={tab === "library" ? "is-on" : ""} onClick={() => setTab("library")}>Library <b>{clips.length - n}</b></button></div></div>
        <div className="pd-grid">
          {list.length === 0 && <p className="pd-empty">Queue clear. Every upload reviewed.</p>}
          {list.map((c) => (
            <button key={c.id} type="button" className={`pd-clip v${c.id % 4}${c.id === cur.id ? " is-sel" : ""}`} onClick={() => setSel(c.id)}>
              <span className="pd-clip__type sq-mono">{c.type}</span>
              <span className="pp-play" aria-hidden="true"><svg width="9" height="9" viewBox="0 0 24 24"><path d="M7 4v16l13-8z" fill="currentColor" /></svg></span>
              <span className="pd-clip__cap">{c.cap}</span>
              <span className="pd-clip__h sq-mono">{c.h}</span>
              {c.status !== "review" && <span className={`pd-clip__st s-${c.status}`}>{c.status === "approved" ? "Approved" : "Changes"}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="pd-panel pd-detail pd-preview">
        <div className={`pd-phone v${cur.id % 4}`}><span className="pp-play lg" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M7 4v16l13-8z" fill="currentColor" /></svg></span><p>{cur.cap}</p><span className="sq-mono">{cur.h} · 0:{14 + cur.id * 3}</span></div>
        <div className="pd-meta"><b>{cur.h}</b><span>{cur.type} · uploaded today</span></div>
        {cur.status === "approved" ? <p className="pd-done s-approved">In the library. Ready to run as an ad.</p> : (
          <div className="pd-actions col"><button className="pd-btn pd-btn--ice" onClick={() => set("approved")}><Check /> Approve</button><button className="pd-btn" onClick={() => set("changes")}>Request changes</button></div>
        )}
      </div>
    </div>
  );
}

/* ---------- creator: dashboard ---------- */
function CreatorHome({ go, say }: { go: (p: Page) => void; say: (t: string) => void }) {
  const [done, setDone] = useState(32);
  return (
    <div className="pd-stack">
      <div className="pd-hello"><h4>Hey Sarah</h4><p>Collab #3 is live. Your sample was delivered on Tuesday.</p></div>
      <div className="pd-next">
        <div><span className="pd-eyebrow sq-mono">Next step</span><h5>Post your 3 collab videos</h5><p>Upload them here and they go straight to the brand&apos;s review queue.</p><button className="pd-btn pd-btn--ice" onClick={() => go("submit")}>Upload a video</button></div>
        <div className="pd-metric"><b>5 days</b><span>left to post</span></div>
      </div>
      <div className="pd-row2">
        <div className="pd-card">
          <span className="pd-eyebrow sq-mono">Smart retainer</span>
          <div className="pd-ret"><b>{done}</b><span>/ 40 videos this month</span></div>
          <div className="pd-bar"><i style={{ width: `${(done / 40) * 100}%` }} /></div>
          <p>{done >= 40 ? "Goal hit. Your $800 bonus is unlocked." : `${40 - done} to go for the $800 bonus.`}</p>
          <button className="pd-link" onClick={() => { const n = Math.min(40, done + 1); setDone(n); if (n === 40) say("Retainer goal hit · $800 bonus unlocked"); }}>+ Log an upload</button>
        </div>
        <div className="pd-card">
          <span className="pd-eyebrow sq-mono">This month</span>
          <div className="pd-ret"><b>$412.50</b></div>
          <p>Commission from your videos running as ads.</p>
          <button className="pd-link" onClick={() => go("earnings")}>See earnings →</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- creator: submit ---------- */
function Submit({ say }: { say: (t: string) => void }) {
  const [pct, setPct] = useState<number | null>(null);
  const [mine, setMine] = useState<[string, string][]>([["fit check before the run", "Live as ad"], ["POV: your sample just landed", "Live as ad"], ["day 14 of posting", "Approved"]]);
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const upload = () => {
    if (pct !== null) return;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(100, ((t - t0) / 1600) * 100);
      setPct(p);
      if (p < 100) raf.current = requestAnimationFrame(tick);
      else { setPct(null); setMine((m) => [["new upload, just now", "In review"], ...m]); say("Uploaded · sent to the brand's review queue"); }
    };
    raf.current = requestAnimationFrame(tick);
  };
  return (
    <div className="pd-stack">
      <div className="pd-hello"><h4>Submit content</h4><p>TikToks, Reels, raw files or photo slideshows.</p></div>
      <button type="button" className={`pd-drop${pct !== null ? " is-busy" : ""}`} onClick={upload}>
        {pct === null ? <><Ico d={I.upload} s={22} /><b>Choose a video</b><span>or drop it here · MP4, MOV up to 2GB</span></> : <><b>Uploading… {Math.round(pct)}%</b><span className="pd-bar"><i style={{ width: `${pct}%` }} /></span></>}
      </button>
      <ul className="pd-sublist">{mine.map(([t, st], i) => <li key={t + i}><span className={`pd-thumb v${i % 4}`} /><span>{t}</span><span className={`pd-st s-${st === "In review" ? "pending" : "approved"}`}>{st}</span></li>)}</ul>
    </div>
  );
}

/* ---------- creator: leaderboard ---------- */
function Board({ go }: { go: (p: Page) => void }) {
  const [secs, setSecs] = useState(2 * 86400 + 14 * 3600 + 7 * 60);
  useEffect(() => { const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000); return () => clearInterval(t); }, []);
  const d = Math.floor(secs / 86400), h = Math.floor((secs % 86400) / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
  return (
    <div className="pd-stack">
      <div className="pd-next">
        <div><span className="pd-eyebrow sq-mono">Weekly competition</span><h5>Most videos this week</h5><p>Top 3 split the prize pool, paid out automatically.</p></div>
        <div className="pd-metric"><b className="sq-mono">{d}d {String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}</b><span>until it closes</span></div>
      </div>
      <ol className="pd-board">
        {BOARD.map(([who, n], i) => (
          <li key={who} className={who === "@sarahhoops" ? "is-me" : ""}><b className="sq-mono">{i + 1}</b><span className="pp-av">{who[1].toUpperCase()}</span><span>{who}{who === "@sarahhoops" && <em>you</em>}</span><span className="sq-mono">{n} videos</span><i style={{ width: `${(n / 24) * 100}%` }} /></li>
        ))}
      </ol>
      <button className="pd-btn pd-btn--ice" onClick={() => go("submit")}>Upload to climb the board</button>
    </div>
  );
}

/* ---------- creator: earnings ---------- */
function Earnings({ say }: { say: (t: string) => void }) {
  const [copied, setCopied] = useState(false);
  const [asked, setAsked] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText("yourbrand.com/sarahhoops"); } catch { /* clipboard blocked: still show the state */ } setCopied(true); setTimeout(() => setCopied(false), 1800); };
  return (
    <div className="pd-stack">
      <div className="pd-row2">
        <div className="pd-card"><span className="pd-eyebrow sq-mono">Ready to claim</span><div className="pd-ret"><b>$412.50</b></div><button className="pd-btn pd-btn--ice" disabled={asked} onClick={() => { setAsked(true); say("Payout requested · arrives in 1 to 2 days"); }}>{asked ? "Payout requested" : "Request payout"}</button></div>
        <div className="pd-card"><span className="pd-eyebrow sq-mono">Your store link</span><div className="pd-share sq-mono">yourbrand.com/<b>sarahhoops</b></div><p>Fans buy at full price, you earn commission.</p><button className="pd-link" onClick={copy}>{copied ? "Copied ✓" : "Copy link"}</button></div>
      </div>
      <div className="pd-card">
        <span className="pd-eyebrow sq-mono">Commission by video</span>
        <ul className="pd-earn">{EARN.map(([t, st, v]) => <li key={t}><span className="pd-thumb v1" /><span><b>{t}</b><em>{st}</em></span><span className="sq-mono">{v}</span></li>)}</ul>
      </div>
    </div>
  );
}
