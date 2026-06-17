export default function SeatLegend() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5 py-4 border-t border-b border-bms-border my-4 text-xs">
      <div className="flex items-center gap-2">
        <div className="w-7 h-6 rounded-t-lg border border-bms-border bg-bms-card" />
        <span className="text-bms-muted">Available</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-7 h-6 rounded-t-lg border border-white bg-white" />
        <span className="text-bms-muted">Selected</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-7 h-6 rounded-t-lg border border-bms-border bg-bms-bg flex items-center justify-center">
          <span className="text-bms-subtle text-xs">✕</span>
        </div>
        <span className="text-bms-muted">Booked</span>
      </div>
      <div className="w-px h-4 bg-bms-border" />
      <div className="flex items-center gap-2">
        <div className="w-7 h-6 rounded-t-lg border bg-gray-600 border-gray-500" />
        <span className="text-bms-muted">Silver</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-7 h-6 rounded-t-lg border bg-yellow-700 border-yellow-600" />
        <span className="text-bms-muted">Gold</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-7 h-6 rounded-t-lg border bg-blue-700 border-blue-600" />
        <span className="text-bms-muted">Platinum</span>
      </div>
    </div>
  );
}
