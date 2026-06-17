import { useState } from "react";

const CATS = ["All", "Drama", "Comedy", "Musical", "Children", "Classic"];

const PLAYS = [
  { id:1, emoji:"🎭", title:"Hamlet", sub:"Royal Shakespeare Company", cat:"Drama", date:"Sun, 29 Jun 2025", venue:"Rang Shankara, Bengaluru", price:"₹499", lang:"English", duration:"3h 0m" },
  { id:2, emoji:"😂", title:"Piya Behrupiya", sub:"Company Theatre", cat:"Comedy", date:"Sat, 5 Jul 2025", venue:"NCPA, Mumbai", price:"₹350", lang:"Hindi", duration:"2h 30m" },
  { id:3, emoji:"🎵", title:"Les Misérables", sub:"Broadway India", cat:"Musical", date:"Fri, 11 Jul 2025", venue:"Bal Gandharva Rang Mandir", price:"₹999", lang:"English", duration:"2h 45m" },
  { id:4, emoji:"👶", title:"The Lion King Jr.", sub:"Kids Theatre Company", cat:"Children", date:"Sun, 6 Jul 2025", venue:"Alliance Française, Bengaluru", price:"₹299", lang:"English", duration:"1h 30m" },
  { id:5, emoji:"👑", title:"Macbeth", sub:"National School of Drama", cat:"Classic", date:"Sat, 19 Jul 2025", venue:"Kamani Auditorium, Delhi", price:"₹600", lang:"Hindi", duration:"2h 15m" },
  { id:6, emoji:"🎉", title:"Shivaji Underground Bhimnagar Mohalla", sub:"Aasakta", cat:"Drama", date:"Sun, 20 Jul 2025", venue:"Prithvi Theatre, Mumbai", price:"₹400", lang:"Marathi", duration:"2h 0m" },
];

export default function PlaysPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PLAYS : PLAYS.filter(p => p.cat === active);

  return (
    <div style={{ background: "#050d1a", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg,#000d1a,#002060,#000d1a)", padding: "60px 40px", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🎭</div>
        <h1 style={{ color: "#fff", fontSize: 40, fontWeight: 900, margin: "0 0 10px" }}>Plays & Theatre</h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, margin: 0 }}>Experience the magic of live theatre performances</p>
      </div>

      <div style={{ display: "flex", gap: 10, padding: "24px 40px 0", overflowX: "auto", scrollbarWidth: "none" }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setActive(c)}
            style={{ flexShrink: 0, padding: "8px 20px", borderRadius: 20, border: active === c ? "none" : "1px solid rgba(255,255,255,0.2)", background: active === c ? "#0891b2" : "transparent", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ padding: "24px 40px 48px", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: "#0f1f35", borderRadius: 12, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ height: 140, background: `linear-gradient(135deg, #001830, #003080)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <span style={{ fontSize: 56 }}>{p.emoji}</span>
              <span style={{ position: "absolute", top: 12, left: 12, background: "#0891b2", color: "#fff", fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 20 }}>{p.cat}</span>
              <span style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: 11, padding: "3px 10px", borderRadius: 4 }}>{p.duration}</span>
            </div>
            <div style={{ padding: "14px 16px 18px" }}>
              <p style={{ color: "#fff", fontSize: 16, fontWeight: 700, margin: "0 0 4px" }}>{p.title}</p>
              <p style={{ color: "#0891b2", fontSize: 12, margin: "0 0 10px" }}>{p.sub}</p>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 4px" }}>📅 {p.date}</p>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 4px" }}>📍 {p.venue}</p>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 14px" }}>🗣 {p.lang}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>{p.price}</span>
                <button style={{ background: "#0891b2", color: "#fff", border: "none", borderRadius: 6, padding: "8px 20px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Book</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
