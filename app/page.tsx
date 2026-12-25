"use client";

import React, { useState, useRef, Suspense } from "react";
import { Santa } from "./components/Santa";
import { Snow } from "./components/Snow";
import { VideoBackground } from "./components/VideoBackground";
import Image from "next/image";
import { FirstPage } from "./components/pages/FirstPage";
import { ThirdPage } from "./components/pages/ThirdPage";
import { FourthPage } from "./components/pages/FourthPage";
import { FifthPage } from "./components/pages/FifthPage";
import { SixthPage } from "./components/pages/SixthPage";
import { SeventhPage } from "./components/pages/SeventhPage";
import { EighthPage } from "./components/pages/EighthPage";

const photos = [
  "/image1.png",
  "/image2.jpeg",
  "/image3.png",
  "/image4.png",
  "/image6.png",
  "/image7.jpeg",
  "/image8.jpeg",
  "/image9.jpeg",
  "/image10.jpeg",
  "/image11.png",
  "/image12.png",
];
const message = ["1", "2", "3", "4", "6", "7", "8", "9", "10", "11", "12"];

const leftDecorations = [
  { icon: "🌿", style: "left-2 top-0 text-6xl" },
  { icon: "🌲", style: "left-0 top-32 text-5xl rotate-45" },
  { icon: "🌿", style: "left-3 top-72 text-5xl -rotate-12" },
  { icon: "🌲", style: "left-0 bottom-32 text-6xl rotate-12" },
];

const rightDecorations = [
  { icon: "🌿", style: "right-2 top-0 text-6xl -rotate-45" },
  { icon: "🌲", style: "right-0 top-40 text-5xl" },
  { icon: "🌿", style: "right-3 top-80 text-6xl rotate-12" },
  { icon: "🌲", style: "right-0 bottom-32 text-5xl -rotate-12" },
];

const totalPages = 8;

const Page = () => {
  const [page, setPage] = useState(0);
  const [opened, setOpened] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const touchStart = useRef<number | null>(null);

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % photos.length);
  };

  const previousPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    touchStart.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;

    const difference = e.clientX - touchStart.current;
    touchStart.current = null;

    if (difference < -50) {
      nextPhoto();
    } else if (difference > 50) {
      previousPhoto();
    }
  };

  const closeLetter = () => {
    setOpened(false);
    setCurrentPhoto(0);
  };
  const date = new Date();

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-black flex items-center justify-center pt-10 pb-24">
      {/* VIDEO BACKGROUND */}
      <VideoBackground />

      {/* DECORATIONS */}
      <div className="absolute left-0 top-0 h-full w-24 pointer-events-none">
        {leftDecorations.map((d) => (
          <div key={d.style} className={`absolute ${d.style}`}>
            {d.icon}
          </div>
        ))}
      </div>

      <div className="absolute right-0 top-0 h-full w-24 pointer-events-none">
        {rightDecorations.map((d) => (
          <div key={d.style} className={`absolute ${d.style}`}>
            {d.icon}
          </div>
        ))}
      </div>

      {/* SLIDING PAGES */}
      <div className="relative z-10 w-full overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {/* PAGE 1 */}
          <div className="w-full shrink-0">
            <Suspense fallback={null}>
              <FirstPage setPage={setPage} />
            </Suspense>
          </div>

          {/* PAGE 2: LETTER */}
          <div className="w-full shrink-0 flex justify-center">
            <div className="flex flex-col items-center text-center px-6">
              <p className="text-white tracking-[0.3em] text-xs mb-5">
                {date.toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>

              <h1 className="text-4xl md:text-6xl italic text-white mb-3">
                Merry Christmas,
              </h1>

              <h2 className="text-5xl md:text-7xl italic text-white mb-8">
                Bumdaria ♡
              </h2>

              <p className="text-white italic text-xl">
                Hairn Chamd mini hamgi turtai zuragnud haruli
              </p>

              {/* ENVELOPE */}
              <div
                className={`relative w-72 h-48 md:w-96 md:h-64 transition-all duration-1000 ${
                  opened ? "mt-52 md:mt-72" : "mt-8"
                }`}
              >
                {/* LETTER */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 w-[88%] bg-[#FFFDF7] rounded-sm shadow-xl transition-all duration-1000 ease-in-out ${
                    opened
                      ? "h-[180%] -translate-y-48 md:-translate-y-64 z-20"
                      : "h-[90%] translate-y-2 z-0"
                  }`}
                >
                  <div className="h-full flex flex-col items-center p-4">
                    <p className="text-[#8A3B4B] italic text-lg mb-3">
                      For you, my love ♡
                    </p>

                    {/* PHOTO SLIDESHOW */}
                    {opened && (
                      <div
                        className="w-full h-70 shrink-0 relative bg-[#FFFDF7] rounded-sm overflow-hidden select-none cursor-grab"
                        onPointerDown={handlePointerDown}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={() => (touchStart.current = null)}
                        style={{ touchAction: "pan-y" }}
                      >
                        <Image
                          key={currentPhoto}
                          src={photos[currentPhoto]}
                          alt="Our memories"
                          className="w-full h-full object-cover rounded-sm pointer-events-none"
                          draggable={false}
                          width={400}
                          height={400}
                        />

                        {/* FULL SCREEN BUTTON */}
                        <button
                          onClick={() => setFullScreen(true)}
                          className="absolute right-2 top-2 z-10 cursor-pointer rounded bg-black/40 px-2 py-1 text-white text-lg"
                          aria-label="View full screen"
                        >
                          ⛶
                        </button>

                        {/* PHOTO COUNTER */}
                        <p className="absolute bottom-2 left-0 w-full text-center text-white text-xs drop-shadow-lg pointer-events-none">
                          {currentPhoto + 1} / {photos.length} ♡
                        </p>

                        {/* PREVIOUS PHOTO */}
                        <button
                          onClick={previousPhoto}
                          className="absolute left-2 top-1/2 -translate-y-1/2 text-white text-4xl drop-shadow-lg z-10"
                          aria-label="Previous photo"
                        >
                          ‹
                        </button>

                        {/* NEXT PHOTO */}
                        <button
                          onClick={nextPhoto}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-4xl drop-shadow-lg z-10"
                          aria-label="Next photo"
                        >
                          ›
                        </button>
                        <p className="absolute bottom-8 left-0 w-full text-center text-[#873F4D] italic text-sm pointer-events-none">
                          {message[currentPhoto]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* ENVELOPE BASE */}
                <div className="absolute inset-0 rounded-lg shadow-2xl z-10 overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath:
                        "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)",
                      background: "#C8AE90",
                    }}
                  />
                </div>

                {/* ENVELOPE FLAP */}
                <div
                  className={`absolute inset-x-0 top-0 h-1/2 pointer-events-none transition-transform duration-1000 ease-in-out ${
                    opened ? "z-0" : "z-30"
                  }`}
                  style={{
                    transformOrigin: "top center",
                    transform: opened ? "rotateX(180deg)" : "rotateX(0deg)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background: "#D5BFA3",
                  }}
                />

                {/* HEARTS + CLICK PROMPT */}
                {!opened && (
                  <button
                    onClick={() => setOpened(true)}
                    className="absolute inset-0 z-40 cursor-pointer text-[#873F4D] font-serif italic text-sm"
                  >
                    <span className="absolute top-[52%] left-0 w-full flex justify-center gap-2">
                      <Image src="/heart.svg" alt="" width={32} height={32} />
                      <Image src="/heart.svg" alt="" width={32} height={32} />
                    </span>

                    <span className="absolute bottom-3 left-0 w-full">
                      Ongoloroi, Mini Horhon Haira! ♡♡♡♡♡
                    </span>
                  </button>
                )}
              </div>

              {/* CLOSE LETTER */}
              {opened && (
                <div className="mt-4 flex flex-col items-center gap-2 text-[#873F4D] text-xs italic">
                  <p>Swipe left for the next memory ♡</p>

                  <button
                    onClick={closeLetter}
                    className="cursor-pointer underline"
                  >
                    Close letter ↻
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* PAGE 3 */}
          <div className="w-full shrink-0">
            <ThirdPage setPage={setPage} />
          </div>

          {/* PAGE 4 */}
          <div className="w-full shrink-0">
            <FourthPage setPage={setPage} />
          </div>

          {/* PAGE 5 */}
          <div className="w-full shrink-0">
            <FifthPage setPage={setPage} />
          </div>

          {/* PAGE 6 */}
          <div className="w-full shrink-0">
            <SixthPage setPage={setPage} />
          </div>
          <div className="w-full shrink-0">
            <SeventhPage setPage={setPage} />
          </div>
          <div className="w-full shrink-0">
            <EighthPage setPage={setPage} />
          </div>
        </div>
      </div>

      {/* BACK / NEXT BUTTONS */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex gap-4 text-[#873F4D] italic">
        {page > 0 && (
          <button
            onClick={() => setPage(page - 1)}
            className="cursor-pointer rounded-full bg-white/80 px-4 py-2 shadow"
          >
            ‹ Back
          </button>
        )}
        {page < totalPages - 1 && (
          <button
            onClick={() => setPage(page + 1)}
            className="cursor-pointer rounded-full bg-white/80 px-4 py-2 shadow"
          >
            Next ›
          </button>
        )}
      </div>

      {/* SNOW */}
      <Snow />

      {/* SANTA */}
      <div className="fixed bottom-0 right-4 w-36 h-44 z-50 pointer-events-none">
        <Santa />
      </div>

      {/* FULL SCREEN VIEW (outside the letter so it can cover everything) */}
      {fullScreen && (
        <div
          className="fixed inset-0 z-[100] bg-black select-none"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => (touchStart.current = null)}
          style={{ touchAction: "none" }}
        >
          <Image
            key={currentPhoto}
            src={photos[currentPhoto]}
            alt="Our memories"
            fill
            sizes="100vw"
            className="object-contain pointer-events-none"
          />

          <button
            onClick={() => setFullScreen(false)}
            className="absolute right-4 top-4 z-10 cursor-pointer text-white text-3xl"
            aria-label="Exit full screen"
          >
            ✕
          </button>

          <button
            onClick={previousPhoto}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-white text-5xl drop-shadow-lg"
            aria-label="Previous photo"
          >
            ‹
          </button>

          <button
            onClick={nextPhoto}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 text-white text-5xl drop-shadow-lg"
            aria-label="Next photo"
          >
            ›
          </button>

          <div className="absolute bottom-6 left-0 w-full text-center text-white pointer-events-none drop-shadow-lg">
            <p className="italic text-lg">{message[currentPhoto]}</p>
            <p className="text-xs">
              {currentPhoto + 1} / {photos.length} ♡
            </p>
          </div>
        </div>
      )}
    </main>
  );
};

export default Page;
