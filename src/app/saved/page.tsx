import Link from "next/link";
import { redirect } from "next/navigation";
import CollegeCard from "@/components/CollegeCard";
import { Bookmark, LayoutDashboard } from "lucide-react";
import { getUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import RemoveSavedButton from "./RemoveSavedButton";

export default async function SavedPage() {
  const user = await getUser();

  // Protect route
  if (!user) {
    redirect("/login");
  }

  // Fetch actual saved colleges
  const savedItems = await prisma.savedCollege.findMany({
    where: { userId: user.id },
    include: { college: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20 pt-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-600/20">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Dashboard</h1>
            <p className="text-slate-500 font-medium">Manage your saved colleges and applications.</p>
          </div>
        </div>

        {/* Saved Colleges Section */}
        <section className="mb-12">
          {savedItems.length > 0 && (
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Bookmark className="w-6 h-6 text-blue-600" />
                Saved Colleges
              </h2>
              <span className="bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full text-sm">
                {savedItems.length} Saved
              </span>
            </div>
          )}

          {savedItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedItems.map((item) => (
                <div key={item.id} className="relative group">
                  <CollegeCard 
                    id={item.college.id}
                    name={item.college.name}
                    location={item.college.location}
                    fees={item.college.fees}
                    rating={item.college.rating}
                    topCourse={item.college.topCourse}
                    image={item.college.image}
                  />
                  {/* Remove Button Overlay */}
                  <RemoveSavedButton savedId={item.id} />
                </div>
              ))}
            </div>
          ) : (
            /* Content */
            <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-sm max-w-2xl mx-auto mt-10">
              <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bookmark className="w-10 h-10 text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">No saved colleges yet</h3>
              <p className="text-slate-500 text-lg mb-8">
                Start exploring colleges and save your favorites to view them later.
              </p>
              <Link href="/" className="inline-flex bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200 active:scale-[0.98]">
                Explore Colleges
              </Link>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
