"use client";

import { useEffect, useState } from "react";
import { DotFieldCanvas } from "@/components/dot-field-canvas";

interface PreloaderProps {
  onDone?: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [percent, setPercent] = useState(0);
  const [dots, setDots] = useState(".");
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    let v = 0;
    let holdId: ReturnType<typeof setTimeout> | undefined;
    let unmountId: ReturnType<typeof setTimeout> | undefined;

    const counterId = setInterval(() => {
      v = Math.min(100, v + Math.random() * 9 + 2);
      setPercent(Math.floor(v));
      if (v >= 100) {
        clearInterval(counterId);
        holdId = setTimeout(() => {
          setVisible(false);
          onDone?.();
          unmountId = setTimeout(() => setMounted(false), 700);
        }, 420);
      }
    }, 90);

    const dotsId = setInterval(() => {
      setDots(".".repeat(1 + (Math.floor(Date.now() / 300) % 3)));
    }, 300);

    return () => {
      clearInterval(counterId);
      clearInterval(dotsId);
      if (holdId) clearTimeout(holdId);
      if (unmountId) clearTimeout(unmountId);
    };
  }, [onDone]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#F2F3F5] transition-[opacity,visibility] duration-700 ease-out"
      style={{ opacity: visible ? 1 : 0, visibility: visible ? "visible" : "hidden" }}
    >
      <DotFieldCanvas />
      <div className="absolute inset-[40px] border border-[rgba(11,12,13,0.07)]" />
      <div className="relative text-center">
        <div className="text-[10px] uppercase tracking-[0.22em] text-[#8A9099]">
          Please wait
        </div>
        <div className="my-[10px] font-heading text-[52px] font-normal tracking-[-0.03em]">
          <span>{percent}</span>
          <span className="text-[#2E86F5]">%</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.22em] text-[#8A9099]">
          Loading<span>{dots}</span>
        </div>
      </div>
      <div className="absolute bottom-14 text-center">
        <div className="mb-1.5 text-[9px] uppercase tracking-[0.24em] text-[#8A9099]">
          Welcome to
        </div>
        <div className="text-[10px] uppercase tracking-[0.26em] text-[#2E86F5]">
          Kandari-Lab
        </div>
      </div>
    </div>
  );
}
