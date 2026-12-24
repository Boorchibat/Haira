import React from "react";

type Props = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

export const FourthPage = (_: Props) => {
  return (
    <div className="flex w-full flex-col items-center justify-center px-6 text-center text-[#873F4D]">
      <h1 className="text-4xl md:text-6xl italic mb-4">Page four ♡</h1>
      <p className="italic text-xl">Write your message here</p>
    </div>
  );
};