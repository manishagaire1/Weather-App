import { Umbrella, Shirt, Footprints } from "lucide-react";
import Card from "./ui/Card";
import SectionHeader from "./ui/SectionHeader";
import { getUmbrellaAdvice } from "../utils/umbrellaAdvice";
import { getClothingAdvice } from "../utils/clothingAdvice";
import { getOutdoorAdvice } from "../utils/outdoorAdvice";
import { getWeatherInfo } from "../utils/weatherUtils";

const LEVEL_STYLES = {
  good: "text-emerald-600 dark:text-emerald-400",
  low: "text-emerald-600 dark:text-emerald-400",
  okay: "text-amber-600 dark:text-amber-400",
  medium: "text-amber-600 dark:text-amber-400",
  avoid: "text-red-600 dark:text-red-400",
  high: "text-red-600 dark:text-red-400",
  // Clothing is informational, not a risk scale, so it gets a neutral color
  // instead of borrowing the amber "caution" tone.
  neutral: "text-sky-600 dark:text-sky-400",
};

function AdviceTile({ icon: Icon, title, label, detail, level }) {
  return (
    <Card className="p-3 sm:p-4 flex flex-col gap-1.5">
      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
        <Icon className="w-4 h-4" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-wide">{title}</span>
      </div>
      <p className={`text-sm font-semibold ${LEVEL_STYLES[level]}`}>{label}</p>
      <p className="text-xs text-slate-400 dark:text-slate-500">{detail}</p>
    </Card>
  );
}

/**
 * Translates raw forecast numbers into three plain "should I..." answers —
 * the actionable payoff of the whole dashboard, front and center.
 */
function DailyAdvice({ current, today }) {
  const { theme } = getWeatherInfo(current.weatherCode, current.isDay);
  const umbrella = getUmbrellaAdvice(today.precipitationProbability);
  const clothing = getClothingAdvice(current.feelsLike);
  const outdoor = getOutdoorAdvice({
    rainProbability: today.precipitationProbability,
    temperature: current.temperature,
    windSpeed: current.windSpeed,
    weatherTheme: theme,
  });

  return (
    <section aria-label="Today's advice">
      <SectionHeader title="Today's Advice" />
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <AdviceTile icon={Umbrella} title="Umbrella" {...umbrella} />
        <AdviceTile icon={Shirt} title="Clothing" label={clothing.label} detail={clothing.detail} level="neutral" />
        <AdviceTile icon={Footprints} title="Outdoor" {...outdoor} />
      </div>
    </section>
  );
}

export default DailyAdvice;
