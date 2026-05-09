import { Search } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen pb-20 bg-slate-50 animate-pulse">
      {/* Hero Skeleton */}
      <section className="relative overflow-hidden bg-white pt-24 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mx-auto w-48 h-8 bg-slate-200 rounded-full mb-6" />
          <div className="mx-auto w-3/4 max-w-2xl h-16 sm:h-20 bg-slate-200 rounded-2xl mb-8" />
          <div className="mx-auto w-2/3 max-w-xl h-6 bg-slate-200 rounded-lg mb-10" />

          {/* Search Bar Skeleton */}
          <div className="max-w-3xl mx-auto bg-white rounded-full shadow-lg border border-slate-100 p-2.5 flex items-center h-16">
            <div className="pl-5 pr-3 text-slate-300">
              <Search className="w-6 h-6" />
            </div>
            <div className="flex-grow h-6 bg-slate-100 rounded-lg mx-4" />
            <div className="w-24 h-12 bg-slate-200 rounded-full" />
          </div>
        </div>
      </section>

      {/* Main Content Skeleton */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div className="w-64 h-8 bg-slate-200 rounded-lg mb-2 md:mb-0" />
          <div className="w-28 h-10 bg-slate-200 rounded-xl" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm h-[420px] flex flex-col">
              <div className="h-56 w-full bg-slate-200" />
              <div className="p-6 flex flex-col flex-grow">
                <div className="w-3/4 h-6 bg-slate-200 rounded-lg mb-4" />
                <div className="w-1/2 h-4 bg-slate-200 rounded-lg mb-6" />
                <div className="grid grid-cols-2 gap-4 mt-auto">
                  <div className="h-16 bg-slate-100 rounded-xl" />
                  <div className="h-16 bg-slate-100 rounded-xl" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
