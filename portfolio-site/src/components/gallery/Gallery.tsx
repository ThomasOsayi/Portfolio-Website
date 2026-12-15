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
//  - the wall is lit: a spotlight pool behind every frame, glass that tilts and glares under the cursor;
//    own products use lib/patterns/row-preview; the numbers wall uses lib/patterns/count-up
//  - each frame on the wall plays through the client's real pages while hovered (lib/patterns/hover-story)
//    and its spotlight pool picks up the colour of the piece, like light bouncing off it
//  - section titles rise line by line (lib/patterns/line-rise); a room label in the corner says where
//    you are in the building (lib/patterns/scramble-label)
//  - questions, then the way out: the same gallery-room run backwards. You pull back out of a screen
//    showing "No. 10, your business", through the room and into the dark. lib/patterns/dot-cursor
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
import { rowPreview } from "@/lib/patterns/row-preview";
import { countUp } from "@/lib/patterns/count-up";
import { attachHoverStory } from "@/lib/patterns/hover-story";
import { lineRise } from "@/lib/patterns/line-rise";
import { makeScramble } from "@/lib/patterns/scramble-label";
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
// Same figures and wording as the live site and SQWAD's published TheHoopGang case study.
const NUMS: { n: number; pre?: string; suf?: string; dec?: number; t: string }[] = [
  { n: 20, suf: "+", t: "products and sites shipped" },
  { n: 500, pre: "$", suf: "K+", t: "creator-attributed revenue tracked on SQWAD" },
  { n: 50, suf: "+", t: "creators run through the HoopGang portal" },
  { n: 3.7, suf: "x", dec: 1, t: "return on ad spend across 759 creator ads, from SQWAD's published TheHoopGang case study" },
];
// more of each client's site (public/shots), played inside its frame while you hover it
const TOUR: Record<string, string[]> = {
  vencare: ["home-s1", "home-s2", "home-s3", "home-s5"],
  phmg: ["home-s1", "home-s2", "home-s4", "home-s5"],
  scopro: ["home-s1", "home-s2", "home-s4", "apply"],
  serenity: ["home-s1", "home-s2", "home-s3", "home-s5"],
  laceup: ["home-s1", "shop", "products-reversible-mesh-jersey", "size-guide"],
  newyorknook: ["home-s1", "home-s2", "order", "catering"],
  artistic: ["home-s1", "services", "portfolio", "home-s4"],
  astiglow: ["home-s1", "services", "packages", "book"],
};
const tourOf = (img: string) => { const k = img.replace(/^.*\//, "").replace(/\.\w+$/, ""); return (TOUR[k] ?? []).map((t) => `/shots/${k}-${t}.jpg`); };
// the rooms, for the label in the corner: [selector, name]
const ROOMS: [string, string][] = [
  [".wk-intro", "Lobby"], [".wk-cloud", "The collection"], [".wk-wall", "The wall"], [".wk-nums", "Wall text"],
  [".wk-touch", "Screening room"], [".wk-proc", "The floor"], [".wk-faq", "Front desk"],
];
const fmtNum = (x: (typeof NUMS)[number]) => `${x.pre ?? ""}${x.n.toLocaleString("en-US", { minimumFractionDigits: x.dec ?? 0 })}${x.suf ?? ""}`;

/** a title card for the exit room's screen, drawn with the page's own type */
function exitCard(fam: string, bg: string, fg: string, dim: string, label: string, big: string[], sub: string) {
  const c = document.createElement("canvas"); c.width = 1600; c.height = 900;
  const g = c.getContext("2d")!;
  g.fillStyle = bg; g.fillRect(0, 0, 1600, 900);
  // on a tall phone the screen is cropped to its middle while you are still inside it, so set the type smaller
  if (innerHeight > innerWidth) { g.translate(800, 450); g.scale(0.5, 0.5); g.translate(-800, -450); }
  g.strokeStyle = dim; g.lineWidth = 2; g.setLineDash([14, 12]); g.strokeRect(230, 150, 1140, 560); g.setLineDash([]);
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = dim; g.font = `500 22px ui-monospace, Menlo, monospace`;
  try { (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "6px"; } catch { /* older browsers */ }
  g.fillText(label.toUpperCase(), 800, 236);
  try { (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "-7px"; } catch { /* older browsers */ }
  g.fillStyle = fg; g.font = `700 ${big.length > 1 ? 150 : 190}px ${fam}`;
  big.forEach((l, i) => g.fillText(l.toUpperCase(), 800, 430 + (i - (big.length - 1) / 2) * 138));
  try { (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px"; } catch { /* older browsers */ }
  g.fillStyle = dim; g.font = `500 26px ${fam}`;
  g.fillText(sub, 800, 630);
  return c.toDataURL("image/jpeg", 0.92);
}

const FAQS = [
  { q: "How much does a website cost?", a: "It depends on the scope. Every project gets a clear quote after a short intro call, before any work starts." },
  { q: "How long does it take?", a: "It depends on the size of the project. We agree on a timeline on the intro call, and you get progress links the whole way." },
  { q: "Who will I actually work with?", a: "Me. No account managers or hand-offs. The person you talk to is the person designing and building your site." },
  { q: "Can you fix or redesign the site I already have?", a: "Yes. I audit what you have, keep what works, and rebuild the rest so it is fast and easy to grow." },
];

export default function Gallery({ products, clients, email, calendly, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const exitCanvas = useRef<HTMLCanvasElement>(null);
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

    /* ---------- the way out: the same room, walked backwards ---------- */
    if (gl) {
      R.classList.add("has-xroom");
      const exit = R.querySelector<HTMLElement>(".wk-exit")!;
      let xroom: Room | null = null;
      const xapply = (p: number) => {
        xroom?.setScroll(1 - clamp((p - 0.05) / 0.73));
        exit.style.setProperty("--xwhite", (1 - clamp(p / 0.06)).toFixed(3));
        exit.style.setProperty("--xcopy", clamp((p - 0.7) / 0.22).toFixed(3));
        exit.classList.toggle("is-out", p > 0.78);
      };
      const xst = ScrollTrigger.create({ trigger: exit, start: "top top", end: "bottom bottom", onUpdate: (s2) => xapply(s2.progress), onRefresh: (s2) => xapply(s2.progress) });
      kills.push(() => xst.kill());
      // built only when the visitor gets close, so the hero never pays for it
      const xio = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        xio.disconnect();
        (async () => {
          const fam = getComputedStyle(R).getPropertyValue("--f-display").trim() || "sans-serif";
          try { await document.fonts.load(`700 150px ${fam}`); } catch { /* draw with whatever is loaded */ }
          const { makeRoom } = await import("@/lib/patterns/gallery-room");
          if (!alive) return;
          const cards = [
            exitCard(fam, "#f6f6f2", "#0a0a0a", "#8a8a84", `No. ${pad(clients.length + 1)} · Reserved`, ["Your", "business"], "This frame is empty on purpose."),
            exitCard(fam, "#1638ff", "#ffffff", "rgba(255,255,255,.7)", "Next on this wall", ["Opening", "soon"], "Start a project and it is yours."),
          ];
          try {
            xroom = await makeRoom(exitCanvas.current!, { images: cards, grade: null, shot: 4.4, scroll: "dolly", roomAt: 0.66 });
          } catch { R.classList.remove("has-xroom"); ScrollTrigger.refresh(); return; }
          if (!alive) { xroom.kill(); return; }
          xroom.start(false, false);
          xapply(xst.progress);
          exit.classList.add("is-ready");
          const onMove = (e: PointerEvent) => xroom?.pointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
          if (fine) addEventListener("pointermove", onMove);
          kills.push(() => { removeEventListener("pointermove", onMove); xroom?.kill(); });
        })();
      }, { rootMargin: "200% 0px" });
      xio.observe(exit);
      kills.push(() => xio.disconnect());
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

    /* the wall: glass. Frames lean toward the cursor and a glare follows it */
    if (fine && !RM) {
      R.querySelectorAll<HTMLElement>(".wk-piece:not(.is-empty) figure").forEach((f) => {
        const mv = (e: PointerEvent) => {
          const b = f.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
          f.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`); f.style.setProperty("--rx", `${((0.5 - y) * 4).toFixed(2)}deg`);
          f.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`); f.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
        };
        const out = () => { f.style.setProperty("--ry", "0deg"); f.style.setProperty("--rx", "0deg"); };
        f.addEventListener("pointermove", mv); f.addEventListener("pointerleave", out);
        kills.push(() => { f.removeEventListener("pointermove", mv); f.removeEventListener("pointerleave", out); });
      });
    }
    /* the wall: each frame plays through the client's site while hovered; the extra pages load on first hover */
    if (fine) R.querySelectorAll<HTMLElement>(".wk-hs").forEach((hs) => {
      const fig = hs.closest("figure")!;
      const load = () => hs.querySelectorAll<HTMLImageElement>("img[data-src]").forEach((im) => { im.src = im.dataset.src!; im.removeAttribute("data-src"); });
      fig.addEventListener("pointerenter", load, { once: true });
      const story = attachHoverStory(fig, { trigger: fig, duration: 1900, swap: 800 });
      hs.classList.add("is-live");
      kills.push(() => { fig.removeEventListener("pointerenter", load); story.kill(); });
    });
    /* bounce light: every spotlight pool takes a little colour from the piece hanging in it */
    R.querySelectorAll<HTMLElement>(".wk-piece:not(.is-empty)").forEach((piece) => {
      const im = piece.querySelector<HTMLImageElement>("img")!;
      const read = () => {
        try {
          const c = document.createElement("canvas"); c.width = c.height = 28;
          const g = c.getContext("2d", { willReadFrequently: true })!; g.drawImage(im, 0, 0, 28, 28);
          const d = g.getImageData(0, 0, 28, 28).data; let R2 = 0, G2 = 0, B2 = 0, W = 0;
          for (let i = 0; i < d.length; i += 4) {
            const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
            const w = Math.pow((mx - mn) / 255, 2) * (0.3 + mx / 255) + 0.004; // bright, saturated pixels speak loudest
            R2 += d[i] * w; G2 += d[i + 1] * w; B2 += d[i + 2] * w; W += w;
          }
          // it is light, not paint: keep the hue, lift it to full brightness, then wash it halfway to white
          const mx2 = Math.max(R2, G2, B2) || 1;
          const lift = (v: number) => Math.round(((v / mx2) * 255) * 0.62 + 255 * 0.38);
          piece.style.setProperty("--bounce", `${lift(R2)}, ${lift(G2)}, ${lift(B2)}`);
        } catch { /* keep the white pool */ }
      };
      if (im.complete && im.naturalWidth) read(); else im.addEventListener("load", read, { once: true });
    });
    /* section titles rise line by line */
    kills.push(lineRise(R, { selector: "[data-rise]", duration: 1.15, amount: 0.16, enter: 0.9 }));
    /* the room label: where you are in the building */
    const roomEl = R.querySelector<HTMLElement>(".wk-room b")!, roomWrap = R.querySelector<HTMLElement>(".wk-room")!;
    const rooms = ROOMS.map(([sel, name]) => ({ el: R.querySelector<HTMLElement>(sel)!, name }));
    const scr = RM ? null : makeScramble(roomEl, { duration: 0.3, perChar: 0.012 });
    let roomNow = -1, roomRaf = 0;
    const probe = () => {
      roomRaf = 0;
      const mid = innerHeight * 0.6;
      const i = rooms.findIndex((rm) => { const b = rm.el.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; });
      if (i === roomNow) return;
      roomNow = i;
      roomWrap.classList.toggle("is-on", i >= 0);
      if (i < 0) return;
      const t = `Room ${pad(i + 1)} / ${pad(rooms.length)} · ${rooms[i].name}`;
      if (scr) scr.setText(t); else roomEl.textContent = t;
    };
    const onRoomScroll = () => { if (!roomRaf) roomRaf = requestAnimationFrame(probe); };
    addEventListener("scroll", onRoomScroll, { passive: true }); probe();
    kills.push(() => { removeEventListener("scroll", onRoomScroll); cancelAnimationFrame(roomRaf); scr?.kill(); });

    /* own products: a screenshot card trails the cursor over each row */
    kills.push(rowPreview(R.querySelector<HTMLElement>(".wk-own")!, { rows: "[data-preview]", size: [380, 238], radius: 2, className: "wk-rowprev" }));
    /* the numbers wall */
    if (!RM) kills.push(countUp(R.querySelector<HTMLElement>(".wk-nums")!, { duration: 1.8, threshold: 0.5 }));

    /* nav steps aside while you walk forward and comes back the moment you turn around */
    let lastY = scrollY, acc = 0;
    const onNavScroll = () => {
      const y = scrollY, d = y - lastY; lastY = y;
      acc = d > 0 === acc > 0 ? acc + d : d;
      if (y < innerHeight * 0.5 || acc < -24) R.classList.remove("nav-away");
      else if (acc > 90) R.classList.add("nav-away");
    };
    addEventListener("scroll", onNavScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onNavScroll));

    /* reveals */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    R.querySelectorAll(".wk-rise, .wk-piece").forEach((el) => io.observe(el));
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

      <p className="wk-room wk-label" aria-hidden><i /><b>Room 01</b></p>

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
          <p className="wk-lead-in" aria-hidden><em>I design and build</em></p>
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
              <h2>{clients.length} client sites.<br />{products.length} products <em>of my own.</em></h2>
              <p className="wk-label">Keep walking</p>
            </div>
          </div>
        </section>

        {/* ---------- the wall ---------- */}
        <section className="wk-wall" aria-label="Client work">
          <div className="wk-wall-head">
            <p className="wk-label wk-rise">On the wall</p>
            <h2 className="wk-h2" data-rise>Client<br /><em>work</em></h2>
          </div>
          <div className="wk-hang">
            {clients.map((c, i) => (
              <a key={c.name} href={c.url} target="_blank" rel="noopener" className={`wk-piece ${wallSpan(i)}`} data-cursor-label="Visit">
                <figure>
                  <div className="wk-hs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img data-hs-img src={c.image} alt={`${c.name}${c.accent} website`} loading="lazy" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {tourOf(c.image).map((t) => <img key={t} data-hs-img data-src={t} alt="" />)}
                  </div>
                  {tourOf(c.image).length > 0 && (
                    <span className="wk-hs-bars" aria-hidden>{[c.image, ...tourOf(c.image)].map((t) => <i key={t} data-hs-bar />)}</span>
                  )}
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
                {p.url
                  ? <a href={p.url} target="_blank" rel="noopener" data-cursor-label="Visit" data-preview={p.kind === "nom" ? "/work/nom-frame.jpg" : p.image}><b>{p.title}</b><span>{p.tag}</span><em>↗</em></a>
                  : <div data-preview={p.kind === "nom" ? "/work/nom-frame.jpg" : p.image}><b>{p.title}</b><span>{p.tag}</span><em /></div>}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- wall text: the numbers ---------- */}
        <section className="wk-nums" aria-label="By the numbers">
          <p className="wk-label wk-rise">Wall text · by the numbers</p>
          <div className="wk-nums-grid">
            {NUMS.map((x) => (
              <div key={x.t} className="wk-rise">
                <b data-count={x.n} data-pre={x.pre} data-suf={x.suf} data-dec={x.dec}>{fmtNum(x)}</b>
                <span>{x.t}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- please touch: the working collection ---------- */}
        <Exhibits clients={clients} />

        {/* ---------- follow the line ---------- */}
        <section id="process" className="wk-proc" aria-label="Process">
          <div className="wk-wall-head">
            <p className="wk-label wk-rise">Process</p>
            <h2 className="wk-h2" data-rise>Follow the<br /><em>line.</em></h2>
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
          <div className="wk-faq-head">
            <p className="wk-label wk-rise">Front desk</p>
            <h2 className="wk-h2" data-rise>Ask<br /><em>anything.</em></h2>
            <div className="wk-desk wk-rise">
              <p>Not on the list? Ask me directly.</p>
              <div>
                <a href={`mailto:${email}`} className="wk-mail">{email}</a>
                <a href={calendly} target="_blank" rel="noopener" className="wk-mail">Book an intro call ↗</a>
              </div>
            </div>
          </div>
          <div className="wk-faq-list wk-rise">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`wk-qa${open === i ? " is-open" : ""}`}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><em aria-hidden>Q.{pad(i + 1)}</em><span>{f.q}</span><i aria-hidden /></button>
                <div className="wk-qa-a" style={{ height: open === i ? (hs[i] ?? "auto") : 0 }}>
                  <div ref={(el) => { ans.current[i] = el; }}><p>{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- the way out ---------- */}
        <section className="wk-exit" aria-label="Contact">
          {/* the Contact link lands where the walk out has finished, not on its first frame */}
          <span id="contact" className="wk-exit-anchor" aria-hidden />
          <div className="wk-exit-stage">
            <canvas ref={exitCanvas} className="wk-exit-canvas" aria-hidden />
            <div className="wk-exit-white" aria-hidden />
            <div className="wk-exit-copy">
              <div className="wk-exit-top">
                <p className="wk-label wk-rise"><i /> Taking new projects</p>
                <a href="/start" className="wk-exit-big" aria-label="Start a project" data-cursor-label="Start">
                  {["Start a", "project"].map((line) => (
                    <span className="wk-exit-line" key={line} aria-hidden>{Array.from(line).map((ch, k) => <span key={k}>{ch === " " ? "\u00A0" : ch}</span>)}</span>
                  ))}
                </a>
              </div>
              <div className="wk-exit-row wk-rise">
                <a href="/start" className="wk-btn wk-exit-go"><i />Start a project<i /></a>
                <a href={calendly} target="_blank" rel="noopener" className="wk-btn wk-btn-line"><i />Book an intro call<i /></a>
                <a href={`mailto:${email}`} className="wk-mail">{email}</a>
                <a href="/start" className="wk-exit-now" data-cursor-label="Start">
                  <span className="wk-label"><i /> Now showing</span>
                  <b>Your business</b>
                  <span className="wk-now-host">No. {pad(clients.length + 1)} · Reserved</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {children}
    </div>
  );
}
