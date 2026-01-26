export function SkillBadge({ name, level, showLevel = false }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {name}
        </span>
        {showLevel && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {level}%
          </span>
        )}
      </div>
      {showLevel && (
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
          <div
            className="bg-primary h-full rounded-full transition-all duration-500"
            style={{ width: `${level}%` }}
          />
        </div>
      )}
    </div>
  );
}

export function SimpleBadge({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-300 ${className}`}>
      {children}
    </span>
  );
}
