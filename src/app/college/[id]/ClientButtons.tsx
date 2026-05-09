"use client";

import { BookmarkPlus, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCompareStore } from "@/store/useCompareStore";

export default function ClientButtons({ collegeId, collegeName }: { collegeId: string; collegeName: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [addedToCompare, setAddedToCompare] = useState(false);
  const { addCollege } = useCompareStore();

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "saveCollege", collegeId }),
      });
      if (res.ok) {
        setSaved(true);
        router.refresh();
      } else if (res.status === 401) {
        router.push("/login");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleAddToCompare = () => {
    addCollege({ id: collegeId, name: collegeName });
    setAddedToCompare(true);
  };

  return (
    <>
      <button 
        onClick={handleSave}
        disabled={saving || saved}
        className={`mt-4 w-full border font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm ${
          saved 
            ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
            : "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200 hover:shadow"
        }`}
      >
        {saved ? (
          <><CheckCircle className="w-5 h-5" /> Saved to Dashboard</>
        ) : (
          <><BookmarkPlus className="w-5 h-5" /> {saving ? "Saving..." : "Save to Dashboard"}</>
        )}
      </button>

      {/* Quick Contact / Actions Box */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 shadow-lg text-white mt-6">
        <h3 className="text-xl font-bold mb-2">Compare this college</h3>
        <p className="text-slate-300 text-sm mb-6">See how {collegeName.split('(')[0]} stacks up against others.</p>
        <button 
          onClick={handleAddToCompare}
          disabled={addedToCompare}
          className="block text-center w-full bg-white text-slate-900 font-bold py-3 rounded-xl hover:bg-slate-100 transition-colors shadow-sm disabled:opacity-80"
        >
          {addedToCompare ? "Added! Redirecting..." : "Add to Compare List"}
        </button>
      </div>
    </>
  );
}
