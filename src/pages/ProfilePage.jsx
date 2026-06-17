import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMyBookings, cancelBooking } from "../api/bookingsApi";
import BookingHistoryCard from "../components/booking/BookingHistoryCard";
import Spinner from "../components/common/Spinner";
import { useAuth } from "../hooks/useAuth";

const TABS = ["Upcoming", "Past", "Cancelled", "All"];

export default function ProfilePage() {
  const { user }                        = useAuth();
  const [bookings, setBookings]         = useState([]);
  const [loading, setLoading]           = useState(true);
  const [activeTab, setActiveTab]       = useState("Upcoming");
  const [cancelling, setCancelling]     = useState(null);

  useEffect(() => {
    getMyBookings()
      .then(({ data }) => setBookings(data))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    setCancelling(id);
    try {
      const { data: updated } = await cancelBooking(id);
      setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
    } catch (err) {
      alert(err.response?.data?.detail || "Could not cancel booking.");
    } finally { setCancelling(null); }
  };

  const now = new Date();
  const filtered = bookings.filter((b) => {
    const future = new Date(b.show_time) >= now && b.status !== "cancelled";
    const past   = new Date(b.show_time) <  now && b.status !== "cancelled";
    if (activeTab === "Upcoming")  return future;
    if (activeTab === "Past")      return past;
    if (activeTab === "Cancelled") return b.status === "cancelled";
    return true;
  });

  const counts = {
    Upcoming:  bookings.filter((b) => new Date(b.show_time) >= now && b.status !== "cancelled").length,
    Past:      bookings.filter((b) => new Date(b.show_time) <  now && b.status !== "cancelled").length,
    Cancelled: bookings.filter((b) => b.status === "cancelled").length,
    All:       bookings.length,
  };

  return (
    <div className="min-h-screen bg-bms-bg">

      {/* ── Profile header ──────────────────────────────── */}
      <div className="bg-bms-nav border-b border-[#444]">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center gap-5">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-full bg-bms-red flex items-center justify-center text-white font-black text-2xl flex-shrink-0 ring-4 ring-bms-red/30">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            {/* Info */}
            <div className="flex-1">
              <h1 className="text-white text-xl font-bold">{user?.name}</h1>
              <p className="text-gray-400 text-sm mt-0.5">{user?.email}</p>
              {user?.phone && <p className="text-gray-500 text-sm">{user.phone}</p>}
            </div>
            {/* Stats */}
            <div className="hidden sm:flex gap-6 text-center">
              {[
                { label: "Total",    val: counts.All      },
                { label: "Upcoming", val: counts.Upcoming },
                { label: "Past",     val: counts.Past     },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-white font-black text-2xl">{s.val}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">

        {/* Tab bar */}
        <div className="flex border-b border-bms-border mb-6 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-bms-red text-bms-red"
                  : "border-transparent text-bms-muted hover:text-bms-text"
              }`}
            >
              {tab}
              {counts[tab] > 0 && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  activeTab === tab ? "bg-bms-red text-white" : "bg-bms-border text-bms-muted"
                }`}>
                  {counts[tab]}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Bookings list */}
        {loading ? <Spinner /> : filtered.length === 0 ? (
          <div className="text-center py-20 text-bms-muted">
            <p className="text-5xl mb-4">🎟</p>
            <p className="text-lg font-semibold text-bms-text">
              {activeTab === "All" ? "No bookings yet" : `No ${activeTab.toLowerCase()} bookings`}
            </p>
            {activeTab !== "All" ? null : (
              <Link to="/movies" className="inline-block mt-4 bg-bms-red text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-[#e0304f] transition">
                Browse Movies
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((booking) => (
              <BookingHistoryCard key={booking.id} booking={booking} onCancel={handleCancel} cancelling={cancelling} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
