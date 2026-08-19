import { Star, Trash2, ChevronRight } from "lucide-react";
import Card from "./ui/Card";

/** Full-row favorites list — tap a row to view its weather, or remove it. */
function FavoriteLocations({ locations, onSelect, onRemove }) {
  if (locations.length === 0) {
    return (
      <div className="flex flex-col items-center text-center gap-2 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 py-12 px-6">
        <Star className="w-8 h-8 text-slate-300 dark:text-slate-600" aria-hidden="true" />
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
          No favorites yet. Tap the star on a location's weather to save it here.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {locations.map((location) => (
        <li key={`${location.latitude}-${location.longitude}`}>
          <Card className="flex items-center gap-2 pr-2">
            <button
              type="button"
              onClick={() => onSelect(location)}
              className="flex-1 flex items-center justify-between gap-2 text-left px-4 py-3 rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-500"
            >
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{location.name}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  {[location.admin1, location.country].filter(Boolean).join(", ")}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onRemove(location)}
              aria-label={`Remove ${location.name} from favorites`}
              className="shrink-0 rounded-full p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export default FavoriteLocations;
