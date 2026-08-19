import { LocateFixed, Loader2, Trash2 } from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import SectionHeader from "../components/ui/SectionHeader";

const UNIT_OPTIONS = [
  { value: "celsius", label: "°C" },
  { value: "fahrenheit", label: "°F" },
];

const THEME_OPTIONS = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

function SegmentedControl({ options, value, onChange, ariaLabel }) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          onClick={() => onChange(option.value)}
          className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-500 ${
            value === option.value
              ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function SettingsRow({ label, description, children }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-4 flex-wrap">
      <div>
        <p className="text-sm font-medium text-slate-900 dark:text-white">{label}</p>
        {description && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{description}</p>}
      </div>
      {children}
    </div>
  );
}

/** Everything a "set once and forget" preference belongs in — kept to one simple, scannable page. */
function Settings({
  unit,
  onChangeUnit,
  themePreference,
  onChangeTheme,
  userName,
  onChangeUserName,
  onUseLocation,
  isLocating,
  recentCount,
  onClearRecent,
  favoriteCount,
  onClearFavorites,
}) {
  return (
    <div className="space-y-6">
      <SectionHeader title="Settings" />

      <Card className="divide-y divide-slate-100 dark:divide-slate-700">
        <SettingsRow label="Your name" description="Used for the home screen greeting (optional)">
          <label className="sr-only" htmlFor="settings-username">
            Your name
          </label>
          <input
            id="settings-username"
            type="text"
            value={userName}
            onChange={(e) => onChangeUserName(e.target.value)}
            placeholder="Add your name"
            maxLength={40}
            className="w-36 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm text-slate-900 dark:text-slate-100 text-right focus-visible:outline-2 focus-visible:outline-sky-500"
          />
        </SettingsRow>

        <SettingsRow label="Temperature">
          <SegmentedControl ariaLabel="Temperature unit" options={UNIT_OPTIONS} value={unit} onChange={onChangeUnit} />
        </SettingsRow>

        <SettingsRow label="Theme">
          <SegmentedControl ariaLabel="Theme" options={THEME_OPTIONS} value={themePreference} onChange={onChangeTheme} />
        </SettingsRow>

        <SettingsRow label="Location" description="Detect the weather where you are">
          <Button variant="secondary" onClick={onUseLocation} disabled={isLocating}>
            {isLocating ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <LocateFixed className="w-4 h-4" aria-hidden="true" />
            )}
            Use current location
          </Button>
        </SettingsRow>
      </Card>

      <Card className="divide-y divide-slate-100 dark:divide-slate-700">
        <SettingsRow label="Recent searches" description={`${recentCount} saved`}>
          <Button variant="danger" onClick={onClearRecent} disabled={recentCount === 0}>
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            Clear
          </Button>
        </SettingsRow>
        <SettingsRow label="Favorite locations" description={`${favoriteCount} saved`}>
          <Button variant="danger" onClick={onClearFavorites} disabled={favoriteCount === 0}>
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            Clear
          </Button>
        </SettingsRow>
      </Card>
    </div>
  );
}

export default Settings;
