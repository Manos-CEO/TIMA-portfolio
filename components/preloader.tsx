'use client';

import { useEffect, useState } from 'react';

const words = ['Welcome', 'Vanakkam', 'Hello', 'नमस्ते', 'Bonjour'];

export default function Preloader() {
  const [index, setIndex] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const tick = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 420);

    const done = setTimeout(() => {
      clearInterval(tick);
      setHidden(true);
    }, 2500);

    return () => {
      clearInterval(tick);
      clearTimeout(done);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink">
      <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">KRONOS v1.0</p>
      <h2 className="mt-6 text-4xl font-semibold md:text-6xl">{words[index % words.length]}</h2>
      <div className="mt-10 h-[2px] w-48 overflow-hidden bg-zinc-800">
        <div className="h-full w-full origin-left animate-pulse bg-electric" />
      </div>
    </div>
  );
}
