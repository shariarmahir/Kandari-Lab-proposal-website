"use client";

import * as React from "react";

type Palette = { main: string; glow: string };

const neuronColors: Record<"ceo" | "luban" | "shabbin" | "nabeel", Palette> = {
  ceo: { main: "rgba(239,68,68,", glow: "rgba(255,80,80," },
  luban: { main: "rgba(14,165,233,", glow: "rgba(60,180,255," },
  shabbin: { main: "rgba(168,85,247,", glow: "rgba(190,120,255," },
  nabeel: { main: "rgba(245,158,11,", glow: "rgba(255,190,60," },
};

interface Node {
  x: number;
  y: number;
  type: "core" | "inner" | "branch" | "endpoint";
  color: Palette;
  phase: number;
  size: number;
}

interface Signal {
  sx: number;
  sy: number;
  ex: number;
  ey: number;
  progress: number;
  speed: number;
  color: Palette;
  size: number;
  trail: Array<{ x: number; y: number; a: number }>;
}

/**
 * The animated brain that fires signals from the CEO core out to each team
 * member card. Draw logic is a direct port of the source drawBrain loop; the
 * RAF, resize listener and node state are owned by the effect so they unmount
 * cleanly instead of leaking a running loop on navigation.
 */
export function TeamBrainCanvas() {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let tW = 0;
    let tH = 0;
    let raf = 0;
    let brainTime = 0;
    const brainNodes: Node[] = [];
    const signals: Signal[] = [];

    function initBrainNodes() {
      brainNodes.length = 0;
      if (tW === 0 || tH === 0) return;
      const cx = tW / 2;
      const cy = tH / 2;

      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const r = 30 + Math.random() * 35;
        brainNodes.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
          type: "core",
          color: neuronColors.ceo,
          phase: Math.random() * Math.PI * 2,
          size: 1.5 + Math.random() * 1.5,
        });
      }
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 - Math.PI / 4;
        const r = 70 + Math.random() * 20;
        brainNodes.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
          type: "inner",
          color: neuronColors.ceo,
          phase: Math.random() * Math.PI * 2,
          size: 1.2 + Math.random(),
        });
      }

      const lAngle = -Math.PI * 0.65;
      const lDist = tW * 0.32;
      const lEndX = cx + Math.cos(lAngle) * lDist;
      const lEndY = cy + Math.sin(lAngle) * lDist;
      for (let i = 0; i < 4; i++) {
        const t = (i + 1) / 5;
        brainNodes.push({
          x: cx + (lEndX - cx) * t + (Math.random() - 0.5) * 15,
          y: cy + (lEndY - cy) * t + (Math.random() - 0.5) * 15,
          type: "branch",
          color: neuronColors.luban,
          phase: Math.random() * Math.PI * 2,
          size: 1 + Math.random() * 1.2,
        });
      }

      const sAngle = -Math.PI * 0.35;
      const sDist = tW * 0.32;
      const sEndX = cx + Math.cos(sAngle) * sDist;
      const sEndY = cy + Math.sin(sAngle) * sDist;
      for (let i = 0; i < 4; i++) {
        const t = (i + 1) / 5;
        brainNodes.push({
          x: cx + (sEndX - cx) * t + (Math.random() - 0.5) * 15,
          y: cy + (sEndY - cy) * t + (Math.random() - 0.5) * 15,
          type: "branch",
          color: neuronColors.shabbin,
          phase: Math.random() * Math.PI * 2,
          size: 1 + Math.random() * 1.2,
        });
      }

      const nAngle = Math.PI * 0.5;
      const nDist = tH * 0.35;
      const nEndX = cx + Math.cos(nAngle) * nDist * 0.3;
      const nEndY = cy + Math.sin(nAngle) * nDist;
      for (let i = 0; i < 4; i++) {
        const t = (i + 1) / 5;
        brainNodes.push({
          x: cx + (nEndX - cx) * t + (Math.random() - 0.5) * 15,
          y: cy + (nEndY - cy) * t + (Math.random() - 0.5) * 15,
          type: "branch",
          color: neuronColors.nabeel,
          phase: Math.random() * Math.PI * 2,
          size: 1 + Math.random() * 1.2,
        });
      }

      brainNodes.push({
        x: lEndX,
        y: lEndY,
        type: "endpoint",
        color: neuronColors.luban,
        phase: 0,
        size: 2.5,
      });
      brainNodes.push({
        x: sEndX,
        y: sEndY,
        type: "endpoint",
        color: neuronColors.shabbin,
        phase: 0,
        size: 2.5,
      });
      brainNodes.push({
        x: nEndX,
        y: nEndY,
        type: "endpoint",
        color: neuronColors.nabeel,
        phase: 0,
        size: 2.5,
      });
    }

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      tW = canvas.width = rect.width;
      const desktop = window.innerWidth >= 768;
      tH = canvas.height = desktop ? 500 : 0;
      canvas.style.height = desktop ? "500px" : "0px";
      initBrainNodes();
    };

    const spawnSignal = () => {
      const endpoints = brainNodes.filter((n) => n.type === "endpoint");
      const coreNodes = brainNodes.filter((n) => n.type === "core");
      if (!endpoints.length || !coreNodes.length) return;
      const ep = endpoints[Math.floor(Math.random() * endpoints.length)];
      const cn = coreNodes[Math.floor(Math.random() * coreNodes.length)];
      signals.push({
        sx: cn.x,
        sy: cn.y,
        ex: ep.x,
        ey: ep.y,
        progress: 0,
        speed: 0.008 + Math.random() * 0.006,
        color: ep.color,
        size: 2 + Math.random() * 1.5,
        trail: [],
      });
    };

    const getConnections = () => {
      const conns: Array<{ from: Node; to: Node; alpha: number }> = [];
      const core = brainNodes.filter((n) => n.type === "core");
      const inner = brainNodes.filter((n) => n.type === "inner");
      if (!inner.length) return conns;

      const branches = {
        luban: brainNodes.filter((n) => n.color === neuronColors.luban && n.type === "branch"),
        shabbin: brainNodes.filter((n) => n.color === neuronColors.shabbin && n.type === "branch"),
        nabeel: brainNodes.filter((n) => n.color === neuronColors.nabeel && n.type === "branch"),
      };
      const endpoints = {
        luban: brainNodes.find((n) => n.color === neuronColors.luban && n.type === "endpoint"),
        shabbin: brainNodes.find((n) => n.color === neuronColors.shabbin && n.type === "endpoint"),
        nabeel: brainNodes.find((n) => n.color === neuronColors.nabeel && n.type === "endpoint"),
      };

      core.forEach((c) => {
        const nearest = inner.reduce((a, b) =>
          Math.hypot(a.x - c.x, a.y - c.y) < Math.hypot(b.x - c.x, b.y - c.y) ? a : b,
        );
        conns.push({ from: c, to: nearest, alpha: 0.12 });
      });

      inner.forEach((n) => {
        (Object.keys(branches) as Array<keyof typeof branches>).forEach((k) => {
          if (branches[k].length) {
            const nearest = branches[k].reduce((a, b) =>
              Math.hypot(a.x - n.x, a.y - n.y) < Math.hypot(b.x - n.x, b.y - n.y) ? a : b,
            );
            conns.push({ from: n, to: nearest, alpha: 0.1 });
          }
        });
      });

      (Object.keys(branches) as Array<keyof typeof branches>).forEach((k) => {
        branches[k].forEach((b) => {
          const ep = endpoints[k];
          if (ep) conns.push({ from: b, to: ep, alpha: 0.15 });
        });
      });

      for (let i = 0; i < 5; i++) {
        const a = inner[Math.floor(Math.random() * inner.length)];
        const b = inner[Math.floor(Math.random() * inner.length)];
        if (a !== b) conns.push({ from: a, to: b, alpha: 0.06 });
      }
      return conns;
    };

    const frame = () => {
      if (tH === 0) {
        raf = requestAnimationFrame(frame);
        return;
      }
      ctx.clearRect(0, 0, tW, tH);
      brainTime += 0.016;

      const cx = tW / 2;
      const cy = tH / 2;

      const pp = (Math.sin(brainTime * 2) + 1) / 2;
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120);
      bg.addColorStop(0, `rgba(0,212,170,${0.06 + pp * 0.04})`);
      bg.addColorStop(0.4, `rgba(0,212,170,${0.02 + pp * 0.02})`);
      bg.addColorStop(1, "rgba(0,212,170,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 120, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();

      getConnections().forEach((c) => {
        ctx.beginPath();
        ctx.moveTo(c.from.x, c.from.y);
        const mx = (c.from.x + c.to.x) / 2 + Math.sin(brainTime + c.from.phase) * 8;
        const my = (c.from.y + c.to.y) / 2 + Math.cos(brainTime + c.from.phase) * 8;
        ctx.quadraticCurveTo(mx, my, c.to.x, c.to.y);
        ctx.strokeStyle = c.from.color.main + c.alpha + ")";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      brainNodes.forEach((n) => {
        const pulse = Math.sin(brainTime * 3 + n.phase) * 0.5 + 0.5;
        const sz = n.size * (0.7 + pulse * 0.6);

        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, sz * 4);
        g.addColorStop(0, n.color.glow + (0.15 + pulse * 0.15) + ")");
        g.addColorStop(1, n.color.main + "0)");
        ctx.beginPath();
        ctx.arc(n.x, n.y, sz * 4, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, sz, 0, Math.PI * 2);
        ctx.fillStyle = n.color.main + (0.5 + pulse * 0.5) + ")";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, sz * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255," + (0.4 + pulse * 0.4) + ")";
        ctx.fill();
      });

      if (Math.random() < 0.06) spawnSignal();

      for (let i = signals.length - 1; i >= 0; i--) {
        const s = signals[i];
        s.progress += s.speed;
        if (s.progress >= 1) {
          signals.splice(i, 1);
          continue;
        }

        const t = s.progress;
        const mx = (s.sx + s.ex) / 2 + Math.sin(t * Math.PI * 2) * 30;
        const my = (s.sy + s.ey) / 2 + Math.cos(t * Math.PI * 2) * 20;
        const px = (1 - t) * (1 - t) * s.sx + 2 * (1 - t) * t * mx + t * t * s.ex;
        const py = (1 - t) * (1 - t) * s.sy + 2 * (1 - t) * t * my + t * t * s.ey;

        s.trail.push({ x: px, y: py, a: 1 });
        if (s.trail.length > 20) s.trail.shift();

        s.trail.forEach((pt, idx) => {
          const a = pt.a * (idx / s.trail.length);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, s.size * 0.5 * a, 0, Math.PI * 2);
          ctx.fillStyle = s.color.main + a * 0.4 + ")";
          ctx.fill();
          pt.a *= 0.92;
        });

        const sg = ctx.createRadialGradient(px, py, 0, px, py, s.size * 3);
        sg.addColorStop(0, s.color.glow + "0.8)");
        sg.addColorStop(0.3, s.color.main + "0.3)");
        sg.addColorStop(1, s.color.main + "0)");
        ctx.beginPath();
        ctx.arc(px, py, s.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = sg;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.fill();

        if (t > 0.9) {
          const fireA = (t - 0.9) * 10;
          const fireR = 5 + fireA * 15;
          const fg = ctx.createRadialGradient(s.ex, s.ey, 0, s.ex, s.ey, fireR);
          fg.addColorStop(0, s.color.glow + fireA * 0.5 + ")");
          fg.addColorStop(1, s.color.main + "0)");
          ctx.beginPath();
          ctx.arc(s.ex, s.ey, fireR, 0, Math.PI * 2);
          ctx.fillStyle = fg;
          ctx.fill();
        }
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      ctx.moveTo(-5, -75);
      ctx.bezierCurveTo(-55, -70, -80, -40, -75, -5);
      ctx.bezierCurveTo(-72, 30, -50, 65, -5, 70);
      ctx.bezierCurveTo(0, 72, 0, 72, 5, 70);
      ctx.bezierCurveTo(50, 65, 72, 30, 75, -5);
      ctx.bezierCurveTo(80, -40, 55, -70, 5, -75);
      ctx.bezierCurveTo(0, -80, -5, -80, -5, -75);
      ctx.closePath();
      ctx.strokeStyle = "rgba(0,212,170,0.08)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.moveTo(0, -72);
      ctx.lineTo(0, 68);
      ctx.strokeStyle = "rgba(0,212,170,0.05)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();

      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="teamBrainCanvas" ref={ref} />;
}
