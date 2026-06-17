import { useState } from "react";
import { Link } from "react-router-dom";

const POSTER_COLORS = [
  ["#1a0030", "#4a0080"],
  ["#001a40", "#003080"],
  ["#1a0000", "#500000"],
  ["#0d1a00", "#2a4800"],
  ["#1a1000", "#483000"],
  ["#00101a", "#003050"],
  ["#1a0020", "#500060"],
  ["#0a1a00", "#204800"],
  ["#001010", "#004040"],
  ["#1a0a00", "#482000"],
];

const EMOJIS = ["🎬", "🎭", "⭐", "🎥", "🏆", "🎞️", "🔥", "💥", "👑", "🌟"];

export default function MovieCard({ movie }) {
  const [imgFailed, setImgFailed] = useState(false);
  const idx = movie.id % POSTER_COLORS.length;
  const [dark, light] = POSTER_COLORS[idx];

  const likePct = movie.rating > 0
    ? Math.min(99, Math.round((movie.rating / 10) * 97 + 3))
    : null;

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group block flex-shrink-0"
      style={{ width: 185 }}
    >
      <div
        className="bg-white rounded-lg overflow-hidden transition-all duration-200 group-hover:-translate-y-1"
        style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.12)", borderRadius: 8 }}
      >
        {/* ── Poster ── */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "2/3" }}>
          {movie.poster_url && !imgFailed ? (
            <img
              src={movie.poster_url}
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div
              className="w-full h-full flex flex-col items-center justify-center p-4 text-center"
              style={{ background: `linear-gradient(160deg, ${dark} 0%, ${light} 100%)` }}
            >
              <span style={{ fontSize: 52 }}>{EMOJIS[idx]}</span>
              <p className="text-white font-bold text-sm leading-snug mt-3 line-clamp-3">
                {movie.title}
              </p>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 6 }}>
                {movie.language}
              </p>
            </div>
          )}

          {/* Upcoming badge */}
          {movie.is_upcoming && !movie.is_now_showing && (
            <div
              className="absolute top-2 left-2 text-white font-bold"
              style={{ fontSize: 10, padding: "2px 6px", borderRadius: 3, background: "#2196F3" }}
            >
              COMING SOON
            </div>
          )}

          {/* Hover — Book Tickets bar */}
          <div
            className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-200"
            style={{ background: "#F84464" }}
          >
            <p className="text-white text-center font-bold py-2.5" style={{ fontSize: 12, letterSpacing: "0.5px" }}>
              Book tickets
            </p>
          </div>
        </div>

        {/* ── Info ── */}
        <div style={{ padding: "10px 10px 12px" }}>
          <p className="font-bold leading-snug line-clamp-2" style={{ fontSize: 13, color: "#212121" }}>
            {movie.title}
          </p>

          {/* Likes */}
          {likePct && (
            <div className="flex items-center gap-1 mt-1">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="#4CAF50">
                <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
              </svg>
              <span style={{ fontSize: 11, color: "#4CAF50", fontWeight: 600 }}>
                {likePct}% liked this
              </span>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            <span
              style={{ fontSize: 10, padding: "2px 6px", borderRadius: 3, background: "#f2f2f2", color: "#888", fontWeight: 600 }}
            >
              {movie.language}
            </span>
            {movie.genres && movie.genres.slice(0, 1).map((g) => (
              <span
                key={g.id}
                style={{ fontSize: 10, padding: "2px 6px", borderRadius: 3, background: "#f2f2f2", color: "#888", fontWeight: 600 }}
              >
                {g.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
