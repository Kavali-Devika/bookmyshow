import { useState, useEffect } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { getShows } from "../api/showsApi";
import { getMovie } from "../api/moviesApi";
import ShowCard from "../components/booking/ShowCard";
import TheaterInfoModal from "../components/booking/TheaterInfoModal";
import Spinner from "../components/common/Spinner";
import { useCity } from "../hooks/useCity";

function getNextDays(count = 7) {
  const days = [];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
}
function toDateString(d) { return d.toISOString().split("T")[0]; }

/* ── Theater logo: brand-colored text on white card, no fill ── */
function TheaterLogo({ name }) {
  const u = name.toUpperCase();
  const base = "w-[60px] h-[44px] bg-bms-card border border-bms-border rounded flex items-center justify-center flex-shrink-0";
  if (u.startsWith("PVR"))
    return <div className={base}><span className="text-[#F3A317] font-black text-lg tracking-tight">PVR</span></div>;
  if (u.startsWith("INOX"))
    return <div className={base}><span className="text-[#1B3FAB] font-black text-base tracking-tight">INOX</span></div>;
  if (u.startsWith("AGS"))
    return <div className={base}><span className="text-teal-600 font-black text-sm">AGS</span></div>;
  if (u.startsWith("CINEPOLIS"))
    return <div className={base}><span className="text-yellow-600 font-black text-[10px] text-center leading-tight">CINE<br/>POLIS</span></div>;
  return <div className={base}><span className="text-bms-muted text-lg">🎬</span></div>;
}

/* ── Amenity icons (below logo, like real BMS) ── */
function AmenityIcons() {
  return (
    <div className="flex items-center gap-2 mt-1.5 justify-center">
      <span title="Food & Beverages" className="text-bms-subtle">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 6h12M9 19a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z"/>
        </svg>
      </span>
      <span title="M-Ticket" className="text-bms-subtle">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
        </svg>
      </span>
    </div>
  );
}

const SCREEN_BADGE = {
  "IMAX Auditorium": { label: "IMAX",  cls: "text-blue-600 border-blue-300 bg-blue-50" },
  "Gold Lounge":     { label: "GOLD",  cls: "text-yellow-700 border-yellow-300 bg-yellow-50" },
  "Dolby Atmos Hall":{ label: "ATMOS", cls: "text-purple-700 border-purple-300 bg-purple-50" },
};

export default function ShowsPage() {
  const { id: movieId }        = useParams();
  const { selectedCity }       = useCity();
  const [searchParams, setSearchParams] = useSearchParams();
  const [movie, setMovie]      = useState(null);
  const [shows, setShows]      = useState([]);
  const [loading, setLoading]  = useState(true);
  const [langFilter, setLangFilter] = useState("All");
  const [infoTheater, setInfoTheater] = useState(null);
  const [subtitleDismissed, setSubtitleDismissed] = useState(false);

  const today        = toDateString(new Date());
  const selectedDate = searchParams.get("date") || today;
  const setSelectedDate = (date) => setSearchParams({ date }, { replace: true });
  const days = getNextDays(7);

  useEffect(() => { getMovie(movieId).then(({ data }) => setMovie(data)); }, [movieId]);

  useEffect(() => {
    setLoading(true);
    getShows({ movie_id: movieId, city: selectedCity, date: selectedDate })
      .then(({ data }) => setShows(data))
      .finally(() => setLoading(false));
  }, [movieId, selectedCity, selectedDate]);

  const availableLangs = ["All", ...new Set(shows.map((s) => s.language))];
  const filtered = langFilter === "All" ? shows : shows.filter((s) => s.language === langFilter);
  const hasFastFill = shows.some((s) => s.available_seats > 0 && s.available_seats <= 15);

  const byTheater = filtered.reduce((acc, show) => {
    const tk = show.theater_name;
    if (!acc[tk]) acc[tk] = { address: show.theater_address, screens: {} };
    const sk = show.screen_name;
    if (!acc[tk].screens[sk]) acc[tk].screens[sk] = [];
    acc[tk].screens[sk].push(show);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-white">

      {/* ── Movie title — exactly like real BMS (no back link, no thumbnail) ── */}
      {movie && (
        <div className="bg-white">
          <div className="max-w-5xl mx-auto px-6 pt-7 pb-5">

            {/* Title — matches real BMS: large bold dark */}
            <h1 style={{ fontSize: 34, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.2, margin: 0 }}>
              {movie.title}
              <span style={{ color: "#888", fontWeight: 400, fontSize: 26, marginLeft: 8 }}>- ({movie.language})</span>
            </h1>

            {/* Info pills — small rounded outlined, exactly like real BMS */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
              <span style={{ border: "1px solid #ccc", color: "#666", fontSize: 12, padding: "4px 12px", borderRadius: 20 }}>
                Movie runtime: {Math.floor(movie.duration_minutes / 60)}h {movie.duration_minutes % 60}m
              </span>
              {movie.genres.map((g) => (
                <span key={g.id} style={{ border: "1px solid #ccc", color: "#666", fontSize: 12, padding: "4px 12px", borderRadius: 20 }}>
                  {g.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Combined date + filter strip — single sticky row ──── */}
      <div className="bg-white border-y border-bms-border sticky top-[108px] z-30">
        <div className="max-w-5xl mx-auto flex items-stretch overflow-x-auto hide-scrollbar">

          {/* Date tabs */}
          <div className="flex items-stretch flex-shrink-0 pl-4 pr-2">
            {days.map((day, i) => {
              const val        = toDateString(day);
              const isSelected = val === selectedDate;
              const dayLabel   = i === 0 ? "TODAY" : day.toLocaleDateString("en-IN", { weekday: "short" }).toUpperCase();
              const dateNum    = day.getDate();
              const monthLabel = day.toLocaleDateString("en-IN", { month: "short" }).toUpperCase();

              return isSelected ? (
                <button key={val} onClick={() => setSelectedDate(val)}
                  className="flex-shrink-0 w-[72px] my-2 mr-1 rounded overflow-hidden border border-bms-border bg-bms-card shadow-sm">
                  <div className="bg-bms-red text-white text-[10px] font-bold text-center py-[3px] tracking-widest">
                    {dayLabel}
                  </div>
                  <div className="text-center py-2.5">
                    <p className="text-bms-text text-xl font-black leading-none">{dateNum}</p>
                    <p className="text-bms-muted text-[10px] mt-0.5">{monthLabel}</p>
                  </div>
                </button>
              ) : (
                <button key={val} onClick={() => setSelectedDate(val)}
                  className="flex-shrink-0 w-[66px] mr-1 hover:bg-bms-card rounded transition">
                  <div className="text-bms-subtle text-[10px] font-semibold text-center pt-3 tracking-widest">
                    {dayLabel}
                  </div>
                  <div className="text-center pb-3 pt-1.5">
                    <p className="text-bms-muted text-xl font-semibold leading-none">{dateNum}</p>
                    <p className="text-bms-subtle text-[10px] mt-0.5">{monthLabel}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Vertical divider */}
          <div className="w-px bg-bms-border flex-shrink-0 my-2" />

          {/* Filter dropdowns — each with right border separator */}
          <div className="flex items-stretch flex-shrink-0">

            {/* Active language — red bottom underline */}
            {langFilter !== "All" && (
              <div className="flex items-center gap-2 px-5 border-b-2 border-bms-red border-r border-bms-border">
                <span className="text-bms-text text-sm font-semibold whitespace-nowrap">{langFilter} &bull; 2D</span>
                <button onClick={() => setLangFilter("All")}
                  className="text-bms-muted hover:text-bms-red text-lg leading-none">×</button>
              </div>
            )}

            {/* Other languages */}
            {availableLangs.filter((l) => l !== "All" && l !== langFilter).map((lang) => (
              <button key={lang} onClick={() => setLangFilter(lang)}
                className="flex-shrink-0 px-5 text-sm text-bms-muted hover:text-bms-text border-r border-bms-border border-b-2 border-b-transparent hover:border-b-bms-muted transition whitespace-nowrap">
                {lang}
              </button>
            ))}

            {/* Dropdown filter buttons */}
            {["Price Range", "Special Formats", "Other Filters", "Preferred Time", "Sort By"].map((f) => (
              <button key={f}
                className="flex-shrink-0 flex items-center gap-1.5 text-sm text-bms-muted hover:text-bms-text px-5 border-r border-bms-border border-b-2 border-b-transparent hover:border-b-bms-muted transition whitespace-nowrap">
                {f}
                <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </button>
            ))}

            {/* Search */}
            <button className="flex-shrink-0 px-5 text-bms-muted hover:text-bms-text transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ── Subtitle note + availability ─────────────────────── */}
      {!subtitleDismissed && (
        <div className="max-w-5xl mx-auto px-6 py-2 flex items-center justify-between border-b border-bms-border">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-bms-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="2" y="7" width="20" height="15" rx="2" strokeWidth="1.5"/>
              <path strokeLinecap="round" strokeWidth="1.5" d="M7 12h4M7 15h8"/>
            </svg>
            <span className="text-bms-subtle text-xs">indicates subtitle language, if available</span>
            <button onClick={() => setSubtitleDismissed(true)}
              className="text-bms-subtle hover:text-bms-muted text-sm leading-none ml-0.5">×</button>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-bold">
            <span className="flex items-center gap-1.5 text-[#22c55e]">
              <span className="w-2 h-2 rounded-full bg-[#22c55e] inline-block" />
              AVAILABLE
            </span>
            {hasFastFill && (
              <span className="flex items-center gap-1.5 text-[#f59e0b]">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b] inline-block" />
                FAST FILLING
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── Theater listings ──────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 pb-10">
        {loading ? (
          <div className="py-20 text-center"><Spinner /></div>
        ) : Object.keys(byTheater).length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">🎭</p>
            <p className="text-lg font-semibold text-bms-text">No shows available</p>
            <p className="text-sm mt-1 text-bms-muted">Try a different date or city</p>
          </div>
        ) : (
          <div className="divide-y divide-bms-border">
            {Object.entries(byTheater).map(([theaterName, { address, screens }]) => (
              <div key={theaterName} className="py-6">

                {/* ── Theater header row ─────────────────────── */}
                <div className="flex items-start gap-4 mb-4">

                  {/* Left: logo + amenity icons stacked below */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <TheaterLogo name={theaterName} />
                    <AmenityIcons />
                  </div>

                  {/* Center: name + ℹ + address */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="flex items-start gap-1.5">
                      <h2 className="text-bms-text font-bold text-[15px] leading-snug">{theaterName}</h2>
                      <button
                        onClick={() => setInfoTheater({ name: theaterName, address })}
                        className="text-bms-muted hover:text-bms-text flex-shrink-0 mt-0.5 transition"
                        title="Theater info"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" strokeWidth={1.5}/>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01"/>
                        </svg>
                      </button>
                    </div>
                    {address && (
                      <p className="text-bms-muted text-xs mt-0.5">{address}</p>
                    )}
                  </div>

                  {/* Right: heart */}
                  <button className="text-bms-subtle hover:text-bms-red transition flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                  </button>
                </div>

                {/* ── Screens + show time buttons ────────────── */}
                <div className="space-y-4 pl-[76px]">
                  {Object.entries(screens).map(([screenName, screenShows]) => {
                    const badge = SCREEN_BADGE[screenName];
                    return (
                      <div key={screenName}>
                        {/* Screen label */}
                        <div className="flex items-center gap-2 mb-2.5">
                          <span className="text-bms-muted text-xs">{screenName}</span>
                          {badge && (
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${badge.cls}`}>
                              {badge.label}
                            </span>
                          )}
                        </div>

                        {/* Show time buttons */}
                        <div className="flex flex-wrap gap-3">
                          {screenShows.map((show) => (
                            <ShowCard key={show.id} show={show} />
                          ))}
                        </div>

                        {/* Non-cancellable */}
                        <p className="text-bms-subtle text-[11px] mt-2">Non-cancellable</p>
                      </div>
                    );
                  })}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Theater info modal */}
      {infoTheater && (
        <TheaterInfoModal theater={infoTheater} onClose={() => setInfoTheater(null)} />
      )}
    </div>
  );
}
