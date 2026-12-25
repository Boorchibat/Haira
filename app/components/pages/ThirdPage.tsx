"use client";

import Image from "next/image";
import React, { useState } from "react";

// Write your letter here. Each line in quotes is one paragraph.
const letter = [
  "Dear Bumdaria,",
  "Write your first paragraph here.",
  "Write your second paragraph here.",
  "Merry Christmas. I love you ♡",
];

export const ThirdPage = ({ setPage }: { setPage: (page: number) => void }) => {
  const [opened, setOpened] = useState(false);

  return (
    <div className="w-full shrink-0 flex justify-center">
      <div className="flex flex-col items-center text-center px-6">
        <p className="text-white tracking-[0.3em] text-xs mb-5">
          DECEMBER 25, 2026
        </p>

        <h1 className="text-4xl md:text-6xl italic text-white mb-3">
          A letter for you ♡
        </h1>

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
            {opened && (
              // scrolling inside the letter doesn't move the background
              <div
                className="h-full overflow-y-auto overscroll-contain p-5 text-left font-serif italic"
                onWheel={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
              >
                {letter.map((paragraph, i) => (
                  <p key={i} className="text-[#873F4D] text-base mb-3">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* ENVELOPE BASE */}
          <div className="absolute inset-0 rounded-lg shadow-2xl z-10 overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)",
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
                Tap to open ♡
              </span>
            </button>
          )}
        </div>

        {/* CLOSE LETTER */}
        {opened && (
          <div className="mt-4 flex flex-col items-center gap-2 text-white text-xs italic">
            <button onClick={() => setOpened(false)} className="cursor-pointer underline">
              Close letter ↻
            </button>
          </div>
        )}
      </div>
    </div>
  );
};