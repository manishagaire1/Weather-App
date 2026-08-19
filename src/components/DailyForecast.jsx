import { Droplet } from "lucide-react";
import { getWeatherInfo } from "../utils/weatherUtils";
import { formatTemperature, formatDayName, formatShortDate } from "../utils/formatters";

/**
 * 7-day forecast list. Each row shows day/date, condition, rain chance, and
 * high/low — kept as a simple stacked list so it reads well on mobile.
 */
function DailyForecast({ days, unit }) {
  return (
    <section aria-label="7-day forecast">
      <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">
        7-Day Forecast
      </h2>
      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 divide-y divide-slate-100 dark:divide-slate-700 shadow-sm overflow-hidden">
        {days.slice(0, 7).map((day) => {
          const { Icon, label } = getWeatherInfo(day.weatherCode, 1);
          return (
            <div key={day.date} className="flex items-center gap-3 px-4 py-3">
              <div className="w-24 sm:w-28 shrink-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{formatDayName(day.date)}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{formatShortDate(day.date)}</p>
              </div>

              <Icon className="w-6 h-6 text-sky-500 shrink-0" aria-hidden="true" aria-label={label} />

              <p className="hidden sm:block flex-1 text-sm text-slate-500 dark:text-slate-400 truncate">{label}</p>

              <span className="flex items-center gap-0.5 text-xs text-sky-500 w-12 justify-end">
                <Droplet className="w-3 h-3" aria-hidden="true" />
                {day.precipitationProbability}%
              </span>

              <div className="w-20 text-right text-sm">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {formatTemperature(day.maxTemp, unit)}
                </span>
                <span className="text-slate-400 dark:text-slate-500"> / {formatTemperature(day.minTemp, unit)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default DailyForecast;
