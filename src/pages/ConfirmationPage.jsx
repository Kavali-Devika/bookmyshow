import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBooking } from "../api/bookingsApi";
import Spinner from "../components/common/Spinner";
import { formatDate, formatTime } from "../utils/formatDate";
import { formatCurrency } from "../utils/formatCurrency";

const CAT_COLOR = {
  Silver:   "bg-gray-500 text-white",
  Gold:     "bg-yellow-600 text-white",
  Platinum: "bg-blue-600 text-white",
};

export default function ConfirmationPage() {
  const { bookingId }             = useParams();
  const [booking, setBooking]     = useState(null);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    getBooking(bookingId)
      .then(({ data }) => setBooking(data))
      .finally(() => setLoading(false));
  }, [bookingId]);

  if (loading) return <Spinner />;
  if (!booking) return (
    <div className="text-center py-20 text-bms-muted">
      <p>Booking not found</p>
      <Link to="/" className="text-bms-red mt-3 block">Go home</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-bms-bg">
      <div className="max-w-lg mx-auto px-4 py-10">

        {/* Success header */}
        <div className="text-center mb-8">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <div className="w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h1 className="text-bms-text text-2xl font-black">Booking Confirmed!</h1>
          <p className="text-bms-muted text-sm mt-1">Your seats are reserved. Have a great show!</p>
        </div>

        {/* Ticket card */}
        <div className="relative bg-bms-card border border-bms-border rounded-2xl overflow-visible shadow-2xl">

          {/* Ticket top — BMS red header */}
          <div className="bg-bms-red rounded-t-2xl px-6 py-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-red-200 text-xs font-medium uppercase tracking-wider">Booking ID</p>
                <p className="text-white font-black text-lg tracking-widest mt-0.5">{booking.booking_ref}</p>
              </div>
              <span className="bg-white text-bms-red text-xs font-black px-3 py-1 rounded-full uppercase">
                {booking.status}
              </span>
            </div>
          </div>

          {/* Notch cutout */}
          <div className="flex items-center px-0">
            <div className="w-5 h-5 rounded-full bg-bms-bg flex-shrink-0 -ml-2.5" />
            <div className="flex-1 border-t border-dashed border-bms-border mx-2" />
            <div className="w-5 h-5 rounded-full bg-bms-bg flex-shrink-0 -mr-2.5" />
          </div>

          {/* Ticket body */}
          <div className="px-6 py-5 space-y-5">

            {/* Movie */}
            <div className="text-center">
              <p className="text-bms-text font-black text-xl">{booking.movie_title}</p>
              <p className="text-bms-muted text-sm mt-1">
                {booking.show_format} &middot; {booking.show_language}
              </p>
            </div>

            {/* Date + Time grid */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-bms-bg rounded-xl px-3 py-3">
                <p className="text-bms-muted text-[10px] uppercase tracking-wider">Date</p>
                <p className="text-bms-text font-bold text-sm mt-1">{formatDate(booking.show_time)}</p>
              </div>
              <div className="bg-bms-bg rounded-xl px-3 py-3">
                <p className="text-bms-muted text-[10px] uppercase tracking-wider">Time</p>
                <p className="text-bms-text font-bold text-sm mt-1">{formatTime(booking.show_time)}</p>
              </div>
              <div className="bg-bms-bg rounded-xl px-3 py-3">
                <p className="text-bms-muted text-[10px] uppercase tracking-wider">Seats</p>
                <p className="text-bms-text font-bold text-sm mt-1">{booking.seats.length}</p>
              </div>
            </div>

            {/* Theater */}
            <div className="flex items-start gap-3 bg-bms-bg rounded-xl px-4 py-3">
              <svg className="w-5 h-5 text-bms-red flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <div>
                <p className="text-bms-text font-semibold text-sm">{booking.theater_name}</p>
                <p className="text-bms-muted text-xs mt-0.5">{booking.screen_name}</p>
              </div>
            </div>

            {/* Seats */}
            <div>
              <p className="text-bms-muted text-xs uppercase tracking-wider mb-2">Your Seats</p>
              <div className="flex flex-wrap gap-2">
                {booking.seats.map((s) => (
                  <span key={s.seat_id}
                    className={`${CAT_COLOR[s.category] || "bg-gray-500 text-white"} text-xs font-bold px-3 py-1.5 rounded-lg`}>
                    {s.row_label}{s.seat_number}
                  </span>
                ))}
              </div>
              <p className="text-bms-subtle text-xs mt-2">
                {[...new Set(booking.seats.map((s) => s.category))].join(", ")}
              </p>
            </div>

            {/* Divider */}
            <div className="flex items-center">
              <div className="w-5 h-5 rounded-full bg-bms-bg flex-shrink-0 -ml-8" />
              <div className="flex-1 border-t border-dashed border-bms-border mx-2" />
              <div className="w-5 h-5 rounded-full bg-bms-bg flex-shrink-0 -mr-8" />
            </div>

            {/* QR code placeholder + amount */}
            <div className="flex items-center justify-between gap-4">
              {/* Mock QR */}
              <div className="w-20 h-20 flex-shrink-0 rounded-lg border-2 border-bms-border overflow-hidden grid grid-cols-5 gap-px p-1.5 bg-bms-bg">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className={`rounded-sm ${Math.random() > 0.5 ? "bg-bms-text" : "bg-transparent"}`} />
                ))}
              </div>
              <div className="flex-1 text-right">
                <p className="text-bms-muted text-xs uppercase tracking-wider">Total Paid</p>
                <p className="text-bms-text font-black text-2xl mt-0.5">{formatCurrency(booking.total_amount)}</p>
                {booking.payment && (
                  <>
                    <p className="text-bms-muted text-xs mt-1">via {booking.payment.payment_method}</p>
                    <p className="text-bms-subtle text-[10px] font-mono mt-0.5">{booking.payment.transaction_id}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-6">
          <Link to="/profile"
            className="flex-1 text-center border border-bms-border hover:border-bms-muted text-bms-text py-3 rounded-xl transition text-sm font-semibold">
            My Bookings
          </Link>
          <Link to="/movies"
            className="flex-1 text-center bg-bms-red hover:bg-[#e0304f] text-white py-3 rounded-xl transition text-sm font-bold">
            Book More
          </Link>
        </div>
      </div>
    </div>
  );
}
