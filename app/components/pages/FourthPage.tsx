"use client";

import React, { useEffect, useState } from "react";

type Props = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

// correct: 0 = first answer, 1 = second answer, "both" = either one
const questions = [
  { question: "Bi chamd ilu hairtaiyu isvel chi nadas ilu hairtaiyu?", answers: ["Boorchi", "Bumdaria"], correct: 0 },
  { question: "Babuk or Boorchi?", answers: ["Babuk", "Boorchi"], correct: 1 },
  { question: "Chi nadtai Han Travel Hiimr bn?", answers: ["Paris, France", "Dosho Hairul"], correct: 0 },
  { question: "Who is the sexyist?", answers: ["Bumdaria", "Bumdaria"], correct: "both" },
  { question: "Bi chamd anh ymr bileg ugsi?", answers: ["Tsetseg", "Pink Squishy bao"], correct: 1 },
  { question: "Chi nadas Yu husj bn?", answers: ["Dosho Harul", "Dosho Harul"], correct: "both" },
  { question: "Iin Jil nadtai yu himr bn?", answers: ["Dosho Hairul", "Dosho Hairul"], correct: "both" },
];

const colors = ["from-[#A8495C] to-[#6E2F3D]", "from-[#F49AB0] to-[#D9637F]"];
const hearts = ["♥", "❀"];

const isRight = (question: number, choice: number) => {
  const { correct } = questions[question];
  return correct === "both" || correct === choice;
};

export const FourthPage = (_: Props) => {
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const [text, setText] = useState("");
  const [typed, setTyped] = useState<string[]>([]); // her own answers

  const [missed, setMissed] = useState(false); // wrong tap on this question

  const finished = current >= questions.length;

  // after an answer is picked, wait a moment.
  // Right answer: next question. Wrong answer: try the same one again.
  useEffect(() => {
    if (picked === null) return;
    const right = picked === 2 || isRight(current, picked);
    const timeout = setTimeout(() => {
      if (right) {
        setCurrent((c) => c + 1);
        setText("");
        setMissed(false);
      }
      setPicked(null);
    }, 1200);
    return () => clearTimeout(timeout);
  }, [picked, current]);

  const choose = (i: number) => {
    if (picked !== null) return; // only one tap at a time
    setPicked(i);
    if (!isRight(current, i)) setMissed(true);
    else if (!missed) setScore((s) => s + 1); // point only on the first try
  };

  // 2 means she typed her own answer, which always counts
  const sendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (picked !== null || !text.trim()) return;
    setPicked(2);
    if (!missed) setScore((s) => s + 1);
    setTyped((list) => [...list, `${current + 1}. ${text.trim()}`]);
  };

  const restart = () => {
    setText("");
    setTyped([]);
    setMissed(false);
    setCurrent(0);
    setPicked(null);
    setScore(0);
  };

  if (finished) {
    return (
      <div className="flex w-full flex-col items-center justify-center px-6 text-center font-serif italic">
        <div className="w-full max-w-md rounded-[2rem] border border-pink-200 bg-[#FFF5F6] p-8 text-[#8A3B4B] shadow-2xl">
          <p className="mb-2 animate-pulse text-6xl">💗</p>
          <h1 className="mb-2 text-4xl">
            {score} / {questions.length}
          </h1>
          <p className="mb-6 text-xl">Thank you for playing, Haira Hairtaishv!</p>

          {typed.length > 0 && (
            <div className="mb-6 rounded-2xl bg-white p-4 text-left">
              <p className="mb-2 font-bold">Your own words ♡</p>
              {typed.map((answer) => (
                <p key={answer}>{answer}</p>
              ))}
            </div>
          )}

          <button onClick={restart} className="cursor-pointer underline">
            Play again ↻
          </button>
        </div>
      </div>
    );
  }

  const q = questions[current];
  const pickedRight = picked !== null && (picked === 2 || isRight(current, picked));

  return (
    <div className="flex w-full flex-col items-center justify-center px-6 text-center font-serif italic">
      <div className="w-full max-w-md rounded-[2rem] border border-pink-200 bg-[#FFF5F6] p-6 shadow-2xl">
        {/* one heart per question, filled as she goes */}
        <div
          className="mb-4 flex justify-center gap-2 text-xl text-[#D9637F]"
          aria-label={`Question ${current + 1} of ${questions.length}`}
        >
          {questions.map((_, i) => (
            <span key={i} className={i === current ? "animate-pulse" : ""}>
              {i <= current ? "♥" : "♡"}
            </span>
          ))}
        </div>

        <h1 className="mb-5 text-2xl leading-snug text-[#8A3B4B]">
          {q.question}
        </h1>

        <div className="grid grid-cols-2 gap-3">
          {q.answers.map((answer, i) => {
            const faded =
              picked !== null &&
              (picked === 2 || (pickedRight ? i !== picked : i === picked));

            return (
              <button
                key={`${current}-${i}`}
                onClick={() => choose(i)}
                className={`${colors[i]} flex h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl bg-gradient-to-br p-3 text-xl text-white shadow-lg transition-all duration-300 active:scale-95 ${
                  faded ? "opacity-30" : ""
                }`}
              >
                <span className="text-3xl">{hearts[i]}</span>
                {answer}
              </button>
            );
          })}
        </div>

        {/* THIRD OPTION: type your own */}
        <form onSubmit={sendText} className="mt-4 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={picked !== null}
            placeholder="Or tell me in your words..."
            className="min-w-0 flex-1 rounded-full border border-pink-300 bg-white px-4 py-3 text-base text-[#8A3B4B] placeholder:text-pink-300"
          />
          <button
            type="submit"
            aria-label="Send"
            className="cursor-pointer rounded-full bg-[#8A3B4B] px-5 text-xl text-white"
          >
            ♥
          </button>
        </form>

        <p className="mt-4 h-8 text-xl text-[#8A3B4B]">
          {picked !== null &&
            (picked === 2
              ? "Love your answer ♡"
              : pickedRight
                ? "ZUV! 💕"
                : "Buru 😜 Try again")}
        </p>
      </div>
    </div>
  );
};