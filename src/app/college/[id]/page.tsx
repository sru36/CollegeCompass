import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  MapPin, Star,
  Banknote, GraduationCap, Users, Trophy, ChevronLeft, Building2, CheckCircle2
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import ClientButtons from "./ClientButtons";

export default async function CollegeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const { id } = resolvedParams;
  
  const college = await prisma.college.findUnique({
    where: { id }
  });

  if (!college) {
    notFound();
  }

  const formatFees = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const courses = Array.isArray(college.courses) ? college.courses as any[] : [];
  const recruiters = Array.isArray(college.recruiters) ? college.recruiters as string[] : [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const reviews = Array.isArray(college.reviews) ? college.reviews as any[] : [];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 transition-colors duration-200">
      {/* Header Navigation */}
      <div className="bg-white border-b border-slate-200 sticky top-16 sm:top-20 z-40 shadow-sm transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Search Results
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT SECTION (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 border border-slate-200">
              <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden shadow-inner bg-slate-100 group">
                <Image 
                  src={college.image} 
                  alt={college.name} 
                  fill 
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  priority
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-bold text-slate-900">{college.rating} Rating</span>
                </div>
              </div>
              
              <div className="mt-6 text-center">
                <div className="flex items-center justify-center text-slate-500 mb-2 font-medium">
                  <MapPin className="w-5 h-5 mr-1" />
                  <span>{college.location}</span>
                </div>
                
                <ClientButtons collegeId={college.id} collegeName={college.name} />
              </div>
            </div>
          </div>
          
          {/* RIGHT SECTION (8 cols) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
                <CheckCircle2 className="w-4 h-4" /> UGC Approved
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">
                {college.name}
              </h1>
            </div>
            
            {/* Premium Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-50 rounded-full group-hover:scale-[1.2] transition-transform duration-200" />
                <Trophy className="w-8 h-8 text-blue-600 mb-3 relative z-10" />
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 relative z-10">Placement Rate</span>
                <span className="text-3xl font-black text-slate-900 relative z-10">{college.placementPercentage}%</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-50 rounded-full group-hover:scale-[1.2] transition-transform duration-200" />
                <Banknote className="w-8 h-8 text-emerald-600 mb-3 relative z-10" />
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 relative z-10">Average Package</span>
                <span className="text-3xl font-black text-slate-900 relative z-10">{college.avgPackage}</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-purple-50 rounded-full group-hover:scale-[1.2] transition-transform duration-200" />
                <GraduationCap className="w-8 h-8 text-purple-600 mb-3 relative z-10" />
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 relative z-10">Yearly Fees</span>
                <span className="text-2xl font-black text-slate-900 relative z-10">{formatFees(college.fees)}</span>
              </div>
            </div>

            <div className="space-y-8">
              {/* About */}
              <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-blue-600" />
                  About the Institute
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {college.description}
                </p>
              </section>

              {/* Courses */}
              <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-blue-600" />
                  Programs & Fees
                </h2>
                <div className="space-y-4">
                  {courses.map((course, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border border-slate-100 hover:border-blue-300 hover:shadow-sm transition-all bg-slate-50/50 group cursor-default">
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors duration-200">{course.name}</h3>
                        <span className="text-sm font-medium text-slate-500">{course.duration}</span>
                      </div>
                      <div className="mt-3 sm:mt-0 text-left sm:text-right bg-white px-4 py-2 rounded-xl border border-slate-100">
                        <span className="block font-black text-xl text-slate-900">{formatFees(course.fees)}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Per Year</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Recruiters Grid */}
              <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6 text-blue-600" />
                  Top Recruiters
                </h2>
                <div className="flex flex-wrap gap-3">
                  {recruiters.map((recruiter, idx) => (
                    <span key={idx} className="px-4 py-2 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-semibold shadow-sm hover:border-blue-300 hover:bg-blue-50 transition-colors duration-200">
                      {recruiter}
                    </span>
                  ))}
                </div>
              </section>

              {/* Reviews */}
              {reviews.length > 0 && (
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                    <Star className="w-6 h-6 text-blue-600" />
                    Student Reviews
                  </h2>
                  <div className="grid gap-6 md:grid-cols-2">
                    {reviews.map((review, idx) => (
                      <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:-translate-y-0.5 transition-transform duration-200">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex text-yellow-500">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < Math.floor(review.rating) ? 'fill-yellow-500' : 'fill-slate-200 text-slate-200'}`} />
                            ))}
                          </div>
                          <span className="font-bold text-slate-700">{review.rating}/5</span>
                        </div>
                        <p className="text-slate-600 italic mb-4 leading-relaxed">&quot;{review.text}&quot;</p>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700 text-xs">
                            {review.author.charAt(0)}
                          </div>
                          <span className="text-sm font-bold text-slate-900">{review.author}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
