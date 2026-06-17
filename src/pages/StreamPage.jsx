import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const STREAM_ITEMS = [
  {
    id: 1,
    badge: "PREMIERE",
    badgeIcon: "▶",
    tagline: "Brand new releases every Friday",
    title: "Michael",
    meta: "2h 10m • Biography, Drama, Musical • UA13+",
    language: "English, Hindi",
    desc: "Michael is an upcoming American biographical musical drama film directed by Antoine Fuqua and written by John Logan, based on the life of the American singer, songwriter, and dancer Michael Jackson.",
    poster: "https://image.tmdb.org/t/p/w500/oB3tVQ9teTOrEDIRjXoIyFoWV98.jpg",
    bg: "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(20,10,40,0.85) 40%, rgba(40,20,80,0.5) 100%)",
    accent: "#E50914",
  },
  {
    id: 2,
    badge: "EXCLUSIVE",
    badgeIcon: "⭐",
    tagline: "Only on BookMyShow Stream",
    title: "Oppenheimer",
    meta: "3h 0m • Biography, Drama, History • UA13+",
    language: "English",
    desc: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8giaFIzmZTToSIiwVu0mozp.jpg",
    bg: "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(10,20,40,0.85) 40%, rgba(20,40,80,0.5) 100%)",
    accent: "#f59e0b",
  },
  {
    id: 3,
    badge: "NEW",
    badgeIcon: "🔥",
    tagline: "Streaming now",
    title: "Animal",
    meta: "3h 21m • Action, Crime, Drama • A",
    language: "Hindi",
    desc: "A son returns from abroad to reconnect with his powerful father, only to become entangled in a deadly power struggle.",
    poster: "https://image.tmdb.org/t/p/w500/9TbADEP3m0qcr3GKfT3kMa4PYbg.jpg",
    bg: "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(40,5,5,0.85) 40%, rgba(80,10,10,0.5) 100%)",
    accent: "#DC354B",
  },
  {
    id: 4,
    badge: "PREMIERE",
    badgeIcon: "▶",
    tagline: "Brand new releases every Friday",
    title: "Jawan",
    meta: "2h 49m • Action, Drama, Thriller • UA13+",
    language: "Hindi, Tamil",
    desc: "A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in the society.",
    poster: "https://image.tmdb.org/t/p/w500/oB3tVQ9teTOrEDIRjXoIyFoWV98.jpg",
    bg: "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(5,20,5,0.85) 40%, rgba(10,50,10,0.5) 100%)",
    accent: "#10b981",
  },
];

const STREAM_ROWS = [
  {
    title: "Premieres This Week",
    items: [
      { id:1, title:"Michael", genre:"Biography • Drama", poster:"https://image.tmdb.org/t/p/w500/oB3tVQ9teTOrEDIRjXoIyFoWV98.jpg", badge:"PREMIERE" },
      { id:2, title:"Oppenheimer", genre:"History • Drama", poster:"https://image.tmdb.org/t/p/w500/8Gxv8giaFIzmZTToSIiwVu0mozp.jpg", badge:"EXCLUSIVE" },
      { id:3, title:"Animal", genre:"Action • Crime", poster:"https://image.tmdb.org/t/p/w500/9TbADEP3m0qcr3GKfT3kMa4PYbg.jpg", badge:"NEW" },
      { id:4, title:"Guardians Vol.3", genre:"Action • Sci-Fi", poster:"https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg", badge:"" },
      { id:5, title:"Dunki", genre:"Drama • Comedy", poster:"https://image.tmdb.org/t/p/w500/hqrFNqLGCJOHB3PSqGwbRvODsqv.jpg", badge:"PREMIERE" },
      { id:6, title:"Pathaan", genre:"Action • Thriller", poster:"https://image.tmdb.org/t/p/w500/eVSa4TpyXbOdk9fXSD6OcORJGtv.jpg", badge:"" },
    ],
  },
  {
    title: "Top Picks For You",
    items: [
      { id:7, title:"Leo", genre:"Action • Thriller", poster:"https://image.tmdb.org/t/p/w500/5GpFmBDVAU6aFbT2FMFdXTWHnsU.jpg", badge:"" },
      { id:8, title:"Salaar", genre:"Action • Adventure", poster:"https://image.tmdb.org/t/p/w500/5AqNL8YrwV7IhW8nDmqbD5zqJNa.jpg", badge:"NEW" },
      { id:9, title:"Fighter", genre:"Action", poster:"https://image.tmdb.org/t/p/w500/sno2mMVSHbEFcM0tYnT5Haf8JBk.jpg", badge:"" },
      { id:10, title:"Merry Christmas", genre:"Thriller • Romance", poster:"https://image.tmdb.org/t/p/w500/x8fxEDQNrBqYDYnbfGqSzF2dqBM.jpg", badge:"EXCLUSIVE" },
      { id:11, title:"Jawan", genre:"Action • Drama", poster:"https://image.tmdb.org/t/p/w500/oB3tVQ9teTOrEDIRjXoIyFoWV98.jpg", badge:"" },
      { id:12, title:"Stree 2", genre:"Comedy • Horror", poster:"https://image.tmdb.org/t/p/w500/qdnSPCkFAXWOlaMSdABbHBjLpRc.jpg", badge:"PREMIERE" },
    ],
  },
];

function StreamCard({ item }) {
  const [err, setErr] = useState(false);
  return (
    <div style={{ flexShrink: 0, width: 160, cursor: "pointer", position: "relative" }}
      onMouseEnter={e => e.currentTarget.querySelector(".overlay").style.opacity = "1"}
      onMouseLeave={e => e.currentTarget.querySelector(".overlay").style.opacity = "0"}>
      <div style={{ borderRadius: 8, overflow: "hidden", aspectRatio: "2/3", position: "relative" }}>
        {!err ? (
          <img src={item.poster} alt={item.title} onError={() => setErr(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}/>
        ) : (
          <div style={{ width: "100%", height: "100%", background: "#1a1a2e", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 36 }}>🎬</span>
          </div>
        )}
        {item.badge && (
          <div style={{ position: "absolute", top: 8, left: 0, background: "#DC354B", color: "#fff", fontSize: 9, fontWeight: 800, padding: "3px 8px", letterSpacing: "0.5px" }}>
            {item.badge}
          </div>
        )}
        {/* Hover overlay */}
        <div className="overlay" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.2s" }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 18, marginLeft: 3 }}>▶</span>
          </div>
        </div>
      </div>
      <p style={{ color: "#fff", fontSize: 12, fontWeight: 500, marginTop: 8, lineHeight: 1.3, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
        {item.title}
      </p>
      <p style={{ color: "#999", fontSize: 11, marginTop: 2 }}>{item.genre}</p>
    </div>
  );
}

export default function StreamPage() {
  const [current, setCurrent] = useState(0);
  const [imgErr, setImgErr] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => setCurrent(c => (c + 1) % STREAM_ITEMS.length), 5000);
    return () => clearTimeout(timerRef.current);
  }, [current]);

  const slide = STREAM_ITEMS[current];

  function goTo(i) {
    clearTimeout(timerRef.current);
    setImgErr(false);
    setCurrent((i + STREAM_ITEMS.length) % STREAM_ITEMS.length);
  }

  return (
    <div style={{ background: "#000", minHeight: "100vh" }}>

      {/* ── Cinematic Hero (matches real BMS Stream screenshot) ── */}
      <div style={{ position: "relative", width: "100%", height: "88vh", minHeight: 520, overflow: "hidden" }}>

        {/* Blurred dark backdrop */}
        <div style={{ position: "absolute", inset: 0, background: slide.bg, zIndex: 1 }} />
        {/* Background glow */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(80,40,120,0.3) 0%, transparent 70%)", zIndex: 1 }} />

        {/* Content row */}
        <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center", padding: "0 80px", gap: 60, maxWidth: 1400, margin: "0 auto" }}>

          {/* Left: Movie poster card */}
          <div style={{ flexShrink: 0, width: 220, borderRadius: 8, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.7)" }}>
            <div style={{ aspectRatio: "2/3", background: "#1a1a2e", position: "relative" }}>
              {!imgErr ? (
                <img src={slide.poster} alt={slide.title} onError={() => setImgErr(true)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}/>
              ) : (
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 56 }}>🎬</span>
                </div>
              )}
              {/* Language tag at bottom */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.75)", padding: "8px 12px", textAlign: "center" }}>
                <span style={{ color: "#fff", fontSize: 11, fontWeight: 500 }}>{slide.language}</span>
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div style={{ flex: 1 }}>
            {/* Badge */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 4, padding: "5px 12px" }}>
                <span style={{ color: slide.accent, fontSize: 13 }}>{slide.badgeIcon}</span>
                <span style={{ color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: "1px" }}>{slide.badge}</span>
              </span>
              <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>{slide.tagline}</span>
            </div>

            {/* Title */}
            <h1 style={{ color: "#fff", fontSize: 52, fontWeight: 900, margin: "0 0 16px", lineHeight: 1.05, letterSpacing: "-1px" }}>
              {slide.title}
            </h1>

            {/* Meta */}
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, margin: "0 0 8px", fontWeight: 400 }}>
              {slide.meta}
            </p>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, margin: "0 0 20px" }}>
              {slide.language}
            </p>

            {/* Description */}
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, lineHeight: 1.65, maxWidth: 560, margin: "0 0 32px" }}>
              {slide.desc}
            </p>

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: 14 }}>
              <button style={{ display: "flex", alignItems: "center", gap: 8, background: "#fff", color: "#000", border: "none", borderRadius: 6, padding: "12px 28px", fontSize: 15, fontWeight: 800, cursor: "pointer" }}>
                <span>▶</span> Watch Now
              </button>
              <button style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 6, padding: "12px 24px", fontSize: 15, fontWeight: 600, cursor: "pointer", backdropFilter: "blur(8px)" }}>
                + Watchlist
              </button>
            </div>
          </div>
        </div>

        {/* Video Library button — top right */}
        <div style={{ position: "absolute", top: 24, right: 32, zIndex: 3 }}>
          <button style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,0.6)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 6, padding: "10px 18px", fontSize: 14, fontWeight: 600, cursor: "pointer", backdropFilter: "blur(8px)" }}>
            <span style={{ fontSize: 18 }}>📺</span>
            Video Library
            <span style={{ fontSize: 16 }}>›</span>
          </button>
        </div>

        {/* Left arrow */}
        <button onClick={() => goTo(current - 1)}
          style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", zIndex: 3, width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)" }}>
          ‹
        </button>

        {/* Right arrow */}
        <button onClick={() => goTo(current + 1)}
          style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", zIndex: 3, width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)" }}>
          ›
        </button>

        {/* Dot indicators */}
        <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 3 }}>
          {STREAM_ITEMS.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, border: "none", background: i === current ? "#fff" : "rgba(255,255,255,0.35)", cursor: "pointer", transition: "all 0.3s", padding: 0 }}/>
          ))}
        </div>
      </div>

      {/* ── Content rows ─────────────────────────────────────── */}
      <div style={{ padding: "32px 40px 48px" }}>
        {STREAM_ROWS.map((row) => (
          <div key={row.title} style={{ marginBottom: 40 }}>
            <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 16px" }}>{row.title}</h2>
            <div style={{ display: "flex", gap: 16, overflowX: "auto", scrollbarWidth: "none", paddingBottom: 8 }}>
              {row.items.map((item) => <StreamCard key={item.id} item={item} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
