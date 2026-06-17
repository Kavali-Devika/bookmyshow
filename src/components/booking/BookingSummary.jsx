import { formatCurrency } from "../../utils/formatCurrency";
import { formatTime, formatDate } from "../../utils/formatDate";

const CONVENIENCE_FEE_PERCENT = 0.02; // 2%

export default function BookingSummary({ showInfo, selectedSeats, onProceed }) {
  const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const convenienceFee = Math.round(subtotal * CONVENIENCE_FEE_PERCENT);
  const total = subtotal + convenienceFee;

  // Group selected seats by category for display
  const byCategory = selectedSeats.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 sticky top-20">

      {/* Show info */}
      {showInfo && (
        <div className="mb-5 pb-5 border-b border-gray-800">
          <p className="text-white font-bold text-lg leading-tight">{showInfo.movie_title}</p>
          <p className="text-gray-400 text-sm mt-1">{showInfo.theater_name}</p>
          <p className="text-gray-500 text-sm">{showInfo.screen_name}</p>
          <p className="text-gray-400 text-sm mt-2">
            {formatDate(showInfo.start_time)} · {formatTime(showInfo.start_time)}
          </p>
        </div>
      )}

      {/* Selected seats */}
      <div className="mb-5">
        <p className="text-gray-400 text-xs uppercase tracking-wider mb-3">Selected Seats</p>

        {selectedSeats.length === 0 ? (
          <p className="text-gray-600 text-sm">No seats selected</p>
        ) : (
          <div className="space-y-3">
            {Object.entries(byCategory).map(([category, seats]) => (
              <div key={category} className="flex justify-between items-start">
                <div>
                  <p className="text-white text-sm font-medium">{category}</p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {seats.map((s) => `${s.row_label}${s.seat_number}`).join(", ")}
                  </p>
                </div>
                <p className="text-white text-sm font-medium">
                  {formatCurrency(seats[0].price)} × {seats.length}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Price breakdown */}
      {selectedSeats.length > 0 && (
        <div className="border-t border-gray-800 pt-4 space-y-2 mb-5">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Subtotal ({selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""})</span>
            <span className="text-white">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Convenience fee</span>
            <span className="text-white">{formatCurrency(convenienceFee)}</span>
          </div>
          <div className="flex justify-between font-bold text-base border-t border-gray-800 pt-2 mt-2">
            <span className="text-white">Total</span>
            <span className="text-red-400">{formatCurrency(total)}</span>
          </div>
        </div>
      )}

      {/* Proceed button */}
      <button
        onClick={() => onProceed({ selectedSeats, subtotal, convenienceFee, total })}
        disabled={selectedSeats.length === 0}
        className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition"
      >
        {selectedSeats.length === 0
          ? "Select seats to continue"
          : `Pay ${formatCurrency(total)}`}
      </button>

      {selectedSeats.length > 0 && (
        <p className="text-gray-600 text-xs text-center mt-3">
          {selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""} selected
        </p>
      )}
    </div>
  );
}
