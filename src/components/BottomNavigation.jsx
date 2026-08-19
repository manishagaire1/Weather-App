import { Home, Star, Settings } from "lucide-react";

const TABS = [
  { id: "home", label: "Home", icon: Home },
  { id: "favorites", label: "Favorites", icon: Star },
  { id: "settings", label: "Settings", icon: Settings },
];

/**
 * Minimal, fixed bottom navigation. Same three destinations at every
 * breakpoint keeps the app's information architecture simple and predictable
 * rather than reflowing into a different nav pattern on desktop.
 */
function BottomNavigation({ activeTab, onChangeTab }) {
  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl flex items-stretch justify-around px-2">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 py-2.5 px-4 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-500 ${
                isActive
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" strokeWidth={isActive ? 2.5 : 2} />
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNavigation;
