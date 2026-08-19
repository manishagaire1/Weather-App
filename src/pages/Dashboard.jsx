import { useEffect } from "react";
import { CloudSun, Search } from "lucide-react";
import Header from "../components/Header";
import CurrentWeather from "../components/CurrentWeather";
import WeatherDetails from "../components/WeatherDetails";
import HourlyForecast from "../components/HourlyForecast";
import DailyForecast from "../components/DailyForecast";
import WeatherChart from "../components/WeatherChart";
import RecentSearches from "../components/RecentSearches";
import FavoriteLocations from "../components/FavoriteLocations";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useWeather } from "../hooks/useWeather";
import { useGeolocation } from "../hooks/useGeolocation";
import { useLocalStorage } from "../hooks/useLocalStorage";

const MAX_RECENT = 5;

function locationKey(location) {
  return `${location.latitude.toFixed(2)},${location.longitude.toFixed(2)}`;
}

function prefersDarkMode() {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

function Dashboard() {
  const { location, weather, status, errorMessage, loadWeather } = useWeather();
  const { locate, status: geoStatus, errorMessage: geoError } = useGeolocation();

  const [theme, setTheme] = useLocalStorage("weather-app-theme", () =>
    prefersDarkMode() ? "dark" : "light"
  );
  const [unit, setUnit] = useLocalStorage("weather-app-unit", "celsius");
  const [recentSearches, setRecentSearches] = useLocalStorage("weather-app-recent", []);
  const [favorites, setFavorites] = useLocalStorage("weather-app-favorites", []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function rememberSearch(loc) {
    setRecentSearches((prev) => {
      const withoutDuplicate = prev.filter((item) => locationKey(item) !== locationKey(loc));
      return [loc, ...withoutDuplicate].slice(0, MAX_RECENT);
    });
  }

  function handleSelectLocation(loc) {
    loadWeather(loc);
    rememberSearch(loc);
  }

  async function handleUseLocation() {
    const loc = await locate();
    if (loc) {
      loadWeather(loc);
      rememberSearch(loc);
    }
  }

  const isFavorite = location
    ? favorites.some((item) => locationKey(item) === locationKey(location))
    : false;

  function handleToggleFavorite() {
    if (!location) return;
    setFavorites((prev) =>
      isFavorite
        ? prev.filter((item) => locationKey(item) !== locationKey(location))
        : [...prev, location]
    );
  }

  function handleRemoveFavorite(loc) {
    setFavorites((prev) => prev.filter((item) => locationKey(item) !== locationKey(loc)));
  }

  function handleRetry() {
    if (location) loadWeather(location);
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Header
        onSelectLocation={handleSelectLocation}
        onUseLocation={handleUseLocation}
        isLocating={geoStatus === "loading"}
        unit={unit}
        onToggleUnit={() => setUnit((u) => (u === "celsius" ? "fahrenheit" : "celsius"))}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 space-y-6">
        {geoStatus === "error" && geoError && <ErrorMessage message={geoError} />}

        {status === "idle" && (
          <div className="flex flex-col items-center text-center gap-3 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 py-16 px-6">
            <CloudSun className="w-12 h-12 text-sky-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
              Search for a city to get started
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm flex items-center justify-center gap-1.5 flex-wrap">
              Use the <Search className="w-3.5 h-3.5 inline" aria-hidden="true" /> search bar above, or tap
              "My Location" to see the weather where you are.
            </p>
          </div>
        )}

        {status === "loading" && (
          <div className="space-y-6">
            <Loading variant="current" />
            <Loading variant="details" />
            <Loading variant="hourly" label="Loading forecast..." />
            <Loading variant="daily" label="Loading forecast..." />
          </div>
        )}

        {status === "error" && <ErrorMessage message={errorMessage} onRetry={handleRetry} />}

        {status === "success" && weather && location && (
          <>
            <CurrentWeather
              location={location}
              weather={weather}
              unit={unit}
              isFavorite={isFavorite}
              onToggleFavorite={handleToggleFavorite}
            />
            <WeatherDetails current={weather.current} today={weather.today} unit={unit} />
            <HourlyForecast hours={weather.hourly} unit={unit} />
            <DailyForecast days={weather.daily} unit={unit} />
            <WeatherChart days={weather.daily} unit={unit} />
          </>
        )}

        <FavoriteLocations
          locations={favorites}
          onSelect={handleSelectLocation}
          onRemove={handleRemoveFavorite}
        />

        <RecentSearches
          locations={recentSearches}
          onSelect={handleSelectLocation}
          onClear={() => setRecentSearches([])}
        />
      </main>

      <footer className="mx-auto max-w-6xl px-4 sm:px-6 py-6 text-center text-xs text-slate-400 dark:text-slate-600">
        Weather data by{" "}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-slate-600 dark:hover:text-slate-300"
        >
          Open-Meteo
        </a>
      </footer>
    </div>
  );
}

export default Dashboard;
