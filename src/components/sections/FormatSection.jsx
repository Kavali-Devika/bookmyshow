import { Link } from "react-router-dom";
import { FORMATS } from "../../data/homeData";

function FormatCard({ fmt }) {
  return (
    <Link to={`/movies?format=${fmt.name}`}
      className="group flex-shrink-0"
      style={{ textDecoration: "none", flex: 1, minWidth: 160 }}>
      <div
        className="rounded-xl transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-xl"
        style={{
          background: fmt.bg,
          border: `1.5px solid ${fmt.color}35`,
          boxShadow: `0 4px 16px ${fmt.color}20`,
          padding: "24px 20px",
          display: "flex", flexDirection: "column", gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 40, lineHeight: 1 }}>{fmt.emoji}</span>
          <span style={{
            fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 20,
            background: fmt.color + "22", color: fmt.color, border: `1px solid ${fmt.color}44`,
            letterSpacing: "1px", textTransform: "uppercase",
          }}>
            {fmt.label}
          </span>
        </div>
        <div>
          <p style={{ fontSize: 28, fontWeight: 900, color: "#ffffff", letterSpacing: "-0.5px", lineHeight: 1 }}>
            {fmt.name}
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 6, lineHeight: 1.4 }}>
            {fmt.desc}
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
          <span style={{ fontSize: 12, color: fmt.color, fontWeight: 700 }}>Browse movies</span>
          <svg width="12" height="12" fill="none" stroke={fmt.color} strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}

export default function FormatSection() {
  return (
    <section>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121", margin: 0 }}>Movies By Format</h2>
        <Link to="/movies" style={{ fontSize: 13, color: "#F84464", fontWeight: 700, textDecoration: "none" }}>
          See All &rsaquo;
        </Link>
      </div>
      <div style={{ display: "flex", gap: 16, overflowX: "auto" }} className="scroll-row">
        {FORMATS.map((f) => <FormatCard key={f.id} fmt={f} />)}
      </div>
    </section>
  );
}
