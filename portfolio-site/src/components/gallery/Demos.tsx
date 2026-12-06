"use client";
// "Please touch": four tiny working interfaces, one per service (library patterns mini-dash-cards and
// booking-widget). They are demos with sample content, labelled as such.
import { useEffect, useState } from "react";

const SWATCHES = [["Ink", "#0a0a0a"], ["Blue", "#1638ff"], ["Clay", "#b4532a"], ["Forest", "#1f5a3d"]] as const;

function SiteDemo() {
  const [c, setC] = useState(1);
  const [serif, setSerif] = useState(false);
  return (
    <div className="dm">
      <div className={`dm-site${serif ? " is-serif" : ""}`} style={{ ["--c" as string]: SWATCHES[c][1] }}>
        <div className="dm-bar"><i /><i /><i /><span>yourbusiness.com</span></div>
        <div className="dm-site-body">
          <div className="dm-site-nav"><b>Your business</b><span /><span /><em>Book</em></div>
          <p className="dm-site-h">Looking as good as the work you do.</p>
          <div className="dm-site-row"><em>Get a quote</em><span /></div>
        </div>
      </div>
      <div className="dm-controls">
        <div className="dm-swatches" role="group" aria-label="Brand colour">
          {SWATCHES.map(([n, v], i) => <button key={n} aria-label={n} aria-pressed={c === i} className={c === i ? "is-on" : ""} style={{ background: v }} onClick={() => setC(i)} />)}
        </div>
        <div className="dm-seg" role="group" aria-label="Typeface">
          <button aria-pressed={!serif} className={!serif ? "is-on" : ""} onClick={() => setSerif(false)}>Grotesk</button>
          <button aria-pressed={serif} className={serif ? "is-on" : ""} onClick={() => setSerif(true)}>Serif</button>
        </div>
      </div>
    </div>
  );
}

function StoreDemo() {
  const [size, setSize] = useState(1);
  const [bag, setBag] = useState(0);
  const [added, setAdded] = useState(false);
  useEffect(() => { if (!added) return; const t = setTimeout(() => setAdded(false), 1400); return () => clearTimeout(t); }, [added]);
  return (
    <div className="dm dm-store">
      <div className="dm-prod">
        <svg viewBox="0 0 120 120" aria-hidden><path d="M42 20c4 8 32 8 36 0l26 14-8 20-12-4v54H36V50l-12 4-8-20z" fill="#fff" stroke="#0a0a0a" strokeWidth="2.5" strokeLinejoin="round" /><path d="M48 20c4 6 20 6 24 0" fill="none" stroke="#0a0a0a" strokeWidth="2.5" /></svg>
        <span className="dm-bag" key={bag} data-n={bag}>Bag {bag}</span>
      </div>
      <div className="dm-store-info">
        <b>Sample tee</b><span>$32</span>
        <div className="dm-seg" role="group" aria-label="Size">
          {["S", "M", "L", "XL"].map((s, i) => <button key={s} aria-pressed={size === i} className={size === i ? "is-on" : ""} onClick={() => setSize(i)}>{s}</button>)}
        </div>
        <button className={`dm-cta${added ? " is-done" : ""}`} onClick={() => { setBag((b) => b + 1); setAdded(true); }}>{added ? "Added ✓" : "Add to bag"}</button>
      </div>
    </div>
  );
}

function BookingDemo() {
  // dates are worked out in the browser so the server and client never disagree
  const [days, setDays] = useState<{ d: string; n: number }[]>([]);
  useEffect(() => {
    const out: { d: string; n: number }[] = [];
    const t = new Date();
    while (out.length < 5) { t.setDate(t.getDate() + 1); if (t.getDay() !== 0 && t.getDay() !== 6) out.push({ d: t.toLocaleDateString("en-US", { weekday: "short" }), n: t.getDate() }); }
    setDays(out);
  }, []);
  const SLOTS = ["9:00 am", "10:30 am", "1:00 pm", "3:30 pm"];
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState(-1);
  const [done, setDone] = useState(false);
  return (
    <div className="dm dm-book">
      {done ? (
        <div className="dm-booked">
          <b>Booked ✓</b>
          <span>{days[day]?.d} {days[day]?.n}, {SLOTS[slot]}</span>
          <button className="dm-link" onClick={() => { setDone(false); setSlot(-1); }}>Pick another time</button>
        </div>
      ) : (
        <>
          <div className="dm-days" role="group" aria-label="Day">
            {days.map((x, i) => <button key={i} aria-pressed={day === i} className={day === i ? "is-on" : ""} onClick={() => { setDay(i); setSlot(-1); }}><span>{x.d}</span><b>{x.n}</b></button>)}
          </div>
          <div className="dm-slots" role="group" aria-label="Time">
            {SLOTS.map((s, i) => <button key={s} aria-pressed={slot === i} className={slot === i ? "is-on" : ""} onClick={() => setSlot(i)}>{s}</button>)}
          </div>
          <button className="dm-cta" disabled={slot < 0} onClick={() => setDone(true)}>{slot < 0 ? "Choose a time" : `Confirm ${SLOTS[slot]}`}</button>
        </>
      )}
    </div>
  );
}

const SERIES = [
  { k: "Week", total: 48, bars: [30, 52, 44, 70, 62, 88, 58] },
  { k: "Month", total: 212, bars: [48, 40, 66, 58, 82, 74, 96] },
  { k: "Year", total: 2460, bars: [22, 36, 48, 60, 72, 84, 100] },
];
function DashDemo() {
  const [r, setR] = useState(0);
  const [n, setN] = useState(SERIES[0].total);
  useEffect(() => {
    const to = SERIES[r].total; let raf = 0; const from = n, t0 = performance.now();
    const step = (t: number) => { const k = Math.min(1, (t - t0) / 600); setN(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [r]);
  return (
    <div className="dm dm-dash">
      <div className="dm-dash-top">
        <div><span>Orders</span><b>{n.toLocaleString("en-US")}</b></div>
        <div className="dm-seg" role="group" aria-label="Range">
          {SERIES.map((s, i) => <button key={s.k} aria-pressed={r === i} className={r === i ? "is-on" : ""} onClick={() => setR(i)}>{s.k}</button>)}
        </div>
      </div>
      <div className="dm-bars" aria-hidden>{SERIES[r].bars.map((h, i) => <i key={i} style={{ height: `${h}%`, transitionDelay: `${i * 30}ms` }} />)}</div>
    </div>
  );
}

const CARDS = [
  { t: "Websites", d: "Designed from a blank page around your brand. Change the colour and the typeface.", ui: <SiteDemo /> },
  { t: "Stores", d: "Product pages built to sell, with a checkout that feels like your brand. Add one to the bag.", ui: <StoreDemo /> },
  { t: "Booking systems", d: "Customers pick a time and it lands in your calendar. Book a slot.", ui: <BookingDemo /> },
  { t: "Portals and dashboards", d: "Your numbers and your clients in one place. Switch the range.", ui: <DashDemo /> },
];

export default function Demos() {
  return (
    <div className="wk-demos">
      {CARDS.map((c, i) => (
        <article key={c.t} className="wk-demo wk-rise" style={{ transitionDelay: `${(i % 2) * 0.08}s` }}>
          <header>
            <span className="wk-label">Exhibit {String.fromCharCode(65 + i)} · working demo, sample content</span>
            <h3>{c.t}</h3>
            <p>{c.d}</p>
          </header>
          {c.ui}
        </article>
      ))}
    </div>
  );
}
