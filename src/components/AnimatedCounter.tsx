"use client";

import CountUp from "react-countup";
import { useEffect, useState } from "react";

export default function AnimatedCounter({ end, suffix = "", prefix = "" }: { end: number, suffix?: string, prefix?: string }) {
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  if (!mounted) return <span>{prefix}{end}{suffix}</span>;

  return <CountUp end={end} suffix={suffix} prefix={prefix} duration={2.5} separator="," />;
}
