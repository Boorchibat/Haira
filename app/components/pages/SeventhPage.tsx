"use client";

import Image from "next/image";
import React, { useState } from "react";

// Put your pictures in the public folder and change these names.
// Keep capital letters exactly the same as the file names.
const questions = [
  { question: "Bi Ymr Necklace Avhu Hoyuland?", images: ["/Initial.jpg", "/Ring.jpg"] },
  { question: "Ymr matching Hoodie avhu?", images: ["/Hoodie1.jpg", "/Hoodie2.jpg"] },
];

export const SeventhPage = ({ setPage }: { setPage: (page: number) => void }) => {
  const [picks, setPicks] = useState<string[]>([]); // the pictures she chose

  const current = picks.length;
  const finished = current >= questions.length;

  return (
    <div className="flex w-full flex-col items-center justify-center px-6 mt-10 text-center text-white">
      {finished ? (
        <>
          <h1 className="text-3xl md:text-5xl italic mb-6">You picked ♡</h1>

          <div className="grid w-full max-w-2xl grid-cols-2 gap-3">
            {picks.map((src, i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-white">
                <Image src={src} alt={`Choice ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 330px" className="object-contain" />
              </div>
            ))}
          </div>

          <button onClick={() => setPicks([])} className="mt-6 cursor-pointer underline italic">
            Choose again ↻
          </button>
        </>
      ) : (
        <>
          <p className="text-sm mb-3">
            {current + 1} / {questions.length}
          </p>

          <h1 className="text-3xl md:text-5xl italic mb-6">
            {questions[current].question}
          </h1>

          <div className="grid w-full max-w-sm grid-cols-1 gap-4 md:max-w-3xl md:grid-cols-2">
            {questions[current].images.map((src, i) => (
              <button
                key={`${current}-${i}`}
                onClick={() => setPicks([...picks, src])}
                aria-label={`Choice ${i + 1}`}
                className="relative aspect-square cursor-pointer overflow-hidden rounded-xl border-4 border-white bg-white shadow-lg transition-transform active:scale-95"
              >
                <Image src={src} alt="" fill sizes="(max-width: 768px) 100vw, 380px" className="object-contain" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};