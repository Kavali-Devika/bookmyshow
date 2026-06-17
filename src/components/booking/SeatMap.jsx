const STYLES = {
  Silver: {
    available: "bg-gray-700 hover:bg-gray-500 border-gray-600 text-gray-300 hover:scale-110",
    selected:  "bg-white border-white text-gray-900 scale-110",
    booked:    "bg-gray-900 border-gray-800 text-gray-700 cursor-not-allowed",
  },
  Gold: {
    available: "bg-yellow-800 hover:bg-yellow-600 border-yellow-700 text-yellow-200 hover:scale-110",
    selected:  "bg-yellow-400 border-yellow-300 text-yellow-900 scale-110",
    booked:    "bg-gray-900 border-gray-800 text-gray-700 cursor-not-allowed",
  },
  Platinum: {
    available: "bg-blue-800 hover:bg-blue-600 border-blue-700 text-blue-200 hover:scale-110",
    selected:  "bg-blue-400 border-blue-300 text-blue-900 scale-110",
    booked:    "bg-gray-900 border-gray-800 text-gray-700 cursor-not-allowed",
  },
};

const CATEGORY_META = {
  Silver:   { color: "text-gray-400",   border: "border-gray-700",  label: "SILVER"   },
  Gold:     { color: "text-yellow-500", border: "border-yellow-900",label: "GOLD CLASS"},
  Platinum: { color: "text-blue-400",   border: "border-blue-900",  label: "PLATINUM" },
};

export default function SeatMap({ seats, selectedSeatIds, onToggle }) {
  // Group by row label
  const rowMap = seats.reduce((acc, seat) => {
    if (!acc[seat.row_label]) acc[seat.row_label] = [];
    acc[seat.row_label].push(seat);
    return acc;
  }, {});

  // Group row labels by category, preserving row order
  const sections = [];
  let currentCat = null;
  Object.entries(rowMap).forEach(([rowLabel, rowSeats]) => {
    const cat = rowSeats[0].category;
    if (cat !== currentCat) {
      sections.push({ category: cat, price: rowSeats[0].price, rows: [] });
      currentCat = cat;
    }
    sections[sections.length - 1].rows.push({ rowLabel, rowSeats });
  });

  return (
    <div className="overflow-x-auto pb-6">

      {/* Screen indicator */}
      <div className="flex flex-col items-center mb-10">
        <div className="relative w-80">
          <div className="h-1.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent rounded-full opacity-50" />
          <div className="h-10 bg-gradient-to-b from-gray-300/10 to-transparent"
               style={{ borderRadius: "0 0 50% 50% / 0 0 100% 100%" }} />
        </div>
        <p className="text-gray-500 text-xs mt-2 tracking-[0.35em] uppercase font-medium">
          All Eyes This Way Please!
        </p>
      </div>

      {/* Seat sections */}
      <div className="space-y-4 w-fit mx-auto">
        {sections.map(({ category, price, rows }) => {
          const meta   = CATEGORY_META[category] || CATEGORY_META.Silver;
          const styles = STYLES[category]         || STYLES.Silver;

          return (
            <div key={category}>
              {/* Category divider */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`flex-1 h-px border-t border-dashed ${meta.border}`} />
                <span className={`text-xs font-bold tracking-widest ${meta.color}`}>
                  {meta.label} &mdash; ₹{price}
                </span>
                <div className={`flex-1 h-px border-t border-dashed ${meta.border}`} />
              </div>

              {/* Rows */}
              <div className="space-y-1.5">
                {rows.map(({ rowLabel, rowSeats }) => {
                  const half  = Math.ceil(rowSeats.length / 2);
                  const left  = rowSeats.slice(0, half);
                  const right = rowSeats.slice(half);

                  return (
                    <div key={rowLabel} className="flex items-center gap-2">
                      {/* Row label left */}
                      <span className="w-6 text-center text-gray-600 text-xs font-bold flex-shrink-0">
                        {rowLabel}
                      </span>

                      {/* Left block */}
                      <div className="flex gap-1">
                        {left.map(seat => (
                          <SeatBtn key={seat.id} seat={seat} styles={styles}
                            isSelected={selectedSeatIds.includes(seat.id)}
                            onToggle={onToggle}
                          />
                        ))}
                      </div>

                      {/* Aisle */}
                      <div className="w-5 flex flex-col items-center">
                        <div className="w-px h-5 bg-gray-800" />
                      </div>

                      {/* Right block */}
                      <div className="flex gap-1">
                        {right.map(seat => (
                          <SeatBtn key={seat.id} seat={seat} styles={styles}
                            isSelected={selectedSeatIds.includes(seat.id)}
                            onToggle={onToggle}
                          />
                        ))}
                      </div>

                      {/* Row label right */}
                      <span className="w-6 text-center text-gray-600 text-xs font-bold flex-shrink-0">
                        {rowLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SeatBtn({ seat, styles, isSelected, onToggle }) {
  if (seat.is_booked) {
    return (
      <div
        title="Already booked"
        className={`w-8 h-7 rounded-t-lg border flex items-center justify-center ${styles.booked}`}
      >
        <span className="text-xs">✕</span>
      </div>
    );
  }

  return (
    <button
      onClick={() => onToggle(seat)}
      title={`${seat.row_label}${seat.seat_number} · ₹${seat.price}`}
      className={`w-8 h-7 rounded-t-lg border text-xs font-bold flex items-center justify-center transition-all duration-150 ${
        isSelected ? styles.selected : styles.available
      }`}
    >
      {isSelected ? "✓" : seat.seat_number}
    </button>
  );
}
