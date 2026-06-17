import { useRef } from "react";
import { Link } from "react-router-dom";
import MovieCard from "./MovieCard";

function ArrowBtn({ dir, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 flex items-center justify-center rounded-full transition hover:shadow-lg"
      style={{
        width: 36, height: 36,
        background: "#ffffff",
        border: "1px solid #e0e0e0",
        boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
        cursor: "pointer",
      }}
    >
      <svg width="16" height="16" fill="none" stroke="#333" strokeWidth="2.5" viewBox="0 0 24 24">
        {dir === "left"
          ? <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          : <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />}
      </svg>
    </button>
  );
}

export default function MovieSection({ title, movies, linkTo }) {
  const rowRef = useRef(null);
  if (!movies || movies.length === 0) return null;

  const scroll = (dir) =>
    rowRef.current?.scrollBy({ left: dir * 640, behavior: "smooth" });

  return (
    <section>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121" }}>{title}</h2>
        {linkTo && (
          <Link
            to={linkTo}
            style={{ fontSize: 13, color: "#F84464", fontWeight: 700, textDecoration: "none", display: "flex", alignItems: "center", gap: 2 }}
          >
            See All
            <svg width="14" height="14" fill="none" stroke="#F84464" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        )}
      </div>

      {/* Row with arrows */}
      <div className="flex items-center gap-2">
        <ArrowBtn dir="left" onClick={() => scroll(-1)} />

        <div ref={rowRef} className="scroll-row flex-1">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>

        <ArrowBtn dir="right" onClick={() => scroll(1)} />
      </div>
    </section>
  );
}
