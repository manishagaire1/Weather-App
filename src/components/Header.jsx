import { CloudSun, LocateFixed, Loader2, Sun, Moon } from "lucide-react";
import SearchBar from "./SearchBar";

/**
 * App header: brand, search, "use my location", unit toggle, and dark-mode
 * toggle. Purely presentational — all state lives in the Dashboard page.
 */
function Header({
  onSelectLocation,
  onUseLocation,
  isLocating,
  unit,
  onToggleUnit,
  theme,
  onToggleTheme,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3 sm:gap-4">
        <a
          href="/"
          className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white shrink-0"
        >
          <CloudSun className="w-6 h-6 text-sky-500" aria-hidden="true" />
          <span className="text-lg">Skyline Weather</span>
        </a>

        <div className="flex-1 min-w-[200px] order-3 sm:order-none basis-full sm:basis-auto">
          <SearchBar onSelectLocation={onSelectLocation} />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={onUseLocation}
            disabled={isLocating}
            aria-label="Use my current location"
            title="Use my current location"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            {isLocating ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <LocateFixed className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">My Location</span>
          </button>

          <button
            type="button"
            onClick={onToggleUnit}
            aria-label={`Switch to ${unit === "celsius" ? "Fahrenheit" : "Celsius"}`}
            title="Toggle temperature unit"
            className="rounded-full border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            °{unit === "celsius" ? "C" : "F"}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title="Toggle dark mode"
            className="rounded-full border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
