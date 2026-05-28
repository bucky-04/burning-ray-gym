"use client";

import { useEffect, useMemo, useState } from "react";

export function useCountUp(value: string, duration = 1200) {
  const numeric = useMemo(() => Number.parseFloat(value.replace(/[^\d.]/g, "")), [value]);
  const suffix = value.replace(/[\d.]/g, "");
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(numeric)) return;
    let frame = 0;
    const frames = Math.max(1, Math.round(duration / 16));
    const id = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / frames, 1);
      setDisplay(Math.round(numeric * (1 - Math.pow(1 - progress, 3))));
      if (progress >= 1) window.clearInterval(id);
    }, 16);
    return () => window.clearInterval(id);
  }, [duration, numeric]);

  return `${display}${suffix}`;
}
