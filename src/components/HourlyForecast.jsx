import { Droplet, Sun, Moon } from "lucide-react";
import Card from "./ui/Card";
import SectionHeader from "./ui/SectionHeader";
import WeatherIcon from "./WeatherIcon";
import { formatTemperature, formatTime } from "../utils/formatters";

/**
 * Compact horizontally-scrollable strip of the next ~24 hours. The current
 * hour is visually highlighted so "now" is never ambiguous.
 */
function HourlyForecast({ hours, unit }) {
  return (
    <section aria-label="Hourly forecast">
      <SectionHeader title="Today's Overview" />
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
        {hours.map((hour, index) => {
          const isNow = index === 0;
          return (
            <Card
              key={hour.time}
              className={`snap-start shrink-0 w-16 p-2.5 flex flex-col items-center gap-1 ${
                isNow ? "border-sky-400! dark:border-sky-500! ring-1 ring-sky-400 dark:ring-sky-500" : ""
              }`}
            >
              <span
                className={`text-xs font-medium ${
                  isNow ? "text-sky-600 dark:text-sky-400" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {isNow ? "Now" : formatTime(hour.time)}
              </span>
              <WeatherIcon code={hour.weatherCode} isDay={hour.isDay} className="w-5 h-5 text-sky-500" />
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                {formatTemperature(hour.temperature, unit)}
              </span>
              <span className="flex items-center gap-0.5 text-[10px] text-sky-500">
                <Droplet className="w-2.5 h-2.5" aria-hidden="true" />
                {hour.precipitationProbability}%
              </span>
              {hour.isDay ? (
                <Sun className="w-2.5 h-2.5 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-2.5 h-2.5 text-indigo-400" aria-hidden="true" />
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export default HourlyForecast;
