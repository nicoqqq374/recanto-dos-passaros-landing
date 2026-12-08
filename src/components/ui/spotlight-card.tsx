"use client";

import React, { useRef } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({
  children,
  className = "",
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (e.pointerType !== "mouse" || !cardRef.current || !spotRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    spotRef.current.style.opacity = "1";
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    if (spotRef.current) spotRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-36 h-72 w-72 rounded-full opacity-0 transition-opacity duration-200 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(194,157,89,0.13) 0%, rgba(230,201,148,0.04) 44%, transparent 72%)",
        }}
      />
      {children}
    </div>
  );
}
