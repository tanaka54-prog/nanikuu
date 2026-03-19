"use client";

import { useState } from "react";
import rules from "@/data/rules.json";

type Mood = "energetic" | "normal" | "tired";
type Budget = 500 | 1000 | 1500 | 2000;
type Effort = "quick" | "normal" | "comfort";

interface Rule {
  mood: Mood;
  budget: Budget;
  effort: Effort;
  meal: string;
  description: string;
}

interface Props {
  onBack: () => void;
}

export default function DecideForMe({ onBack }: Props) {
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState<Mood | null>(null);
  const [budget, setBudget] = useState<Budget | null>(null);
  const [effort, setEffort] = useState<Effort | null>(null);

  const result =
    step === 4
      ? (rules as Rule[]).find(
          (r) => r.mood === mood && r.budget === budget && r.effort === effort
        )
      : null;

  const goBack = () => {
    if (step === 1) {
      onBack();
    } else {
      setStep((s) => s - 1);
    }
  };

  const reset = () => {
    setStep(1);
    setMood(null);
    setBudget(null);
    setEffort(null);
  };

  const progressWidth = `${((step - 1) / 3) * 100}%`;

  return (
    <main className="h-screen bg-white flex flex-col items-center justify-center px-8 py-6 overflow-hidden">
      <div className="w-full max-w-md">
        <button
          onClick={goBack}
          className="text-sm text-gray-400 hover:text-gray-600 mb-6 flex items-center gap-1.5 transition-colors"
        >
          ← 戻る
        </button>

        {step < 4 && (
          <div className="mb-6">
            <div className="h-0.5 bg-gray-100 rounded-full">
              <div
                className="h-0.5 bg-gray-900 rounded-full transition-all duration-500"
                style={{ width: progressWidth }}
              />
            </div>
            <p className="text-xs text-gray-300 mt-3">ステップ {step} / 3</p>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 tracking-tight mb-3">
              今の気分は？
            </h2>
            <p className="text-gray-300 text-sm mb-6">
              正直に答えて。夕食を決めるだけだから。
            </p>
            <div className="space-y-4">
              {[
                { value: "energetic" as Mood, label: "元気", desc: "今夜は気分がいい" },
                { value: "normal" as Mood, label: "ふつう", desc: "いつもどおりの夜" },
                { value: "tired" as Mood, label: "疲れた", desc: "今日は長い一日だった" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setMood(opt.value); setStep(2); }}
                  className="w-full text-left bg-white border border-gray-100 rounded-2xl px-5 py-4 hover:border-gray-200 hover:shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <p className="font-medium text-gray-800">{opt.label}</p>
                  <p className="text-sm text-gray-300 mt-1.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 tracking-tight mb-3">
              予算はどのくらい？
            </h2>
            <p className="text-gray-300 text-sm mb-6">
              今夜いくらくらい使えそう？
            </p>
            <div className="space-y-4">
              {[
                { value: 500 as Budget, label: "¥500", desc: "シンプルに済ませたい" },
                { value: 1000 as Budget, label: "¥1,000", desc: "ちゃんとしたものが食べたい" },
                { value: 1500 as Budget, label: "¥1,500", desc: "しっかりした夕食にしたい" },
                { value: 2000 as Budget, label: "¥2,000", desc: "今夜は自分にご褒美" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setBudget(opt.value); setStep(3); }}
                  className="w-full text-left bg-white border border-gray-100 rounded-2xl px-5 py-4 hover:border-gray-200 hover:shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <p className="font-medium text-gray-800">{opt.label}</p>
                  <p className="text-sm text-gray-300 mt-1.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 tracking-tight mb-3">
              どのくらい手間をかける？
            </h2>
            <p className="text-gray-300 text-sm mb-6">
              自炊？注文？それとも中間？
            </p>
            <div className="space-y-4">
              {[
                { value: "quick" as Effort, label: "手軽に済ませたい", desc: "なるべく早く、楽に" },
                { value: "normal" as Effort, label: "ふつうでいい", desc: "少しは手間をかけてもいい" },
                { value: "comfort" as Effort, label: "がっつり食べたい", desc: "今夜は特別なものが食べたい" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setEffort(opt.value); setStep(4); }}
                  className="w-full text-left bg-white border border-gray-100 rounded-2xl px-5 py-4 hover:border-gray-200 hover:shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <p className="font-medium text-gray-800">{opt.label}</p>
                  <p className="text-sm text-gray-300 mt-1.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && result && (
          <div className="text-center w-full">
            <p className="text-xs tracking-widest text-gray-400 mb-6">
              今夜の夕食
            </p>
            <div className="bg-white rounded-3xl shadow-[0_4px_40px_rgba(0,0,0,0.08)] border border-gray-50 px-10 py-10 mb-6">
              <h2 className="text-3xl font-semibold text-gray-900 tracking-tight mb-4">
                {result.meal}
              </h2>
              <p className="text-gray-300 leading-relaxed text-sm">
                {result.description}
              </p>
            </div>
            <div className="space-y-3">
              <button
                onClick={reset}
                className="w-full bg-gray-900 hover:bg-gray-700 text-white rounded-2xl py-4 text-sm font-medium transition-colors"
              >
                もう一度決める
              </button>
              <button
                onClick={() =>
                  window.open(
                    `https://maps.apple.com/?q=${encodeURIComponent(result.meal)}`,
                    "_blank"
                  )
                }
                className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-4 text-sm font-medium transition-colors"
              >
                近くのお店を探す
              </button>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "Solo Dinner Decider",
                      text: `今夜は${result.meal}にした`,
                    });
                  }
                }}
                className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-4 text-sm font-medium transition-colors"
              >
                シェアする
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
