"use client";

import * as React from "react";
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  DoughnutController,
  Filler,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  RadarController,
  RadialLinearScale,
  Tooltip,
  type ChartConfiguration,
} from "chart.js";

// The CDN build auto-registered everything; the npm build is tree-shaken, so
// every controller/element/scale actually used has to be registered by hand.
Chart.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  Filler,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  RadarController,
  RadialLinearScale,
  Tooltip,
);

Chart.defaults.color = "rgba(255,255,255,0.4)";
Chart.defaults.borderColor = "rgba(255,255,255,0.05)";
Chart.defaults.font.family = "Inter";

/**
 * Mounts one Chart.js instance on a canvas and destroys it on unmount.
 *
 * `build` receives the 2d context so gradients can be created against the
 * live canvas, exactly as the source file did with createLinearGradient.
 */
function useChart(build: (ctx: CanvasRenderingContext2D) => ChartConfiguration) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const chart = new Chart(canvas, build(ctx));
    return () => chart.destroy();
    // Each caller passes a config literal that never changes between renders,
    // so the chart is built once and torn down on unmount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}

const taka = "BDT ";

export function BdEconChart() {
  const ref = useChart(() => ({
    type: "line",
    data: {
      labels: ["FY20", "FY21", "FY22", "FY23", "FY24", "FY25E", "FY26E", "FY27E"],
      datasets: [
        {
          label: "GDP %",
          data: [3.5, 6.9, 7.2, 6.0, 5.8, 6.5, 7.0, 7.5],
          borderColor: "#00d4aa",
          backgroundColor: "rgba(0,212,170,0.1)",
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: "#00d4aa",
          pointBorderColor: "#111",
          pointBorderWidth: 2,
          borderWidth: 2,
          yAxisID: "y",
        },
        {
          label: "Healthtech (Cr)",
          data: [2200, 2800, 3800, 5200, 6800, 8500, 10500, 13000],
          borderColor: "#f59e0b",
          backgroundColor: "rgba(245,158,11,0.05)",
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: "#f59e0b",
          pointBorderColor: "#111",
          pointBorderWidth: 2,
          borderWidth: 2,
          yAxisID: "y1",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { boxWidth: 10, padding: 12, font: { size: 10 } } } },
      scales: {
        y: {
          position: "left",
          ticks: { callback: (v) => v + "%" },
          grid: { color: "rgba(255,255,255,0.03)" },
        },
        y1: {
          position: "right",
          ticks: { callback: (v) => taka + (Number(v) / 1000).toFixed(0) + "K Cr" },
          grid: { display: false },
        },
        x: { grid: { display: false } },
      },
    },
  }));
  return <canvas ref={ref} />;
}

export function BdHealthSpendChart() {
  const ref = useChart(() => ({
    type: "bar",
    data: {
      labels: ["FY18", "FY19", "FY20", "FY21", "FY22", "FY23", "FY24", "FY25E"],
      datasets: [
        {
          label: "OOP Health/capita",
          data: [4200, 4650, 5100, 5800, 6500, 7200, 8100, 9000],
          backgroundColor: "rgba(239,68,68,0.6)",
          borderColor: "#ef4444",
          borderWidth: 1,
          borderRadius: 4,
        },
        {
          label: "Income/capita",
          data: [4800, 5200, 5600, 6100, 6600, 7100, 7800, 8500],
          backgroundColor: "rgba(0,212,170,0.4)",
          borderColor: "#00d4aa",
          borderWidth: 1,
          borderRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { boxWidth: 10, padding: 12, font: { size: 10 } } } },
      scales: {
        y: {
          ticks: { callback: (v) => taka + (Number(v) / 1000).toFixed(0) + "K" },
          grid: { color: "rgba(255,255,255,0.03)" },
        },
        x: { grid: { display: false } },
      },
    },
  }));
  return <canvas ref={ref} />;
}

export function SelfGrowthChart() {
  const ref = useChart(() => ({
    type: "radar",
    data: {
      labels: [
        "Financial",
        "Health Awareness",
        "Preventive Care",
        "Family Connect",
        "Knowledge",
        "Stress Reduction",
      ],
      datasets: [
        {
          label: "Month 3",
          data: [15, 25, 20, 30, 20, 25],
          borderColor: "rgba(0,212,170,0.5)",
          backgroundColor: "rgba(0,212,170,0.05)",
          pointBackgroundColor: "#00d4aa",
          pointRadius: 3,
          borderWidth: 1,
        },
        {
          label: "Month 12",
          data: [45, 60, 55, 65, 58, 55],
          borderColor: "rgba(14,165,233,0.7)",
          backgroundColor: "rgba(14,165,233,0.08)",
          pointBackgroundColor: "#0ea5e9",
          pointRadius: 3,
          borderWidth: 1,
        },
        {
          label: "Month 36",
          data: [80, 90, 85, 92, 88, 85],
          borderColor: "rgba(245,158,11,0.8)",
          backgroundColor: "rgba(245,158,11,0.1)",
          pointBackgroundColor: "#f59e0b",
          pointRadius: 3,
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { boxWidth: 10, padding: 15, font: { size: 11 } } } },
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: { display: false },
          grid: { color: "rgba(255,255,255,0.06)" },
          pointLabels: { font: { size: 11 }, color: "rgba(255,255,255,0.5)" },
          angleLines: { color: "rgba(255,255,255,0.04)" },
        },
      },
    },
  }));
  return <canvas ref={ref} />;
}

export function RevenueChart() {
  const ref = useChart((ctx) => {
    const rg = ctx.createLinearGradient(0, 0, 0, 280);
    rg.addColorStop(0, "rgba(0,212,170,0.3)");
    rg.addColorStop(1, "rgba(0,212,170,0)");
    return {
      type: "line",
      data: {
        labels: ["M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
        datasets: [
          {
            label: "Revenue",
            data: [0, 42704, 70732, 102098, 164792, 221520, 282662, 375445],
            borderColor: "#00d4aa",
            backgroundColor: rg,
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: "#00d4aa",
            pointBorderColor: "#111",
            pointBorderWidth: 2,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            ticks: { callback: (v) => taka + (Number(v) / 1000).toFixed(0) + "K" },
            grid: { color: "rgba(255,255,255,0.03)" },
          },
          x: { grid: { display: false } },
        },
      },
    };
  });
  return <canvas ref={ref} />;
}

export function BreakdownChart() {
  const ref = useChart(() => ({
    type: "doughnut",
    data: {
      labels: ["Collab", "Subs", "Aura HW", "Lab", "E-Shop", "Doctor", "Care", "Amb"],
      datasets: [
        {
          data: [302000, 381500, 187500, 117720, 113360, 91560, 42769, 23544],
          backgroundColor: [
            "rgba(0,212,170,0.8)",
            "rgba(14,165,233,0.8)",
            "rgba(6,182,212,0.8)",
            "rgba(168,85,247,0.8)",
            "rgba(236,72,153,0.8)",
            "rgba(34,197,94,0.8)",
            "rgba(245,158,11,0.8)",
            "rgba(239,68,68,0.8)",
          ],
          borderColor: "#161616",
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "65%",
      plugins: {
        legend: { position: "right", labels: { boxWidth: 10, padding: 10, font: { size: 10 } } },
      },
    },
  }));
  return <canvas ref={ref} />;
}

export function CashflowChart() {
  const ref = useChart((ctx) => {
    const cg = ctx.createLinearGradient(0, 0, 0, 240);
    cg.addColorStop(0, "rgba(14,165,233,0.2)");
    cg.addColorStop(1, "rgba(14,165,233,0)");
    return {
      type: "bar",
      data: {
        labels: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
        datasets: [
          {
            label: "Cash",
            data: [
              500000, 400000, 294000, 176000, 51700, 758651, 684191, 630400, 603791, 608467,
              647564, 736109,
            ],
            backgroundColor: "rgba(14,165,233,0.6)",
            borderColor: "#0ea5e9",
            borderWidth: 1,
            borderRadius: 3,
          },
          {
            label: "Revenue",
            data: [0, 0, 0, 0, 0, 42704, 70732, 102098, 164792, 221520, 282662, 375445],
            type: "line" as const,
            borderColor: "#00d4aa",
            backgroundColor: cg,
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: "#00d4aa",
            borderWidth: 2,
            yAxisID: "y1",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { boxWidth: 10, padding: 10, font: { size: 10 } } } },
        scales: {
          y: {
            position: "left",
            ticks: { callback: (v) => taka + (Number(v) / 100000).toFixed(1) + "L" },
            grid: { color: "rgba(255,255,255,0.03)" },
          },
          y1: {
            position: "right",
            ticks: { callback: (v) => taka + (Number(v) / 1000).toFixed(0) + "K" },
            grid: { display: false },
          },
          x: { grid: { display: false } },
        },
      },
    } as ChartConfiguration;
  });
  return <canvas ref={ref} />;
}
