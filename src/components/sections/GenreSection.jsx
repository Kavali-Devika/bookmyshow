import { Link } from "react-router-dom";
import { GENRES } from "../../data/homeData";

function GenreCard({ genre }) {
  return (
    <Link to={`/movies?genre=${genre.name}`}
      className="flex-shrink-0 group"
      style={{ width: 140, textDecoration: "none" }}>
      <div
        className="rounded-lg overflow-hidden transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg"
        style={{ height: 80, background: genre.bg, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", border: `1px solid ${genre.color}22` }}
      >
        <span style={{ fontSize: 13, fontWeight: 800, color: "#ffffff", letterSpacing: "0.3px" }}>
          {genre.name}
        </span>
        <span style={{ fontSize: 30, filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.4))" }}>
          {genre.emoji}
        </span>
      </div>
    </Link>
  );
}

export default function GenreSection() {
  return (
    <section>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121", margin: 0 }}>Movies By Genre</h2>
        <Link to="/movies" style={{ fontSize: 13, color: "#F84464", fontWeight: 700, textDecoration: "none" }}>
          See All &rsaquo;
        </Link>
      </div>

      {/* 2-row layout */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4 }} className="scroll-row">
          {GENRES.slice(0, 4).map((g) => <GenreCard key={g.id} genre={g} />)}
        </div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4 }} className="scroll-row">
          {GENRES.slice(4).map((g) => <GenreCard key={g.id} genre={g} />)}
        </div>
      </div>
    </section>
  );
}
