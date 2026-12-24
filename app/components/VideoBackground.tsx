"use client";

import React, { useEffect, useRef } from "react";

// How many screen heights of sliding it takes to play the whole video
const SCREENS_TO_FINISH = 2;

export const VideoBackground = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let progress = 0; // 0 = first frame, 1 = last frame
    let lastX = 0;
    let lastY = 0;
    let unlocked = false;

    const showFrame = () => {
      if (!video.duration || video.seeking) return;
      const time = progress * (video.duration - 0.05);
      if (Math.abs(video.currentTime - time) > 0.02) video.currentTime = time;
    };

    const move = (pixels: number) => {
      const distance = window.innerHeight * SCREENS_TO_FINISH;
      progress = Math.min(1, Math.max(0, progress + pixels / distance));
      showFrame();
    };

    // iPhones only draw video frames after the video has been started once
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      video
        .play()
        .then(() => {
          video.pause();
          showFrame();
        })
        .catch(() => {
          unlocked = false;
        });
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
    window.addEventListener("touchend", unlock);
    window.addEventListener("wheel", onWheel, { passive: true });
    video.addEventListener("seeked", showFrame);

    return () => {
      document.body.style.overscrollBehaviorY = oldOverscroll;
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", unlock);
      window.removeEventListener("wheel", onWheel);
      video.removeEventListener("seeked", showFrame);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <video
        ref={videoRef}
        src="/Vid.MP4"
        poster="/background-poster.jpg"
        muted
        playsInline
        onPlaying={(e) => e.currentTarget.pause()}
        preload="auto"
        className="h-full w-full object-contain scale-150"
      />
      {/* soft cream layer so the text stays readable: raise /60 to fade more */}
      <div className="absolute inset-0 bg-[#F8F0E8]/60" />
    </div>
  );
};
