import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const SLIDES = [
  {
    bg: "#3a3a3a",
    title: "Ticket scanning made easy",
    desc: "Experience the ease of managing entry at an event. Our smart scanning system handles thousands of attendees seamlessly.",
    img: "📱",
  },
  {
    bg: "#8B6914",
    title: "Take advantage of our M-ticket feature",
    desc: "Lets your audience skip the box office queue and head straight to the gate. Fully digital, fully seamless.",
    img: "🎟️",
  },
  {
    bg: "#1a3a5c",
    title: "Real-time analytics & reports",
    desc: "Track sales, audience demographics, and revenue in real time. Make data-driven decisions for every show.",
    img: "📊",
  },
  {
    bg: "#2d1a4a",
    title: "Reach millions of users",
    desc: "List your event on BookMyShow and instantly reach over 50 million active users across India.",
    img: "🚀",
  },
];

const HOST_TYPES = [
  { emoji: "🎬", label: "Movies", desc: "Screen films at your theatre or multiplex" },
  { emoji: "🎵", label: "Concerts & Music", desc: "Live performances, music festivals, DJ nights" },
  { emoji: "🎭", label: "Plays & Theatre", desc: "Stage productions, drama, stand-up comedy" },
  { emoji: "🏆", label: "Sports Events", desc: "Tournaments, leagues, sporting spectacles" },
  { emoji: "🎪", label: "Festivals & Expos", desc: "Cultural festivals, exhibitions, trade shows" },
  { emoji: "🧘", label: "Activities & Workshops", desc: "Classes, retreats, skill-building sessions" },
  { emoji: "🎓", label: "Seminars & Conferences", desc: "Corporate events, talks, summits" },
  { emoji: "🍽️", label: "Food & Dining Events", desc: "Food festivals, chef tables, pop-ups" },
];

const BENEFITS = [
  { icon: "🌐", title: "50M+ User Base", desc: "Instant visibility to millions of active ticket buyers across India" },
  { icon: "💳", title: "Secure Payments", desc: "All major cards, UPI, wallets & net banking supported out of the box" },
  { icon: "📱", title: "Mobile-First", desc: "Seamless booking experience on iOS, Android and web" },
  { icon: "📈", title: "Smart Dashboard", desc: "Real-time sales, revenue and audience insights at your fingertips" },
  { icon: "🎫", title: "M-Tickets", desc: "Digital QR tickets — no printing, no queues, no hassle" },
  { icon: "🛎️", title: "24/7 Support", desc: "Dedicated partner support team available round the clock" },
];

export default function ListYourShowPage() {
  const [slide, setSlide] = useState(0);
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType]   = useState("");
  const [sent, setSent]   = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (name && email && phone) setSent(true);
  }

  const s = SLIDES[slide];

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>

      {/* ── Hero Carousel ─────────────────────────────────────────── */}
      <div style={{ background: "#fff", padding: "0 0 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px 0", display: "grid", gridTemplateColumns: "220px 1fr 320px", gap: 16, alignItems: "stretch" }}>

          {/* Left — platform preview */}
          <div style={{ background: "#1a1a2e", borderRadius: 12, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, gap: 12 }}>
            <div style={{ fontSize: 48 }}>📲</div>
            <p style={{ color: "#fff", fontWeight: 700, fontSize: 13, textAlign: "center", margin: 0 }}>BookMyShow Partner Platform</p>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, textAlign: "center", margin: 0 }}>Manage your events, tickets and analytics in one place</p>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              {[1,2,3].map(i => <div key={i} style={{ width: 40, height: 6, borderRadius: 3, background: i === 1 ? "#F84464" : "rgba(255,255,255,0.2)" }} />)}
            </div>
          </div>

          {/* Center — main feature card */}
          <div style={{ background: s.bg, borderRadius: 12, padding: "40px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 300, position: "relative", overflow: "hidden", transition: "background 0.4s" }}>
            <div style={{ position: "absolute", top: -30, right: -30, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
            <div>
              <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.25 }}>{s.title}</h2>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, margin: "0 0 28px", lineHeight: 1.7 }}>{s.desc}</p>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: "0 0 20px", fontWeight: 600 }}>Know More</p>
              <button style={{ background: "transparent", border: "1.5px solid #fff", color: "#fff", borderRadius: 6, padding: "10px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                Contact us today
              </button>
            </div>
            {/* Dots */}
            <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
              {SLIDES.map((_, i) => (
                <button key={i} onClick={() => setSlide(i)}
                  style={{ width: i === slide ? 20 : 8, height: 8, borderRadius: 4, border: "none", background: i === slide ? "#fff" : "rgba(255,255,255,0.35)", cursor: "pointer", transition: "all 0.2s" }} />
              ))}
            </div>
            {/* Arrows */}
            <button onClick={() => setSlide(s => (s - 1 + SLIDES.length) % SLIDES.length)}
              style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 16 }}>‹</button>
            <button onClick={() => setSlide(s => (s + 1) % SLIDES.length)}
              style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.3)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 16 }}>›</button>
          </div>

          {/* Right — second feature card */}
          <div style={{ background: slide === 0 ? "#8B6914" : slide === 1 ? "#3a3a3a" : slide === 2 ? "#2d1a4a" : "#1a3a5c", borderRadius: 12, padding: "36px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", transition: "background 0.4s" }}>
            <div>
              <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 800, margin: "0 0 12px", lineHeight: 1.3 }}>
                {SLIDES[(slide + 1) % SLIDES.length].title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, margin: "0 0 20px", lineHeight: 1.7 }}>
                {SLIDES[(slide + 1) % SLIDES.length].desc}
              </p>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: "0 0 16px", fontWeight: 600 }}>Know More</p>
              <button style={{ background: "transparent", border: "1.5px solid #fff", color: "#fff", borderRadius: 6, padding: "9px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                Contact us today
              </button>
            </div>
            <div style={{ fontSize: 40, textAlign: "right", marginTop: 16 }}>
              {SLIDES[(slide + 1) % SLIDES.length].img}
            </div>
          </div>

        </div>
      </div>

      {/* ── What can you host? ────────────────────────────────────── */}
      <div style={{ background: "#fff", borderTop: "1px solid #eee", padding: "56px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: "#1a1a1a", textAlign: "center", margin: "0 0 8px" }}>
            What can you host???
          </h2>
          <p style={{ color: "#888", textAlign: "center", fontSize: 15, margin: "0 0 40px" }}>
            From blockbuster films to intimate workshops — BookMyShow supports every kind of event
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
            {HOST_TYPES.map((h, i) => (
              <div key={i} style={{ background: "#f9f9f9", border: "1px solid #eee", borderRadius: 12, padding: "24px 20px", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#F84464"; e.currentTarget.style.background = "#fff5f7"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#eee"; e.currentTarget.style.background = "#f9f9f9"; }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{h.emoji}</div>
                <p style={{ fontWeight: 700, fontSize: 15, color: "#1a1a1a", margin: "0 0 6px" }}>{h.label}</p>
                <p style={{ fontSize: 12, color: "#888", margin: 0, lineHeight: 1.6 }}>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Why Partner With Us ───────────────────────────────────── */}
      <div style={{ background: "#1a1a2e", padding: "56px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 30, fontWeight: 900, color: "#fff", textAlign: "center", margin: "0 0 8px" }}>
            Why partner with BookMyShow?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", textAlign: "center", fontSize: 15, margin: "0 0 40px" }}>
            Everything you need to run a successful ticketed event
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {BENEFITS.map((b, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "24px 20px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <span style={{ fontSize: 32, flexShrink: 0 }}>{b.icon}</span>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 15, color: "#fff", margin: "0 0 6px" }}>{b.title}</p>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", margin: 0, lineHeight: 1.6 }}>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Contact Form ──────────────────────────────────────────── */}
      <div style={{ background: "#fff", padding: "56px 0" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: 28, fontWeight: 900, color: "#1a1a1a", textAlign: "center", margin: "0 0 8px" }}>
            Get in touch with us
          </h2>
          <p style={{ color: "#888", textAlign: "center", fontSize: 14, margin: "0 0 36px" }}>
            Fill in your details and our partner team will reach out within 24 hours
          </p>

          {sent ? (
            <div style={{ textAlign: "center", padding: "48px 24px", background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: 12 }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
              <h3 style={{ fontWeight: 800, fontSize: 20, color: "#15803d", margin: "0 0 8px" }}>We've received your request!</h3>
              <p style={{ color: "#555", fontSize: 14, margin: "0 0 24px" }}>Our team will contact you at <strong>{email}</strong> within 24 hours.</p>
              <Link to="/movies" style={{ background: "#F84464", color: "#fff", textDecoration: "none", borderRadius: 6, padding: "10px 28px", fontWeight: 700, fontSize: 14 }}>
                Back to Movies
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { label: "Your Name", val: name, set: setName, type: "text", ph: "e.g. Rahul Sharma" },
                { label: "Email Address", val: email, set: setEmail, type: "email", ph: "e.g. rahul@example.com" },
                { label: "Phone Number", val: phone, set: setPhone, type: "tel", ph: "e.g. 9876543210" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#333", marginBottom: 6 }}>{f.label}</label>
                  <input
                    type={f.type}
                    value={f.val}
                    onChange={e => f.set(e.target.value)}
                    placeholder={f.ph}
                    required
                    style={{ width: "100%", border: "1.5px solid #ddd", borderRadius: 8, padding: "11px 14px", fontSize: 14, color: "#1a1a1a", outline: "none", boxSizing: "border-box" }}
                    onFocus={e => e.target.style.borderColor = "#F84464"}
                    onBlur={e => e.target.style.borderColor = "#ddd"}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#333", marginBottom: 6 }}>Type of Event</label>
                <select value={type} onChange={e => setType(e.target.value)}
                  style={{ width: "100%", border: "1.5px solid #ddd", borderRadius: 8, padding: "11px 14px", fontSize: 14, color: type ? "#1a1a1a" : "#aaa", outline: "none", background: "#fff", boxSizing: "border-box" }}>
                  <option value="">Select event type</option>
                  {HOST_TYPES.map(h => <option key={h.label} value={h.label}>{h.emoji} {h.label}</option>)}
                </select>
              </div>
              <button type="submit"
                style={{ background: "#F84464", color: "#fff", border: "none", borderRadius: 8, padding: "14px", fontSize: 15, fontWeight: 800, cursor: "pointer", marginTop: 8, letterSpacing: "0.3px" }}>
                Contact us today →
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
}
