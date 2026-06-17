import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { BANNERS } from "../../data/movies";

export default function BannerCarousel() {
  const [active, setActive]   = useState(0);
  const [fading, setFading]   = useState(false);
  const [paused, setPaused]   = useState(false);
  const timerRef              = useRef(null);

  const goTo = (idx) => {
    if (idx === active) return;
    setFading(true);
    setTimeout(() => { setActive(idx); setFading(false); }, 220);
  };

  const prev = () => goTo((active - 1 + BANNERS.length) % BANNERS.length);
  const next = () => goTo((active + 1) % BANNERS.length);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, 4500);
    return () => clearInterval(timerRef.current);
  }, [paused, active]);

  const b = BANNERS[active];

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{ height: 420, transition: "background 0.5s ease",
        background: `linear-gradient(120deg, ${b.bgFrom} 0%, ${b.bgTo} 50%, ${b.bgFrom} 100%)` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full blur-3xl opacity-20"
          style={{ width: 600, height: 600, background: b.accent, top: -100, right: -100 }} />
        <div className="absolute rounded-full blur-2xl opacity-10"
          style={{ width: 300, height: 300, background: b.accent, bottom: -80, left: -60 }} />
      </div>

      {/* Main content */}
      <div
        className="relative h-full max-w-7xl mx-auto px-10 flex items-center justify-between"
        style={{ opacity: fading ? 0 : 1, transition: "opacity 0.22s ease" }}
      >
        {/* ── Left text ── */}
        <div style={{ maxWidth: 520 }}>
          {/* Tag */}
          <span
            style={{
              display: "inline-block", fontSize: 10, fontWeight: 800,
              letterSpacing: "2px", textTransform: "uppercase",
              padding: "4px 12px", borderRadius: 20, marginBottom: 18,
              background: b.accent + "22", color: b.light,
              border: `1px solid ${b.accent}55`,
            }}
          >
            {b.tag}
          </span>

          {/* Title */}
          <h1
            style={{ color: "#ffffff", fontWeight: 900, lineHeight: 1.08,
              fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 14 }}
          >
            {b.title}
          </h1>

          {/* Genre tags */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            {b.genres.map((g) => (
              <span key={g}
                style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                  background: b.accent + "1a", color: b.light, border: `1px solid ${b.accent}35` }}
              >
                {g}
              </span>
            ))}
          </div>

          {/* Description */}
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.6, marginBottom: 6 }}>
            {b.desc}
          </p>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginBottom: 28 }}>
            {b.cast}
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", gap: 12 }}>
            <Link to="/movies"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: b.accent, color: "#ffffff", fontWeight: 800,
                fontSize: 14, padding: "10px 24px", borderRadius: 6, textDecoration: "none",
              }}
            >
              Book Tickets
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link to="/movies"
              style={{
                display: "inline-flex", alignItems: "center",
                color: b.light, fontWeight: 600, fontSize: 14,
                padding: "10px 20px", borderRadius: 6, textDecoration: "none",
                border: `1px solid ${b.accent}40`,
              }}
            >
              See Details
            </Link>
          </div>
        </div>

        {/* ── Right poster card ── */}
        <div className="hidden md:flex items-center justify-center" style={{ marginLeft: 48, flexShrink: 0 }}>
          <div
            style={{
              width: 200, height: 290, borderRadius: 12,
              background: `linear-gradient(155deg, ${b.bgTo}, ${b.bgFrom})`,
              border: `2px solid ${b.accent}40`,
              boxShadow: `0 32px 80px ${b.accent}35, 0 0 0 1px ${b.accent}20`,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              position: "relative", overflow: "hidden",
            }}
          >
            {/* Shimmer line */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${b.accent}, transparent)` }} />
            <div style={{ fontSize: 72, lineHeight: 1, marginBottom: 16 }}>{b.emoji}</div>
            <p style={{ color: b.light, fontWeight: 800, fontSize: 14, textAlign: "center", padding: "0 16px", lineHeight: 1.3 }}>
              {b.title}
            </p>
            <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
              {b.genres.slice(0, 2).map((g) => (
                <span key={g} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, background: b.accent, color: "#fff", fontWeight: 700 }}>
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Left arrow ── */}
      <button onClick={prev}
        className="absolute top-1/2 left-4 -translate-y-1/2 flex items-center justify-center rounded-full transition hover:scale-110"
        style={{ width: 44, height: 44, background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.15)" }}
      >
        <svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* ── Right arrow ── */}
      <button onClick={next}
        className="absolute top-1/2 right-4 -translate-y-1/2 flex items-center justify-center rounded-full transition hover:scale-110"
        style={{ width: 44, height: 44, background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.15)" }}
      >
        <svg width="20" height="20" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ── Dot indicators ── */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {BANNERS.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
            className="rounded-full transition-all duration-300"
            style={{
              height: 7,
              width: i === active ? 28 : 7,
              background: i === active ? b.accent : "rgba(255,255,255,0.35)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
