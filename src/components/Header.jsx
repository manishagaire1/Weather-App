import { CloudSun, LocateFixed, Loader2 } from "lucide-react";
import SearchBar from "./SearchBar";
import IconButton from "./ui/IconButton";

/**
 * App header: brand, search, and "use my location". Unit and theme moved to
 * the Settings page — they're set-once preferences, not per-session actions,
 * so they don't need to compete for space with the search bar.
 */
function Header({ onSelectLocation, onUseLocation, isLocating }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3">
        <a
          href="/"
          className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white shrink-0"
        >
          <CloudSun className="w-6 h-6 text-sky-500" aria-hidden="true" />
          <span className="text-lg">Skyline Weather</span>
        </a>

        <div className="flex-1 min-w-45 order-3 sm:order-0 basis-full sm:basis-auto">
          <SearchBar onSelectLocation={onSelectLocation} />
        </div>

        <div className="ml-auto">
          {isLocating ? (
            <IconButton icon={Loader2} label="Finding your location..." disabled className="animate-spin" />
          ) : (
            <IconButton icon={LocateFixed} label="Use my current location" onClick={onUseLocation} />
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
