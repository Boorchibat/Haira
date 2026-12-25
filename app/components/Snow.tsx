"use client";

import React from "react";

const FLAKES = 60; // more = heavier snow

// spread the flakes out using fixed math, so the server and browser match
const flakes = Array.from({ length: FLAKES }, (_, i) => ({
  left: (i * 61.8) % 100, // % across the screen
  size: 3 + (i % 4), // pixels
  duration: 8 + ((i * 7) % 9), // seconds to fall
  delay: -((i * 37) % 170) / 10, // negative = already falling on load
  drift: ((i * 13) % 61) - 30, // pixels sideways
  opacity: 0.5 + (i % 5) / 10,
}));

export const Snow = () => {
  return (
    <div
      className="fixed inset-0 z-40 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--drift": `${flake.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}

      <style jsx>{`
        .snowflake {
          position: absolute;
          top: -10px;
          border-radius: 50%;
          background: white;
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes fall {
          to {
            transform: translate(var(--drift), 105vh);
          }
        }
      `}</style>
    </div>
  );
};