"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** up (default), fade, zoom, left, right */
  variant?: "up" | "fade" | "zoom" | "left" | "right";
  /** ms */
  delay?: number;
  as?: ElementType;
  className?: string;
}

/** Fades/slides its children in when scrolled into view. Respects reduced-motion (CSS). */
export default function Reveal({ children, variant = "up", delay = 0, as: Tag = "div", className = "" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { el.dataset.visible = "true"; io.disconnect(); } }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-reveal={variant === "up" ? "" : variant} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties} className={className}>
      {children}
    </Tag>
  );
}
