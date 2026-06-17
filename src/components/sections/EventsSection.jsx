import { useRef } from "react";
import { Link } from "react-router-dom";
import { EVENTS } from "../../data/homeData";

function EventCard({ ev }) {
  return (
    <div className="flex-shrink-0 group cursor-pointer" style={{ width: 220 }}>
      <div className="rounded-lg overflow-hidden transition-all duration-200 group-hover:-translate-y-1"
        style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.13)" }}>

        {/* Image / visual area */}
        <div style={{ height: 132, background: ev.bg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <span style={{ fontSize: 56, filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))" }}>{ev.emoji}</span>
          <span style={{
            position: "absolute", top: 8, left: 8, fontSize: 10, fontWeight: 700,
            padding: "2px 8px", borderRadius: 20, color: "#fff", background: ev.accent,
          }}>
            {ev.category}
          </span>
        </div>

        {/* Info */}
        <div style={{ background: "#fff", padding: "10px 12px 14px" }}>
          <p style={{ fontWeight: 700, fontSize: 13, color: "#212121", lineHeight: 1.35 }}
            className="line-clamp-2">{ev.title}</p>
          <p style={{ fontSize: 11, color: "#888", marginTop: 5 }}>📅 {ev.date}</p>
          <p style={{ fontSize: 11, color: "#888", marginTop: 2 }}>📍 {ev.venue}</p>
          <p style={{ fontSize: 12, fontWeight: 800, color: ev.accent, marginTop: 8 }}>{ev.price}</p>
        </div>
      </div>
    </div>
  );
}

export default function EventsSection() {
  const rowRef = useRef(null);
  const scroll = (d) => rowRef.current?.scrollBy({ left: d * 700, behavior: "smooth" });

  return (
    <section>
      <SectionHeader title="Recommended Events" linkLabel="See All Events" linkTo="/movies" onLeft={() => scroll(-1)} onRight={() => scroll(1)} />
      <div ref={rowRef} className="scroll-row">
        {EVENTS.map((ev) => <EventCard key={ev.id} ev={ev} />)}
      </div>
    </section>
  );
}

export function SectionHeader({ title, linkLabel = "See All", linkTo, onLeft, onRight }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121", margin: 0 }}>{title}</h2>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Link to={linkTo} style={{ fontSize: 13, color: "#F84464", fontWeight: 700, textDecoration: "none" }}>
          {linkLabel} &rsaquo;
        </Link>
        {onLeft && <>
          <ArrowBtn dir="left"  onClick={onLeft}  />
          <ArrowBtn dir="right" onClick={onRight} />
        </>}
      </div>
    </div>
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
