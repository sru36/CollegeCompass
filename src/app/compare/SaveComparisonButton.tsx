"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SaveComparisonButton({ collegeIds }: { collegeIds: string[] }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    if (collegeIds.length === 0) return;
    setSaving(true);
    try {
      const res = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "saveComparison", collegeIds }),
      });
      if (res.ok) {
        setSaved(true);
      } else if (res.status === 401) {
        router.push("/login");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <button 
      onClick={handleSave}
      disabled={saving || saved || collegeIds.length === 0}
      className={`px-6 py-3 rounded-xl font-bold transition-all shadow-sm self-center sm:self-end ${
        saved ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-50"
      }`}
    >
      {saved ? "Comparison Saved!" : saving ? "Saving..." : "Save Comparison"}
    </button>
  );
}
