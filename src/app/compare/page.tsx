import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Check, ArrowLeft, Trophy, Star, Banknote, GraduationCap } from "lucide-react";
import { prisma } from "@/lib/prisma";
import CompareWrapper from "./CompareWrapper";
import RemoveCompareButton from "./RemoveCompareButton";
import SaveComparisonButton from "./SaveComparisonButton";

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams;
  const idsParam = resolvedParams.ids;
  
  let collegeIds: string[] = [];
  if (typeof idsParam === "string") {
    collegeIds = idsParam.split(",");
  } else if (Array.isArray(idsParam)) {
    collegeIds = idsParam;
  }

  const colleges = collegeIds.length > 0 
    ? await prisma.college.findMany({ where: { id: { in: collegeIds } } })
    : [];

  const formatFees = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Winner Calculation Logic
  const maxPlacement = Math.max(...colleges.map(c => c.placementPercentage));
  const minFees = Math.min(...colleges.map(c => c.fees));

  return (
    <div className="min-h-screen bg-slate-50 pb-24 pt-10 transition-colors duration-200">
      <Suspense fallback={null}>
        <CompareWrapper />
      </Suspense>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6">
          <div>
            <Link href="/" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors duration-200 mb-6">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Search Results
            </Link>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Compare Colleges
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              Side-by-side analysis to help you make the smartest choice for your future.
            </p>
          </div>
          <SaveComparisonButton collegeIds={colleges.map(c => c.id)} />
        </div>

        {colleges.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">No colleges selected</h3>
            <p className="text-slate-500 mb-6">Go back and add colleges to compare.</p>
            <Link href="/" className="inline-flex bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200 active:scale-[0.98]">
              Find Colleges
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden relative">
            <div className="overflow-x-auto pb-4">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr>
                    <th className="w-1/4 p-6 bg-slate-50 border-b border-slate-200 text-left align-bottom">
                      <span className="text-slate-500 font-semibold uppercase tracking-wider text-sm">Parameters</span>
                    </th>
                    {colleges.map((college) => (
                      <th key={college.id} className="w-1/4 p-6 bg-white border-b border-slate-200 border-l border-slate-100 relative group">
                        <RemoveCompareButton collegeId={college.id} />
                        <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                          <Image src={college.image} alt={college.name} fill className="object-cover group-hover:scale-[1.02] transition-transform duration-200" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 leading-tight">
                          <Link href={`/college/${college.id}`} className="hover:text-blue-600 transition-colors">
                            {college.name}
                          </Link>
                        </h3>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {/* Rating */}
                  <tr className="hover:bg-slate-50/50 transition-colors duration-200">
                    <td className="p-6 border-b border-slate-100 font-semibold text-slate-700 flex items-center gap-2">
                      <Star className="w-5 h-5 text-yellow-500" /> Rating
                    </td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-b border-slate-100 border-l border-slate-100 text-center">
                        <div className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 font-bold px-3 py-1 rounded-full">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          {college.rating} / 5
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Placement Row */}
                  <tr className="hover:bg-slate-50/50 transition-colors duration-200">
                    <td className="p-6 font-semibold text-slate-700 flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-emerald-500" /> Placement Rate
                    </td>
                    {colleges.map((college) => {
                      const isWinner = college.placementPercentage === maxPlacement;
                      return (
                        <td key={college.id} className={`p-6 border-l border-slate-100 ${isWinner ? 'bg-emerald-50/30' : ''}`}>
                          <div className="flex flex-col items-center gap-2">
                            <span className="font-black text-2xl text-slate-900">{college.placementPercentage}%</span>
                            {isWinner && (
                              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-black text-emerald-700 bg-emerald-100 px-2 py-1 rounded-md">
                                <Check className="w-3 h-3" /> Best
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>

                  {/* Average Package Row */}
                  <tr className="hover:bg-slate-50/50 transition-colors duration-200">
                    <td className="p-6 font-semibold text-slate-700 flex items-center gap-2">
                      <Banknote className="w-5 h-5 text-blue-500" /> Avg Package
                    </td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-l border-slate-100 text-center">
                        <span className="font-bold text-lg text-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg inline-block">
                          {college.avgPackage}
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Fees Row */}
                  <tr className="hover:bg-slate-50/50 transition-colors duration-200">
                    <td className="p-6 font-semibold text-slate-700 flex items-center gap-2">
                      <Banknote className="w-5 h-5 text-indigo-500" /> Yearly Fees
                    </td>
                    {colleges.map((college) => {
                      const isWinner = college.fees === minFees;
                      return (
                        <td key={college.id} className={`p-6 border-l border-slate-100 ${isWinner ? 'bg-indigo-50/30' : ''}`}>
                          <div className="flex flex-col items-center gap-2">
                            <span className="font-black text-xl text-slate-900">{formatFees(college.fees)}</span>
                            {isWinner && (
                              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-black text-indigo-700 bg-indigo-100 px-2 py-1 rounded-md">
                                <Check className="w-3 h-3" /> Best ROI
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>

                  {/* Top Course */}
                  <tr className="hover:bg-slate-50/50 transition-colors duration-200">
                    <td className="p-6 font-semibold text-slate-700 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-purple-500" /> Top Course
                    </td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-l border-slate-100 text-center">
                        <span className="font-semibold text-slate-800">{college.topCourse}</span>
                      </td>
                    ))}
                  </tr>

                  {/* Actions Row */}
                  <tr>
                    <td className="p-6 bg-slate-50/80 rounded-bl-3xl"></td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-l border-slate-100 bg-slate-50/30 text-center">
                        <Link 
                          href={`/college/${college.id}`} 
                          className="inline-block w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-colors duration-200 shadow-sm active:scale-[0.98]"
                        >
                          View Details
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
