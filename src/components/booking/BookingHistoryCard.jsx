import { useState } from "react";
import { Link } from "react-router-dom";
import { formatDate, formatTime } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";

const CAT_BADGE = {
  Silver:   "bg-gray-500/20 text-gray-300 border-gray-600",
  Gold:     "bg-yellow-500/20 text-yellow-400 border-yellow-700",
  Platinum: "bg-blue-500/20 text-blue-300 border-blue-700",
};

const STATUS_BADGE = {
  confirmed: "bg-green-500/20 text-green-400 border-green-700",
  cancelled: "bg-red-500/20 text-red-400 border-red-700",
  pending:   "bg-yellow-500/20 text-yellow-400 border-yellow-700",
};

const LEFT_STRIPE = {
  confirmed: "bg-green-500",
  cancelled: "bg-red-500",
  pending:   "bg-yellow-500",
};

export default function BookingHistoryCard({ booking, onCancel, cancelling }) {
  const [confirming, setConfirming] = useState(false);
  const isProcessing = cancelling === booking.id;

  return (
    <div className={`bg-bms-card border border-bms-border rounded-2xl overflow-hidden transition ${
      booking.status === "cancelled" ? "opacity-60" : "hover:border-bms-muted"
    } ${isProcessing ? "opacity-50 pointer-events-none" : ""}`}>

      <div className="flex">
        {/* Left colour stripe */}
        <div className={`w-1.5 flex-shrink-0 ${LEFT_STRIPE[booking.status] || "bg-gray-500"}`} />

        <div className="flex-1 p-5">
          {/* Top row: ref + status */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <p className="text-bms-subtle text-xs font-mono tracking-wider">{booking.booking_ref}</p>
            <span className={`flex-shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase ${
              STATUS_BADGE[booking.status] || STATUS_BADGE.confirmed
            }`}>
              {isProcessing ? "Cancelling…" : booking.status}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Left: details */}
            <div className="flex-1">
              <h3 className="text-bms-text font-bold text-base leading-tight">{booking.movie_title}</h3>
              <p className="text-bms-muted text-xs mt-0.5">{booking.show_format} · {booking.show_language}</p>

              <div className="mt-3 space-y-1.5">
                <div className="flex items-center gap-2 text-sm text-bms-muted">
                  <svg className="w-4 h-4 text-bms-red flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>{booking.theater_name}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-bms-subtle ml-6">
                  {booking.screen_name}
                </div>
                <div className="flex items-center gap-2 text-sm text-bms-muted">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{formatDate(booking.show_time)} · {formatTime(booking.show_time)}</span>
                </div>
              </div>

              {/* Seat badges */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {booking.seats.map((s) => (
                  <span key={s.seat_id}
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${CAT_BADGE[s.category] || CAT_BADGE.Silver}`}>
                    {s.row_label}{s.seat_number}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: amount + actions */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 sm:min-w-[110px]">
              <div className="text-right">
                <p className="text-bms-muted text-xs">Total Paid</p>
                <p className="text-bms-text font-black text-xl leading-tight">{formatCurrency(booking.total_amount)}</p>
                <p className="text-bms-subtle text-xs">{booking.seats.length} seat{booking.seats.length !== 1 ? "s" : ""}</p>
              </div>

              <div className="flex flex-col gap-2 items-end">
                <Link to={`/confirmation/${booking.id}`}
                  className="bg-bms-bg border border-bms-border hover:border-bms-muted text-bms-text text-xs font-semibold px-4 py-2 rounded-lg transition whitespace-nowrap">
                  View Ticket
                </Link>
                {booking.status === "confirmed" && !confirming && (
                  <button onClick={() => setConfirming(true)}
                    className="border border-red-800 hover:bg-red-900/20 text-red-400 text-xs font-semibold px-4 py-2 rounded-lg transition whitespace-nowrap">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Cancel confirmation */}
          {confirming && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-700 rounded-xl">
              <p className="text-red-300 text-sm font-semibold">Cancel this booking?</p>
              <p className="text-bms-muted text-xs mt-1 mb-3">This cannot be undone. Your seats will be released.</p>
              <div className="flex gap-2">
                <button onClick={() => { setConfirming(false); onCancel(booking.id); }}
                  className="flex-1 bg-bms-red hover:bg-[#e0304f] text-white text-sm font-bold py-2 rounded-lg transition">
                  Yes, Cancel
                </button>
                <button onClick={() => setConfirming(false)}
                  className="flex-1 bg-bms-bg border border-bms-border hover:border-bms-muted text-bms-text text-sm font-semibold py-2 rounded-lg transition">
                  Keep It
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
