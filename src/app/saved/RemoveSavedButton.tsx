"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RemoveSavedButton({ savedId }: { savedId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRemove = async () => {
    setLoading(true);
    try {
      await fetch("/api/save", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ savedId }),
      });
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={(e) => {
        e.preventDefault();
        handleRemove();
      }}
      disabled={loading}
      className="absolute top-4 left-4 z-30 p-2 bg-red-100/90 hover:bg-red-200 text-red-600 rounded-full shadow-sm backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 disabled:opacity-50"
      title="Remove from Dashboard"
    >
      <Trash2 className="w-5 h-5" />
    </button>
  );
}
