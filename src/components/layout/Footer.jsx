import { Link } from "react-router-dom";

const LINKS = {
  Movies:  [{ label: "Now Showing", to: "/movies?status=now_showing" }, { label: "Coming Soon", to: "/movies?status=upcoming" }, { label: "All Movies", to: "/movies" }],
  Cities:  ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune"].map(c => ({ label: c, to: "#" })),
  Account: [{ label: "Sign In", to: "/login" }, { label: "Register", to: "/register" }, { label: "My Bookings", to: "/profile" }],
  Help:    [{ label: "About Us", to: "#" }, { label: "Contact Us", to: "#" }, { label: "FAQs", to: "#" }],
};

export default function Footer() {
  return (
    <footer style={{ background: "#333333", marginTop: 48 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 20px 0" }}>

        {/* Top grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 32, paddingBottom: 36, borderBottom: "1px solid #444" }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 12 }}>
              <span style={{ color: "#F84464", fontWeight: 900, fontSize: 20 }}>book</span>
              <span style={{ color: "#ffffff", fontWeight: 900, fontSize: 20 }}>my</span>
              <span style={{ color: "#F84464", fontWeight: 900, fontSize: 20 }}>show</span>
            </div>
            <p style={{ color: "#888", fontSize: 12, lineHeight: 1.7 }}>
              India's largest entertainment ticketing platform. Book movies, events, plays, sports and more.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <p style={{ color: "#ffffff", fontWeight: 700, fontSize: 13, marginBottom: 14 }}>{heading}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      style={{ color: "#888", fontSize: 12, textDecoration: "none" }}
                      onMouseOver={e => e.currentTarget.style.color = "#ccc"}
                      onMouseOut={e => e.currentTarget.style.color = "#888"}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "20px 0" }}>
          <p style={{ color: "#666", fontSize: 11 }}>
            © 2024 BookMyShow Clone — Built for learning purposes.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map(t => (
              <a key={t} href="#" style={{ color: "#666", fontSize: 11, textDecoration: "none" }}
                onMouseOver={e => e.currentTarget.style.color = "#aaa"}
                onMouseOut={e => e.currentTarget.style.color = "#666"}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
