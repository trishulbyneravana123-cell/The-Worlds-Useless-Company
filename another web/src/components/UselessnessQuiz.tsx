import React, { useState } from 'react';
import { CheckCircle2, Compass, RotateCcw, Sparkles } from 'lucide-react';
import { PRODUCTS, UselessProduct } from '../data/products';
import { ProductIllustration } from './ProductIllustration';
import { audioEngine } from '../utils/audioEngine';
import { formatINR } from '../utils/currency';

interface UselessnessQuizProps {
  onAddToCart: (product: UselessProduct) => void;
}

const QUESTIONS = [
  {
    prompt: 'What is your current relationship with disposable income?',
    options: [
      { label: 'I have too much of it and crave mild regret', tag: 'bottled-silence' },
      { label: 'I enjoy paying luxury prices for atmospheric gases', tag: 'premium-air' },
      { label: 'I want strangers to question my judgment in the rain', tag: 'invisible-umbrella' },
    ],
  },
  {
    prompt: 'How would you describe your productivity style?',
    options: [
      { label: 'I start brilliant manifestos and quit by line 4', tag: 'unfinished-notebook' },
      { label: 'I prefer tools that only work when I don’t need them', tag: 'solar-flashlight' },
      { label: 'I push problems across the counter rather than solving them', tag: 'waterproof-sponge' },
    ],
  },
  {
    prompt: 'What level of irony do your dinner guests tolerate?',
    options: [
      { label: 'Quiet, museum-grade minimalism', tag: 'bottled-silence' },
      { label: 'Avant-garde sartorial suffering', tag: 'invisible-umbrella' },
      { label: 'Aggressively distressed technology', tag: 'pre-broken-screen' },
    ],
  },
];

export const UselessnessQuiz: React.FC<UselessnessQuizProps> = ({ onAddToCart }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleSelect = (tag: string) => {
    audioEngine.playLuxuryClick(660);
    setAnswers((prev) => [...prev, tag]);
    setStep((s) => s + 1);
  };

  const reset = () => {
    audioEngine.playLuxuryClick(480);
    setStep(0);
    setAnswers([]);
  };

  const getRecommendedProduct = (): UselessProduct => {
    const counts: Record<string, number> = {};
    answers.forEach((a) => {
      counts[a] = (counts[a] || 0) + 1;
    });
    const bestId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'bottled-silence';
    return PRODUCTS.find((p) => p.id === bestId) || PRODUCTS[0];
  };

  const recommended = step >= QUESTIONS.length ? getRecommendedProduct() : null;

  return (
    <section id="concierge" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900/70 via-zinc-950 to-zinc-950 p-7 sm:p-12 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#B4F000]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4 mb-6">
            <span className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-[#B4F000]">
              <Compass className="w-4 h-4" />
              Bespoke Non-Necessity Concierge
            </span>
            <span className="font-tech text-xs text-zinc-500">
              {step < QUESTIONS.length ? `Calibration 0${step + 1} / 03` : 'Diagnosis Complete'}
            </span>
          </div>

          {step < QUESTIONS.length ? (
            <div>
              <h3 className="text-2xl sm:text-4xl font-bold text-white mb-8 leading-tight">
                {QUESTIONS[step].prompt}
              </h3>

              <div className="grid gap-3.5">
                {QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelect(opt.tag)}
                    className="group text-left p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-[#B4F000] hover:bg-[#B4F000]/5 transition-all flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-base text-zinc-200 group-hover:text-white font-medium">
                      {opt.label}
                    </span>
                    <span className="font-tech text-xs text-zinc-500 group-hover:text-[#B4F000] shrink-0">
                      Select →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            recommended && (
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 h-56 rounded-2xl border border-zinc-800 bg-zinc-950 flex items-center justify-center p-6">
                  <div className="w-44 h-44">
                    <ProductIllustration type={recommended.visualType} />
                  </div>
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-1.5 font-tech text-xs text-[#B4F000]">
                    <CheckCircle2 className="w-4 h-4" />
                    Prescribed Unnecessary Object
                  </div>
                  <h3 className="text-3xl font-bold text-white">{recommended.name}</h3>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    Based on your psychological profile, you urgently do not need{' '}
                    <strong className="text-white">{recommended.name}</strong>.{' '}
                    {recommended.whyBuyIt}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playPrestigeChime();
                        onAddToCart(recommended);
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B4F000] text-zinc-950 font-semibold text-sm hover:bg-[#cbff29] cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      Acquire Prescribed Item ({formatINR(recommended.price)})
                    </button>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-zinc-700 text-zinc-300 text-xs font-tech hover:border-zinc-500 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Retake Assessment
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
