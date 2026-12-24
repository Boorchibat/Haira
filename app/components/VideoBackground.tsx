"use client";

import React, { useEffect, useRef } from "react";

// How many screen heights of sliding it takes to play every frame
const SCREENS_TO_FINISH = 2;

// public/frames.jpg holds 40 frames in a grid: 8 across, 5 down
const COLUMNS = 8;
const ROWS = 5;
const TOTAL_FRAMES = COLUMNS * ROWS;

// which part of the big image shows frame number i
const framePosition = (i: number) => {
  const column = i % COLUMNS;
  const row = Math.floor(i / COLUMNS);
  return `${(column / (COLUMNS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`;
};

export const VideoBackground = () => {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let progress = 0; // 0 = first frame, 1 = last frame
    let lastX = 0;
    let lastY = 0;

    const move = (pixels: number) => {
      const distance = window.innerHeight * SCREENS_TO_FINISH;
      progress = Math.min(1, Math.max(0, progress + pixels / distance));
      const i = Math.round(progress * (TOTAL_FRAMES - 1));
      if (frameRef.current) {
        frameRef.current.style.backgroundPosition = framePosition(i);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      const dx = lastX - e.touches[0].clientX;
      const dy = lastY - e.touches[0].clientY; // positive when sliding up
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
      // ignore sideways swipes, those are for the photo slideshow
      if (Math.abs(dy) > Math.abs(dx)) move(dy);
    };

    const onWheel = (e: WheelEvent) => move(e.deltaY);

    // stops "pull to refresh" when sliding back down
    const oldOverscroll = document.body.style.overscrollBehaviorY;
    document.body.style.overscrollBehaviorY = "none";

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      document.body.style.overscrollBehaviorY = oldOverscroll;
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 flex justify-center pointer-events-none"
      aria-hidden="true"
    >
      <div
        ref={frameRef}
        className="h-full shrink-0 aspect-[364/1080] scale-125"
        style={{
          backgroundImage: "url(/FramesNew.jpg)",
          backgroundSize: `${COLUMNS * 100}% ${ROWS * 100}%`,
          backgroundPosition: framePosition(0),
        }}
      />
      {/* soft cream layer so the text stays readable: raise /60 to fade more */}
      <div className="absolute inset-0 bg-[#F8F0E8]/60" />
    </div>
  );
};