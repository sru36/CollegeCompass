"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function CompareWrapper() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // If no IDs in URL, check localStorage
    if (!searchParams.has("ids")) {
      const stored = localStorage.getItem("compareIds");
      if (stored) {
        const ids = JSON.parse(stored);
        if (Array.isArray(ids) && ids.length > 0) {
          router.replace(`/compare?ids=${ids.join(",")}`);
        }
      }
    }
  }, [router, searchParams]);

  return null;
}
