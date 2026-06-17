import { useNavigate } from "react-router-dom";
import { formatTime } from "../../utils/formatDate";

const LANG_SHORT = {
  Hindi:    "HIN",
  English:  "ENG",
  Tamil:    "TAM",
  Telugu:   "TEL",
  Malayalam:"MAL",
  Kannada:  "KAN",
};

const SPECIAL_FORMAT = {
  "IMAX":        "IMAX",
  "Dolby Atmos": "ATMOS",
  "4DX":         "4DX",
  "Laser":       "LASER",
  "LASER":       "LASER",
};

export default function ShowCard({ show }) {
  const navigate   = useNavigate();
  const isSoldOut  = show.available_seats === 0;
  const isFastFill = show.available_seats > 0 && show.available_seats <= 15;

  const handleClick = () => { if (!isSoldOut) navigate(`/booking/${show.id}`); };

  const specialLabel = SPECIAL_FORMAT[show.format];
  const langLabel    = LANG_SHORT[show.language] || show.language?.slice(0, 3).toUpperCase();

  return (
    <button
      onClick={handleClick}
      disabled={isSoldOut}
      style={{
        position: "relative",
        minWidth: 110,
        border: isSoldOut ? "1px solid #d4d4d4" : "1px solid #4caf50",
        borderRadius: 4,
        backgroundColor: "#ffffff",
        cursor: isSoldOut ? "not-allowed" : "pointer",
        opacity: isSoldOut ? 0.45 : 1,
        padding: specialLabel ? "8px 10px 6px 10px" : "8px 10px",
        transition: "background 0.15s",
        display: "inline-block",
      }}
      className={!isSoldOut ? "hover:bg-green-50" : ""}
    >
      {/* Fast filling orange dot */}
      {isFastFill && !isSoldOut && (
        <span style={{
          position: "absolute", top: -5, right: -5,
          width: 10, height: 10, borderRadius: "50%",
          backgroundColor: "#f5a623", border: "2px solid #fff", zIndex: 1,
          display: "block",
        }} />
      )}

      {/* Row: time (left) + [ENG] badge (right) — exactly like real BMS */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 6 }}>
        <span style={{
          fontWeight: 700,
          fontSize: 13,
          color: isSoldOut ? "#aaa" : "#1a1a1a",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}>
          {formatTime(show.start_time)}
        </span>

        {/* Language badge — e.g. [ENG] or [HIN] */}
        <span style={{
          fontSize: 9,
          fontWeight: 700,
          lineHeight: 1,
          border: isSoldOut ? "1px solid #ccc" : "1px solid #4caf50",
          borderRadius: 2,
          padding: "2px 3px",
          color: isSoldOut ? "#bbb" : "#2e7d32",
          backgroundColor: isSoldOut ? "transparent" : "#f1f8f1",
          flexShrink: 0,
        }}>
          {langLabel}
        </span>
      </div>

      {/* Format label below: ATMOS / LASER / IMAX / 4DX — only for special formats */}
      {specialLabel && (
        <div style={{
          textAlign: "center",
          marginTop: 5,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.06em",
          color: isSoldOut ? "#bbb" : "#2e7d32",
          textTransform: "uppercase",
        }}>
          {specialLabel}
        </div>
      )}

      {/* Sold out label */}
      {isSoldOut && (
        <div style={{ textAlign: "center", marginTop: 4, fontSize: 10, color: "#e53935", fontWeight: 500 }}>
          Sold Out
        </div>
      )}
    </button>
  );
}
