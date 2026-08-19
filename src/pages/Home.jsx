import { CloudSun, Search, ListTree } from "lucide-react";
import CurrentWeather from "../components/CurrentWeather";
import DailyAdvice from "../components/DailyAdvice";
import HourlyForecast from "../components/HourlyForecast";
import DailyForecast from "../components/DailyForecast";
import WeatherDetails from "../components/WeatherDetails";
import WeatherChart from "../components/WeatherChart";
import RecentSearches from "../components/RecentSearches";
import CollapsibleSection from "../components/CollapsibleSection";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

/**
 * The primary "open → understand today's weather → decide" screen. Order of
 * sections is deliberate: hero + advice answer the 5-second question first,
 * forecasts come next, and the 9 raw metrics + charts are tucked into a
 * collapsed "Weather Details" section so they never compete for attention.
 */
function Home({
  location,
  weather,
  status,
  errorMessage,
  lastUpdated,
  isRefreshing,
  isOnline,
  unit,
  isFavorite,
  onToggleFavorite,
  onRetry,
  onRefresh,
  userName,
  recentSearches,
  onSelectLocation,
  onClearRecent,
}) {
  return (
    <div className="space-y-6">
      {status === "idle" && (
        <div className="flex flex-col items-center text-center gap-3 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 py-16 px-6">
          <CloudSun className="w-12 h-12 text-sky-400" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
            Search for a city to get started
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm flex items-center justify-center gap-1.5 flex-wrap">
            Use the <Search className="w-3.5 h-3.5 inline" aria-hidden="true" /> search bar above, or tap
            the location button to see the weather where you are.
          </p>
        </div>
      )}

      {status === "loading" && (
        <div className="space-y-6">
          <Loading variant="current" />
          <Loading variant="advice" label="Loading advice..." />
          <Loading variant="hourly" label="Loading forecast..." />
          <Loading variant="daily" label="Loading forecast..." />
        </div>
      )}

      {status === "error" &&
        (!isOnline ? (
          <ErrorMessage title="You're offline" message="Please check your internet connection." offline />
        ) : (
          <ErrorMessage title="Weather unavailable" message={errorMessage} onRetry={onRetry} />
        ))}

      {status === "success" && weather && location && (
        <>
          <CurrentWeather
            location={location}
            weather={weather}
            unit={unit}
            isFavorite={isFavorite}
            onToggleFavorite={onToggleFavorite}
            userName={userName}
            lastUpdated={lastUpdated}
            onRefresh={onRefresh}
            isRefreshing={isRefreshing}
            isOnline={isOnline}
          />

          <DailyAdvice current={weather.current} today={weather.today} />

          <HourlyForecast hours={weather.hourly} unit={unit} />

          <DailyForecast days={weather.daily} unit={unit} />

          <CollapsibleSection title="Weather Details" icon={ListTree}>
            <WeatherDetails current={weather.current} today={weather.today} unit={unit} />
            <WeatherChart days={weather.daily} unit={unit} />
          </CollapsibleSection>
        </>
      )}

      <RecentSearches locations={recentSearches} onSelect={onSelectLocation} onClear={onClearRecent} />
    </div>
  );
}

export default Home;
