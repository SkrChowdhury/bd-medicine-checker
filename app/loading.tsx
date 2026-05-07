export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <div className="h-10 w-2/3 rounded-xl bg-slate-200 overflow-hidden relative">
        <div className="absolute inset-0 shimmer" />
      </div>
      <div className="mt-3 h-5 w-1/3 rounded-md bg-slate-200 overflow-hidden relative">
        <div className="absolute inset-0 shimmer" />
      </div>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-40 rounded-2xl bg-slate-100 overflow-hidden relative border border-slate-200"
          >
            <div className="absolute inset-0 shimmer" />
          </div>
        ))}
      </div>
    </div>
  );
}
