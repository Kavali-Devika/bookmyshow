import { useState } from "react";

const CATS = ["All", "Adventure", "Workshops", "Food & Drink", "Art & Craft", "Kids", "Fitness"];

const ACTIVITIES = [
  { id:1, emoji:"🧗", title:"Rock Climbing & Rappelling Adventure", cat:"Adventure", date:"Every Weekend", venue:"Nandi Hills, Bengaluru", price:"₹1,200", duration:"Full Day", spots:"20 spots left" },
  { id:2, emoji:"🍳", title:"Master Chef Cooking Masterclass", cat:"Food & Drink", date:"Sat, 28 Jun 2025", venue:"Le Cordon Bleu, Bengaluru", price:"₹2,500", duration:"4 hours", spots:"8 spots left" },
  { id:3, emoji:"🎨", title:"Mandala Art Therapy Workshop", cat:"Art & Craft", date:"Sun, 29 Jun 2025", venue:"Jagriti Theatre, Bengaluru", price:"₹599", duration:"3 hours", spots:"15 spots left" },
  { id:4, emoji:"🧘", title:"Yoga & Mindfulness Retreat", cat:"Fitness", date:"Sat, 5 Jul 2025", venue:"Pyramid Valley, Bengaluru", price:"₹1,800", duration:"2 Days", spots:"12 spots left" },
  { id:5, emoji:"🪁", title:"Kids Robotics & Coding Camp", cat:"Kids", date:"Mon-Fri, Jun 30", venue:"IIT Bengaluru Campus", price:"₹3,500", duration:"5 Days", spots:"Enrolling now" },
  { id:6, emoji:"🏄", title:"Surfing Lessons — Goa Beach Camp", cat:"Adventure", date:"Jul 2025", venue:"Calangute Beach, Goa", price:"₹4,999", duration:"3 Days", spots:"10 spots left" },
  { id:7, emoji:"🍷", title:"Wine Tasting & Pairing Evening", cat:"Food & Drink", date:"Fri, 4 Jul 2025", venue:"Grover Zampa Winery, Bengaluru", price:"₹1,500", duration:"3 hours", spots:"20 spots left" },
  { id:8, emoji:"🖼️", title:"Watercolour Painting for Beginners", cat:"Art & Craft", date:"Sun, 6 Jul 2025", venue:"Bangalore Studio, Indiranagar", price:"₹800", duration:"4 hours", spots:"Only 5 left!" },
];

export default function ActivitiesPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? ACTIVITIES : ACTIVITIES.filter(a => a.cat === active);

  return (
    <div style={{ background: "#050f08", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg,#001a0e,#005030,#001a0e)", padding: "60px 40px", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🎯</div>
        <h1 style={{ color: "#fff", fontSize: 40, fontWeight: 900, margin: "0 0 10px" }}>Activities & Experiences</h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, margin: 0 }}>Explore unique experiences and workshops near you</p>
      </div>

      <div style={{ display: "flex", gap: 10, padding: "24px 40px 0", overflowX: "auto", scrollbarWidth: "none" }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setActive(c)}
            style={{ flexShrink: 0, padding: "8px 20px", borderRadius: 20, border: active === c ? "none" : "1px solid rgba(255,255,255,0.2)", background: active === c ? "#059669" : "transparent", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ padding: "24px 40px 48px", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 20 }}>
        {filtered.map(a => (
          <div key={a.id} style={{ background: "#0f1f15", borderRadius: 12, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ height: 150, background: "linear-gradient(135deg,#001a0e,#004030)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <span style={{ fontSize: 64 }}>{a.emoji}</span>
              <span style={{ position: "absolute", top: 12, left: 12, background: "#059669", color: "#fff", fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 20 }}>{a.cat}</span>
              <span style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.6)", color: "#4ade80", fontSize: 11, padding: "3px 8px", borderRadius: 4, fontWeight: 600 }}>{a.spots}</span>
            </div>
            <div style={{ padding: "14px 16px 18px" }}>
              <p style={{ color: "#fff", fontSize: 15, fontWeight: 700, margin: "0 0 8px", lineHeight: 1.35 }}>{a.title}</p>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 4px" }}>📅 {a.date}</p>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 4px" }}>📍 {a.venue}</p>
              <p style={{ color: "#888", fontSize: 12, margin: "0 0 14px" }}>⏱ {a.duration}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <span style={{ color: "#888", fontSize: 11 }}>From </span>
                  <span style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>{a.price}</span>
                </div>
                <button style={{ background: "#059669", color: "#fff", border: "none", borderRadius: 6, padding: "8px 20px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Book</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
