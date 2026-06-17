import { Link } from "react-router-dom";
import { LANGUAGES } from "../../data/homeData";

function LangCard({ lang }) {
  return (
    <Link to={`/movies?language=${lang.name}`}
      className="flex-shrink-0 group"
      style={{ textDecoration: "none" }}>
      <div
        className="rounded-lg transition-all duration-200 group-hover:-translate-y-1"
        style={{
          width: 120, height: 64,
          background: lang.bg,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 4, boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          border: `1px solid ${lang.color}25`,
        }}
      >
        <span style={{ fontSize: 22, fontWeight: 900, color: lang.color, lineHeight: 1 }}>
          {lang.script}
        </span>
        <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.75)", letterSpacing: "0.5px" }}>
          {lang.name}
        </span>
      </div>
    </Link>
  );
}

export default function LanguageSection() {
  return (
    <section>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121", margin: 0 }}>Movies By Language</h2>
        <Link to="/movies" style={{ fontSize: 13, color: "#F84464", fontWeight: 700, textDecoration: "none" }}>
          See All &rsaquo;
        </Link>
      </div>
      <div className="scroll-row">
        {LANGUAGES.map((l) => <LangCard key={l.id} lang={l} />)}
      </div>
    </section>
  );
}
