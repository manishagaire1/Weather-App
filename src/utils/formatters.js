/** Rounds a Celsius value and converts to Fahrenheit if requested, appending the ° symbol. */
export function formatTemperature(celsius, unit = "celsius") {
  if (celsius === null || celsius === undefined || Number.isNaN(celsius)) return "--°";
  const value = unit === "fahrenheit" ? celsius * (9 / 5) + 32 : celsius;
  return `${Math.round(value)}°`;
}

/** Converts a plain Celsius number to Fahrenheit (no formatting/rounding). */
export function celsiusToFahrenheit(celsius) {
  return celsius * (9 / 5) + 32;
}

/** Formats an ISO timestamp as a short time, e.g. "3 PM" or "3:00 PM". */
export function formatTime(isoString, { hideMinutesIfZero = true } = {}) {
  const date = new Date(isoString);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  if (hideMinutesIfZero && minutes === 0) return `${hour12} ${period}`;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${period}`;
}

/** Formats an ISO date as a weekday name, e.g. "Monday" (or "Today" for the current date). */
export function formatDayName(isoDate, { short = false } = {}) {
  const date = new Date(isoDate);
  const today = new Date();
  const isToday = date.toDateString() === today.toDateString();
  if (isToday) return "Today";
  return date.toLocaleDateString("en-US", { weekday: short ? "short" : "long" });
}

/** Formats an ISO date as "Aug 19". */
export function formatShortDate(isoDate) {
  const date = new Date(isoDate);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Formats how long ago a Date was, e.g. "Updated just now" / "Updated 5m ago". */
export function formatRelativeTime(date) {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "Updated just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `Updated ${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Updated ${hours}h ago`;
  return `Updated ${Math.floor(hours / 24)}d ago`;
}

/** Converts km/h wind speed to mph. */
export function kmhToMph(kmh) {
  return kmh * 0.621371;
}

/** Formats a wind speed value in the given unit. */
export function formatWindSpeed(kmh, unit = "celsius") {
  const value = unit === "fahrenheit" ? kmhToMph(kmh) : kmh;
  const label = unit === "fahrenheit" ? "mph" : "km/h";
  return `${Math.round(value)} ${label}`;
}

/** Returns "Good morning"/"afternoon"/"evening" based on the location's local time (not the visitor's). */
export function getGreeting(localIsoTime) {
  const hour = new Date(localIsoTime).getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/** Formats visibility in meters to a readable km/mi string. */
export function formatVisibility(meters, unit = "celsius") {
  const km = meters / 1000;
  if (unit === "fahrenheit") {
    const miles = km * 0.621371;
    return `${miles.toFixed(1)} mi`;
  }
  return `${km.toFixed(1)} km`;
}
