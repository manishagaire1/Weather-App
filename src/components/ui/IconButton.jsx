/** Round icon-only button. Always requires a `label` — used for both the visible title and aria-label. */
function IconButton({ icon: Icon, label, active = false, className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center rounded-full p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:opacity-60 disabled:cursor-not-allowed ${
        active
          ? "bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300"
          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
      } ${className}`}
      {...props}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}

export default IconButton;
