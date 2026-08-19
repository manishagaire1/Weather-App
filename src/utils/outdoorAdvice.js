/**
 * Whether it's a good time to be outside, weighing rain chance, temperature,
 * wind, and storm risk together into one simple verdict.
 */
export function getOutdoorAdvice({ rainProbability, temperature, windSpeed, weatherTheme }) {
  const severe = weatherTheme === "storm";

  if (severe || rainProbability >= 70 || windSpeed >= 50 || temperature >= 38 || temperature <= -10) {
    return { level: "avoid", label: "Avoid if possible", detail: describeReason({ severe, rainProbability, windSpeed, temperature }) };
  }

  if (rainProbability >= 40 || windSpeed >= 30 || temperature <= 2 || temperature >= 34) {
    return { level: "okay", label: "Okay", detail: describeReason({ severe, rainProbability, windSpeed, temperature }) };
  }

  return { level: "good", label: "Good", detail: "Nice conditions for being outside" };
}

function describeReason({ severe, rainProbability, windSpeed, temperature }) {
  if (severe) return "Thunderstorms possible";
  if (rainProbability >= 40) return `${rainProbability}% chance of rain`;
  if (windSpeed >= 30) return "Strong winds";
  if (temperature >= 34) return "Very hot conditions";
  if (temperature <= 2) return "Very cold conditions";
  return "Mixed conditions";
}
