/**
 * Clothing suggestion based on the "feels like" temperature (more relevant
 * to what someone should wear than the raw air temperature).
 */
export function getClothingAdvice(feelsLikeCelsius) {
  if (feelsLikeCelsius < 5) {
    return { label: "Warm coat", detail: "Very cold — bundle up" };
  }
  if (feelsLikeCelsius < 12) {
    return { label: "Jacket", detail: "Cold — wear a jacket" };
  }
  if (feelsLikeCelsius < 18) {
    return { label: "Light jacket", detail: "Mild — a light layer helps" };
  }
  if (feelsLikeCelsius < 26) {
    return { label: "T-shirt", detail: "Warm — light clothing is fine" };
  }
  return { label: "Lightweight clothing", detail: "Hot — stay light and breathable" };
}
