export function Card({ children, className = '', hover = true, ...props }) {
  const hoverEffect = hover ? 'hover:shadow-lg hover:-translate-y-1' : '';

  return (
    <div
      className={`bg-white dark:bg-slate-800 rounded-lg shadow-md transition-all duration-300 ${hoverEffect} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
