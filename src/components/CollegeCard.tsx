"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, GraduationCap, Banknote, Trophy, Layers } from "lucide-react";
import { useCompareStore } from "@/store/useCompareStore";

interface CollegeCardProps {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  topCourse: string;
  image: string;
  rank?: number;
  placementPercentage?: number;
}

export default function CollegeCard({
  id,
  name,
  location,
  fees,
  rating,
  topCourse,
  image,
  rank,
  placementPercentage = 90, // fallback
}: CollegeCardProps) {
  const { addCollege, colleges } = useCompareStore();
  
  const formatFees = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const isCompared = colleges.some(c => c.id === id);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col group relative">
      {/* Ranking Badge */}
      {rank && rank <= 3 && (
        <div className="absolute top-0 left-6 z-20">
          <div className="bg-gradient-to-b from-yellow-400 to-amber-600 text-white font-black text-lg px-3 py-1.5 rounded-b-xl shadow-lg flex flex-col items-center">
            <span className="text-[10px] leading-none uppercase tracking-wider mb-0.5 opacity-90">Rank</span>
            <span>#{rank}</span>
          </div>
        </div>
      )}

      {/* Image with Gradient Overlay */}
      <Link href={`/college/${id}`} className="relative h-56 w-full overflow-hidden bg-slate-100 block cursor-pointer z-10">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-[1.02] transition-transform duration-200 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-200" />
        
        {/* Badges */}
        <div className="absolute top-4 right-4 flex flex-col items-end gap-2 z-10">
          <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-bold text-slate-900">{rating}</span>
          </div>
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-grow bg-white relative z-20">
        <h3 className="font-bold text-xl text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
          <Link href={`/college/${id}`} className="focus:outline-none">
            {name}
          </Link>
        </h3>
        
        <div className="flex items-center text-slate-500 text-sm mb-5 font-medium">
          <MapPin className="w-4 h-4 mr-1.5 text-slate-400" />
          <span className="truncate">{location}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 flex-grow">
          <div className="flex flex-col p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Banknote className="w-3.5 h-3.5" /> Fees/Year
            </span>
            <span className="font-bold text-slate-900">{formatFees(fees)}</span>
          </div>
          <div className="flex flex-col p-3 rounded-xl bg-blue-50/50 border border-blue-100/50">
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5" /> Placement
            </span>
            <span className="font-bold text-blue-700">{placementPercentage}%</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden">
            <GraduationCap className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <span className="text-sm font-semibold text-slate-700 truncate" title={topCourse}>
              {topCourse}
            </span>
          </div>
          <button 
            onClick={(e) => {
              e.preventDefault();
              addCollege({ id, name });
            }}
            disabled={isCompared}
            className={`flex-shrink-0 p-2 rounded-lg transition-all duration-200 active:scale-[0.98] ${
              isCompared 
                ? "bg-slate-100 text-slate-400 cursor-default" 
                : "bg-blue-50 hover:bg-blue-100 text-blue-600 cursor-pointer"
            }`}
            title="Add to Compare"
          >
            <Layers className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
