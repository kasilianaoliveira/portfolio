"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Timeline({ children }: { children: ReactNode }) {
  const timeline = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = timeline.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-visible", isIntersecting);
      }
    });
    root
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={timeline} className="overflow-clip">
      {children}
    </div>
  );
}
