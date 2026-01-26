export function Section({
  id,
  children,
  className = '',
  fullWidth = false,
  background = 'default'
}) {
  const backgrounds = {
    default: 'bg-white dark:bg-slate-900',
    alt: 'bg-slate-50 dark:bg-slate-800/50',
    transparent: 'bg-transparent',
  };

  const containerClass = fullWidth
    ? 'w-full px-4 sm:px-6 lg:px-8 py-20'
    : 'section-container';

  return (
    <section
      id={id}
      className={`${backgrounds[background]} ${className}`}
    >
      <div className={containerClass}>
        {children}
      </div>
    </section>
  );
}
