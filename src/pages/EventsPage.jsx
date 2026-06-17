import { useState } from "react";
import { Link } from "react-router-dom";

const CATEGORIES = ["All", "Music", "Comedy", "Theatre", "Festivals", "Kids", "Workshops"];

const EVENTS = [
  { id:1, emoji:"🎵", title:"Arijit Singh Live World Tour 2025", cat:"Music", date:"Sat, 28 Jun 2025", venue:"Palace Grounds, Bengaluru", price:"₹1,499", bg:"linear-gradient(135deg,#1a0030,#5c0099)" },
  { id:2, emoji:"🎤", title:"Diljit Dosanjh — Dil-Luminati Tour", cat:"Music", date:"Sat, 19 Jul 2025", venue:"NICE Grounds, Bengaluru", price:"₹2,499", bg:"linear-gradient(135deg,#001a40,#0040aa)" },
  { id:3, emoji:"😂", title:"Zakir Khan Live — Sakht Launda", cat:"Comedy", date:"Sun, 29 Jun 2025", venue:"Chowdiah Memorial Hall", price:"₹799", bg:"linear-gradient(135deg,#1a1000,#604000)" },
  { id:4, emoji:"🎸", title:"NH7 Weekender 2025", cat:"Festivals", date:"Oct 2025", venue:"Mahalaxmi Lawns, Pune", price:"₹2,999", bg:"linear-gradient(135deg,#001a1a,#005040)" },
  { id:5, emoji:"🎭", title:"Hamlet — The Royal Shakespeare Company", cat:"Theatre", date:"Sun, 29 Jun 2025", venue:"Rang Shankara, Bengaluru", price:"₹499", bg:"linear-gradient(135deg,#000d1a,#00254d)" },
  { id:6, emoji:"🎪", title:"Cirque du Soleil — LUZIA", cat:"Theatre", date:"Fri, 4 Jul 2025", venue:"KTPO, Whitefield", price:"₹1,999", bg:"linear-gradient(135deg,#1a0010,#5c003a)" },
  { id:7, emoji:"🎻", title:"A.R. Rahman — World of Rahman Concert", cat:"Music", date:"Aug 2025", venue:"DY Patil Stadium, Mumbai", price:"₹1,999", bg:"linear-gradient(135deg,#100020,#400080)" },
  { id:8, emoji:"🎯", title:"Comedy Premier League Season 5", cat:"Comedy", date:"Sun, 6 Jul 2025", venue:"The Humming Tree, Bengaluru", price:"₹599", bg:"linear-gradient(135deg,#1a0800,#5c2000)" },
];

function EventCard({ ev }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ borderRadius: 12, overflow: "hidden", background: "#1a1a2e", cursor: "pointer", transform: hovered ? "translateY(-4px)" : "none", boxShadow: hovered ? "0 12px 32px rgba(0,0,0,0.4)" : "0 4px 16px rgba(0,0,0,0.2)", transition: "all 0.2s" }}>

      {/* Image area */}
      <div style={{ height: 180, background: ev.bg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <span style={{ fontSize: 64 }}>{ev.emoji}</span>
        <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: 20, letterSpacing: "0.5px" }}>
          {ev.cat.toUpperCase()}
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "14px 16px 18px" }}>
        <p style={{ color: "#fff", fontSize: 15, fontWeight: 700, lineHeight: 1.35, margin: "0 0 10px", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
          {ev.title}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <span style={{ color: "#DC354B", fontSize: 12 }}>📅</span>
          <span style={{ color: "#aaa", fontSize: 12 }}>{ev.date}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          <span style={{ color: "#DC354B", fontSize: 12 }}>📍</span>
          <span style={{ color: "#aaa", fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ev.venue}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ color: "#888", fontSize: 11 }}>Starts from </span>
            <span style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>{ev.price}</span>
          </div>
          <button style={{ background: "#DC354B", color: "#fff", border: "none", borderRadius: 6, padding: "8px 18px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
            Book
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  const [activecat, setActiveCat] = useState("All");

  const filtered = activecat === "All" ? EVENTS : EVENTS.filter(e => e.cat === activecat);

  return (
    <div style={{ background: "#0d0d0d", minHeight: "100vh" }}>

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #0d001a 0%, #2d0066 50%, #1a0033 100%)", padding: "60px 40px", textAlign: "center" }}>
        <h1 style={{ color: "#fff", fontSize: 42, fontWeight: 900, margin: "0 0 12px", letterSpacing: "-0.5px" }}>Live Events & Concerts</h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, margin: 0 }}>Discover the best live experiences happening near you</p>
      </div>

      {/* Category filter */}
      <div style={{ display: "flex", gap: 10, padding: "24px 40px 0", overflowX: "auto", scrollbarWidth: "none" }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCat(cat)}
            style={{ flexShrink: 0, padding: "8px 20px", borderRadius: 20, border: activecat === cat ? "none" : "1px solid rgba(255,255,255,0.2)", background: activecat === cat ? "#DC354B" : "transparent", color: activecat === cat ? "#fff" : "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ padding: "24px 40px 48px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
        {filtered.map(ev => <EventCard key={ev.id} ev={ev} />)}
      </div>
    </div>
  );
}
