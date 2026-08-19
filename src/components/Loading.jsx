/**
 * Skeleton loaders shown while API requests are in flight, so the layout
 * doesn't jump once real data arrives. `variant` picks which shape to render.
 */
function Loading({ variant = "current", label = "Loading weather..." }) {
  if (variant === "current") {
    return (
      <div
        role="status"
        aria-label={label}
        className="animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800 p-8 h-64 flex flex-col justify-between"
      >
        <div className="space-y-3">
          <div className="h-4 w-32 bg-slate-300 dark:bg-slate-700 rounded" />
          <div className="h-12 w-24 bg-slate-300 dark:bg-slate-700 rounded" />
        </div>
        <div className="h-4 w-40 bg-slate-300 dark:bg-slate-700 rounded" />
      </div>
    );
  }

  if (variant === "advice") {
    return (
      <div role="status" aria-label={label} className="grid grid-cols-3 gap-2 sm:gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800 h-20" />
        ))}
      </div>
    );
  }

  if (variant === "details") {
    return (
      <div
        role="status"
        aria-label={label}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800 h-28"
          />
        ))}
      </div>
    );
  }

  if (variant === "hourly") {
    return (
      <div role="status" aria-label={label} className="flex gap-2 overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800 h-24 w-16 shrink-0"
          />
        ))}
      </div>
    );
  }

  if (variant === "daily") {
    return (
      <div role="status" aria-label={label} className="space-y-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800 h-14"
          />
        ))}
      </div>
    );
  }

  if (variant === "chart") {
    return (
      <div
        role="status"
        aria-label={label}
        className="animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800 h-64"
      />
    );
  }

  return (
    <div role="status" aria-label={label} className="animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800 h-24" />
  );
}

export default Loading;
