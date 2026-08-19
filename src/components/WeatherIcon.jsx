import { getWeatherInfo } from "../utils/weatherUtils";

/**
 * Consistent wrapper around the Lucide icon for a WMO weather code, so every
 * forecast surface (hourly, daily, hero) renders icons the same way instead
 * of mixing emoji and icons ad hoc.
 */
function WeatherIcon({ code, isDay = 1, className = "w-6 h-6", decorative = true, strokeWidth }) {
  const { Icon, label } = getWeatherInfo(code, isDay);
  return decorative ? (
    <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />
  ) : (
    <Icon className={className} strokeWidth={strokeWidth} role="img" aria-label={label} />
  );
}

export default WeatherIcon;
