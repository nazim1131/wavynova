const SIZES = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-3",
};

export default function Loader({ size = "md", className = "" }) {
  return (
    <div
      className={`animate-spin rounded-full border-[var(--color-border)] border-t-[var(--color-accent)] ${SIZES[size]} ${className}`}
      role="status"
    >
      <span className="sr-only">Loading…</span>
    </div>
  );
}
