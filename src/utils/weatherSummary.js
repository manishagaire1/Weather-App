import { getWeatherInfo } from "./weatherUtils";

/**
 * Builds a short, plain-language summary sentence from real forecast data —
 * never a canned/random message. Used on the home screen so the user gets
 * the day's story in one line instead of parsing raw numbers.
 */
export function getWeatherSummary({ current, today, hourly }) {
  const tempPhrase = describeTemperature(current.temperature);
  const { theme } = getWeatherInfo(current.weatherCode, current.isDay);
  const conditionPhrase = describeCondition(theme);
  const rainChance = today.precipitationProbability;
  const isHumid = current.humidity >= 70;
  const isWindy = current.windSpeed >= 30;
  const rainsLaterToday = hourly.some((h) => h.precipitationProbability >= 50);

  const opening = isWindy
    ? `${tempPhrase} with strong winds today.`
    : `${tempPhrase} and ${conditionPhrase} today.`;

  let closing;
  if (rainChance >= 60 || (rainsLaterToday && rainChance >= 40)) {
    closing = "Rain is likely — carry an umbrella if you're heading outside.";
  } else if (rainChance >= 30 || rainsLaterToday) {
    closing = "A small chance of rain is expected later today.";
  } else if (current.temperature >= 29 && isHumid) {
    closing = "Stay hydrated, especially if you're outdoors.";
  } else if (theme === "storm") {
    closing = "Thunderstorms are possible — keep an eye on the sky.";
  } else {
    closing = "Good conditions for outdoor plans.";
  }

  return `${opening} ${closing}`;
}

function describeTemperature(celsius) {
  if (celsius < 5) return "Very cold";
  if (celsius < 12) return "Cool";
  if (celsius < 18) return "Mild";
  if (celsius < 24) return "Warm";
  if (celsius < 30) return "Hot";
  return "Very hot";
}

function describeCondition(theme) {
  switch (theme) {
    case "sunny":
      return "mostly sunny";
    case "cloudy":
      return "cloudy";
    case "rainy":
      return "rainy";
    case "snowy":
      return "snowy";
    case "storm":
      return "stormy";
    case "night":
      return "clear tonight";
    default:
      return "mild";
  }
}
