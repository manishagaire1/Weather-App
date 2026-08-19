import { ChevronDown } from "lucide-react";

/**
 * Native <details>/<summary> disclosure — keyboard- and screen-reader
 * accessible with zero extra JS. Used to tuck secondary information (like
 * "Weather Details") out of the primary glance-and-decide flow.
 */
function CollapsibleSection({ title, icon: Icon, children, defaultOpen = false }) {
  return (
    <details className="group" open={defaultOpen}>
      <summary className="flex items-center justify-between cursor-pointer list-none mb-3 select-none [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          {Icon && <Icon className="w-4 h-4" aria-hidden="true" />}
          {title}
        </span>
        <ChevronDown
          className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="space-y-4">{children}</div>
    </details>
  );
}

export default CollapsibleSection;
