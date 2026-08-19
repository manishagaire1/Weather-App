const VARIANTS = {
  primary: "bg-sky-500 hover:bg-sky-600 text-white",
  secondary:
    "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 bg-white dark:bg-slate-800",
  ghost: "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200",
  danger: "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30",
};

/** Shared button styling — pick a variant instead of hand-rolling classes. */
function Button({ variant = "primary", className = "", children, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium px-4 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:opacity-60 disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
