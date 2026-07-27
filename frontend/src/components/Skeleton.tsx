export default function Skeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass-panel p-5 animate-pulse">
          <div className="flex justify-between mb-3">
            <div className="h-5 w-20 rounded-full bg-white/5" />
            <div className="h-4 w-4 rounded bg-white/5" />
          </div>
          <div className="h-5 w-3/4 rounded bg-white/5 mb-2" />
          <div className="h-4 w-full rounded bg-white/5 mb-1" />
          <div className="h-4 w-2/3 rounded bg-white/5 mb-4" />
          <div className="flex justify-between">
            <div className="h-4 w-16 rounded bg-white/5" />
            <div className="h-4 w-12 rounded bg-white/5" />
          </div>
        </div>
      ))}
    </div>
  );
}
