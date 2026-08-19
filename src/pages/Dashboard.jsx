import { useEffect, useState } from "react";
import Header from "../components/Header";
import BottomNavigation from "../components/BottomNavigation";
import ErrorMessage from "../components/ErrorMessage";
import Home from "./Home";
import Favorites from "./Favorites";
import Settings from "./Settings";
import { useWeather } from "../hooks/useWeather";
import { useGeolocation } from "../hooks/useGeolocation";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useOnlineStatus } from "../hooks/useOnlineStatus";

const MAX_RECENT = 5;

function locationKey(location) {
  return `${location.latitude.toFixed(2)},${location.longitude.toFixed(2)}`;
}

function prefersDarkMode() {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

function resolveTheme(preference) {
  return preference === "system" ? (prefersDarkMode() ? "dark" : "light") : preference;
}

function Dashboard() {
  const { location, weather, status, errorMessage, lastUpdated, isRefreshing, loadWeather, refresh } = useWeather();
  const { locate, status: geoStatus, errorMessage: geoError } = useGeolocation();
  const isOnline = useOnlineStatus();

  const [activeTab, setActiveTab] = useState("home");
  const [themePreference, setThemePreference] = useLocalStorage("weather-app-theme", "system");
  const [unit, setUnit] = useLocalStorage("weather-app-unit", "celsius");
  const [userName, setUserName] = useLocalStorage("weather-app-username", "");
  const [recentSearches, setRecentSearches] = useLocalStorage("weather-app-recent", []);
  const [favorites, setFavorites] = useLocalStorage("weather-app-favorites", []);

  // Applies the resolved theme, and — when the preference is "system" —
  // keeps listening so the app follows an OS-level theme change live.
  useEffect(() => {
    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", resolveTheme(themePreference) === "dark");
    };
    applyTheme();

    if (themePreference === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", applyTheme);
      return () => mediaQuery.removeEventListener("change", applyTheme);
    }
  }, [themePreference]);

  function rememberSearch(loc) {
    setRecentSearches((prev) => {
      const withoutDuplicate = prev.filter((item) => locationKey(item) !== locationKey(loc));
      return [loc, ...withoutDuplicate].slice(0, MAX_RECENT);
    });
  }

  function handleSelectLocation(loc) {
    loadWeather(loc);
    rememberSearch(loc);
    setActiveTab("home");
  }

  async function handleUseLocation() {
    const loc = await locate();
    if (loc) {
      loadWeather(loc);
      rememberSearch(loc);
      setActiveTab("home");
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

  const isLocating = geoStatus === "loading";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors pb-20">
      <Header onSelectLocation={handleSelectLocation} onUseLocation={handleUseLocation} isLocating={isLocating} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-6 space-y-6">
        {geoStatus === "error" && geoError && <ErrorMessage title="Location unavailable" message={geoError} />}

        {activeTab === "home" && (
          <Home
            location={location}
            weather={weather}
            status={status}
            errorMessage={errorMessage}
            lastUpdated={lastUpdated}
            isRefreshing={isRefreshing}
            isOnline={isOnline}
            unit={unit}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
            onRetry={handleRetry}
            onRefresh={refresh}
            userName={userName}
            recentSearches={recentSearches}
            onSelectLocation={handleSelectLocation}
            onClearRecent={() => setRecentSearches([])}
          />
        )}

        {activeTab === "favorites" && (
          <Favorites favorites={favorites} onSelect={handleSelectLocation} onRemove={handleRemoveFavorite} />
        )}

        {activeTab === "settings" && (
          <Settings
            unit={unit}
            onChangeUnit={setUnit}
            themePreference={themePreference}
            onChangeTheme={setThemePreference}
            userName={userName}
            onChangeUserName={setUserName}
            onUseLocation={handleUseLocation}
            isLocating={isLocating}
            recentCount={recentSearches.length}
            onClearRecent={() => setRecentSearches([])}
            favoriteCount={favorites.length}
            onClearFavorites={() => setFavorites([])}
          />
        )}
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

      <BottomNavigation activeTab={activeTab} onChangeTab={setActiveTab} />
    </div>
  );
}

export default Dashboard;
