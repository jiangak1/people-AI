export function DataCenter() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">数据中心</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-64 bg-white rounded-xl border border-slate-100 shadow-sm animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
