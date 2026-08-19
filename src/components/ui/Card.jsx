/**
 * Base surface used by every card-like block in the app, so radius, border,
 * and shadow stay consistent instead of being redeclared per component.
 */
function Card({ as: Component = "div", className = "", children, ...props }) {
  return (
    <Component
      className={`rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Card;
