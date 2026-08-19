import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { formatDayName } from "../utils/formatters";
import { celsiusToFahrenheit } from "../utils/formatters";

const axisProps = {
  stroke: "var(--chart-grid)",
  tick: { fill: "var(--chart-text)", fontSize: 12 },
  tickLine: false,
  axisLine: false,
};

function ChartTooltip({ active, payload, label, unit }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs shadow-lg">
      <p className="font-medium text-slate-700 dark:text-slate-200 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.color }}>
          {entry.name}: {Math.round(entry.value)}
          {entry.dataKey === "rain" ? "%" : `°${unit === "fahrenheit" ? "F" : "C"}`}
        </p>
      ))}
    </div>
  );
}

/**
 * Two lightweight, responsive Recharts panels: a 7-day temperature trend
 * (high/low) and a precipitation-probability bar chart.
 */
function WeatherChart({ days, unit }) {
  const chartData = days.slice(0, 7).map((day) => ({
    day: formatDayName(day.date, { short: true }),
    high: unit === "fahrenheit" ? celsiusToFahrenheit(day.maxTemp) : day.maxTemp,
    low: unit === "fahrenheit" ? celsiusToFahrenheit(day.minTemp) : day.minTemp,
    rain: day.precipitationProbability,
  }));

  return (
    <section aria-label="Weather trends" className="grid sm:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">
          Temperature Trend
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData} margin={{ left: 0, right: 8, top: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
            <XAxis dataKey="day" {...axisProps} />
            <YAxis {...axisProps} width={32} />
            <Tooltip content={<ChartTooltip unit={unit} />} />
            <Line type="monotone" dataKey="high" name="High" stroke="#f97316" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="low" name="Low" stroke="#38bdf8" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">
          Precipitation Chance
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} margin={{ left: 0, right: 8, top: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
            <XAxis dataKey="day" {...axisProps} />
            <YAxis {...axisProps} width={32} domain={[0, 100]} />
            <Tooltip content={<ChartTooltip unit={unit} />} />
            <Bar dataKey="rain" name="Rain" fill="#38bdf8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default WeatherChart;
