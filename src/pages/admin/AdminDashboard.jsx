import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import { getAdminStats } from "../../api/adminApi";
import { formatCurrency } from "../../utils/formatCurrency";

const STAT_CARDS = [
  { key: "total_movies",   label: "Movies",        icon: "🎬", color: "text-blue-400",   link: "/admin/movies"   },
  { key: "total_shows",    label: "Shows",          icon: "🎭", color: "text-purple-400", link: "/admin/shows"    },
  { key: "total_bookings", label: "Confirmed Bookings", icon: "🎟", color: "text-green-400", link: "/admin/bookings" },
  { key: "total_users",    label: "Registered Users",   icon: "👤", color: "text-yellow-400", link: null },
];

export default function AdminDashboard() {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats()
      .then(({ data }) => setStats(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout title="Dashboard">
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {STAT_CARDS.map((card) => {
              const value = stats?.[card.key] ?? 0;
              const inner = (
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-600 transition">
                  <p className="text-2xl mb-2">{card.icon}</p>
                  <p className={`text-3xl font-bold ${card.color}`}>{value}</p>
                  <p className="text-gray-500 text-sm mt-1">{card.label}</p>
                </div>
              );
              return card.link ? (
                <Link key={card.key} to={card.link}>{inner}</Link>
              ) : (
                <div key={card.key}>{inner}</div>
              );
            })}
          </div>

          {/* Revenue card */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-10 flex items-center gap-6">
            <div className="w-14 h-14 rounded-full bg-green-900/40 flex items-center justify-center text-2xl">
              💰
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Revenue</p>
              <p className="text-white text-4xl font-bold mt-1">
                {formatCurrency(stats?.total_revenue || 0)}
              </p>
              <p className="text-gray-600 text-xs mt-1">from confirmed bookings</p>
            </div>
          </div>

          {/* Quick actions */}
          <div>
            <h2 className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-4">
              Quick Actions
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admin/movies"
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
              >
                + Add Movie
              </Link>
              <Link
                to="/admin/shows"
                className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
              >
                + Add Show
              </Link>
              <Link
                to="/admin/bookings"
                className="bg-gray-700 hover:bg-gray-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
              >
                View All Bookings
              </Link>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
