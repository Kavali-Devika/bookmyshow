import { useRef } from "react";
import { Link } from "react-router-dom";
import { CINEMAS } from "../../data/homeData";

function Stars({ rating }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
      <svg width="12" height="12" fill="#F59E0B" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <span style={{ fontSize: 12, fontWeight: 700, color: "#555" }}>{rating}</span>
    </div>
  );
}

function CinemaCard({ cinema }) {
  return (
    <Link to="/movies" className="flex-shrink-0 group" style={{ width: 240, textDecoration: "none" }}>
      <div
        className="rounded-lg bg-white transition-all duration-200 group-hover:-translate-y-1"
        style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.10)", overflow: "hidden" }}
      >
        {/* Header strip */}
        <div style={{ height: 6, background: cinema.color }} />

        <div style={{ padding: "14px 16px 16px" }}>
          {/* Chain badge */}
          <span style={{
            display: "inline-block", fontSize: 10, fontWeight: 800,
            padding: "2px 8px", borderRadius: 4, marginBottom: 8,
            background: cinema.color + "18", color: cinema.color,
            border: `1px solid ${cinema.color}40`, letterSpacing: "0.5px",
          }}>
            {cinema.chain}
          </span>

          <p style={{ fontSize: 14, fontWeight: 700, color: "#212121", lineHeight: 1.3 }}
            className="line-clamp-2">
            {cinema.name}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
            <svg width="11" height="11" fill="#888" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
            </svg>
            <span style={{ fontSize: 11, color: "#888" }}>{cinema.location}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12 }}>
            <Stars rating={cinema.rating} />
            <span style={{ fontSize: 11, color: "#888" }}>{cinema.screens} screens</span>
          </div>

          <button style={{
            width: "100%", marginTop: 12, padding: "7px 0",
            background: cinema.color, color: "#fff",
            fontSize: 12, fontWeight: 700, borderRadius: 4, border: "none", cursor: "pointer",
          }}>
            Book Now
          </button>
        </div>
      </div>
    </Link>
  );
}

export default function CinemaSection() {
  const rowRef = useRef(null);
  const scroll = (d) => rowRef.current?.scrollBy({ left: d * 700, behavior: "smooth" });

  return (
    <section>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121", margin: 0 }}>Popular Cinemas</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Link to="/movies" style={{ fontSize: 13, color: "#F84464", fontWeight: 700, textDecoration: "none" }}>
            See All &rsaquo;
          </Link>
          <ArrowBtn dir="left"  onClick={() => scroll(-1)} />
          <ArrowBtn dir="right" onClick={() => scroll(1)}  />
        </div>
      </div>
      <div ref={rowRef} className="scroll-row">
        {CINEMAS.map((c) => <CinemaCard key={c.id} cinema={c} />)}
      </div>
    </section>
  );
}

function ArrowBtn({ dir, onClick }) {
  return (
    <button onClick={onClick}
      style={{ width: 32, height: 32, borderRadius: "50%", border: "1px solid #e0e0e0", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
      <svg width="14" height="14" fill="none" stroke="#555" strokeWidth="2.5" viewBox="0 0 24 24">
        {dir === "left"
          ? <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          : <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />}
      </svg>
    </button>
  );
}
