import { Link } from "react-router-dom";

const PAGE_DATA = {
  stream: {
    emoji: "📺",
    title: "Stream",
    subtitle: "Watch anywhere, anytime",
    desc: "Stream the latest movies, web series, and exclusive originals online. BookMyShow Stream brings entertainment directly to your screen.",
    color: "#7c3aed",
    bg: "linear-gradient(135deg, #1a0a2e, #3b1a6e)",
    items: ["Latest Blockbusters", "Exclusive Originals", "Web Series", "Short Films", "Documentaries"],
  },
  events: {
    emoji: "🎵",
    title: "Events",
    subtitle: "Live experiences await you",
    desc: "Discover and book tickets for the best live events — concerts, festivals, comedy shows, and more happening near you.",
    color: "#DC354B",
    bg: "linear-gradient(135deg, #1a0005, #5c001a)",
    items: ["Music Concerts", "Stand-up Comedy", "Festivals", "DJ Nights", "Cultural Events"],
  },
  plays: {
    emoji: "🎭",
    title: "Plays",
    subtitle: "Theatre like never before",
    desc: "Book tickets for the finest plays, musicals, and theatre performances from top artists and troupes across India.",
    color: "#0891b2",
    bg: "linear-gradient(135deg, #001a22, #003a4e)",
    items: ["Drama", "Musicals", "Comedy Plays", "Children's Theatre", "Classical Performances"],
  },
  sports: {
    emoji: "🏏",
    title: "Sports",
    subtitle: "Feel the live action",
    desc: "Book tickets for cricket, football, kabaddi, and all your favourite sports events. Experience the thrill of live sports.",
    color: "#d97706",
    bg: "linear-gradient(135deg, #1a0e00, #4a2800)",
    items: ["Cricket (IPL)", "Football (ISL)", "Kabaddi (PKL)", "Tennis", "Badminton"],
  },
  activities: {
    emoji: "🎯",
    title: "Activities",
    subtitle: "Fun for everyone",
    desc: "Explore workshops, adventure sports, cooking classes, art sessions, and exciting activities for all ages.",
    color: "#059669",
    bg: "linear-gradient(135deg, #001a0e, #004a28)",
    items: ["Adventure Sports", "Workshops", "Cooking Classes", "Art & Craft", "Kids Activities"],
  },
};

export default function ComingSoonPage({ category }) {
  const data = PAGE_DATA[category] || PAGE_DATA.events;

  return (
    <div style={{ minHeight: "100vh", background: "#f2f2f2" }}>

      {/* Hero section */}
      <div style={{ background: data.bg, padding: "60px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 72, marginBottom: 16 }}>{data.emoji}</div>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#fff", margin: "0 0 8px", letterSpacing: "-0.5px" }}>
          {data.title}
        </h1>
        <p style={{ fontSize: 18, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>
          {data.subtitle}
        </p>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", maxWidth: 520, margin: "0 auto 32px", lineHeight: 1.7 }}>
          {data.desc}
        </p>

        {/* Coming soon badge */}
        <div style={{
          display: "inline-block",
          background: "rgba(255,255,255,0.15)",
          border: "1.5px solid rgba(255,255,255,0.3)",
          borderRadius: 20, padding: "8px 24px",
          color: "#fff", fontSize: 13, fontWeight: 700, letterSpacing: "1px",
          marginBottom: 24,
        }}>
          🚀 COMING SOON
        </div>
      </div>

      {/* Categories preview */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 20px" }}>

        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121", margin: "0 0 20px", textAlign: "center" }}>
          What to expect
        </h2>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 40 }}>
          {data.items.map((item) => (
            <div key={item} style={{
              background: "#fff",
              border: `2px solid ${data.color}22`,
              borderRadius: 10, padding: "16px 24px",
              fontSize: 14, fontWeight: 600, color: "#333",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: data.color, flexShrink: 0 }} />
              {item}
            </div>
          ))}
        </div>

        {/* Notify card */}
        <div style={{
          background: "#fff", borderRadius: 12, padding: "32px",
          textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
          border: "1px solid #f0f0f0",
        }}>
          <p style={{ fontSize: 22, margin: "0 0 8px" }}>🔔</p>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#212121", margin: "0 0 8px" }}>
            Stay tuned!
          </h3>
          <p style={{ fontSize: 14, color: "#888", margin: "0 0 24px" }}>
            We're working hard to bring {data.title} to BookMyShow. Check back soon.
          </p>
          <Link to="/"
            style={{
              display: "inline-block",
              background: data.color, color: "#fff",
              padding: "12px 32px", borderRadius: 6,
              fontSize: 14, fontWeight: 700, textDecoration: "none",
            }}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
