import { useState, useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { getAllBookings } from "../../api/adminApi";
import { formatDate, formatTime } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";

const STATUS_STYLES = {
  confirmed: "bg-green-900/40 text-green-400 border-green-800",
  cancelled:  "bg-red-900/40 text-red-400 border-red-800",
  pending:    "bg-yellow-900/40 text-yellow-400 border-yellow-800",
};

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState("all");

  useEffect(() => {
    getAllBookings()
      .then(({ data }) => setBookings(data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "all"
    ? bookings
    : bookings.filter((b) => b.status === filter);

  const revenue = bookings
    .filter((b) => b.status === "confirmed")
    .reduce((sum, b) => sum + b.total_amount, 0);

  return (
    <AdminLayout title="All Bookings">
      {/* Summary bar */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-3">
          <p className="text-gray-500 text-xs">Total</p>
          <p className="text-white font-bold text-xl">{bookings.length}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-3">
          <p className="text-gray-500 text-xs">Confirmed</p>
          <p className="text-green-400 font-bold text-xl">
            {bookings.filter((b) => b.status === "confirmed").length}
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-3">
          <p className="text-gray-500 text-xs">Cancelled</p>
          <p className="text-red-400 font-bold text-xl">
            {bookings.filter((b) => b.status === "cancelled").length}
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl px-5 py-3">
          <p className="text-gray-500 text-xs">Revenue</p>
          <p className="text-yellow-400 font-bold text-xl">{formatCurrency(revenue)}</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-5">
        {["all", "confirmed", "cancelled", "pending"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs font-semibold px-4 py-2 rounded-lg transition capitalize ${
              filter === f
                ? "bg-red-600 text-white"
                : "bg-gray-900 border border-gray-800 text-gray-400 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-left">
                <th className="text-gray-500 font-medium px-5 py-3">Booking Ref</th>
                <th className="text-gray-500 font-medium px-5 py-3">Movie</th>
                <th className="text-gray-500 font-medium px-5 py-3">Show</th>
                <th className="text-gray-500 font-medium px-5 py-3">Seats</th>
                <th className="text-gray-500 font-medium px-5 py-3">Amount</th>
                <th className="text-gray-500 font-medium px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="px-5 py-3 font-mono text-gray-400 text-xs">{b.booking_ref}</td>
                  <td className="px-5 py-3 text-white font-medium">{b.movie_title}</td>
                  <td className="px-5 py-3">
                    <p className="text-gray-300 text-xs">{b.theater_name}</p>
                    <p className="text-gray-500 text-xs">
                      {formatDate(b.show_time)} {formatTime(b.show_time)}
                    </p>
                  </td>
                  <td className="px-5 py-3 text-gray-400">
                    {b.seats.map((s) => `${s.row_label}${s.seat_number}`).join(", ")}
                  </td>
                  <td className="px-5 py-3 text-white font-semibold">
                    {formatCurrency(b.total_amount)}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[b.status] || ""}`}>
                      {b.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center text-gray-600 py-12">No bookings found.</p>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
