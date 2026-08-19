import { Droplet } from "lucide-react";
import Card from "./ui/Card";
import SectionHeader from "./ui/SectionHeader";
import WeatherIcon from "./WeatherIcon";
import { getWeatherInfo } from "../utils/weatherUtils";
import { formatTemperature, formatDayName, formatShortDate } from "../utils/formatters";

/**
 * Compact 7-day list — one row per day. Today is visually highlighted so
 * the "where am I in the week" context is instant.
 */
function DailyForecast({ days, unit }) {
  return (
    <section aria-label="7-day forecast">
      <SectionHeader title="7-Day Forecast" />
      <Card className="divide-y divide-slate-100 dark:divide-slate-700 overflow-hidden">
        {days.slice(0, 7).map((day, index) => {
          const isToday = index === 0;
          const { label } = getWeatherInfo(day.weatherCode, 1);
          return (
            <div
              key={day.date}
              className={`flex items-center gap-3 px-4 py-2.5 ${
                isToday ? "bg-sky-50 dark:bg-sky-900/20" : ""
              }`}
            >
              <div className="w-20 sm:w-28 shrink-0">
                <p className={`text-sm ${isToday ? "font-semibold text-sky-700 dark:text-sky-300" : "font-medium text-slate-900 dark:text-white"}`}>
                  {formatDayName(day.date)}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{formatShortDate(day.date)}</p>
              </div>

              <WeatherIcon code={day.weatherCode} className="w-5 h-5 text-sky-500 shrink-0" />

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
      </Card>
    </section>
  );
}

export default DailyForecast;
