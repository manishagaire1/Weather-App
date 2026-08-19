import {
  Droplets,
  Wind,
  Gauge,
  Eye,
  Sun as SunIcon,
  Cloud,
  CloudRain,
  Sunrise,
  Sunset,
} from "lucide-react";
import Card from "./ui/Card";
import { degreesToCompass, getUvRiskLevel } from "../utils/weatherUtils";
import { formatWindSpeed, formatVisibility, formatTime } from "../utils/formatters";

function DetailCard({ icon: Icon, label, value, sub }) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
        <Icon className="w-4 h-4" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{value}</p>
      {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
    </Card>
  );
}

/**
 * Secondary weather metrics — deliberately not on the home screen's first
 * view. Lives inside a collapsible "Weather Details" section so the primary
 * flow (temperature → advice → forecast) stays uncluttered.
 */
function WeatherDetails({ current, today, unit }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
      <DetailCard icon={Droplets} label="Humidity" value={`${current.humidity}%`} />

      <DetailCard
        icon={Wind}
        label="Wind"
        value={formatWindSpeed(current.windSpeed, unit)}
        sub={degreesToCompass(current.windDirection)}
      />

      <DetailCard icon={Gauge} label="Pressure" value={`${Math.round(current.pressure)} hPa`} />

      <DetailCard
        icon={Eye}
        label="Visibility"
        value={current.visibility != null ? formatVisibility(current.visibility, unit) : "--"}
      />

      <DetailCard
        icon={SunIcon}
        label="UV Index"
        value={Math.round(today.uvIndex)}
        sub={getUvRiskLevel(today.uvIndex)}
      />

      <DetailCard icon={Cloud} label="Cloud Cover" value={`${current.cloudCover}%`} />

      <DetailCard
        icon={CloudRain}
        label="Precipitation"
        value={`${today.precipitationProbability}%`}
        sub="chance today"
      />

      <DetailCard icon={Sunrise} label="Sunrise" value={formatTime(today.sunrise)} />

      <DetailCard icon={Sunset} label="Sunset" value={formatTime(today.sunset)} />
    </div>
  );
}

export default WeatherDetails;
