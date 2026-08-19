import { AlertTriangle, WifiOff, RotateCcw } from "lucide-react";
import Button from "./ui/Button";

/**
 * Reusable, friendly error display. Never pass raw API/network error text
 * here — callers translate errors into short, human messages first.
 */
function ErrorMessage({ title = "Weather unavailable", message, onRetry, offline = false }) {
  const Icon = offline ? WifiOff : AlertTriangle;

  return (
    <div
      role="alert"
      className={`flex flex-col items-center text-center gap-2 rounded-3xl border p-8 ${
        offline
          ? "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"
          : "border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30"
      }`}
    >
      <Icon
        className={`w-10 h-10 ${offline ? "text-slate-400" : "text-red-500"}`}
        aria-hidden="true"
      />
      <h2 className={`font-semibold ${offline ? "text-slate-700 dark:text-slate-200" : "text-red-700 dark:text-red-300"}`}>
        {title}
      </h2>
      <p className={`text-sm max-w-sm ${offline ? "text-slate-500 dark:text-slate-400" : "text-red-600 dark:text-red-400"}`}>
        {message}
      </p>
      {onRetry && (
        <Button variant="primary" onClick={onRetry} className="mt-2 bg-red-600 hover:bg-red-700">
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Try Again
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;
