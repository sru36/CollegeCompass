"use client";

import { useCompareStore } from "@/store/useCompareStore";
import { X, ArrowRight, Layers } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function FloatingCompareBar() {
  const { colleges, removeCollege } = useCompareStore();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  if (!mounted || colleges.length === 0) return null;

  const compareUrl = `/compare?ids=${colleges.map((c) => c.id).join(",")}`;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 p-4 pointer-events-none flex justify-center animate-in slide-in-from-bottom-10 fade-in duration-200">
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700 shadow-2xl rounded-2xl p-4 w-full max-w-4xl pointer-events-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="hidden sm:flex bg-blue-500/20 p-2.5 rounded-xl">
            <Layers className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h4 className="text-white font-bold text-sm sm:text-base">Comparing {colleges.length} {colleges.length === 1 ? 'College' : 'Colleges'}</h4>
            <div className="flex gap-2 mt-1.5 flex-wrap">
              {colleges.map((c) => (
                <div key={c.id} className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300">
                  <span className="truncate max-w-[100px] sm:max-w-[150px]">{c.name.split("(")[0]}</span>
                  <button 
                    onClick={() => removeCollege(c.id)}
                    className="hover:text-red-400 hover:bg-slate-700 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {colleges.length < 4 && (
                <div className="flex items-center justify-center border border-dashed border-slate-700 px-3 py-1 rounded-lg text-xs font-medium text-slate-500">
                  + Add up to {4 - colleges.length} more
                </div>
              )}
            </div>
          </div>
        </div>

        <Link 
          href={compareUrl}
          className={`flex-shrink-0 w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all duration-200 active:scale-[0.98] ${
            colleges.length > 1 
              ? "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]" 
              : "bg-slate-700 text-slate-400 cursor-not-allowed"
          }`}
          onClick={(e) => {
            if (colleges.length < 2) e.preventDefault();
          }}
        >
          Compare Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
