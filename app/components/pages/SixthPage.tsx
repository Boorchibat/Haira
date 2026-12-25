"use client";

import React, { useState } from "react";
// change this path if your forms file has a different name
import { createForm } from "../../lib/Form/createAndGetFrom";

type Props = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

export const SixthPage = ({ setPage }: Props) => {
  const [wish, setWish] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false); // stops double sends

  // saves her answer to the database
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wish.trim() || sending || sent) return;

    setSending(true);
    setStatus("");

    try {
      await createForm({ answer: wish.trim() });
      setSent(true);
      setStatus("Thank you ♡ I promise to try");
    } catch (error) {
      console.error("CREATE FORM ERROR:", error);
      setStatus("It didn't send. Tap the button to try again");
    } finally {
      setSending(false);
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
            setSent(false);
          }}
          disabled={sending}
          required
          rows={5}
          placeholder="Tell me here..."
          className="w-full resize-none rounded-xl border border-[#873F4D] bg-white p-3 text-base text-black"
        />

        <button
          type="submit"
          disabled={!wish.trim() || sending || sent}
          className="mt-3 w-full cursor-pointer rounded-full bg-[#873F4D] py-3 italic text-white disabled:opacity-50"
        >
          {sending ? "Sending..." : sent ? "Sent ♡" : "Send it to me ♡"}
        </button>

        {status && <p className="mt-3 italic text-black">{status}</p>}
      </form>

      <button onClick={() => setPage(0)} className="mt-6 cursor-pointer underline italic">
        Start again ↻
      </button>
    </div>
  );
};