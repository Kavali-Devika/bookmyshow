import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getMovies, getGenres } from "../api/moviesApi";
import MovieFilters from "../components/movies/MovieFilters";
import Spinner from "../components/common/Spinner";
import { useCity } from "../hooks/useCity";

/* ── Hero banner data ─────────────────────────────────────────── */
const BANNERS = [
  {
    title: "Biggest Blockbusters",
    subtitle: "A love story across time!",
    body: "Experience it in theatres.",
    promo: "Book tickets using Amazon Pay · Win up to ₹75 cashback*",
    bg: "from-[#3a1a0e] via-[#5c2d1a] to-[#2a1005]",
    accent: "#F84464",
    badge: "NETFLIX",
  },
  {
    title: "IMAX Experience",
    subtitle: "Feel Every Scene",
    body: "Like never before. Book IMAX now.",
    promo: "Limited seats · Book early for best prices",
    bg: "from-[#0a1628] via-[#0d2144] to-[#060e1c]",
    accent: "#60A5FA",
    badge: "IMAX",
  },
  {
    title: "Dolby Atmos",
    subtitle: "Surround Sound Cinema",
    body: "Hear the difference. Feel the movie.",
    promo: "PVR & INOX screens nationwide",
    bg: "from-[#1a0a28] via-[#2d1044] to-[#0e0618]",
    accent: "#A78BFA",
    badge: "DOLBY",
  },
];

function HeroBanner() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % BANNERS.length), 5000);
    return () => clearInterval(t);
  }, []);
  const b = BANNERS[active];

  return (
    <div className={`relative bg-gradient-to-r ${b.bg} overflow-hidden`} style={{ height: 280 }}>
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10" style={{ background: b.accent }} />
      <div className="absolute -bottom-12 right-48 w-44 h-44 rounded-full opacity-10" style={{ background: b.accent }} />

      <button onClick={() => setActive((a) => (a - 1 + BANNERS.length) % BANNERS.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white transition">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <div className="relative max-w-7xl mx-auto px-12 h-full flex flex-col justify-center">
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-2">{b.title}</p>
        <h2 className="text-white text-4xl font-black leading-tight">{b.subtitle}</h2>
        <p className="text-gray-300 mt-1.5 text-base">{b.body}</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-px w-12 bg-white/30" />
          <p className="text-gray-400 text-xs">{b.promo}</p>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <Link to="/movies" className="inline-flex items-center gap-2 bg-bms-red hover:bg-[#e0304f] text-white font-bold px-7 py-2.5 rounded-full transition text-sm">
            Book Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <span className="text-gray-500 text-xs">*T&Cs Apply</span>
        </div>
        <div className="absolute right-12 bottom-6">
          <span className="text-white font-black text-lg tracking-widest opacity-60">{b.badge}</span>
          <span className="text-white/40 text-xs ml-1">*T&Cs Apply</span>
        </div>
      </div>

      <button onClick={() => setActive((a) => (a + 1) % BANNERS.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white transition">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {BANNERS.map((_, i) => (
          <button key={i} onClick={() => setActive(i)}
            className={`transition-all rounded-full ${i === active ? "w-5 h-2 bg-bms-red" : "w-2 h-2 bg-white/30 hover:bg-white/50"}`} />
        ))}
      </div>
    </div>
  );
}

const LANG_TABS = ["English", "Hindi", "Kannada", "Telugu", "Tamil", "Korean", "Malayalam", "Odia", "Bengali", "Gujarati", "Marathi", "Nepali"];

const GRADIENTS = [
  "from-red-900","from-blue-900","from-purple-900","from-amber-900",
  "from-green-900","from-pink-900","from-indigo-900","from-orange-900",
];

function MovieCardGrid({ movie }) {
  const [imgFailed, setImgFailed] = useState(false);
  const grad = GRADIENTS[movie.id % GRADIENTS.length];

  return (
    <Link to={`/movies/${movie.id}`} className="group block">
      <div className="relative rounded-xl overflow-hidden bg-bms-card border border-bms-border group-hover:border-bms-red group-hover:shadow-md transition-all duration-200">
        <div className="relative aspect-[2/3] overflow-hidden">
          {movie.poster_url && !imgFailed ? (
            <img src={movie.poster_url} alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImgFailed(true)} />
          ) : (
            <div className={`w-full h-full bg-gradient-to-b ${grad} to-zinc-900 flex flex-col items-center justify-center p-3 text-center`}>
              <div className="text-4xl mb-2">🎬</div>
              <p className="text-white font-bold text-xs leading-snug line-clamp-3">{movie.title}</p>
            </div>
          )}
          <div className="absolute top-2 left-2 flex items-center gap-0.5 bg-black/75 text-yellow-400 text-[10px] font-bold px-1.5 py-0.5 rounded">
            <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {movie.rating > 0 ? movie.rating.toFixed(1) : "N/A"}
          </div>
          {movie.is_upcoming && !movie.is_now_showing && (
            <div className="absolute top-2 right-2 bg-blue-600/90 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">SOON</div>
          )}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
            <div className="bg-bms-red text-white text-center text-[11px] font-bold py-2 tracking-wide">Book tickets</div>
          </div>
        </div>
        <div className="p-2.5">
          <h3 className="text-bms-text font-semibold text-[13px] leading-snug line-clamp-2">{movie.title}</h3>
          <div className="flex flex-wrap gap-1 mt-1.5">
            <span className="text-bms-muted text-[10px]">{movie.language}</span>
            {movie.genres.slice(0, 2).map((g) => (
              <span key={g.id} className="text-bms-subtle text-[10px]">· {g.name}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function MoviesPage() {
  const { selectedCity }       = useCity();
  const [searchParams]         = useSearchParams();
  const [movies, setMovies]    = useState([]);
  const [genres, setGenres]    = useState([]);
  const [loading, setLoading]  = useState(true);
  const [search, setSearch]    = useState(searchParams.get("search") || "");
  const [filters, setFilters]  = useState({
    status:   searchParams.get("status") || "now_showing",
    language: "",
    genre:    "",
  });

  useEffect(() => { getGenres().then(({ data }) => setGenres(data)); }, []);

  useEffect(() => {
    setLoading(true);
    const params = { ...filters, city: selectedCity };
    if (search.trim()) params.search = search.trim();
    Object.keys(params).forEach((k) => !params[k] && delete params[k]);
    getMovies(params)
      .then(({ data }) => setMovies(data || []))
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  }, [filters, search, selectedCity]);

  const handleReset = () => setFilters({ status: "now_showing", language: "", genre: "" });

  return (
    <div className="min-h-screen bg-white dark:bg-[#1a1a1a]">

      <HeroBanner />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6 items-start">

          <aside className="w-52 flex-shrink-0 hidden md:block sticky top-[112px]">
            <div className="bg-bms-card border border-bms-border rounded-xl p-5">
              <MovieFilters
                filters={filters}
                genres={genres}
                onChange={setFilters}
                onReset={handleReset}
              />
            </div>
          </aside>

          <div className="flex-1 min-w-0">

            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-bms-text text-2xl font-black">Movies in {selectedCity}</h1>
                {!loading && (
                  <p className="text-bms-muted text-sm mt-0.5">{movies.length} movies</p>
                )}
              </div>
              <div className="relative w-60 flex-shrink-0">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bms-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search movies..."
                  className="w-full bg-bms-card border border-bms-border rounded-full pl-9 pr-8 py-2 text-sm text-bms-text placeholder-bms-subtle focus:outline-none focus:border-bms-red transition" />
                {search && (
                  <button onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-bms-subtle hover:text-bms-text text-base leading-none">×</button>
                )}
              </div>
            </div>

            <div className="flex overflow-x-auto gap-2 pb-3 mb-4 border-b border-bms-border hide-scrollbar">
              {LANG_TABS.map((lang) => {
                const active = filters.language === lang;
                return (
                  <button key={lang} onClick={() => setFilters((f) => ({ ...f, language: active ? "" : lang }))}
                    className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[13px] font-medium border transition ${
                      active
                        ? "bg-bms-red border-bms-red text-white"
                        : "border-bms-border text-bms-muted bg-bms-card hover:border-bms-muted hover:text-bms-text"
                    }`}>
                    {lang}
                  </button>
                );
              })}
            </div>

            <div className="md:hidden mb-4">
              <div className="bg-bms-card border border-bms-border rounded-xl p-4">
                <MovieFilters filters={filters} genres={genres} onChange={setFilters} onReset={handleReset} />
              </div>
            </div>

            {loading ? (
              <div className="py-20"><Spinner /></div>
            ) : movies.length === 0 ? (
              <div className="text-center py-24 text-bms-muted">
                <p className="text-5xl mb-4">🎬</p>
                <p className="text-lg font-semibold text-bms-text">No movies found</p>
                <p className="text-sm mt-1">Try different filters or search term</p>
                <button onClick={handleReset}
                  className="mt-4 bg-bms-red text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-[#e0304f] transition">
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {movies.map((movie) => <MovieCardGrid key={movie.id} movie={movie} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── SEO Info Section — exactly like real BMS bottom section ── */}
      <div style={{ background: "#fff", borderTop: "1px solid #e8e8e8", padding: "40px 0 48px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>

          <p style={{ fontSize: 12, color: "#aaa", marginBottom: 28 }}>
            Home &nbsp;›&nbsp; Movies
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>

            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a", marginBottom: 10 }}>
                Enjoy Online Ticket Booking for Movies in {selectedCity} With BookMyShow
              </h2>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.85, margin: 0 }}>
                If you are planning for movie ticket bookings for the latest movies in {selectedCity}, don't look any further. Now it is easy to get on with online ticket booking with BookMyShow. Your one-stop solution for movies to watch this weekend. Everyone enjoys watching their favorite movies on the big screen, and the excitement of watching it with friends is unparalleled. If you have been eagerly waiting for a movie to watch with your family, now you know where to get the tickets from. When you watch a film in a cinema theatre, you get to watch it on a massive screen with surround-sound, and that enhances your movie-watching experience.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a", marginBottom: 10 }}>
                Latest Movies To Watch in {selectedCity} With Family And Friends
              </h2>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.85, margin: 0 }}>
                Each year the cinema world is enlightened with the latest movie trailers, increasing the excitement among everyone. Enjoy your favourite movie, not just with your friends, but in a cinema hall in {selectedCity} that will be filled with like-minded people. Be a part of everyone's reaction. Dates are already announced, and all you need to do is book the tickets for the preferred date so that you don't end up missing the first-day first show! Don't worry — we have the list of shows near you and movie showtimes.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a", marginBottom: 10 }}>
                Upcoming Bollywood &amp; Hollywood Movies That You Can't Miss
              </h2>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.85, margin: 0 }}>
                Have you checked out the latest movie reviews of some of the best Hollywood and Bollywood movies? We bet you would want to watch them all in the nearest movie theatre! With the anticipation of the next big release, the movies running in cinemas now are already making the audience want more, and with the new releases happening in the coming months, we recommend booking the tickets now in {selectedCity}.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a", marginBottom: 10 }}>
                Exciting Tollywood &amp; Kollywood Movies To Book Tickets
              </h2>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.85, margin: 0 }}>
                Just like Bollywood and Hollywood movies, Tollywood and Kollywood seem to have a few good movie showtimes as well. You can plan for movies to watch this Friday with these South Indian films because the star cast is superb, and the storylines of these movies have already started making news. It will be super interesting to watch — keep an eye on the release date of movies in {selectedCity}.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a", marginBottom: 10 }}>
                The Joy Of Movie Tickets Bookings with Just a Few Clicks
              </h2>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.85, margin: 0 }}>
                Grab your popcorn because there are many movies to watch today in {selectedCity}. If you want to save some money, don't miss out on our movie offers and discounts. Also, know how to book movie tickets online to enjoy movies running in cinemas. Call all your friends to enjoy the best movie-watching experience together. There are many big releases in the pipeline — book your seat before it's too late!
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* ── List your Show Banner ─────────────────────────────────── */}
      <div style={{ background: "#1c1c1c", padding: "18px 0" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
              </svg>
            </div>
            <div>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>List your Show</span>
              <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, marginLeft: 12 }}>
                Got a show, event, activity or a great experience? Partner with us &amp; get listed on BookMyShow
              </span>
            </div>
          </div>
          <Link to="/list-your-show" style={{ background: "#F84464", color: "#fff", textDecoration: "none", borderRadius: 6, padding: "11px 28px", fontSize: 14, fontWeight: 700, whiteSpace: "nowrap", flexShrink: 0 }}>
            Contact today!
          </Link>
        </div>
      </div>

      {/* ── Three Service Icons Row ───────────────────────────────── */}
      <div style={{ background: "#2b2b2b", borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
          {[
            {
              label: "24/7 CUSTOMER CARE",
              svg: (
                <svg width="34" height="34" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 10a8 8 0 01-8 8M4 10a8 8 0 008 8"/>
                </svg>
              ),
            },
            {
              label: "RESEND BOOKING CONFIRMATION",
              svg: (
                <svg width="34" height="34" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/>
                </svg>
              ),
            },
            {
              label: "SUBSCRIBE TO THE NEWSLETTER",
              svg: (
                <svg width="34" height="34" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              ),
            },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 16px", gap: 10, borderRight: i < 2 ? "1px solid rgba(255,255,255,0.07)" : "none", cursor: "pointer" }}>
              {item.svg}
              <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 11, fontWeight: 700, letterSpacing: "0.8px", textAlign: "center" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Categorised Footer Links ──────────────────────────────── */}
      <div style={{ background: "#2b2b2b", padding: "32px 0 40px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: 24 }}>

          <div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontWeight: 700, letterSpacing: "0.8px", marginBottom: 10 }}>
              MOVIES NOW SHOWING IN {selectedCity.toUpperCase()}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 0 }}>
              {movies.filter(m => m.is_now_showing).slice(0, 10).map((m, i, arr) => (
                <span key={m.id} style={{ display: "flex", alignItems: "center" }}>
                  <a href={`/movies/${m.id}`} style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, textDecoration: "none" }}
                    onMouseEnter={e => e.target.style.color="#fff"}
                    onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.6)"}>
                    {m.title}
                  </a>
                  {i < arr.length - 1 && <span style={{ color: "rgba(255,255,255,0.2)", margin: "0 10px" }}>|</span>}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontWeight: 700, letterSpacing: "0.8px", marginBottom: 10 }}>
              UPCOMING MOVIES PER WEEK
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 0 }}>
              {["Upcoming Movies Today", "Upcoming Movies Tomorrow", "Upcoming Movies This Weekend"].map((label, i, arr) => (
                <span key={label} style={{ display: "flex", alignItems: "center" }}>
                  <a href="/movies?status=upcoming" style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, textDecoration: "none" }}
                    onMouseEnter={e => e.target.style.color="#fff"}
                    onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.6)"}>
                    {label}
                  </a>
                  {i < arr.length - 1 && <span style={{ color: "rgba(255,255,255,0.2)", margin: "0 10px" }}>|</span>}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontWeight: 700, letterSpacing: "0.8px", marginBottom: 10 }}>
              MOVIE UPDATES AND CELEBRITIES
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 0 }}>
              {["Upcoming Movies", "Movies Now Showing", "Movie Celebrities"].map((label, i, arr) => (
                <span key={label} style={{ display: "flex", alignItems: "center" }}>
                  <a href="/movies" style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, textDecoration: "none" }}
                    onMouseEnter={e => e.target.style.color="#fff"}
                    onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.6)"}>
                    {label}
                  </a>
                  {i < arr.length - 1 && <span style={{ color: "rgba(255,255,255,0.2)", margin: "0 10px" }}>|</span>}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontWeight: 700, letterSpacing: "0.8px", marginBottom: 10 }}>
              MOVIES PER WEEK
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 0 }}>
              {["Movies Playing Today", "Movies Playing Tomorrow", "Movies Playing This Weekend"].map((label, i, arr) => (
                <span key={label} style={{ display: "flex", alignItems: "center" }}>
                  <a href="/movies" style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, textDecoration: "none" }}
                    onMouseEnter={e => e.target.style.color="#fff"}
                    onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.6)"}>
                    {label}
                  </a>
                  {i < arr.length - 1 && <span style={{ color: "rgba(255,255,255,0.2)", margin: "0 10px" }}>|</span>}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontWeight: 700, letterSpacing: "0.8px", marginBottom: 10 }}>
              MOVIES BY GENRE
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 0 }}>
              {["Action Movies", "Comedy Movies", "Drama Movies", "Thriller Movies", "Horror Movies", "Romance Movies", "Sci-Fi Movies", "Family Movies"].map((label, i, arr) => (
                <span key={label} style={{ display: "flex", alignItems: "center" }}>
                  <a href="/movies" style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, textDecoration: "none" }}
                    onMouseEnter={e => e.target.style.color="#fff"}
                    onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.6)"}>
                    {label}
                  </a>
                  {i < arr.length - 1 && <span style={{ color: "rgba(255,255,255,0.2)", margin: "0 10px" }}>|</span>}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
