import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getShowSeats } from "../api/showsApi";
import SeatMap from "../components/booking/SeatMap";
import SeatLegend from "../components/booking/SeatLegend";
import Spinner from "../components/common/Spinner";
import { formatDate, formatTime } from "../utils/formatDate";
import { formatCurrency } from "../utils/formatCurrency";

const MAX_SEATS = 10;
const CONVENIENCE = 0.02;

export default function SeatSelectionPage() {
  const { showId }  = useParams();
  const navigate    = useNavigate();
  const [showData, setShowData]     = useState(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    getShowSeats(showId)
      .then(({ data }) => setShowData(data))
      .catch(() => setError("Could not load seats. Please try again."))
      .finally(() => setLoading(false));
  }, [showId]);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) => {
      if (prev.find((s) => s.id === seat.id)) return prev.filter((s) => s.id !== seat.id);
      if (prev.length >= MAX_SEATS) { alert(`Max ${MAX_SEATS} seats per booking.`); return prev; }
      return [...prev, seat];
    });
  };

  const subtotal = selectedSeats.reduce((s, seat) => s + seat.price, 0);
  const fee      = Math.round(subtotal * CONVENIENCE);
  const total    = subtotal + fee;

  const handleProceed = () => {
    sessionStorage.setItem("bookingIntent", JSON.stringify({
      showId: parseInt(showId), showInfo: showData,
      selectedSeats, subtotal, convenienceFee: fee, total,
    }));
    navigate("/checkout");
  };

  if (loading) return <Spinner />;
  if (error) return (
    <div className="text-center py-20 text-bms-muted">
      <p className="text-xl mb-3">{error}</p>
      <button onClick={() => window.history.back()} className="text-bms-red hover:underline">← Go back</button>
    </div>
  );

  return (
    <div className="min-h-screen pb-24">

      {/* ── Sticky top info bar ─────────────────────────────────── */}
      <div className="bg-bms-nav border-b border-[#444] sticky top-[108px] z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button onClick={() => window.history.back()}
              className="text-gray-400 hover:text-white transition flex items-center gap-1 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <div className="border-l border-[#555] pl-4">
              <p className="text-white font-bold text-sm leading-tight">{showData.movie_title}</p>
              <p className="text-gray-400 text-xs mt-0.5">
                {showData.theater_name} &middot; {showData.screen_name} &middot; {formatDate(showData.start_time)}, {formatTime(showData.start_time)}
              </p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-gray-500 text-xs uppercase tracking-wider">Select up to</p>
            <p className="text-white font-bold">{MAX_SEATS} seats</p>
          </div>
        </div>
      </div>

      {/* ── Main content ──────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-8">

        {/* Seat map area */}
        <div className="flex-1 min-w-0">
          <SeatLegend />
          <SeatMap
            seats={showData.seats}
            selectedSeatIds={selectedSeats.map((s) => s.id)}
            onToggle={toggleSeat}
          />
        </div>

        {/* Sidebar — desktop */}
        <div className="hidden lg:block w-[300px] flex-shrink-0">
          <div className="bg-bms-card border border-bms-border rounded-2xl overflow-hidden sticky top-[170px]">
            {/* Header */}
            <div className="bg-bms-red px-5 py-4">
              <p className="text-white font-bold text-base leading-tight">{showData.movie_title}</p>
              <p className="text-red-200 text-xs mt-1">{showData.theater_name}</p>
              <p className="text-red-200 text-xs">{showData.screen_name} · {formatDate(showData.start_time)}, {formatTime(showData.start_time)}</p>
            </div>

            <div className="p-5 space-y-4">
              {/* Selected seats */}
              <div>
                <p className="text-bms-muted text-xs uppercase tracking-wider mb-2">Selected Seats</p>
                {selectedSeats.length === 0 ? (
                  <p className="text-bms-subtle text-sm">No seats selected</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSeats.map((s) => (
                      <span key={s.id} className="bg-bms-red/20 border border-bms-red text-bms-red text-xs font-bold px-2 py-0.5 rounded">
                        {s.row_label}{s.seat_number}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {selectedSeats.length > 0 && (
                <>
                  <div className="border-t border-bms-border space-y-2 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-bms-muted">Subtotal ({selectedSeats.length} seats)</span>
                      <span className="text-bms-text">{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-bms-muted">Convenience fee</span>
                      <span className="text-bms-text">{formatCurrency(fee)}</span>
                    </div>
                    <div className="flex justify-between font-bold border-t border-bms-border pt-2 mt-1">
                      <span className="text-bms-text">Total</span>
                      <span className="text-bms-red text-lg">{formatCurrency(total)}</span>
                    </div>
                  </div>
                  <button onClick={handleProceed}
                    className="w-full bg-bms-red hover:bg-[#e0304f] text-white font-bold py-3 rounded-xl transition text-sm">
                    Pay {formatCurrency(total)}
                  </button>
                </>
              )}
              {selectedSeats.length === 0 && (
                <button disabled className="w-full bg-bms-border text-bms-subtle font-bold py-3 rounded-xl text-sm cursor-not-allowed">
                  Select seats to continue
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Sticky bottom bar — mobile + always-visible ─────────── */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 bg-bms-nav border-t border-[#444] transition-all duration-200 ${
        selectedSeats.length > 0 ? "translate-y-0" : "translate-y-full"
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-gray-400 text-xs">{selectedSeats.length} seat{selectedSeats.length !== 1 ? "s" : ""} selected</p>
            <p className="text-white font-bold text-lg leading-none mt-0.5">{formatCurrency(total)}</p>
            <p className="text-gray-600 text-xs">incl. ₹{fee} conv. fee</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-wrap gap-1">
              {selectedSeats.slice(0, 6).map((s) => (
                <span key={s.id} className="bg-bms-red/20 border border-bms-red text-bms-red text-xs font-bold px-2 py-0.5 rounded">
                  {s.row_label}{s.seat_number}
                </span>
              ))}
              {selectedSeats.length > 6 && <span className="text-gray-400 text-xs">+{selectedSeats.length - 6}</span>}
            </div>
            <button onClick={handleProceed}
              className="bg-bms-red hover:bg-[#e0304f] text-white font-bold px-8 py-3 rounded-full transition text-sm whitespace-nowrap">
              Pay {formatCurrency(total)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
