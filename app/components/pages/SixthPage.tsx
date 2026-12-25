"use client";

import React, { useState } from "react";

type Props = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

export const SixthPage = ({ setPage }: Props) => {
  const [wish, setWish] = useState("");
  const [status, setStatus] = useState("");

  // opens her phone's share menu so she can send it to you
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = `To be a better boyfriend this year: ${wish.trim()}`;

    try {
      if (navigator.share) {
        await navigator.share({ text });
        setStatus("Thank you ♡ I promise to try");
      } else {
        await navigator.clipboard.writeText(text);
        setStatus("Copied ♡ Now paste it in our chat");
      }
    } catch {
      setStatus("It didn't send. Tap the button to try again");
    }
  };

  return (
    <div className="flex w-full flex-col items-center justify-center px-6 mt-[100px] text-center text-white">
      <h1 className="text-3xl md:text-5xl italic mb-6 w-[70%] md:w-[50%]">
        What do you want me to do to be a better boyfriend this year? ♡
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-[#FFFDF7] p-5 shadow-xl"
      >
        <textarea
          value={wish}
          onChange={(e) => {
            setWish(e.target.value);
            setStatus("");
          }}
          required
          rows={5}
          placeholder="Tell me here..."
          className="w-full resize-none rounded-xl border border-[#873F4D] bg-white p-3 text-base text-black"
        />

        <button
          type="submit"
          disabled={!wish.trim()}
          className="mt-3 w-full cursor-pointer rounded-full bg-[#873F4D] py-3 italic text-white disabled:opacity-50"
        >
          Send it to me ♡
        </button>

        {status && <p className="mt-3 italic text-black">{status}</p>}
      </form>

      <button onClick={() => setPage(0)} className="mt-6 cursor-pointer underline italic">
        Start again ↻
      </button>
    </div>
  );
};