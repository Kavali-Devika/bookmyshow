import { useState, useEffect } from "react";

const FACILITIES = [
  {
    key: "fb",
    label: "F&B",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    key: "mticket",
    label: "MTicket",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: "wheelchair",
    label: "Wheel Chair Facility",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="4" r="1.5" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 8h4l1 4h3M9 8v4l2 2m-2-2H7m2 2v4a2 2 0 004 0v-1m0 1h3" />
      </svg>
    ),
  },
];

function MapEmbed({ name, address }) {
  const query = encodeURIComponent(`${name}, ${address}`);
  const src = `https://maps.google.com/maps?q=${query}&output=embed&z=15`;
  return (
    <iframe
      title="Theater Location"
      src={src}
      className="w-full h-[200px] border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

export default function TheaterInfoModal({ theater, onClose }) {
  const [favorited, setFavorited] = useState(false);

  // Close on ESC
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!theater) return null;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      {/* Modal panel */}
      <div
        className="relative bg-white dark:bg-[#2b2b2b] rounded-2xl overflow-hidden shadow-2xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-5 pt-5 pb-3">
          <h2 className="text-[#1a1a1a] dark:text-white font-bold text-base leading-snug pr-6">
            {theater.name}
          </h2>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-7 h-7 rounded-full bg-gray-100 dark:bg-[#444] flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#555] transition"
          >
            ×
          </button>
        </div>

        {/* Map */}
        <MapEmbed name={theater.name} address={theater.address} />

        <div className="px-5 py-4 space-y-4">
          {/* Address row */}
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-[#F84464] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <div className="flex-1">
              <p className="text-[#2563eb] dark:text-blue-400 text-sm leading-snug">{theater.address}</p>
            </div>
            <button
              onClick={() => {
                const q = encodeURIComponent(`${theater.name}, ${theater.address}`);
                window.open(`https://maps.google.com/?q=${q}`, "_blank");
              }}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition flex-shrink-0"
              title="Open in Google Maps"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 dark:border-[#444]" />

          {/* Favorite */}
          <button
            onClick={() => setFavorited((f) => !f)}
            className="flex items-center gap-3 w-full group"
          >
            <svg
              className={`w-5 h-5 transition ${favorited ? "fill-[#F84464] text-[#F84464]" : "fill-none text-gray-400 group-hover:text-[#F84464]"}`}
              stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className={`text-sm font-medium ${favorited ? "text-[#F84464]" : "text-gray-600 dark:text-gray-300"}`}>
              {favorited ? "Added to your favorite cinemas" : "Tap to add to your favorite cinemas"}
            </span>
          </button>

          {/* Divider */}
          <div className="border-t border-gray-200 dark:border-[#444]" />

          {/* Facilities */}
          <div>
            <p className="text-[#1a1a1a] dark:text-white font-semibold text-sm mb-3">Available Facilities</p>
            <div className="flex gap-6">
              {FACILITIES.map((f) => (
                <div key={f.key} className="flex flex-col items-center gap-1.5">
                  <div className="text-gray-600 dark:text-gray-300">{f.icon}</div>
                  <span className="text-gray-500 dark:text-gray-400 text-[11px] text-center leading-tight max-w-[56px]">
                    {f.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
