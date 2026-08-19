import { useState, useEffect, useRef, useId } from "react";
import { Search, Loader2, MapPinOff } from "lucide-react";
import { searchLocations, GeocodingError } from "../services/geocodingApi";

const MIN_QUERY_LENGTH = 2;
const DEBOUNCE_MS = 400;

/**
 * Debounced city search box. Queries the geocoding API as the user types
 * and shows a keyboard-navigable dropdown of matches.
 */
function SearchBar({ onSelectLocation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const listboxId = useId();
  const abortControllerRef = useRef(null);

  useEffect(() => {
    const trimmed = query.trim();

    // Cancel whatever search is still in flight — without this, a slower
    // response to an earlier keystroke could overwrite fresher results.
    abortControllerRef.current?.abort();

    if (trimmed.length < MIN_QUERY_LENGTH) {
      setResults([]);
      setNotice("");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const timeoutId = setTimeout(async () => {
      const controller = new AbortController();
      abortControllerRef.current = controller;
      try {
        const locations = await searchLocations(trimmed, { signal: controller.signal });
        setResults(locations);
        setNotice("");
        setActiveIndex(-1);
        setIsLoading(false);
      } catch (error) {
        if (error.name === "AbortError") return; // superseded by a newer keystroke
        setResults([]);
        setNotice(
          error instanceof GeocodingError && error.code === "not_found"
            ? error.message
            : "Unable to search right now. Please check your connection."
        );
        setIsLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(location) {
    onSelectLocation({
      name: location.name,
      country: location.country,
      admin1: location.admin1,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: location.timezone,
    });
    setQuery("");
    setResults([]);
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(event) {
    if (!isOpen || results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      handleSelect(results[activeIndex]);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  const showDropdown = isOpen && (results.length > 0 || notice || isLoading);

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="text"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-label="Search for a city, town, or country"
          placeholder="Search city, town, or country..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          className="w-full rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-sm focus-visible:outline-2 focus-visible:outline-sky-500 transition-shadow"
        />
        {isLoading && (
          <Loader2 className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" aria-hidden="true" />
        )}
      </div>

      {showDropdown && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute z-20 mt-2 w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-lg overflow-hidden max-h-72 overflow-y-auto animate-fade-in"
        >
          {results.map((location, index) => (
            <li
              key={`${location.latitude}-${location.longitude}`}
              role="option"
              aria-selected={index === activeIndex}
            >
              <button
                type="button"
                onClick={() => handleSelect(location)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                  index === activeIndex
                    ? "bg-sky-50 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300"
                    : "text-slate-700 dark:text-slate-200"
                }`}
              >
                <span className="font-medium">{location.name}</span>
                <span className="text-slate-400 dark:text-slate-500">
                  {[location.admin1, location.country].filter(Boolean).join(", ") &&
                    `, ${[location.admin1, location.country].filter(Boolean).join(", ")}`}
                </span>
              </button>
            </li>
          ))}

          {!isLoading && notice && (
            <li className="flex items-center gap-2 px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
              <MapPinOff className="w-4 h-4 shrink-0" aria-hidden="true" />
              {notice}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
