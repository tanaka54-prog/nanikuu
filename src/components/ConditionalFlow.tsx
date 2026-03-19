"use client";

import { useState, useRef, useLayoutEffect } from "react";
import { suggest } from "@/lib/suggest";
import NearbyShopResults from "@/components/NearbyShopResults";
import MealImage from "@/components/MealImage";
import type { Category, Mood, Budget, Energy, Meal } from "@/data/meals";

// ── 型・定数 ──────────────────────────────────────────

interface Props {
  category: Category;
  onBack: () => void;
}

const CATEGORY_LABEL: Record<Category, string> = {
  cook: "自炊する",
  restaurant: "近くのお店",
  convenience: "コンビニ",
};

// ── 横並び選択カード ──────────────────────────────────

function SelectCard<T extends string>({
  value,
  selected,
  label,
  onSelect,
}: {
  value: T;
  selected: T | null;
  label: string;
  onSelect: (v: T) => void;
}) {
  const isSelected = selected === value;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={`flex-1 text-center rounded-xl px-3 py-3 border text-sm font-medium transition-all duration-150 ${
        isSelected
          ? "border-gray-900 bg-gray-900 text-white"
          : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
      }`}
    >
      {label}
    </button>
  );
}

// ── 料理名フォーマット ────────────────────────────────

function formatMealName(name: string): string {
  return name.replace(/＋/g, " ・ ");
}

// ── 料理名見出し（1行・自動縮小）────────────────────

function MealNameHeading({
  name,
  baseSize,
  className,
}: {
  name: string;
  baseSize: number; // rem
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.fontSize = `${baseSize}rem`;
    const parent = el.parentElement;
    if (!parent) return;
    const cs = window.getComputedStyle(parent);
    const paddingX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const available = parent.clientWidth - paddingX;
    if (el.scrollWidth > available) {
      const scaled = (baseSize * available) / el.scrollWidth;
      el.style.fontSize = `${Math.max(scaled, 0.75)}rem`;
    }
  }, [name, baseSize]);

  return (
    <h2
      ref={ref}
      className={className}
      style={{
        whiteSpace: "nowrap",
        letterSpacing: "0.08em",
        lineHeight: 1,
      }}
    >
      {formatMealName(name)}
    </h2>
  );
}

// ── カテゴリバッジ ────────────────────────────────────

const BADGE_LABEL: Record<Category, string> = {
  cook: "自炊",
  restaurant: "近くのお店",
  convenience: "コンビニ",
};

const BADGE_COLOR: Record<Category, string> = {
  cook:         "bg-white/80 text-emerald-600",
  restaurant:   "bg-white/80 text-blue-500",
  convenience:  "bg-white/80 text-orange-500",
};

// ── 結果カード ────────────────────────────────────────

function MealCard({
  meal,
  category,
}: {
  meal: Meal;
  rank?: number;
  category: Category;
}) {
  const cookpadUrl = `https://cookpad.com/search/${encodeURIComponent(meal.name)}`;

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_4px_40px_rgba(0,0,0,0.08)]">
      <div className="p-4">
        {/* 料理画像 + カテゴリバッジ */}
        <div className="relative mb-3">
          <MealImage name={meal.name} image={meal.image} />
          <span
            className={`absolute top-2 left-2 text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm ${BADGE_COLOR[category]}`}
          >
            {BADGE_LABEL[category]}
          </span>
        </div>

        {/* 料理名 */}
        <MealNameHeading
          name={meal.name}
          baseSize={1.5}
          className="font-semibold text-gray-900 text-center mb-3"
        />

        {/* 説明文 */}
        <p className="text-sm text-gray-500 leading-relaxed text-left mb-3">
          {meal.description}
        </p>

        {/* レシピリンク */}
        {category === "cook" && (
          <a
            href={cookpadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-orange-400 hover:text-orange-500 transition-colors"
          >
            レシピを見る →
          </a>
        )}
      </div>
    </div>
  );
}

// ── 結果画面 ─────────────────────────────────────────

interface ResultViewProps {
  category: Category;
  mood: Mood;
  budget: Budget;
  energy: Energy;
  notes: string;
  onRetry: () => void;
  onBack: () => void;
}

function ResultView({
  category,
  mood,
  budget,
  energy,
  notes,
  onRetry,
  onBack,
}: ResultViewProps) {
  const suggested = suggest({ category, mood, budget, energy, notes });

  return (
    <div>
      <p className="text-xs tracking-widest text-gray-400 mb-5">今夜のおすすめ</p>

      <div className="mb-5">
        {!suggested ? (
          <p className="text-center text-gray-300 text-sm py-8">
            条件に合うメニューが見つかりませんでした。
          </p>
        ) : (
          <MealCard meal={suggested} category={category} />
        )}
      </div>

      <div className="space-y-3">
        <button
          onClick={onRetry}
          className="w-full bg-gray-900 hover:bg-gray-700 text-white rounded-2xl py-4 text-sm font-medium transition-colors"
        >
          もう一度選ぶ
        </button>
        <button
          onClick={onBack}
          className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-4 text-sm font-medium transition-colors"
        >
          トップに戻る
        </button>
      </div>
    </div>
  );
}

// ── メインコンポーネント ──────────────────────────────

export default function ConditionalFlow({ category, onBack }: Props) {
  const [mood, setMood] = useState<Mood | null>(null);
  const [budget, setBudget] = useState<Budget | null>(null);
  const [energy, setEnergy] = useState<Energy | null>(null);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = mood !== null && budget !== null && energy !== null;

  const reset = () => {
    setMood(null);
    setBudget(null);
    setEnergy(null);
    setNotes("");
    setSubmitted(false);
  };

  if (submitted && mood && budget && energy) {
    return (
      <main className="h-screen bg-white flex flex-col items-center justify-center px-8 py-6 overflow-hidden">
        <div className="w-full max-w-md">
          <button
            onClick={reset}
            className="text-sm text-gray-400 hover:text-gray-600 mb-8 flex items-center gap-1.5 transition-colors"
          >
            ← 戻る
          </button>

          {/* 近くのお店は位置情報ベースの結果表示 */}
          {category === "restaurant" ? (
            <NearbyShopResults
              mood={mood}
              budget={budget}
              energy={energy}
              notes={notes}
              onRetry={reset}
              onBack={onBack}
            />
          ) : (
          <ResultView
            category={category}
            mood={mood}
            budget={budget}
            energy={energy}
            notes={notes}
            onRetry={reset}
            onBack={onBack}
          />
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-8 py-16">
      <div className="w-full max-w-sm">
        {/* 戻るボタン */}
        <button
          onClick={onBack}
          className="text-sm text-gray-400 hover:text-gray-600 mb-8 flex items-center gap-1.5 transition-colors"
        >
          ← 戻る
        </button>

        {/* ヘッダー */}
        <p className="text-xs text-gray-300 mb-1">{CATEGORY_LABEL[category]}</p>
        <h2 className="text-2xl font-semibold text-gray-900 tracking-tight mb-8">
          今夜の条件を選ぶ
        </h2>

        <div className="space-y-6">
          {/* 1. 気分 */}
          <div>
            <p className="text-xs text-gray-400 mb-2">今の気分</p>
            <div className="flex gap-2">
              <SelectCard<Mood> value="がっつり" selected={mood} label="がっつり" onSelect={setMood} />
              <SelectCard<Mood> value="ふつう"   selected={mood} label="ふつう"   onSelect={setMood} />
              <SelectCard<Mood> value="ヘルシー" selected={mood} label="ヘルシー" onSelect={setMood} />
            </div>
          </div>

          {/* 2. 予算 */}
          <div>
            <p className="text-xs text-gray-400 mb-2">予算</p>
            <div className="flex gap-2">
              <SelectCard<Budget> value="500以下"  selected={budget} label="500円以下"  onSelect={setBudget} />
              <SelectCard<Budget> value="1000以下" selected={budget} label="1000円以下" onSelect={setBudget} />
              <SelectCard<Budget> value="1000以上" selected={budget} label="1000円以上" onSelect={setBudget} />
            </div>
          </div>

          {/* 3. 体力 */}
          <div>
            <p className="text-xs text-gray-400 mb-2">体力</p>
            <div className="flex gap-2">
              <SelectCard<Energy> value="へとへと" selected={energy} label="へとへと" onSelect={setEnergy} />
              <SelectCard<Energy> value="普通"     selected={energy} label="普通"     onSelect={setEnergy} />
              <SelectCard<Energy> value="元気"     selected={energy} label="元気"     onSelect={setEnergy} />
            </div>
          </div>

          {/* 4. 追加要望 */}
          <div>
            <p className="text-xs text-gray-400 mb-2">
              追加要望 <span className="text-gray-200">任意</span>
            </p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={"例：冷蔵庫に卵がある\n　　麺類が食べたい\n　　野菜を摂りたい\n　　温かいもの"}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 resize-none focus:outline-none focus:border-gray-400 transition-colors"
              rows={4}
            />
          </div>

          {/* 決めるボタン */}
          <button
            onClick={() => canSubmit && setSubmitted(true)}
            disabled={!canSubmit}
            className={`w-full rounded-2xl py-4 text-sm font-medium transition-all duration-200 ${
              canSubmit
                ? "bg-gray-900 hover:bg-gray-700 text-white"
                : "bg-gray-100 text-gray-300 cursor-not-allowed"
            }`}
          >
            決める
          </button>
        </div>
      </div>
    </main>
  );
}
