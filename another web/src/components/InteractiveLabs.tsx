import React, { useEffect, useRef, useState } from 'react';
import {
  CloudRain,
  FileText,
  FlaskConical,
  Sun,
  Volume2,
  VolumeX,
  Wind,
  Droplets,
  Sparkles,
} from 'lucide-react';
import { LabType, PRODUCTS, UselessProduct } from '../data/products';
import { audioEngine } from '../utils/audioEngine';
import { formatINR } from '../utils/currency';

interface InteractiveLabsProps {
  activeLab: LabType;
  onSelectLab: (lab: LabType) => void;
  onAddToCart: (product: UselessProduct) => void;
}

const LAB_TABS: { id: LabType; label: string; icon: React.ReactNode; productId: string }[] = [
  { id: 'silence', label: 'Bottled Silence™', icon: <VolumeX className="w-4 h-4" />, productId: 'bottled-silence' },
  { id: 'umbrella', label: 'Invisible Umbrella™', icon: <CloudRain className="w-4 h-4" />, productId: 'invisible-umbrella' },
  { id: 'air', label: 'Premium Air™', icon: <Wind className="w-4 h-4" />, productId: 'premium-air' },
  { id: 'flashlight', label: 'Solar Flashlight™', icon: <Sun className="w-4 h-4" />, productId: 'solar-flashlight' },
  { id: 'notebook', label: 'Unfinished Notebook™', icon: <FileText className="w-4 h-4" />, productId: 'unfinished-notebook' },
  { id: 'sponge', label: 'Hydrophobic Sponge™', icon: <Droplets className="w-4 h-4" />, productId: 'waterproof-sponge' },
];

export const InteractiveLabs: React.FC<InteractiveLabsProps> = ({
  activeLab,
  onSelectLab,
  onAddToCart,
}) => {
  // 1. Bottled Silence State
  const [silenceUncorked, setSilenceUncorked] = useState(false);
  const [compareOrdinary, setCompareOrdinary] = useState(false);
  const silenceCanvasRef = useRef<HTMLCanvasElement>(null);

  // 2. Invisible Umbrella State
  const rainCanvasRef = useRef<HTMLCanvasElement>(null);
  const mousePosRef = useRef({ x: 240, y: 150 });
  const [rainHits, setRainHits] = useState(0);

  // 3. Premium Air State
  const [airVintage, setAirVintage] = useState<'Zurich 2026' | 'Empty Elevator' | 'Boardroom Haze'>('Zurich 2026');
  const [breathsTaken, setBreathsTaken] = useState(0);
  const [inhaling, setInhaling] = useState(false);

  // 4. Solar Flashlight State
  const [ambientLux, setAmbientLux] = useState(120); // 0 = pitch dark, 100000 = noon sun

  // 5. Unfinished Notebook State
  const [pageIdx, setPageIdx] = useState(0);

  // 6. Sponge State
  const [spillsPushed, setSpillsPushed] = useState(0);
  const [spongeX, setSpongeX] = useState(25);

  const currentTab = LAB_TABS.find((t) => t.id === activeLab) || LAB_TABS[0];
  const linkedProduct = PRODUCTS.find((p) => p.id === currentTab.productId)!;

  // Silence Oscilloscope Canvas Animation
  useEffect(() => {
    if (activeLab !== 'silence') return;
    const canvas = silenceCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let y = 0; y <= h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Waveform
      ctx.beginPath();
      const amplitude = silenceUncorked ? 0.4 : 26;
      ctx.strokeStyle = silenceUncorked ? '#B4F000' : '#71717A';
      ctx.lineWidth = silenceUncorked ? 2.5 : 1.75;

      for (let x = 0; x < w; x++) {
        const yOffset = silenceUncorked
          ? 0
          : Math.sin(x * 0.045 + phase) * amplitude * Math.sin(x * 0.012 + phase * 0.7) +
            (Math.random() - 0.5) * 6;
        const y = h / 2 + yOffset;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += 0.08;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [activeLab, silenceUncorked]);

  // Invisible Umbrella Rain Physics Canvas
  useEffect(() => {
    if (activeLab !== 'umbrella') return;
    const canvas = rainCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    interface Drop {
      x: number;
      y: number;
      len: number;
      speed: number;
    }

    const drops: Drop[] = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 10 + Math.random() * 14,
      speed: 5 + Math.random() * 5,
    }));

    let animId = 0;
    let hitCounter = 0;

    const tick = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, w, h);

      const mx = mousePosRef.current.x;
      const my = mousePosRef.current.y;

      // Draw theoretical dashed canopy
      ctx.save();
      ctx.strokeStyle = 'rgba(180, 240, 0, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(mx, my, 68, Math.PI, 0);
      ctx.stroke();

      // Titanium shaft & handle
      ctx.setLineDash([]);
      ctx.strokeStyle = '#E4E4E7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(mx, my - 68);
      ctx.lineTo(mx, my + 48);
      ctx.stroke();

      ctx.strokeStyle = '#B4F000';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(mx + 8, my + 48, 8, 0, Math.PI);
      ctx.stroke();

      // User head silhouette getting rained on
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.arc(mx, my - 10, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Update & draw rain passing straight through!
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.65)';
      ctx.lineWidth = 1.4;

      drops.forEach((d) => {
        d.y += d.speed;
        if (d.y > h) {
          d.y = -20;
          d.x = Math.random() * w;
        }

        // Check if drop passes through invisible canopy zone
        const dx = d.x - mx;
        const dy = d.y - my;
        if (Math.abs(dx) < 60 && dy > -68 && dy < 12) {
          ctx.strokeStyle = '#60A5FA';
          if (Math.abs(dx) < 16 && Math.abs(dy + 10) < 14) {
            hitCounter += 1;
            if (hitCounter % 8 === 0) {
              setRainHits((prev) => prev + 1);
            }
          }
        } else {
          ctx.strokeStyle = 'rgba(96, 165, 250, 0.4)';
        }

        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, d.y + d.len);
        ctx.stroke();
      });

      animId = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(animId);
  }, [activeLab]);

  const handleUncorkSilence = () => {
    audioEngine.playCorkPopAndSilence(() => {
      setSilenceUncorked(true);
    });
  };

  const handleInhaleAir = () => {
    audioEngine.playLuxuryClick(880);
    setInhaling(true);
    setBreathsTaken((b) => b + 1);
    window.setTimeout(() => setInhaling(false), 650);
  };

  const notebookPages = [
    {
      num: 'Page 01',
      title: 'Chapter I: A Manifesto That Will Change Everyth—',
      body: 'The fundamental breakthrough of modern productivity begins with a single decisive action, which we will outline right after grabbing a quick',
      status: 'Abandoned mid-sentence (Factory Original)',
    },
    {
      num: 'Page 14',
      title: 'Q3 Billion-Dollar App Idea',
      body: '1. Uber, but for\n2. AI-powered\n3. Monetize via',
      status: 'Conceptually unresolved',
    },
    {
      num: 'Page 47',
      title: 'To-Do List (Urgent)',
      body: '☐ Buy a nicer notebook\n☐ Finish this list',
      status: 'Final physical page. Pages 48–200 sold separately in spirit.',
    },
  ];

  const isFlashlightOn = ambientLux >= 65000;

  return (
    <section id="labs" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-[#B4F000] mb-3">
            <FlaskConical className="w-4 h-4" />
            Interactive R&D Calibration Suite
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Test our{' '}
            <span className="font-editorial italic font-normal text-[#B4F000]">
              non-performance
            </span>{' '}
            live.
          </h2>
        </div>
        <p className="text-zinc-400 max-w-md text-sm leading-relaxed">
          Every useless invention undergoes rigorous laboratory verification to guarantee 0.00%
          practical utility before shipping in velvet packaging.
        </p>
      </div>

      {/* Lab Selector Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {LAB_TABS.map((tab) => {
          const active = tab.id === activeLab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                audioEngine.playLuxuryClick(580);
                onSelectLab(tab.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-tech text-xs transition-all cursor-pointer border ${
                active
                  ? 'bg-[#B4F000] text-zinc-950 border-[#B4F000] font-semibold shadow-[0_0_25px_rgba(180,240,0,0.22)]'
                  : 'bg-zinc-900/70 text-zinc-300 border-zinc-800 hover:border-zinc-600'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Lab Container */}
      <div className="grid lg:grid-cols-12 gap-6 rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 sm:p-8 shadow-2xl">
        {/* Left Interactive Canvas / Simulator */}
        <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#09090B] p-5 sm:p-6">
          {activeLab === 'silence' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-tech text-[11px] uppercase tracking-wider text-zinc-500">
                    Web Audio API Acoustic Chamber
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    {silenceUncorked
                      ? 'Status: Pure 0.000 dB Luxury Silence Active'
                      : 'Status: Ordinary Ambient Noise Detected'}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCompareOrdinary((c) => !c)}
                    className="px-3 py-1.5 rounded-lg border border-zinc-700 font-tech text-xs text-zinc-300 hover:border-[#B4F000] cursor-pointer"
                  >
                    {compareOrdinary ? 'Hide Free Silence' : 'Compare Free Silence'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (silenceUncorked) {
                        setSilenceUncorked(false);
                        audioEngine.playLuxuryClick(420);
                      } else {
                        handleUncorkSilence();
                      }
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B4F000] text-zinc-950 font-semibold text-xs hover:bg-[#cbff29] cursor-pointer"
                  >
                    {silenceUncorked ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    {silenceUncorked ? 'Recork Bottle' : 'Uncork & Audition Silence'}
                  </button>
                </div>
              </div>

              <div className="relative rounded-xl border border-zinc-800 bg-black/70 overflow-hidden">
                <canvas ref={silenceCanvasRef} width={720} height={210} className="w-full h-52 block" />
                <div className="absolute top-3 left-3 font-tech text-[11px] px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-[#B4F000]">
                  {silenceUncorked ? '0.000 dB · ANECHOIC RESERVE' : '42.4 dB · UNBRANDED NOISE'}
                </div>
              </div>

              {compareOrdinary && (
                <div className="grid sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/40">
                    <div className="font-tech text-[11px] text-zinc-400">ORDINARY SILENCE (₹0)</div>
                    <div className="text-sm text-zinc-300 mt-1">
                      0.000 dB. Zero glass bottle. Completely indistinguishable, yet feels terribly
                      middle-class.
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-[#B4F000]/40 bg-[#B4F000]/5">
                    <div className="font-tech text-[11px] text-[#B4F000]">BOTTLED SILENCE™ (₹19,999)</div>
                    <div className="text-sm text-zinc-200 mt-1">
                      0.000 dB. Identical physics, infinitely superior dinner-party anecdote.
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeLab === 'umbrella' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-tech text-[11px] uppercase tracking-wider text-zinc-500">
                    Live Hydro-Acceptance Physics Simulator
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    Move cursor across the storm to stay 0% dry
                  </h3>
                </div>
                <span className="font-tech text-xs px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300">
                  Direct Hits Absorbed: {rainHits}
                </span>
              </div>

              <div className="relative rounded-xl border border-zinc-800 overflow-hidden cursor-crosshair">
                <canvas
                  ref={rainCanvasRef}
                  width={680}
                  height={250}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const scaleX = e.currentTarget.width / rect.width;
                    const scaleY = e.currentTarget.height / rect.height;
                    mousePosRef.current = {
                      x: (e.clientX - rect.left) * scaleX,
                      y: (e.clientY - rect.top) * scaleY,
                    };
                  }}
                  className="w-full h-60 block"
                />
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap justify-between gap-2 pointer-events-none font-tech text-[11px]">
                  <span className="px-2.5 py-1 rounded bg-zinc-950/90 border border-zinc-800 text-zinc-300">
                    CANOPY DRAG: 0.00 N
                  </span>
                  <span className="px-2.5 py-1 rounded bg-zinc-950/90 border border-zinc-800 text-[#B4F000]">
                    DRY EFFICIENCY: 0.00%
                  </span>
                  <span className="px-2.5 py-1 rounded bg-zinc-950/90 border border-zinc-800 text-zinc-300">
                    STYLE CONFIDENCE: 100%
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeLab === 'air' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-tech text-[11px] uppercase tracking-wider text-zinc-500">
                    Atmospheric Purity Dispensing Console
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    Vintage: {airVintage}
                  </h3>
                </div>
                <div className="flex gap-2">
                  {(['Zurich 2026', 'Empty Elevator', 'Boardroom Haze'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setAirVintage(v)}
                      className={`px-3 py-1.5 rounded-lg font-tech text-xs border cursor-pointer ${
                        airVintage === v
                          ? 'border-[#B4F000] text-[#B4F000] bg-[#B4F000]/10'
                          : 'border-zinc-800 text-zinc-400 hover:border-zinc-600'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-52 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col items-center justify-center relative overflow-hidden p-6">
                <div
                  className={`w-28 h-28 rounded-full border border-[#B4F000]/40 flex items-center justify-center transition-all duration-500 ${
                    inhaling ? 'scale-125 bg-[#B4F000]/20' : 'scale-100 bg-[#B4F000]/5'
                  }`}
                >
                  <Wind className={`w-10 h-10 text-[#B4F000] ${inhaling ? 'animate-spin' : ''}`} />
                </div>
                <p className="mt-4 font-tech text-xs text-zinc-400">
                  {inhaling
                    ? 'Dispensing 78% Nitrogen, 21% Oxygen, 1% Pure Pretension...'
                    : 'Press below to sample an extremely expensive breath.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="font-tech text-xs text-zinc-400">
                  Virtual Breaths Consumed: <span className="text-white font-bold">{breathsTaken}</span> ·
                  Theoretical Cost:{' '}
                  <span className="text-[#B4F000] font-bold">
                    {formatINR(breathsTaken * 1499)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleInhaleAir}
                  className="px-5 py-2.5 rounded-xl bg-[#B4F000] text-zinc-950 font-semibold text-xs hover:bg-[#cbff29] cursor-pointer"
                >
                  Inhale Reserve Blend (₹1,499)
                </button>
              </div>
            </div>
          )}

          {activeLab === 'flashlight' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-tech text-[11px] uppercase tracking-wider text-zinc-500">
                    Zero-Battery Direct Solar Telemetry
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    Ambient Sunlight Simulator
                  </h3>
                </div>
                <span
                  className={`font-tech text-xs px-3 py-1 rounded-full border ${
                    isFlashlightOn
                      ? 'bg-[#B4F000]/15 border-[#B4F000] text-[#B4F000]'
                      : 'bg-zinc-900 border-zinc-700 text-zinc-400'
                  }`}
                >
                  {isFlashlightOn ? 'EMITTER ACTIVE: 1,200 LM' : 'EMITTER DEAD: 0 LM'}
                </span>
              </div>

              <div
                className="h-48 rounded-xl border border-zinc-800 flex flex-col items-center justify-center p-6 transition-colors duration-300"
                style={{
                  backgroundColor: `rgba(250, 204, 21, ${Math.min(0.28, ambientLux / 320000)})`,
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-24 h-10 rounded-lg bg-zinc-800 border border-zinc-600 flex items-center justify-end px-2">
                    <div
                      className={`w-4 h-7 rounded ${
                        isFlashlightOn
                          ? 'bg-[#B4F000] shadow-[0_0_35px_12px_rgba(180,240,0,0.8)]'
                          : 'bg-zinc-950'
                      }`}
                    />
                  </div>
                  <div className="font-tech text-xs max-w-xs text-zinc-300">
                    {isFlashlightOn
                      ? 'Flashlight is blindingly ON! Unfortunately, the sun is already illuminating everything.'
                      : 'It is dark. Because there is no battery, the flashlight respectfully refuses to turn on.'}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-tech text-xs text-zinc-400 mb-2">
                  <span>Pitch Black (0 lx)</span>
                  <span className="text-[#B4F000]">Current: {ambientLux.toLocaleString()} lx</span>
                  <span>Direct Noon Sun (100,000 lx)</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100000}
                  step={1000}
                  value={ambientLux}
                  onChange={(e) => setAmbientLux(Number(e.target.value))}
                  className="w-full accent-[#B4F000] cursor-pointer"
                />
              </div>
            </div>
          )}

          {activeLab === 'notebook' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-tech text-[11px] uppercase tracking-wider text-zinc-500">
                    Pre-Abandoned Literary Experience
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    Browse Pre-Procrastinated Pages
                  </h3>
                </div>
                <div className="flex gap-2">
                  {notebookPages.map((p, idx) => (
                    <button
                      key={p.num}
                      type="button"
                      onClick={() => setPageIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg font-tech text-xs border cursor-pointer ${
                        pageIdx === idx
                          ? 'border-[#B4F000] text-[#B4F000] bg-[#B4F000]/10'
                          : 'border-zinc-800 text-zinc-400'
                      }`}
                    >
                      {p.num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#F7F6F2] text-zinc-900 p-6 min-h-48 flex flex-col justify-between shadow-inner">
                <div>
                  <div className="font-tech text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                    {notebookPages[pageIdx].num} · 160gsm Italian Cotton
                  </div>
                  <h4 className="font-editorial text-2xl font-bold text-zinc-900 mb-3">
                    {notebookPages[pageIdx].title}
                  </h4>
                  <p className="font-mono text-sm text-zinc-700 whitespace-pre-line leading-relaxed">
                    {notebookPages[pageIdx].body}
                    <span className="inline-block w-2 h-4 bg-zinc-400 animate-pulse ml-1 align-middle" />
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-300 font-tech text-[11px] text-zinc-500">
                  {notebookPages[pageIdx].status}
                </div>
              </div>
            </div>
          )}

          {activeLab === 'sponge' && (
            <div className="space-y-5">
              <div>
                <span className="font-tech text-[11px] uppercase tracking-wider text-zinc-500">
                  168° Superhydrophobic Surface Lab
                </span>
                <h3 className="text-xl font-semibold text-white">
                  Glide Wine Around Without Absorbing Anything
                </h3>
              </div>

              <div className="relative h-48 rounded-xl border border-zinc-800 bg-zinc-950 p-6 overflow-hidden flex flex-col justify-end">
                {/* Wine puddle */}
                <div
                  className="absolute bottom-6 h-4 rounded-full bg-rose-600/70 blur-[1px] transition-all duration-300"
                  style={{ left: `${Math.min(72, spongeX + 12)}%`, width: '90px' }}
                />
                {/* Luxury Sponge */}
                <div
                  className="relative w-24 h-14 rounded-xl bg-[#B4F000] border-2 border-white/80 flex items-center justify-center font-tech text-[10px] font-bold text-zinc-950 transition-all duration-300 shadow-lg"
                  style={{ marginLeft: `${spongeX}%` }}
                >
                  0.0% ABSORB
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-tech text-xs text-zinc-400">
                  Messes Relocated (Not Cleaned):{' '}
                  <span className="text-[#B4F000] font-bold">{spillsPushed}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playLuxuryClick(600);
                    setSpillsPushed((s) => s + 1);
                    setSpongeX((prev) => (prev > 55 ? 8 : prev + 22));
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#B4F000] text-zinc-950 font-semibold text-xs hover:bg-[#cbff29] cursor-pointer"
                >
                  Push Puddle Elsewhere
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Telemetry & Direct Purchase Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6">
          <div>
            <div className="inline-flex items-center gap-1.5 font-tech text-[10px] uppercase tracking-widest text-[#B4F000] px-2.5 py-1 rounded-full bg-[#B4F000]/10 border border-[#B4F000]/25 mb-4">
              <Sparkles className="w-3 h-3" />
              Currently Testing
            </div>
            <h4 className="text-2xl font-bold text-white">{linkedProduct.name}</h4>
            <p className="font-tech text-xs text-zinc-400 mt-1">{linkedProduct.subtitle}</p>

            <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
              {linkedProduct.description}
            </p>

            <div className="mt-6 space-y-2.5 border-t border-zinc-800 pt-4">
              {linkedProduct.specifications.map((spec) => (
                <div key={spec.label} className="flex justify-between text-xs">
                  <span className="font-tech text-zinc-500">{spec.label}</span>
                  <span className="font-tech text-zinc-200">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-zinc-800 flex items-center justify-between gap-3">
            <div>
              <div className="text-2xl font-bold text-white">{formatINR(linkedProduct.price)}</div>
              <div className="font-tech text-[10px] text-zinc-500">Zero-Utility Guarantee</div>
            </div>
            <button
              type="button"
              onClick={() => {
                audioEngine.playLuxuryClick(740);
                onAddToCart(linkedProduct);
              }}
              className="px-5 py-3 rounded-xl bg-white text-zinc-950 font-semibold text-xs hover:bg-[#B4F000] transition-colors cursor-pointer"
            >
              Acquire Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
