/** Small uppercase label used above every home-screen section, with an optional trailing action. */
function SectionHeader({ icon: Icon, title, action }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
        {Icon && <Icon className="w-4 h-4" aria-hidden="true" />}
        {title}
      </h2>
      {action}
    </div>
  );
}

export default SectionHeader;
