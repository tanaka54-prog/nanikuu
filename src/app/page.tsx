"use client";

import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { Sparkles, ChefHat, MapPin, Store } from "lucide-react";
import ConditionalFlow from "@/components/ConditionalFlow";
import MealImage from "@/components/MealImage";
import { meals } from "@/data/meals";
import type { Category, Meal } from "@/data/meals";

type View = "home" | "decide" | "flow";

const NEARBY_GENRES = ["ラーメン", "定食", "カレー", "うどん", "そば", "中華", "焼肉", "カフェ"];

const BADGE_LABEL: Record<Category, string> = {
  cook:         "自炊",
  restaurant:   "近くのお店",
  convenience:  "コンビニ",
};

const BADGE_COLOR: Record<Category, string> = {
  cook:         "bg-white/80 text-emerald-600",
  restaurant:   "bg-white/80 text-blue-500",
  convenience:  "bg-white/80 text-orange-500",
};

function ScaledMealTitle({ name }: { name: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.fontSize = "1.5rem";
    const parent = el.parentElement;
    if (!parent) return;
    const cs = window.getComputedStyle(parent);
    const paddingX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const available = parent.clientWidth - paddingX;
    if (el.scrollWidth > available) {
      const scaled = (1.5 * available) / el.scrollWidth;
      el.style.fontSize = `${Math.max(scaled, 0.75)}rem`;
    }
  }, [name]);

  return (
    <h2
      ref={ref}
      className="font-semibold text-gray-900 text-center mb-4"
      style={{
        whiteSpace: "nowrap",
        letterSpacing: "0.08em",
        lineHeight: 1,
      }}
    >
      {name}
    </h2>
  );
}

export default function Home() {
  const [splash, setSplash] = useState(true);
  const [splashVisible, setSplashVisible] = useState(true);
  const [view, setView] = useState<View>("home");
  const [decidedMeal, setDecidedMeal] = useState<Meal | null>(null);
  const [decidedGenre, setDecidedGenre] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const handleDecide = () => {
    const categories = ["cook", "convenience", "restaurant"] as const;
    const category = categories[Math.floor(Math.random() * categories.length)];
    if (category === "restaurant") {
      setDecidedGenre(NEARBY_GENRES[Math.floor(Math.random() * NEARBY_GENRES.length)]);
      setDecidedMeal(null);
    } else {
      const pool = meals.filter((m) => m.category === category);
      setDecidedMeal(pool[Math.floor(Math.random() * pool.length)]);
      setDecidedGenre(null);
    }
    setView("decide");
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    setView("flow");
  };

  const handleNearby = () => {
    const genre = NEARBY_GENRES[Math.floor(Math.random() * NEARBY_GENRES.length)];
    window.open(`https://www.google.com/maps/search/${encodeURIComponent(genre + "+近く")}`, "_blank");
  };

  const resetDecide = () => {
    setDecidedMeal(null);
    setDecidedGenre(null);
    setView("home");
  };

  useEffect(() => {
    const fadeOut = setTimeout(() => setSplashVisible(false), 3800);
    const remove = setTimeout(() => setSplash(false), 4500);
    return () => { clearTimeout(fadeOut); clearTimeout(remove); };
  }, []);

  const fadeIn = (delay: string) => ({
    opacity: 0,
    animation: `fadeInUp 1.4s cubic-bezier(0.16, 1, 0.3, 1) ${delay} forwards`,
  });

  if (splash) {
    return (
      <main className="h-[100dvh] bg-white flex flex-col items-center justify-center px-6 overflow-hidden">
        <div
          className="text-center transition-opacity duration-700 ease-in-out"
          style={{ opacity: splashVisible ? 1 : 0 }}
        >
          <h1 className="font-serif text-5xl tracking-tight mb-4" style={fadeIn("0.3s")}>
            <span className="font-semibold text-gray-900">Solo Dinner </span>
            <span className="italic font-light tracking-wide text-slate-400">Decider</span>
          </h1>
          <p className="text-gray-400 text-sm tracking-widest mb-14" style={fadeIn("0.6s")}>
            ひとり夜ご飯コンシェルジュ
          </p>
          <p className="font-serif-jp font-light text-base text-gray-700 mb-3" style={{ ...fadeIn("1.2s"), letterSpacing: "0.15em" }}>
            本日もお疲れ様でございました
          </p>
          <p className="font-serif-jp font-light text-base text-gray-700" style={{ ...fadeIn("2.0s"), letterSpacing: "0.15em" }}>
            本日のディナーのお悩みを解決いたします
          </p>
        </div>
      </main>
    );
  }

  // ── 今夜は委ねる 結果画面 ──────────────────────────────
  if (view === "decide" && decidedGenre) {
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(decidedGenre + "+近く")}`;
    return (
      <main className="h-[100dvh] bg-white flex flex-col items-center justify-center px-6 py-8 overflow-hidden">
        <div className="w-full max-w-md">
          <button
            onClick={resetDecide}
            className="text-sm text-gray-400 hover:text-gray-600 mb-5 flex items-center gap-1.5 transition-colors"
          >
            ← 戻る
          </button>
          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-3">今夜のごはんは…</p>
            <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_4px_40px_rgba(0,0,0,0.08)] mb-4">
              <div className="p-4">
                {/* ジャンル画像 + バッジ */}
                <div className="relative mb-3">
                  <MealImage genre={decidedGenre} />
                  <span className="absolute top-2 left-2 text-xs font-medium px-2.5 py-1 rounded-full bg-white/80 text-blue-500 backdrop-blur-sm">
                    近くのお店
                  </span>
                </div>

                {/* ジャンル名 */}
                <h2
                  className="text-2xl font-semibold text-gray-900 text-center mb-3"
                  style={{ letterSpacing: "0.08em", lineHeight: 1 }}
                >
                  {decidedGenre}
                </h2>

                {/* 説明文 */}
                <p className="text-sm text-gray-500 leading-relaxed text-left mb-3">
                  今夜は近くの{decidedGenre}はいかがでしょう。
                </p>

                {/* Google Maps リンク */}
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-500 transition-colors"
                >
                  Google Maps で開く →
                </a>
              </div>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => window.open(mapsUrl, "_blank")}
                className="w-full bg-gray-900 hover:bg-gray-700 text-white rounded-2xl py-4 text-sm font-medium transition-colors"
              >
                Google Maps で見る
              </button>
              <button
                onClick={handleDecide}
                className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-4 text-sm font-medium transition-colors"
              >
                もう一度決める
              </button>
              <button
                onClick={resetDecide}
                className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-4 text-sm font-medium transition-colors"
              >
                トップに戻る
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (view === "decide" && decidedMeal) {
    const cookpadUrl = `https://cookpad.com/search/${encodeURIComponent(decidedMeal.name)}`;
    const formattedName = decidedMeal.name.replace(/＋/g, " ・ ");
    return (
      <main className="h-[100dvh] bg-white flex flex-col items-center justify-center px-6 py-8 overflow-hidden">
        <div className="w-full max-w-md">
          <button
            onClick={resetDecide}
            className="text-sm text-gray-400 hover:text-gray-600 mb-5 flex items-center gap-1.5 transition-colors"
          >
            ← 戻る
          </button>
          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-3">今夜のごはんは…</p>
            <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_4px_40px_rgba(0,0,0,0.08)] mb-4">
              <div className="p-4">
                {/* 料理画像 + カテゴリバッジ */}
                <div className="relative mb-3">
                  <MealImage name={decidedMeal.name} image={decidedMeal.image} />
                  <span className={`absolute top-2 left-2 text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm ${BADGE_COLOR[decidedMeal.category]}`}>
                    {BADGE_LABEL[decidedMeal.category]}
                  </span>
                </div>

                {/* 料理名 */}
                <ScaledMealTitle name={formattedName} />

                {/* 説明文 */}
                <p className="text-sm text-gray-500 leading-relaxed text-left mb-3">
                  {decidedMeal.description}
                </p>

                {/* レシピリンク（自炊のみ） */}
                {decidedMeal.category === "cook" && (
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
            <div className="space-y-3">
              <button
                onClick={handleDecide}
                className="w-full bg-gray-900 hover:bg-gray-700 text-white rounded-2xl py-4 text-sm font-medium transition-colors"
              >
                もう一度決める
              </button>
              <button
                onClick={resetDecide}
                className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-4 text-sm font-medium transition-colors"
              >
                トップに戻る
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (view === "flow" && selectedCategory) {
    return (
      <ConditionalFlow
        category={selectedCategory}
        onBack={() => setView("home")}
      />
    );
  }

  const cards = [
    { id: "decide", icon: Sparkles, title: "今夜は委ねる", primary: true },
    { id: "cook", icon: ChefHat, title: "自炊する", primary: false },
    { id: "nearby", icon: MapPin, title: "近くのお店", primary: false },
    { id: "convenience", icon: Store, title: "コンビニ", primary: false },
  ];

  const categoryMap: Record<string, Category> = {
    cook: "cook",
    convenience: "convenience",
  };

  return (
    <main className="h-[100dvh] bg-white flex flex-col items-center justify-center px-6 py-8 overflow-hidden">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-10">
          <h1 className="font-serif text-5xl tracking-tight">
            <span className="font-semibold text-gray-900">Solo Dinner </span>
            <span className="italic font-light tracking-wide text-slate-400">
              Decider
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() =>
                  card.id === "decide"
                    ? handleDecide()
                    : card.id === "nearby"
                    ? handleNearby()
                    : handleCategorySelect(categoryMap[card.id])
                }
                className={`rounded-3xl px-5 py-8 md:px-7 md:py-10 flex flex-col items-center text-center hover:-translate-y-1 transition-all duration-200 ${
                  card.primary
                    ? "bg-blue-50 border border-blue-200 shadow-[0_2px_24px_rgba(99,130,255,0.12)] hover:shadow-[0_6px_40px_rgba(99,130,255,0.2)]"
                    : "bg-white border border-gray-100 shadow-[0_2px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_40px_rgba(0,0,0,0.1)]"
                }`}
              >
                <Icon
                  size={28}
                  className={`mb-4 ${card.primary ? "text-blue-400" : "text-gray-500"}`}
                  strokeWidth={1.5}
                />
                <p className={`font-medium text-base ${card.primary ? "text-blue-900" : "text-gray-800"}`}>
                  {card.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
