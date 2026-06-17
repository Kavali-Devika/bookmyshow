const LANGUAGES = [
  "Hindi", "English", "Tamil", "Telugu", "Malayalam",
  "Kannada", "Korean", "Bengali", "Gujarati", "Marathi",
];

const STATUS_OPTIONS = [
  { value: "now_showing", label: "Now Showing" },
  { value: "upcoming",    label: "Upcoming"     },
  { value: "",            label: "All Movies"   },
];

export default function MovieFilters({ filters, genres, onChange, onReset }) {
  const hasActiveFilters =
    filters.language ||
    filters.genre ||
    (filters.status !== undefined && filters.status !== "now_showing");

  function setStatus(value) {
    onChange({ ...filters, status: value });
  }

  function toggleLanguage(lang) {
    onChange({ ...filters, language: filters.language === lang ? "" : lang });
  }

  function toggleGenre(name) {
    onChange({ ...filters, genre: filters.genre === name ? "" : name });
  }

  return (
    <div className="w-full">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-bms-text font-bold text-base">Filters</h2>
        {hasActiveFilters && (
          <button onClick={onReset}
            className="text-bms-red text-xs font-semibold hover:underline">
            Reset
          </button>
        )}
      </div>

      {/* ── Availability (Now Showing / Upcoming / All) ── */}
      <div className="mb-6">
        <p className="text-bms-subtle text-[11px] font-bold uppercase tracking-widest mb-2.5">
          Availability
        </p>
        <div className="space-y-2">
          {STATUS_OPTIONS.map((opt) => {
            const active = filters.status === opt.value;
            return (
              <div
                key={opt.value}
                onClick={() => setStatus(opt.value)}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                {/* Radio circle */}
                <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  active ? "border-bms-red" : "border-bms-border group-hover:border-bms-muted"
                }`}>
                  {active && <span className="w-2 h-2 rounded-full bg-bms-red inline-block" />}
                </span>
                {/* Label */}
                <span className={`text-sm transition-colors select-none ${
                  active ? "text-bms-text font-semibold" : "text-bms-muted"
                }`}>
                  {opt.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Language ── */}
      <div className="mb-6">
        <p className="text-bms-subtle text-[11px] font-bold uppercase tracking-widest mb-2.5">
          Language
        </p>
        <div className="space-y-2">
          {LANGUAGES.map((lang) => {
            const active = filters.language === lang;
            return (
              <div
                key={lang}
                onClick={() => toggleLanguage(lang)}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                {/* Checkbox */}
                <span className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                  active ? "border-bms-red bg-bms-red" : "border-bms-border group-hover:border-bms-muted"
                }`}>
                  {active && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                <span className={`text-sm transition-colors select-none ${
                  active ? "text-bms-text font-semibold" : "text-bms-muted"
                }`}>
                  {lang}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Genre ── */}
      {genres.length > 0 && (
        <div className="mb-6">
          <p className="text-bms-subtle text-[11px] font-bold uppercase tracking-widest mb-2.5">
            Genre
          </p>
          <div className="space-y-2">
            {genres.map((g) => {
              const active = filters.genre === g.name;
              return (
                <div
                  key={g.id}
                  onClick={() => toggleGenre(g.name)}
                  className="flex items-center gap-2.5 cursor-pointer group"
                >
                  <span className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                    active ? "border-bms-red bg-bms-red" : "border-bms-border group-hover:border-bms-muted"
                  }`}>
                    {active && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                  <span className={`text-sm transition-colors select-none ${
                    active ? "text-bms-text font-semibold" : "text-bms-muted"
                  }`}>
                    {g.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
