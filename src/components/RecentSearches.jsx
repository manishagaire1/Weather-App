import { History } from "lucide-react";

/**
 * Pill list of the last few searched locations (persisted via useLocalStorage
 * in the Dashboard page). Clicking a pill reloads that location's weather.
 */
function RecentSearches({ locations, onSelect, onClear }) {
  if (locations.length === 0) return null;

  return (
    <section aria-label="Recent searches">
      <div className="flex items-center justify-between mb-3">
        <h2 className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          <History className="w-4 h-4" aria-hidden="true" />
          Recent Searches
        </h2>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500 rounded"
        >
          Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {locations.map((location) => (
          <button
            key={`${location.latitude}-${location.longitude}`}
            type="button"
            onClick={() => onSelect(location)}
            className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-1.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            {location.name}
            {location.country ? `, ${location.country}` : ""}
          </button>
        ))}
      </div>
    </section>
  );
}

export default RecentSearches;
