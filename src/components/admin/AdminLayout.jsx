import { NavLink } from "react-router-dom";

const NAV = [
  { to: "/admin",          label: "Dashboard",  icon: "📊", exact: true },
  { to: "/admin/movies",   label: "Movies",     icon: "🎬" },
  { to: "/admin/shows",    label: "Shows",      icon: "🎭" },
  { to: "/admin/theaters", label: "Theaters",   icon: "🏛" },
  { to: "/admin/bookings", label: "Bookings",   icon: "🎟" },
];

export default function AdminLayout({ children, title }) {
  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-gray-900 border-r border-gray-800 py-6 px-3">
        <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest px-3 mb-4">
          Admin Panel
        </p>
        <nav className="space-y-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-red-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 px-3">
          <div className="border-t border-gray-800 pt-5">
            <NavLink
              to="/"
              className="flex items-center gap-3 text-gray-500 hover:text-white text-sm transition"
            >
              ← Back to Site
            </NavLink>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 px-8 py-8 overflow-auto">
        {title && (
          <h1 className="text-white text-2xl font-bold mb-6">{title}</h1>
        )}
        {children}
      </div>
    </div>
  );
}
