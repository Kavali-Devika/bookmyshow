import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getMovie } from "../api/moviesApi";
import Spinner from "../components/common/Spinner";

/* Convert any YouTube URL → embed URL */
function toEmbedUrl(url) {
  if (!url) return null;
  // youtu.be/ID
  const short = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (short) return `https://www.youtube.com/embed/${short[1]}?autoplay=1`;
  // youtube.com/watch?v=ID
  const full = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (full) return `https://www.youtube.com/embed/${full[1]}?autoplay=1`;
  return null;
}

export default function MovieDetailPage() {
  const { id }      = useParams();
  const navigate    = useNavigate();
  const [movie, setMovie]         = useState(null);
  const [loading, setLoading]     = useState(true);
  const [imgFailed, setImgFailed] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [showRating, setShowRating]   = useState(false);
  const [userRating, setUserRating]   = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [rated, setRated]             = useState(false);

  useEffect(() => {
    getMovie(id)
      .then(({ data }) => setMovie(data))
      .catch(() => navigate("/movies"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="py-32 flex justify-center"><Spinner /></div>;
  if (!movie)  return null;

  const hours = Math.floor(movie.duration_minutes / 60);
  const mins  = movie.duration_minutes % 60;
  const releaseDate = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : null;

  const genreNames = movie.genres.map((g) => g.name).join(", ");

  return (
    <div style={{ background: "#1a1a1a" }}>

      {/* ── Full-width cinematic hero — exactly like real BMS ─── */}
      <div style={{ position: "relative", overflow: "hidden", minHeight: 420 }}>

        {/* Backdrop — blurred poster or dark gradient */}
        {movie.poster_url && !imgFailed ? (
          <>
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: `url(${movie.poster_url})`,
              backgroundSize: "cover", backgroundPosition: "center",
              filter: "blur(18px) brightness(0.45)",
              transform: "scale(1.1)",
            }} />
            {/* Extra dark overlay for readability */}
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)" }} />
          </>
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)" }} />
        )}

        {/* Share button — top right, exactly like real BMS */}
        <button style={{
          position: "absolute", top: 16, right: 24, zIndex: 10,
          display: "flex", alignItems: "center", gap: 8,
          background: "rgba(50,50,50,0.85)", border: "none",
          borderRadius: 6, padding: "8px 16px", color: "#fff",
          fontSize: 14, fontWeight: 600, cursor: "pointer",
        }}>
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <path strokeLinecap="round" d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/>
          </svg>
          Share
        </button>

        {/* Content row */}
        <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto", padding: "40px 24px", display: "flex", gap: 36, alignItems: "flex-start" }}>

          {/* ── Poster card — left, exactly like real BMS ── */}
          <div style={{ flexShrink: 0, width: 200 }}>
            <div style={{ position: "relative", borderRadius: 8, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}>
              {movie.poster_url && !imgFailed ? (
                <img
                  src={movie.poster_url}
                  alt={movie.title}
                  style={{ width: "100%", display: "block", aspectRatio: "2/3", objectFit: "cover" }}
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div style={{ width: "100%", aspectRatio: "2/3", background: "#333", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 48 }}>🎬</span>
                </div>
              )}

              {/* Trailers button — overlaid at bottom of poster */}
              <div
                onClick={() => movie.trailer_url && setShowTrailer(true)}
                style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "rgba(0,0,0,0.75)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  gap: 6, padding: "8px 0",
                  cursor: movie.trailer_url ? "pointer" : "default",
                }}>
                <svg width="14" height="14" fill="white" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>
                  {movie.trailer_url ? "▶ Trailers" : "No Trailer"}
                </span>
              </div>
            </div>

            {/* In cinemas badge */}
            <div style={{
              marginTop: 10, textAlign: "center",
              background: "rgba(255,255,255,0.1)", borderRadius: 4,
              padding: "5px 0", color: "#ccc", fontSize: 12, fontWeight: 500,
            }}>
              In cinemas
            </div>
          </div>

          {/* ── Movie info — right, exactly like real BMS ── */}
          <div style={{ flex: 1, color: "#fff" }}>

            {/* Title */}
            <h1 style={{ fontSize: 38, fontWeight: 800, margin: "0 0 16px 0", lineHeight: 1.15, color: "#ffffff" }}>
              {movie.title}
            </h1>

            {/* Interest / Rating box — dark card like real BMS */}
            <div style={{
              background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 8, padding: "14px 16px", marginBottom: 18,
              display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 22 }}>👍</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 16, color: "#fff" }}>
                    {movie.rating > 0 ? `${(movie.rating * 1000).toFixed(0)}+ are interested` : "Be the first to rate!"}
                  </p>
                  <p style={{ margin: "2px 0 0 0", fontSize: 12, color: "#aaa" }}>
                    Rating will appear once more reviews come in.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowRating(true)}
                style={{
                  background: "transparent", border: "1px solid rgba(255,255,255,0.4)",
                  borderRadius: 4, color: "#fff", fontSize: 13, fontWeight: 600,
                  padding: "6px 16px", cursor: "pointer", whiteSpace: "nowrap",
                }}>
                {rated ? "✓ Rated" : "Rate now"}
              </button>
            </div>

            {/* Meta: runtime · genres · certificate · release date */}
            <p style={{ fontSize: 14, color: "#e0e0e0", margin: "0 0 14px 0", lineHeight: 1.6 }}>
              {hours}h {mins}m
              {genreNames && <> &bull; {genreNames}</>}
              {" "}&bull; UA16+
              {releaseDate && <> &bull; {releaseDate}</>}
            </p>

            {/* Format + Language tags — square badges like real BMS */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
              <span style={{ border: "1px solid rgba(255,255,255,0.35)", color: "#ccc", fontSize: 13, padding: "4px 10px", borderRadius: 4 }}>
                2D
              </span>
              <span style={{ border: "1px solid rgba(255,255,255,0.35)", color: "#ccc", fontSize: 13, padding: "4px 10px", borderRadius: 4 }}>
                {movie.language}
              </span>
            </div>

            {/* Book tickets — wide red button like real BMS */}
            <Link
              to={`/movies/${movie.id}/shows`}
              style={{
                display: "inline-block",
                backgroundColor: "#F84464",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: 16,
                padding: "14px 48px",
                borderRadius: 6,
                textDecoration: "none",
                transition: "background 0.15s",
              }}
              className="hover:bg-[#e0304f]"
            >
              Book tickets
            </Link>
          </div>
        </div>
      </div>

      {/* ── Description section below hero ─────────────────────── */}
      {movie.description && (
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px" }}>
          <h2 style={{ color: "#fff", fontSize: 18, fontWeight: 700, marginBottom: 12 }}>About the movie</h2>
          <p style={{ color: "#aaa", fontSize: 14, lineHeight: 1.8, maxWidth: 700 }}>{movie.description}</p>
        </div>
      )}

      {/* ── Trailer Modal ─────────────────────────────────────── */}
      {showTrailer && (
        <div
          onClick={() => setShowTrailer(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <div onClick={e => e.stopPropagation()} style={{ width: "min(860px,90vw)", position: "relative" }}>
            <button
              onClick={() => setShowTrailer(false)}
              style={{ position: "absolute", top: -44, right: 0, background: "none", border: "none", color: "#fff", fontSize: 32, cursor: "pointer", lineHeight: 1 }}
            >✕</button>
            {toEmbedUrl(movie.trailer_url) ? (
              <iframe
                src={toEmbedUrl(movie.trailer_url)}
                style={{ width: "100%", aspectRatio: "16/9", border: "none", borderRadius: 8, display: "block" }}
                allow="autoplay; fullscreen"
                allowFullScreen
                title="Trailer"
              />
            ) : (
              <div style={{ aspectRatio: "16/9", background: "#111", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p style={{ color: "#aaa", fontSize: 16 }}>No trailer available</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Rating Modal ──────────────────────────────────────── */}
      {showRating && (
        <div
          onClick={() => setShowRating(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <div onClick={e => e.stopPropagation()} style={{ background: "#1a1a1a", borderRadius: 12, padding: "32px 40px", textAlign: "center", minWidth: 320, border: "1px solid rgba(255,255,255,0.12)" }}>
            <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px" }}>Rate this movie</h3>
            <p style={{ color: "#aaa", fontSize: 14, margin: "0 0 20px" }}>{movie.title}</p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", margin: "0 0 24px" }}>
              {[1, 2, 3, 4, 5].map(star => (
                <span
                  key={star}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setUserRating(star)}
                  style={{ fontSize: 40, cursor: "pointer", color: star <= (hoverRating || userRating) ? "#f59e0b" : "#444", transition: "color 0.1s" }}
                >★</span>
              ))}
            </div>
            <button
              onClick={() => { if (userRating > 0) { setRated(true); setShowRating(false); } }}
              style={{
                background: userRating > 0 ? "#F84464" : "#555",
                color: "#fff", border: "none", borderRadius: 6,
                padding: "10px 36px", fontSize: 14, fontWeight: 700,
                cursor: userRating > 0 ? "pointer" : "not-allowed",
                transition: "background 0.15s",
              }}
            >
              {userRating > 0 ? "Submit Rating" : "Select a star"}
            </button>
            <p style={{ color: "#666", fontSize: 12, margin: "14px 0 0" }}>Click a star then submit</p>
          </div>
        </div>
      )}
    </div>
  );
}
