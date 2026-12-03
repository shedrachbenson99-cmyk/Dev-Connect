"use client";

import { useEffect, useState } from "react";

const sentences = [
  "Where developers grow together.",
  "From your first line to your first launch.",
  "Learn together. Build together.",
  "Your skills deserve a community.",
  "Great things happen when developers connect.",
];

export function RotatingTagline() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [reduce, setReduce] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (event: MediaQueryListEvent) => setReduce(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reduce) return;

    const interval = setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((current) => (current + 1) % sentences.length);
        setVisible(true);
      }, 300);
    }, 3500);

    return () => clearInterval(interval);
  }, [reduce]);

  return (
    <div
      className="mt-4 min-h-[3.5rem] sm:min-h-[2.75rem]"
      aria-live="polite"
      aria-atomic="true"
    >
      <p
        className={`text-base leading-7 text-navy-700 sm:text-lg sm:leading-8 ${
          reduce
            ? ""
            : `transition-all duration-300 ease-out ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`
        }`}
      >
        {sentences[index]}
      </p>
    </div>
  );
}
