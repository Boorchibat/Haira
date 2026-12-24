import React from "react";

type Props = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

export const SixthPage = ({ setPage }: Props) => {
  return (
    <div className="flex w-full flex-col items-center justify-center px-6 text-center text-[#873F4D]">
      <h1 className="text-4xl md:text-6xl italic mb-4">Page six ♡</h1>
      <p className="italic text-xl">Write your message here</p>

      <button onClick={() => setPage(0)} className="mt-8 cursor-pointer underline italic">
        Start again ↻
      </button>
    </div>
  );
};