import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { getMovies } from "../api/moviesApi";
import { useCity } from "../hooks/useCity";

// Components
import BannerCarousel   from "../components/movies/BannerCarousel";
import MovieCard        from "../components/movies/MovieCard";
import EventsSection    from "../components/sections/EventsSection";
import GenreSection     from "../components/sections/GenreSection";
import LanguageSection  from "../components/sections/LanguageSection";
import FormatSection    from "../components/sections/FormatSection";
import CinemaSection    from "../components/sections/CinemaSection";

// Dummy data
import { NOW_SHOWING, UPCOMING_MOVIES, RECOMMENDED, BANNERS } from "../data/homeData";

// ─── Shared helpers ───────────────────────────────────────────────────────────
function Divider() {
  return <div style={{ height: 1, background: "#e8e8e8" }} />;
}

function SectionHeader({ title, linkTo }) {
  const rowRef = useRef(null);
  const scroll = (d) => rowRef._scroll && rowRef._scroll(d);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121", margin: 0 }}>{title}</h2>
      {linkTo && (
        <Link to={linkTo} style={{ fontSize: 13, color: "#F84464", fontWeight: 700, textDecoration: "none" }}>
          See All &rsaquo;
        </Link>
      )}
    </div>
  );
}

// ─── Movie row with scroll arrows ─────────────────────────────────────────────
function MovieRow({ title, movies, linkTo }) {
  const rowRef = useRef(null);
  const scroll = (d) => rowRef.current?.scrollBy({ left: d * 640, behavior: "smooth" });

  if (!movies?.length) return null;
  return (
    <section>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#212121", margin: 0 }}>{title}</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {linkTo && (
            <Link to={linkTo} style={{ fontSize: 13, color: "#F84464", fontWeight: 700, textDecoration: "none" }}>
              See All &rsaquo;
            </Link>
          )}
          <ArrowBtn dir="left"  onClick={() => scroll(-1)} />
          <ArrowBtn dir="right" onClick={() => scroll(1)}  />
        </div>
      </div>
      <div ref={rowRef} className="scroll-row">
        {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
      </div>
    </section>
  );
}

function ArrowBtn({ dir, onClick }) {
  return (
    <button onClick={onClick}
      style={{ width: 32, height: 32, borderRadius: "50%", border: "1px solid #e0e0e0", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
      <svg width="14" height="14" fill="none" stroke="#555" strokeWidth="2.5" viewBox="0 0 24 24">
        {dir === "left"
          ? <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          : <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />}
      </svg>
    </button>
  );
}

// ─── Promo strip ──────────────────────────────────────────────────────────────
function PromoStrip() {
  const items = [
    { icon: "🎟️", title: "Easy Booking",    sub: "Book in under 2 minutes"     },
    { icon: "💺", title: "Choose Your Seat", sub: "Pick the perfect seat"       },
    { icon: "🎬", title: "All Formats",      sub: "2D · 3D · IMAX · 4DX"       },
    { icon: "🔔", title: "Instant Alerts",   sub: "Never miss a new release"    },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
      {items.map((it) => (
        <div key={it.title} style={{ background: "#fff", borderRadius: 10, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", border: "1px solid #f0f0f0" }}>
          <span style={{ fontSize: 32 }}>{it.icon}</span>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#212121", margin: 0 }}>{it.title}</p>
            <p style={{ fontSize: 11, color: "#888", margin: "3px 0 0" }}>{it.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const { selectedCity } = useCity();
  const [apiShowing,  setApiShowing]  = useState([]);
  const [apiUpcoming, setApiUpcoming] = useState([]);

  useEffect(() => {
    Promise.all([
      getMovies({ status: "now_showing", city: selectedCity }),
      getMovies({ status: "upcoming",    city: selectedCity }),
    ])
      .then(([{ data: s }, { data: u }]) => {
        setApiShowing(s  || []);
        setApiUpcoming(u || []);
      })
      .catch(() => {});
  }, [selectedCity]);

  const recommended = apiShowing.length  > 0 ? apiShowing  : RECOMMENDED;
  const nowShowing  = apiShowing.length  > 0 ? apiShowing  : NOW_SHOWING;
  const upcoming    = apiUpcoming.length > 0 ? apiUpcoming : UPCOMING_MOVIES;

  return (
    <div style={{ background: "#f2f2f2", minHeight: "100vh" }}>

      {/* 1 ── Hero Banner Carousel */}
      <BannerCarousel />

      {/* Content wrapper */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px" }}>

        {/* 2 ── Recommended Movies */}
        <div style={{ padding: "32px 0 0" }}>
          <MovieRow
            title={`Recommended Movies in ${selectedCity}`}
            movies={recommended}
            linkTo="/movies?status=now_showing"
          />
        </div>

        <div style={{ padding: "28px 0" }}><Divider /></div>

        {/* 3 ── Live Events */}
        <EventsSection />

        <div style={{ padding: "28px 0" }}><Divider /></div>

        {/* 4 ── Now Showing */}
        <MovieRow
          title="Now Showing"
          movies={nowShowing}
          linkTo="/movies?status=now_showing"
        />

        <div style={{ padding: "28px 0" }}><Divider /></div>

        {/* 5 ── Coming Soon */}
        <MovieRow
          title="Upcoming Movies"
          movies={upcoming}
          linkTo="/movies?status=upcoming"
        />

        <div style={{ padding: "28px 0" }}><Divider /></div>

        {/* 6 ── Movies By Genre */}
        <GenreSection />

        <div style={{ padding: "28px 0" }}><Divider /></div>

        {/* 7 ── Movies By Language */}
        <LanguageSection />

        <div style={{ padding: "28px 0" }}><Divider /></div>

        {/* 8 ── Movies By Format */}
        <FormatSection />

        <div style={{ padding: "28px 0" }}><Divider /></div>

        {/* 9 ── Popular Cinemas */}
        <CinemaSection />

        <div style={{ padding: "28px 0" }}><Divider /></div>

        {/* 10 ── Why BookMyShow */}
        <PromoStrip />

        <div style={{ height: 48 }} />
      </div>
    </div>
  );
}
