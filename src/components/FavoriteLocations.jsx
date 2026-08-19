import { Star } from "lucide-react";

/**
 * Pill list of favorited locations. The star toggles remove-from-favorites
 * so users don't need a separate delete control.
 */
function FavoriteLocations({ locations, onSelect, onRemove }) {
  if (locations.length === 0) return null;

  return (
    <section aria-label="Favorite locations">
      <h2 className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">
        <Star className="w-4 h-4" aria-hidden="true" />
        Favorite Locations
      </h2>
      <div className="flex flex-wrap gap-2">
        {locations.map((location) => (
          <div
            key={`${location.latitude}-${location.longitude}`}
            className="flex items-center gap-1 rounded-full border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 pl-1 pr-1.5 py-1 text-sm text-amber-800 dark:text-amber-300"
          >
            <button
              type="button"
              onClick={() => onSelect(location)}
              className="rounded-full px-2.5 py-0.5 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              {location.name}
              {location.country ? `, ${location.country}` : ""}
            </button>
            <button
              type="button"
              onClick={() => onRemove(location)}
              aria-label={`Remove ${location.name} from favorites`}
              className="rounded-full p-1 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FavoriteLocations;
