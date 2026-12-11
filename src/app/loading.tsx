export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-6 h-6 border-2 border-cream-400 border-t-brown-900 rounded-full animate-spin"
          aria-hidden="true"
        />
        <p className="text-[11px] tracking-widest uppercase text-brown-600">Loading</p>
      </div>
    </div>
  );
}
