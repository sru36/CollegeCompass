export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20 animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center text-slate-300 mb-6 w-32 h-5 bg-slate-200 rounded" />
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Image Skeleton */}
            <div className="w-full lg:w-1/3 h-64 lg:h-80 bg-slate-200 rounded-2xl" />
            
            {/* Overview Skeleton */}
            <div className="w-full lg:w-2/3 flex flex-col justify-center">
              <div className="w-24 h-6 bg-slate-200 rounded-full mb-4" />
              <div className="w-3/4 h-10 bg-slate-200 rounded-lg mb-3" />
              <div className="w-1/2 h-6 bg-slate-200 rounded-lg mb-6" />
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-auto">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-20 bg-slate-100 rounded-xl" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Skeleton */}
          <div className="lg:col-span-2 space-y-8">
            <div className="h-48 bg-white rounded-2xl shadow-sm border border-slate-100 p-8" />
            <div className="h-64 bg-white rounded-2xl shadow-sm border border-slate-100 p-8" />
            <div className="h-80 bg-white rounded-2xl shadow-sm border border-slate-100 p-8" />
          </div>

          {/* Sidebar Skeleton */}
          <div className="space-y-8">
            <div className="h-64 bg-white rounded-2xl shadow-sm border border-slate-100 p-6" />
            <div className="h-48 bg-slate-200 rounded-2xl shadow-sm border border-slate-100 p-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
