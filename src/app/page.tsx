import Link from "next/link";
import CollegeCard from "@/components/CollegeCard";
import { Prisma } from "@prisma/client";
import { Search, SlidersHorizontal, School, BookOpen, TrendingUp } from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams;
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search : undefined;
  const location = typeof resolvedParams.location === "string" ? resolvedParams.location : undefined;
  const course = typeof resolvedParams.course === "string" ? resolvedParams.course : undefined;
  // Build Prisma where clause
  const whereClause: Prisma.CollegeWhereInput = {};

  if (search) {
    whereClause.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { location: { contains: search, mode: "insensitive" } },
      { topCourse: { contains: search, mode: "insensitive" } },
    ];
  }

  if (location) {
    whereClause.location = { contains: location, mode: "insensitive" };
  }

  if (course) {
    whereClause.topCourse = { contains: course, mode: "insensitive" };
  }

  // Fetch from PostgreSQL using Prisma
  const colleges = await prisma.college.findMany({
    where: Object.keys(whereClause).length > 0 ? whereClause : undefined,
    orderBy: { rating: "desc" },
  });

  return (
    <div className="min-h-screen pb-20 bg-slate-50 transition-colors duration-200">
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-white pt-24 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        {/* Subtle Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-br from-blue-100/50 to-indigo-50/50 blur-3xl -z-10 rounded-full" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-sm shadow-sm">
            🚀 The #1 College Discovery Platform
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight">
            Find, Compare & Choose <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">The Right College</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Make the most important decision of your life with confidence. Explore thousands of verified institutions, compare placements, and read genuine student reviews.
          </p>

          {/* Real Search Bar */}
          {/* Real Search Bar */}
          <form action="/" className="max-w-3xl mx-auto bg-white rounded-full shadow-md border border-slate-200 p-2.5 flex items-center transition-shadow hover:shadow-lg focus-within:shadow-lg focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50">
            <div className="pl-5 pr-3 text-slate-400">
              <Search className="w-6 h-6" />
            </div>
            <input 
              type="text" 
              name="search"
              defaultValue={search}
              placeholder="Search by college name, city, or course..." 
              className="flex-grow py-3 px-2 outline-none text-slate-700 bg-transparent text-lg placeholder-slate-400 font-medium"
            />
            <button type="submit" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3.5 rounded-full font-bold transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] flex items-center gap-2">
              Search
            </button>
          </form>

          {/* Statistics */}
          {/* Statistics */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto border-t border-slate-100 pt-10">
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50/50 border border-slate-100">
              <School className="w-8 h-8 text-blue-500 mb-2" />
              <span className="text-3xl font-bold text-slate-900">
                1000+
              </span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Colleges</span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50/50 border border-slate-100">
              <BookOpen className="w-8 h-8 text-indigo-500 mb-2" />
              <span className="text-3xl font-bold text-slate-900">
                50+
              </span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Courses</span>
            </div>
            <div className="col-span-2 md:col-span-1 flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50/50 border border-slate-100">
              <TrendingUp className="w-8 h-8 text-emerald-500 mb-2" />
              <span className="text-3xl font-bold text-slate-900">
                100%
              </span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Verified Data</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Section (Horizontal Scroll) */}
      {!search && colleges.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-orange-50 p-2 rounded-xl">
              <span className="text-xl">🔥</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Trending This Week</h2>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
            {colleges.slice(0, 4).map((college, index) => (
              <div key={`trending-${college.id}`} className="min-w-[320px] sm:min-w-[400px] snap-start">
                <CollegeCard 
                  id={college.id}
                  name={college.name}
                  location={college.location}
                  fees={college.fees}
                  rating={college.rating}
                  topCourse={college.topCourse}
                  image={college.image}
                  rank={index + 1}
                  placementPercentage={college.placementPercentage}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              {search ? `Search Results for "${search}"` : "All Institutions"}
            </h2>
            <p className="text-slate-500 mt-1 font-medium">{colleges.length} colleges found</p>
          </div>
          <button className="mt-4 md:mt-0 flex items-center gap-2 text-slate-700 bg-white shadow-sm border border-slate-200 px-5 py-2.5 rounded-xl hover:bg-slate-50 hover:shadow-md transition-all font-medium active:scale-[0.98]">
            <SlidersHorizontal className="w-5 h-5" />
            Filters
          </button>
        </div>

        {/* Empty State */}
        {colleges.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-sm max-w-2xl mx-auto mt-10">
            <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">No colleges found</h3>
            <p className="text-slate-500 text-lg mb-8">
              We couldn&apos;t find any colleges matching your criteria. Try adjusting your search term or exploring other regions.
            </p>
            <Link href="/" className="inline-flex bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-full font-semibold transition-colors active:scale-[0.98]">
              Clear Search
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {colleges.map((college, index) => (
              <CollegeCard 
                key={college.id}
                id={college.id}
                name={college.name}
                location={college.location}
                fees={college.fees}
                rating={college.rating}
                topCourse={college.topCourse}
                image={college.image}
                rank={index + 1}
                placementPercentage={college.placementPercentage}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
