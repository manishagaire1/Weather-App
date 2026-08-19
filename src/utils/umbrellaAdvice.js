/**
 * Umbrella recommendation, driven purely by today's rain probability.
 * `level` powers the visual treatment; `label`/`detail` carry the same
 * information in text so nothing depends on color alone.
 */
export function getUmbrellaAdvice(rainProbability) {
  if (rainProbability > 60) {
    return { level: "high", label: "Umbrella recommended", detail: `${rainProbability}% chance of rain` };
  }
  if (rainProbability >= 30) {
    return { level: "medium", label: "Consider carrying one", detail: `${rainProbability}% chance of rain` };
  }
  return { level: "low", label: "Probably not needed", detail: `${rainProbability}% chance of rain` };
}
