export default function Tooltip({ children }) {
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 pointer-events-none whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-xs text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover/action:opacity-100 group-focus-visible/action:opacity-100 motion-reduce:transition-none"
    >
      {children}
    </span>
  );
}