"use client";

import React, { useState } from "react";

type Props = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

// her meter gets closer and closer to this, but never reaches 100
const HER_LIMIT = 99.9;

// shown as her meter goes up
const teasing = (love: number) => {
  if (love === 0) return "Press the button and try to beat me";
  if (love < 50) return "Zuhn iim johonimu? 😔";
  if (love < 70) return "Damn...☹️";
  if (love < 99) return "Odo ochj bn! 😜";
  return "Nice try ♡ Tghdee bi hamagu ilu haira";
};

const Meter = ({ name, love }: { name: string; love: number }) => (
  <div className="mb-6 w-full">
    <div className="mb-2 flex justify-between text-lg italic text-white">
      <span>{name}</span>
      <span>{Math.floor(love)}%</span>
    </div>
    <div className="h-6 w-full overflow-hidden rounded-full bg-white/80">
      <div
        className="h-full rounded-full bg-pink-500 transition-all duration-300"
        style={{ width: `${love}%` }}
      />
    </div>
  </div>
);

export const FifthPage = (_: Props) => {
  const [herLove, setHerLove] = useState(0);

  // each tap fills part of what is left, so it slows down near the top
  const addLove = () => {
    setHerLove((love) => love + (HER_LIMIT - love) * 0.18);
  };

  return (
    <div className="flex w-full flex-col items-center justify-center px-6 text-center text-white">
      <h1 className="text-4xl md:text-6xl italic mb-8">Love meter ♡</h1>

      <div className="w-full max-w-md">
        <Meter name="Boorchi" love={100} />
        <Meter name="Bumdaria" love={herLove} />
      </div>

      <p className="mb-6 min-h-7 italic text-xl">{teasing(herLove)}</p>

      <button
        onClick={addLove}
        className="cursor-pointer touch-manipulation select-none rounded-full bg-[#873F4D] px-8 py-4 text-xl italic text-white shadow-lg active:scale-95"
      >
        Love him more ♡
      </button>

      <button
        onClick={() => setHerLove(0)}
        className="mt-4 cursor-pointer text-sm italic underline"
      >
        Start again ↻
      </button>
    </div>
  );
};