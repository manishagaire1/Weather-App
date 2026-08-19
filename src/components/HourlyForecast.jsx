import { Droplet } from "lucide-react";
import { getWeatherInfo } from "../utils/weatherUtils";
import { formatTemperature, formatTime } from "../utils/formatters";

/**
 * Horizontally-scrollable strip of the next ~24 hours. Scrolls natively on
 * touch devices; the container just needs overflow-x and no wrap.
 */
function HourlyForecast({ hours, unit }) {
  return (
    <section aria-label="Hourly forecast">
      <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">
        Hourly Forecast
      </h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
        {hours.map((hour, index) => {
          const { Icon, label } = getWeatherInfo(hour.weatherCode, hour.isDay);
          return (
            <div
              key={hour.time}
              className="snap-start shrink-0 w-20 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 flex flex-col items-center gap-1.5 shadow-sm"
            >
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {index === 0 ? "Now" : formatTime(hour.time)}
              </span>
              <Icon className="w-6 h-6 text-sky-500" aria-hidden="true" aria-label={label} />
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                {formatTemperature(hour.temperature, unit)}
              </span>
              <span className="flex items-center gap-0.5 text-[11px] text-sky-500">
                <Droplet className="w-3 h-3" aria-hidden="true" />
                {hour.precipitationProbability}%
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HourlyForecast;
