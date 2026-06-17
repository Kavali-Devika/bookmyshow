import { useState } from "react";
import { Link, useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCity } from "../../hooks/useCity";

const CITIES = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune", "Kolkata", "Ahmedabad"];

const NAV_LEFT = [
  { label: "Movies",     path: "/movies"     },
  { label: "Stream",     path: "/stream"     },
  { label: "Events",     path: "/events"     },
  { label: "Plays",      path: "/plays"      },
  { label: "Sports",     path: "/sports"     },
  { label: "Activities", path: "/activities" },
];

const NAV_RIGHT = ["ListYourShow", "Corporates", "Offers", "Gift Cards"];

export default function Navbar() {
  const { user, logout }             = useAuth();
  const { selectedCity, changeCity } = useCity();
  const navigate                     = useNavigate();
  const [cityOpen, setCityOpen]      = useState(false);
  const [userOpen, setUserOpen]      = useState(false);

  const handleLogout = () => { logout(); setUserOpen(false); navigate("/"); };

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100 }}>

      {/* ── Top bar ── */}
      <div style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #e8e8e8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", gap: 16, height: 64 }}>

          {/* Logo */}
          <Link to="/" style={{ flexShrink: 0, marginRight: 8, display: "flex", alignItems: "center", textDecoration: "none" }}>
            <img src="/bms-logo.svg" alt="BookMyShow" style={{ height: 34, width: "auto", objectFit: "contain" }} />
          </Link>

          {/* Search bar */}
          <div style={{ flex: 1, maxWidth: 540 }}>
            <div style={{ display: "flex", alignItems: "center", height: 38, padding: "0 12px", gap: 10, backgroundColor: "#f5f5f5", border: "1px solid #e0e0e0", borderRadius: 4 }}>
              <svg width="15" height="15" fill="none" stroke="#999" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
              </svg>
              <input
                type="text"
                placeholder="Search for Movies, Events, Plays, Sports and Activities"
                style={{ flex: 1, fontSize: 13, color: "#333", background: "transparent", border: "none", outline: "none" }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.target.value.trim())
                    navigate(`/movies?search=${encodeURIComponent(e.target.value.trim())}`);
                }}
              />
            </div>
          </div>

          <div style={{ flex: 1 }} />

          {/* City selector */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <button
              onClick={() => { setCityOpen(!cityOpen); setUserOpen(false); }}
              style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 600, color: "#212121", background: "none", border: "none", cursor: "pointer", padding: "6px 0" }}
            >
              {/* Pin icon */}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#F84464">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
              </svg>
              {selectedCity}
              <svg width="11" height="11" fill="#888" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
              </svg>
            </button>
            {cityOpen && (
              <div style={{ position: "absolute", right: 0, top: "calc(100% + 6px)", backgroundColor: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.12)", minWidth: 170, zIndex: 200, padding: "4px 0" }}>
                {CITIES.map((city) => (
                  <button key={city} onClick={() => { changeCity(city); setCityOpen(false); }}
                    style={{ width: "100%", textAlign: "left", padding: "10px 16px", fontSize: 13, background: "none", border: "none", cursor: "pointer", color: city === selectedCity ? "#F84464" : "#555", fontWeight: city === selectedCity ? 700 : 400 }}
                    onMouseOver={e => e.currentTarget.style.background = "#fafafa"}
                    onMouseOut={e => e.currentTarget.style.background = "none"}
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Auth */}
          {user ? (
            <div style={{ position: "relative", flexShrink: 0 }}>
              <button
                onClick={() => { setUserOpen(!userOpen); setCityOpen(false); }}
                style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#333", fontWeight: 500, background: "none", border: "1px solid #e0e0e0", borderRadius: 4, padding: "4px 10px 4px 4px", cursor: "pointer" }}
              >
                <div style={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: "#F84464", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 800 }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span style={{ display: "none" }} className="sm:inline-block">{user.name.split(" ")[0]}</span>
                <svg width="11" height="11" fill="#888" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </button>
              {userOpen && (
                <div style={{ position: "absolute", right: 0, top: "calc(100% + 6px)", backgroundColor: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.12)", minWidth: 190, zIndex: 200, padding: "4px 0" }}>
                  <DropItem to="/profile" onClick={() => setUserOpen(false)} icon={<PersonIcon />} label="My Profile" />
                  <DropItem to="/profile" onClick={() => setUserOpen(false)} icon={<TicketIcon />} label="My Bookings" />
                  <DropItem to="/admin"   onClick={() => setUserOpen(false)} icon={<AdminIcon />}  label="Admin Panel" color="#d97706" />
                  <div style={{ height: 1, background: "#f0f0f0", margin: "4px 0" }} />
                  <button onClick={handleLogout}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", fontSize: 13, color: "#F84464", background: "none", border: "none", cursor: "pointer" }}
                    onMouseOver={e => e.currentTarget.style.background = "#fafafa"}
                    onMouseOut={e => e.currentTarget.style.background = "none"}
                  >
                    <LogoutIcon /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login"
              style={{ flexShrink: 0, backgroundColor: "#F84464", color: "#ffffff", fontSize: 14, fontWeight: 800, padding: "8px 22px", borderRadius: 4, textDecoration: "none", whiteSpace: "nowrap", letterSpacing: "0.2px" }}
            >
              Sign in
            </Link>
          )}

          {/* Hamburger */}
          <button style={{ width: 34, height: 34, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 5, background: "none", border: "none", cursor: "pointer", flexShrink: 0 }}>
            <span style={{ width: 20, height: 2, backgroundColor: "#333", borderRadius: 2, display: "block" }} />
            <span style={{ width: 20, height: 2, backgroundColor: "#333", borderRadius: 2, display: "block" }} />
            <span style={{ width: 20, height: 2, backgroundColor: "#333", borderRadius: 2, display: "block" }} />
          </button>
        </div>
      </div>

      {/* ── Category nav bar ── */}
      <div style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #e8e8e8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", overflowX: "auto" }}>
            {NAV_LEFT.map((cat) => (
              <NavLink key={cat.label} to={cat.path}
                style={({ isActive }) => ({
                  flexShrink: 0, padding: "14px 18px", fontSize: 14,
                  fontWeight: isActive && cat.path !== "#" ? 700 : 500,
                  color: isActive && cat.path !== "#" ? "#F84464" : "#555555",
                  borderBottom: isActive && cat.path !== "#" ? "3px solid #F84464" : "3px solid transparent",
                  textDecoration: "none", whiteSpace: "nowrap",
                })}
              >
                {cat.label}
              </NavLink>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
            {NAV_RIGHT.map((label, i) => (
              <a key={label} href="#"
                style={{ padding: "14px 14px", fontSize: 12, color: "#777", textDecoration: "none", whiteSpace: "nowrap", borderLeft: i > 0 ? "1px solid #eeeeee" : "none", fontWeight: 500 }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {(cityOpen || userOpen) && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100 }} onClick={() => { setCityOpen(false); setUserOpen(false); }} />
      )}
    </header>
  );
}

function DropItem({ to, onClick, icon, label, color = "#555" }) {
  return (
    <Link to={to} onClick={onClick}
      style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 16px", fontSize: 13, color, textDecoration: "none" }}
      onMouseOver={e => e.currentTarget.style.background = "#fafafa"}
      onMouseOut={e => e.currentTarget.style.background = "none"}
    >
      {icon} {label}
    </Link>
  );
}

function PersonIcon() {
  return <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>;
}
function TicketIcon() {
  return <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/></svg>;
}
function AdminIcon() {
  return <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>;
}
function LogoutIcon() {
  return <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>;
}
