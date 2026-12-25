"use client";

import { useEffect, useState } from "react";

const messages = [
  "Hi Haira! 🎅♡",
  "Chi bol aimir sexyshv haira 😘",
  "Merry Christmas! 🎄",
  "I love you! ❤️",
  "Sanjishv! 😘",
  "Aimir Horhonshv Bumdaria 🥰",
  "Mini Hair is so hot 😍",
];

export function Santa() {
  const [waving, setWaving] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      // pick a random message that isn't the same as the last one
      setMessageIndex((prev) => {
        const skip = 1 + Math.floor(Math.random() * (messages.length - 1));
        return (prev + skip) % messages.length;
      });
      setWaving(true);
      setShowMessage(true);

      timeout = setTimeout(() => {
        setWaving(false);
        setShowMessage(false);
      }, 3000);
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* Speech bubble */}
      <div
        className={`absolute -top-8 right-24 w-36 rounded-2xl
        bg-white shadow-lg px-3 py-3 text-center
        text-black text-sm font-serif z-50
        transition-all duration-500
        ${
          showMessage
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-3 scale-90"
        }`}
      >
       <p className="font-serif"> {messages[messageIndex]}</p>
        <div className="absolute -bottom-2 right-5 w-4 h-4 bg-white rotate-45" />
      </div>

      {/* Santa */}
      <svg viewBox="0 0 160 190" className="w-full h-full overflow-visible">
        {/* Body */}
        <ellipse cx="80" cy="145" rx="43" ry="39" fill="#B52B35" />

        {/* Face */}
        <circle cx="80" cy="75" r="34" fill="#F3C6A5" />

        {/* Eyes */}
        <circle cx="68" cy="74" r="3" fill="#29201C" />
        <circle cx="92" cy="74" r="3" fill="#29201C" />

        {/* Nose */}
        <circle cx="80" cy="86" r="5" fill="#EFAE94" />

        {/* Hair */}
        <path
          d="M47 72
             Q43 35 80 34
             Q117 35 113 72
             Q105 55 96 53
             Q83 62 70 53
             Q57 55 47 72 Z"
          fill="#302820"
        />

        {/* Hat */}
        <path d="M48 55 L65 10 Q95 -2 112 55 Z" fill="#B52B35" />
        <ellipse cx="80" cy="53" rx="34" ry="9" fill="#FFF9EF" />
        <circle cx="111" cy="12" r="10" fill="#FFF9EF" />

        {/* Smile */}
        <path
          d="M70 92 Q80 102 90 92"
          fill="none"
          stroke="#8B4A3F"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Left arm */}
        <path
          d="M43 128 Q15 115 24 90"
          fill="none"
          stroke="#B52B35"
          strokeWidth="17"
          strokeLinecap="round"
        />

        {/* Right waving arm */}
        <g
          className={waving ? "santa-wave" : ""}
          style={{ transformOrigin: "116px 125px" }}
        >
          <path
            d="M116 125 Q143 105 133 75"
            fill="none"
            stroke="#B52B35"
            strokeWidth="17"
            strokeLinecap="round"
          />
          <circle cx="133" cy="72" r="11" fill="#FFF9EF" />
        </g>

        {/* Belt */}
        <rect x="40" y="140" width="80" height="10" rx="3" fill="#29201C" />
        <rect x="73" y="137" width="14" height="16" rx="2" fill="#E8BA55" />

        {/* Feet */}
        <ellipse cx="60" cy="179" rx="18" ry="8" fill="#29201C" />
        <ellipse cx="100" cy="179" rx="18" ry="8" fill="#29201C" />
      </svg>

      <style jsx>{`
        .santa-wave {
          animation: wave 0.35s ease-in-out infinite alternate;
        }

        @keyframes wave {
          from {
            transform: rotate(-20deg);
          }
          to {
            transform: rotate(25deg);
          }
        }
      `}</style>
    </div>
  );
}