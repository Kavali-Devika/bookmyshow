import { useState } from "react";

const CATS = ["All", "Cricket", "Football", "Kabaddi", "Tennis", "Badminton"];

const SPORTS = [
  { id:1, emoji:"🏏", title:"IPL 2025 — RCB vs MI", cat:"Cricket", date:"Sat, 28 Jun 2025", venue:"M. Chinnaswamy Stadium, Bengaluru", price:"₹800", team1:"RCB", team2:"MI", t1color:"#DC354B", t2color:"#004BA0" },
  { id:2, emoji:"⚽", title:"ISL Final 2025 — Bengaluru FC vs Mumbai City", cat:"Football", date:"Sun, 6 Jul 2025", venue:"Sree Kanteerava Stadium", price:"₹500", team1:"BFC", team2:"MCFC", t1color:"#003087", t2color:"#6CABDD" },
  { id:3, emoji:"🤼", title:"PKL Season 11 — Bengaluru Bulls vs UP Yoddhas", cat:"Kabaddi", date:"Fri, 11 Jul 2025", venue:"Sheraton Grand Bangalore Hotel", price:"₹300", team1:"BB", team2:"UPY", t1color:"#FF6B00", t2color:"#006400" },
  { id:4, emoji:"🎾", title:"Tata Open Maharashtra 2025", cat:"Tennis", date:"Jan 2026", venue:"Balewadi Stadium, Pune", price:"₹1,200", team1:"ATP", team2:"250", t1color:"#00A651", t2color:"#FFA500" },
  { id:5, emoji:"🏸", title:"India Open Badminton 2025", cat:"Badminton", date:"Mar 2026", venue:"KD Jadhav Indoor Hall, Delhi", price:"₹600", team1:"BWF", team2:"SUPER 750", t1color:"#003087", t2color:"#CE1126" },
  { id:6, emoji:"🏏", title:"India vs Australia T20I Series", cat:"Cricket", date:"Sep 2025", venue:"Multiple Venues", price:"₹1,500", team1:"IND", team2:"AUS", t1color:"#003087", t2color:"#FFCD00" },
];

export default function SportsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? SPORTS : SPORTS.filter(s => s.cat === active);

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg,#1a0800,#5c2000,#1a0800)", padding: "60px 40px", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🏆</div>
        <h1 style={{ color: "#fff", fontSize: 40, fontWeight: 900, margin: "0 0 10px" }}>Sports Events</h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, margin: 0 }}>Feel the thrill of live sports action</p>
      </div>

      <div style={{ display: "flex", gap: 10, padding: "24px 40px 0", overflowX: "auto", scrollbarWidth: "none" }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setActive(c)}
            style={{ flexShrink: 0, padding: "8px 20px", borderRadius: 20, border: active === c ? "none" : "1px solid rgba(255,255,255,0.2)", background: active === c ? "#d97706" : "transparent", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ padding: "24px 40px 48px", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
        {filtered.map(s => (
          <div key={s.id} style={{ background: "#1a1a1a", borderRadius: 12, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)" }}>
            {/* VS banner */}
            <div style={{ background: "linear-gradient(135deg,#1a0e00,#3a2000)", padding: "24px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: s.t1color, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px", fontSize: 14, fontWeight: 900, color: "#fff" }}>{s.team1}</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 24, fontWeight: 900 }}>VS</span>
                <div style={{ fontSize: 28, marginTop: 4 }}>{s.emoji}</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: s.t2color, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px", fontSize: 14, fontWeight: 900, color: "#fff" }}>{s.team2}</div>
              </div>
            </div>
            <div style={{ padding: "14px 16px 18px" }}>
              <span style={{ background: "#d97706", color: "#fff", fontSize: 9, fontWeight: 800, padding: "3px 8px", borderRadius: 3, letterSpacing: "0.5px" }}>{s.cat.toUpperCase()}</span>
              <p style={{ color: "#fff", fontSize: 15, fontWeight: 700, margin: "10px 0 8px", lineHeight: 1.3 }}>{s.title}</p>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 4px" }}>📅 {s.date}</p>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 14px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>📍 {s.venue}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <span style={{ color: "#888", fontSize: 11 }}>From </span>
                  <span style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>{s.price}</span>
                </div>
                <button style={{ background: "#d97706", color: "#fff", border: "none", borderRadius: 6, padding: "8px 20px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Book</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
