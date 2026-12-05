import React, { useEffect, useState } from 'react';
import { Activity, TrendingUp } from 'lucide-react';
import { formatINR } from '../utils/currency';

export const StockTelemetry: React.FC = () => {
  const [points, setPoints] = useState<number[]>([42, 48, 46, 55, 61, 59, 68, 76, 74, 88, 95, 104]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPoints((prev) => {
        const last = prev[prev.length - 1];
        const next = Math.max(40, Math.min(130, last + (Math.random() - 0.36) * 11));
        return [...prev.slice(1), Number(next.toFixed(1))];
      });
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const max = Math.max(...points, 120);
  const min = Math.min(...points, 30);
  const svgPoints = points
    .map((val, i) => {
      const x = (i / (points.length - 1)) * 280;
      const y = 64 - ((val - min) / (max - min || 1)) * 52;
      return `${x},${y}`;
    })
    .join(' ');

  const latest = points[points.length - 1];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-2">
          <div className="inline-flex items-center gap-2 font-tech text-[11px] uppercase tracking-widest text-[#B4F000]">
            <Activity className="w-3.5 h-3.5" />
            Live Market Telemetry · NASDAQ: NUL
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Zero Utility. Exponential Valuation.
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Our real-time Irony-Adjusted Index tracks global demand for products that do absolutely
            nothing. Analysts remain baffled; patrons remain proud.
          </p>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-zinc-800/80 bg-[#09090B] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-tech text-[10px] text-zinc-500">NUL PRESTIGE INDEX</span>
            <span className="inline-flex items-center gap-1 font-tech text-xs text-[#B4F000]">
              <TrendingUp className="w-3.5 h-3.5" />
              {formatINR(latest * 1180)}
            </span>
          </div>
          <svg viewBox="0 0 280 72" className="w-full h-16 overflow-visible">
            <polyline
              fill="none"
              stroke="#B4F000"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={svgPoints}
            />
          </svg>
        </div>

        <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3">
          <div className="rounded-xl bg-zinc-900/60 border border-zinc-800 p-3">
            <span className="font-tech text-[10px] text-zinc-500 block">PRACTICAL UTILITY</span>
            <span className="font-tech text-lg font-bold text-white">0.000%</span>
          </div>
          <div className="rounded-xl bg-zinc-900/60 border border-zinc-800 p-3">
            <span className="font-tech text-[10px] text-zinc-500 block">BUYER REMORSE</span>
            <span className="font-tech text-lg font-bold text-[#B4F000]">0.0% (Reframed)</span>
          </div>
        </div>
      </div>
    </section>
  );
};
