export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20 pt-8 animate-pulse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Skeleton */}
        <div className="mb-10">
          <div className="w-32 h-5 bg-slate-200 rounded mb-4" />
          <div className="w-64 h-10 bg-slate-200 rounded-lg mb-2" />
          <div className="w-96 h-6 bg-slate-200 rounded-lg" />
        </div>

        {/* Table Skeleton */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-4 gap-4 p-6 border-b border-slate-200">
            <div className="h-20 bg-slate-50 rounded-lg" />
            <div className="h-40 bg-slate-100 rounded-xl" />
            <div className="h-40 bg-slate-100 rounded-xl" />
            <div className="h-40 bg-slate-100 rounded-xl" />
          </div>
          
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="grid grid-cols-4 gap-4 p-6 border-b border-slate-100">
              <div className="h-6 bg-slate-100 rounded w-1/2" />
              <div className="h-6 bg-slate-100 rounded w-3/4 mx-auto" />
              <div className="h-6 bg-slate-100 rounded w-3/4 mx-auto" />
              <div className="h-6 bg-slate-100 rounded w-3/4 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
