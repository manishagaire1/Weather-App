import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudHail,
} from "lucide-react";

/**
 * Open-Meteo returns WMO weather codes (not text), so we translate each
 * code into a human label, an icon, and a background theme here.
 * Reference: https://open-meteo.com/en/docs (WMO Weather interpretation codes)
 */
const WMO_CODE_MAP = {
  0: { label: "Clear Sky", theme: "sunny", icon: { day: Sun, night: Moon } },
  1: { label: "Mainly Clear", theme: "sunny", icon: { day: CloudSun, night: CloudMoon } },
  2: { label: "Partly Cloudy", theme: "cloudy", icon: { day: CloudSun, night: CloudMoon } },
  3: { label: "Overcast", theme: "cloudy", icon: { day: Cloud, night: Cloud } },
  45: { label: "Fog", theme: "cloudy", icon: { day: CloudFog, night: CloudFog } },
  48: { label: "Depositing Rime Fog", theme: "cloudy", icon: { day: CloudFog, night: CloudFog } },
  51: { label: "Light Drizzle", theme: "rainy", icon: { day: CloudDrizzle, night: CloudDrizzle } },
  53: { label: "Moderate Drizzle", theme: "rainy", icon: { day: CloudDrizzle, night: CloudDrizzle } },
  55: { label: "Dense Drizzle", theme: "rainy", icon: { day: CloudDrizzle, night: CloudDrizzle } },
  56: { label: "Light Freezing Drizzle", theme: "rainy", icon: { day: CloudDrizzle, night: CloudDrizzle } },
  57: { label: "Dense Freezing Drizzle", theme: "rainy", icon: { day: CloudDrizzle, night: CloudDrizzle } },
  61: { label: "Slight Rain", theme: "rainy", icon: { day: CloudRain, night: CloudRain } },
  63: { label: "Moderate Rain", theme: "rainy", icon: { day: CloudRain, night: CloudRain } },
  65: { label: "Heavy Rain", theme: "rainy", icon: { day: CloudRain, night: CloudRain } },
  66: { label: "Light Freezing Rain", theme: "rainy", icon: { day: CloudRain, night: CloudRain } },
  67: { label: "Heavy Freezing Rain", theme: "rainy", icon: { day: CloudRain, night: CloudRain } },
  71: { label: "Slight Snow Fall", theme: "snowy", icon: { day: CloudSnow, night: CloudSnow } },
  73: { label: "Moderate Snow Fall", theme: "snowy", icon: { day: CloudSnow, night: CloudSnow } },
  75: { label: "Heavy Snow Fall", theme: "snowy", icon: { day: CloudSnow, night: CloudSnow } },
  77: { label: "Snow Grains", theme: "snowy", icon: { day: CloudSnow, night: CloudSnow } },
  80: { label: "Slight Rain Showers", theme: "rainy", icon: { day: CloudRain, night: CloudRain } },
  81: { label: "Moderate Rain Showers", theme: "rainy", icon: { day: CloudRain, night: CloudRain } },
  82: { label: "Violent Rain Showers", theme: "storm", icon: { day: CloudRain, night: CloudRain } },
  85: { label: "Slight Snow Showers", theme: "snowy", icon: { day: CloudSnow, night: CloudSnow } },
  86: { label: "Heavy Snow Showers", theme: "snowy", icon: { day: CloudSnow, night: CloudSnow } },
  95: { label: "Thunderstorm", theme: "storm", icon: { day: CloudLightning, night: CloudLightning } },
  96: { label: "Thunderstorm w/ Slight Hail", theme: "storm", icon: { day: CloudHail, night: CloudHail } },
  99: { label: "Thunderstorm w/ Heavy Hail", theme: "storm", icon: { day: CloudHail, night: CloudHail } },
};

const FALLBACK_CODE = { label: "Unknown", theme: "cloudy", icon: { day: Cloud, night: Cloud } };

/**
 * Returns { label, theme, Icon } for a given WMO weather code.
 * `isDay` (0 or 1, as returned by Open-Meteo) picks the day/night icon variant.
 */
export function getWeatherInfo(code, isDay = 1) {
  const entry = WMO_CODE_MAP[code] ?? FALLBACK_CODE;
  const Icon = isDay ? entry.icon.day : entry.icon.night;
  const theme = isDay ? entry.theme : entry.theme === "sunny" ? "night" : entry.theme;
  return { label: entry.label, theme, Icon };
}

/** Converts a wind direction in degrees to a 16-point compass label (e.g. "NW"). */
export function degreesToCompass(degrees) {
  const directions = [
    "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
    "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW",
  ];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
}

/** Converts a UV index value into a qualitative risk label. */
export function getUvRiskLevel(uvIndex) {
  if (uvIndex >= 11) return "Extreme";
  if (uvIndex >= 8) return "Very High";
  if (uvIndex >= 6) return "High";
  if (uvIndex >= 3) return "Moderate";
  return "Low";
}
