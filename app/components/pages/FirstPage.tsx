import Image from "next/image";
import React from "react";

export const FirstPage = ({ setPage }: { setPage: (page: number) => void }) => {
  const date = new Date();
  return (
    <div className="w-full shrink-0 flex flex-col items-center justify-center text-center px-6 text-[#873F4D]">
      <p className="tracking-[0.3em] text-xs mb-5">
        {date.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })}
      </p>
      <h1 className="text-4xl md:text-6xl italic mb-3">Sainu Bumdaria ♡</h1>
      <p className="italic text-xl mb-8">Haha long distance bga bolhor iin bileg ugy</p>
      <Image src="/heart.svg" alt="" width={64} height={64} />
      <button
        onClick={() => setPage(1)}
        className="mt-8 cursor-pointer rounded-full bg-[#873F4D] px-6 py-3 italic text-white shadow-lg"
      >
        Bilege ongoloroi inig darad ›
      </button>
    </div>
  );
};
