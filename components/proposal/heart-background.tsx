"use client";

import * as React from "react";

/**
 * Fixed-position heart + ECG canvas behind the whole page.
 *
 * Ported from the source file's `animBg` loop. The draw code is unchanged;
 * only the lifecycle differs — the RAF and resize listener are torn down on
 * unmount so navigating away does not leak a running loop.
 */
export function HeartBackground() {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let ecgOff = 0;
    let raf = 0;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const ecgW = (t: number) => {
      t = ((t % 1) + 1) % 1;
      return (
        0.12 * Math.exp(-Math.pow((t - 0.1) / 0.03, 2)) -
        0.08 * Math.exp(-Math.pow((t - 0.22) / 0.008, 2)) +
        0.9 * Math.exp(-Math.pow((t - 0.25) / 0.012, 2)) -
        0.18 * Math.exp(-Math.pow((t - 0.28) / 0.01, 2)) +
        0.2 * Math.exp(-Math.pow((t - 0.42) / 0.05, 2)) +
        0.03 * Math.exp(-Math.pow((t - 0.55) / 0.03, 2))
      );
    };

    const drawHeart = (cx: number, cy: number, s: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s, s);
      ctx.beginPath();
      ctx.moveTo(0, 50);
      ctx.bezierCurveTo(-30, 40, -70, 20, -80, -10);
      ctx.bezierCurveTo(-90, -40, -85, -70, -65, -85);
      ctx.bezierCurveTo(-50, -95, -30, -100, -15, -95);
      ctx.bezierCurveTo(-5, -92, 0, -88, 5, -92);
      ctx.bezierCurveTo(15, -98, 35, -100, 50, -90);
      ctx.bezierCurveTo(70, -78, 82, -50, 80, -15);
      ctx.bezierCurveTo(78, 15, 65, 40, 40, 50);
      ctx.bezierCurveTo(25, 56, 10, 58, 0, 50);
      ctx.closePath();
      const g = ctx.createRadialGradient(0, -20, 10, 0, -20, 100);
      g.addColorStop(0, "rgba(180,20,30,0.12)");
      g.addColorStop(1, "rgba(100,5,15,0.04)");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "rgba(200,30,40,0.25)";
      ctx.lineWidth = 1.2 / s;
      ctx.stroke();

      const nv: Array<{ p: number[][]; w: number }> = [
        { p: [[0, -88], [0, -115], [-5, -140], [-10, -160]], w: 2 },
        { p: [[-15, -95], [-20, -120], [-25, -145], [-18, -165]], w: 2.5 },
        { p: [[5, -92], [15, -118], [25, -140], [35, -155]], w: 2.2 },
        { p: [[-60, -75], [-75, -65], [-95, -55], [-115, -60]], w: 1.8 },
        { p: [[55, -80], [75, -70], [90, -55], [100, -40]], w: 1.8 },
        { p: [[-20, -85], [-30, -60], [-35, -35], [-40, -10]], w: 1.6 },
        { p: [[40, -50], [50, -30], [55, -10], [50, 10]], w: 1.2 },
        { p: [[-20, 40], [-30, 55], [-25, 70], [-15, 80]], w: 1 },
        { p: [[20, 40], [25, 55], [30, 70], [20, 80]], w: 1 },
        { p: [[0, 50], [-5, 65], [0, 80], [5, 90]], w: 1.2 },
        { p: [[-95, -55], [-110, -40], [-125, -30], [-140, -35]], w: 1.2 },
        { p: [[90, -55], [105, -45], [115, -25], [120, -10]], w: 1.2 },
        { p: [[-40, -90], [-50, -105], [-55, -120]], w: 1.3 },
        { p: [[35, -90], [40, -108], [38, -125]], w: 1.4 },
        { p: [[-35, -35], [-50, -20], [-60, -5], [-65, 10]], w: 1 },
        { p: [[-35, -35], [-25, -15], [-20, 5], [-15, 25]], w: 1 },
        { p: [[50, -85], [55, -100], [52, -118]], w: 1.1 },
        { p: [[0, -85], [-3, -60], [-2, -35], [0, -10]], w: 0.6 },
      ];

      nv.forEach((n) => {
        const pts = n.p;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
          if (i < pts.length - 1) {
            ctx.quadraticCurveTo(
              pts[i][0],
              pts[i][1],
              (pts[i][0] + pts[i + 1][0]) / 2,
              (pts[i][1] + pts[i + 1][1]) / 2,
            );
          } else {
            ctx.lineTo(pts[i][0], pts[i][1]);
          }
        }
        ctx.strokeStyle = `rgba(200,30,40,${0.15 + n.w * 0.05})`;
        ctx.lineWidth = n.w / s;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,50,60,${0.04 + n.w * 0.015})`;
        ctx.lineWidth = (n.w + 2) / s;
        ctx.stroke();
        pts.forEach((pt, i) => {
          if (i > 0 && i < pts.length - 1) {
            ctx.beginPath();
            ctx.arc(pt[0], pt[1], Math.max(0.8, n.w * 0.4) / s, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(220,40,50,${0.15 + n.w * 0.04})`;
            ctx.fill();
          }
        });
      });
      ctx.restore();
    };

    const drawECG = (cx: number, cy: number, s: number, off: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s, s);
      const eW = 320;
      const eH = 120;
      const sX = -eW / 2;
      const eY = -10;
      const cW = 80;

      for (let l = 0; l < 3; l++) {
        const a = [0.4, 0.2, 0.08][l];
        const lw = [1.5, 3, 6][l];
        ctx.beginPath();
        for (let x = 0; x <= eW; x += 1) {
          const y = eY - ecgW(x / cW + off * 0.008) * eH;
          if (x === 0) ctx.moveTo(sX + x, y);
          else ctx.lineTo(sX + x, y);
        }
        ctx.strokeStyle = `rgba(255,60,70,${a})`;
        ctx.lineWidth = lw / s;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      const lX = sX + eW;
      const lT = eY - ecgW(eW / cW + off * 0.008) * eH;
      const dg = ctx.createRadialGradient(lX, lT, 0, lX, lT, 15 / s);
      dg.addColorStop(0, "rgba(255,80,90,0.6)");
      dg.addColorStop(0.3, "rgba(255,40,50,0.2)");
      dg.addColorStop(1, "rgba(255,20,30,0)");
      ctx.beginPath();
      ctx.arc(lX, lT, 15 / s, 0, Math.PI * 2);
      ctx.fillStyle = dg;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(lX, lT, 2.5 / s, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,200,200,0.9)";
      ctx.fill();
      ctx.restore();
    };

    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2 + 20;
      const sc = Math.min(W, H) / 500;
      const pp = (Math.sin(Date.now() * 0.003) + 1) / 2;
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200 * sc);
      bg.addColorStop(0, `rgba(180,20,30,${0.03 + pp * 0.03})`);
      bg.addColorStop(1, "rgba(80,5,10,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 200 * sc, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();
      drawHeart(cx, cy, sc);
      drawECG(cx, cy, sc, ecgOff);
      ecgOff += 1.2;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="bg3d" ref={ref} />;
}
