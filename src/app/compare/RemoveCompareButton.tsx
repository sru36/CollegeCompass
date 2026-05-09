"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RemoveCompareButton({ collegeId }: { collegeId: string }) {
  const router = useRouter();

  const handleRemove = () => {
    // 1. Remove from localStorage
    const stored = localStorage.getItem("compareIds");
    if (stored) {
      let ids: string[] = JSON.parse(stored);
      ids = ids.filter((id) => id !== collegeId);
      localStorage.setItem("compareIds", JSON.stringify(ids));
      
      // 2. Redirect to new URL
      router.push(`/compare?ids=${ids.join(",")}`);
    }
  };

  return (
    <button 
      onClick={handleRemove}
      className="absolute top-4 right-4 p-1.5 bg-slate-100 hover:bg-red-100 hover:text-red-600 text-slate-400 rounded-full transition-colors opacity-0 group-hover:opacity-100 z-10"
      title="Remove from comparison"
    >
      <X className="w-4 h-4" />
    </button>
  );
}
