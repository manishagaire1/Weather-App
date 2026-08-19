import { AlertTriangle, RotateCcw } from "lucide-react";

/**
 * Reusable, friendly error display. Never pass raw API/network error text
 * here — callers translate errors into short, human messages first.
 */
function ErrorMessage({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center text-center gap-3 rounded-3xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 p-8"
    >
      <AlertTriangle className="w-10 h-10 text-red-500" aria-hidden="true" />
      <p className="text-red-700 dark:text-red-300 font-medium max-w-sm">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
