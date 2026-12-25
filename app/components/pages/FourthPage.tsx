"use client";

import React, { useEffect, useState } from "react";
import {
  getQuestions,
  type Question,
} from "../../lib/Questions/createAndGetQuestions";

type Props = {
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

const colors = ["from-[#A8495C] to-[#6E2F3D]", "from-[#F49AB0] to-[#D9637F]"];

const hearts = ["♥", "❀"];

export const FourthPage = (_: Props) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState<number | "typed" | null>(null);
  const [score, setScore] = useState(0);

  const [text, setText] = useState("");
  const [typed, setTyped] = useState<string[]>([]);
  const [missed, setMissed] = useState(false);

  // Fetch questions from MongoDB
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const data = await getQuestions();

        setQuestions(data);
      } catch (err) {
        console.error("Error fetching questions:", err);
        setError("Couldn't load our questions 💔");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const finished = current >= questions.length;

  const isRight = (questionIndex: number, choice: number) => {
    const question = questions[questionIndex];

    return question.correctAnswers.includes(choice);
  };

  // Handle answer selection
  useEffect(() => {
    if (picked === null) return;

    const right = picked === "typed" || isRight(current, picked);

    const timeout = setTimeout(() => {
      if (right) {
        setCurrent((c) => c + 1);
        setText("");
        setMissed(false);
      }

      setPicked(null);
    }, 1200);

    return () => clearTimeout(timeout);
  }, [picked, current, questions]);

  const choose = (i: number) => {
    if (picked !== null) return;

    setPicked(i);

    if (!isRight(current, i)) {
      setMissed(true);
    } else if (!missed) {
      setScore((s) => s + 1);
    }
  };

  // Allow her to type her own answer
  const sendText = (e: React.FormEvent) => {
    e.preventDefault();

    if (picked !== null || !text.trim()) return;

    setPicked("typed");

    if (!missed) {
      setScore((s) => s + 1);
    }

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

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-center font-serif italic text-[#8A3B4B]">
        <p className="animate-pulse text-2xl">Loading our questions... 💗</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center text-center font-serif italic text-[#8A3B4B]">
        <p className="text-2xl">{error}</p>
      </div>
    );
  }

  // Empty state
  if (questions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center text-center font-serif italic text-[#8A3B4B]">
        <p className="text-2xl">No questions yet! 💗</p>
      </div>
    );
  }

  // Finished screen
  if (finished) {
    return (
      <div className="flex w-full flex-col items-center justify-center px-6 text-center font-serif italic">
        <div className="w-full max-w-md rounded-[2rem] border border-pink-200 bg-[#FFF5F6] p-8 text-[#8A3B4B] shadow-2xl">
          <p className="mb-2 animate-pulse text-6xl">💗</p>

          <h1 className="mb-2 text-4xl">
            {score} / {questions.length}
          </h1>

          <p className="mb-6 text-xl">
            Thank you for playing, Haira Hairtaishv!
          </p>

          {typed.length > 0 && (
            <div className="mb-6 rounded-2xl bg-white p-4 text-left">
              <p className="mb-2 font-bold">Your own words ♡</p>

              {typed.map((answer, i) => (
                <p key={i}>{answer}</p>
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

  const pickedRight =
    picked !== null && (picked === "typed" || isRight(current, picked));

  return (
    <div className="flex w-full flex-col items-center justify-center px-6 text-center font-serif italic">
      <div className="w-full max-w-md rounded-[2rem] border border-pink-200 bg-[#FFF5F6] p-6 shadow-2xl">
        {/* Question progress */}
        <div
          className="mb-4 flex justify-center gap-2 text-xl text-[#D9637F]"
          aria-label={`Question ${current + 1} of ${questions.length}`}
        >
          {questions.map((_, i) => (
            <span key={_._id} className={i === current ? "animate-pulse" : ""}>
              {i <= current ? "♥" : "♡"}
            </span>
          ))}
        </div>

        {/* Question */}
        <h1 className="mb-5 text-2xl leading-snug text-[#8A3B4B]">
          {q.question}
        </h1>

        {/* Answer options */}
        <div className="grid grid-cols-2 gap-3">
          {q.options.map((answer, i) => {
            const faded =
              picked !== null &&
              (picked === "typed" || (pickedRight ? i !== picked : i === picked));

            return (
              <button
                key={`${q._id}-${i}`}
                onClick={() => choose(i)}
                disabled={picked !== null}
                className={`${colors[i % colors.length]} flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl bg-gradient-to-br p-3 text-xl text-white shadow-lg transition-all duration-300 active:scale-95 ${
                  faded ? "opacity-30" : ""
                }`}
              >
                <span className="text-3xl">{hearts[i % hearts.length]}</span>

                {answer}
              </button>
            );
          })}
        </div>

        {/* Custom answer */}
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
            disabled={picked !== null}
            aria-label="Send"
            className="cursor-pointer rounded-full bg-[#8A3B4B] px-5 text-xl text-white"
          >
            ♥
          </button>
        </form>

        {/* Feedback */}
        <p className="mt-4 h-8 text-xl text-[#8A3B4B]">
          {picked !== null &&
            (picked === "typed"
              ? "Love your answer ♡"
              : pickedRight
                ? "ZUV! 💕"
                : "Buru 😜 Try again")}
        </p>
      </div>
    </div>
  );
};