"use client";

import { useEffect, useRef } from "react";

interface DotFieldCanvasProps {
  dark?: boolean;
  className?: string;
}

interface Dot {
  x: number;
  y: number;
  s: number;
  v: number;
  p: number;
  blue: boolean;
}

export function DotFieldCanvas({ dark = false, className }: DotFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let t = 0;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots.length = 0;
      const n = Math.round(Math.min(120, (w * h) / 9000));
      for (let i = 0; i < n; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          s: 0.6 + Math.random() * 1.4,
          v: 0.06 + Math.random() * 0.22,
          p: Math.random() * 6.28,
          blue: Math.random() < 0.42,
        });
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.46;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 7; i++) {
        const rad = Math.min(w, h) * 0.16 * i + Math.sin(t + i) * 5;
        ctx.beginPath();
        ctx.strokeStyle = dark
          ? `rgba(255,255,255,${0.05 - i * 0.005})`
          : `rgba(11,12,13,${0.055 - i * 0.006})`;
        ctx.arc(cx, cy, rad, 0, 6.2832);
        ctx.stroke();
      }
      dots.forEach((d) => {
        d.y -= d.v;
        d.p += 0.02;
        if (d.y < -4) {
          d.y = h + 4;
          d.x = Math.random() * w;
        }
        const a = 0.28 + Math.sin(d.p) * 0.3;
        ctx.fillStyle = d.blue
          ? `rgba(46,134,245,${Math.max(0.08, a)})`
          : dark
            ? `rgba(255,255,255,${Math.max(0.05, a * 0.5)})`
            : `rgba(11,12,13,${Math.max(0.05, a * 0.42)})`;
        ctx.fillRect(d.x, d.y, d.s, d.s);
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
    />
  );
}
