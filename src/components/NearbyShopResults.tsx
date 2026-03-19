"use client";

import { useEffect, useState } from "react";
import { getCurrentLocation } from "@/lib/location";
import { searchNearbyShops, formatDistance, type Shop } from "@/lib/nearbyShops";
import MealImage from "@/components/MealImage";
import type { Mood, Budget, Energy } from "@/data/meals";

// ── 型 ────────────────────────────────────────────────

interface Props {
  mood: Mood;
  budget: Budget;
  energy: Energy;
  notes: string;
  onRetry: () => void;
  onBack: () => void;
}

type Status =
  | { type: "locating" }
  | { type: "searching" }
  | { type: "error"; message: string }
  | { type: "success"; shops: Shop[]; lat: number; lng: number };

// ── 店カード ─────────────────────────────────────────

function ShopCard({ shop }: { shop: Shop }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_4px_40px_rgba(0,0,0,0.08)]">
      <div className="p-4">
        {/* ジャンル画像 + カテゴリバッジ */}
        <div className="relative mb-5">
          <MealImage genre={shop.genre} />
          <span className="absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full bg-white/80 text-blue-500 backdrop-blur-sm">
            近くのお店
          </span>
        </div>

        {/* 店名 */}
        <h2 className="text-2xl font-semibold text-gray-900 text-center mb-3 leading-tight">
          {shop.name}
        </h2>

        {/* ジャンル・距離 */}
        <div className="flex justify-center gap-2 mb-5">
          <span className="text-xs bg-gray-100 text-gray-600 rounded-full px-3 py-1">
            {shop.genre}
          </span>
          <span className="text-xs bg-gray-100 text-gray-600 rounded-full px-3 py-1">
            {formatDistance(shop.distanceMeters)}
          </span>
        </div>

        {/* 説明文 */}
        <p className="text-sm text-gray-500 leading-relaxed text-left mb-5">
          {shop.description}
        </p>

        {/* 地図リンク */}
        <a
          href={shop.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-500 transition-colors"
        >
          Google Maps で開く →
        </a>
      </div>
    </div>
  );
}

// ── ローディング表示 ──────────────────────────────────

function LoadingView({ status }: { status: "locating" | "searching" }) {
  return (
    <div className="py-20 text-center">
      <div className="inline-block w-8 h-8 border-2 border-gray-200 border-t-gray-500 rounded-full animate-spin mb-6" />
      <p className="text-sm text-gray-400">
        {status === "locating" ? "現在地を取得中..." : "近くのお店を検索中..."}
      </p>
    </div>
  );
}

// ── エラー表示 ────────────────────────────────────────

function ErrorView({ message, onRetry, onBack }: { message: string; onRetry: () => void; onBack: () => void }) {
  return (
    <div className="py-12 text-center">
      <p className="text-2xl mb-6">📍</p>
      <p className="text-sm text-gray-500 leading-relaxed mb-2 max-w-xs mx-auto">
        {message}
      </p>
      <div className="space-y-3 mt-10">
        <button
          onClick={onRetry}
          className="w-full bg-gray-900 hover:bg-gray-700 text-white rounded-2xl py-4 text-sm font-medium transition-colors"
        >
          再試行する
        </button>
        <button
          onClick={onBack}
          className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-4 text-sm font-medium transition-colors"
        >
          条件を変更する
        </button>
      </div>
    </div>
  );
}

// ── メインコンポーネント ──────────────────────────────

export default function NearbyShopResults({ mood, budget, energy, notes, onRetry, onBack }: Props) {
  const [status, setStatus] = useState<Status>({ type: "locating" });

  useEffect(() => {
    let cancelled = false;

    async function run() {
      // 1. 位置情報取得
      setStatus({ type: "locating" });
      const loc = await getCurrentLocation();

      if (cancelled) return;

      if (!loc.ok) {
        setStatus({ type: "error", message: loc.error });
        return;
      }

      // 2. 店検索
      setStatus({ type: "searching" });
      try {
        const shops = await searchNearbyShops({
          lat: loc.lat,
          lng: loc.lng,
          mood,
          budget,
          energy,
          notes,
        });

        if (cancelled) return;
        setStatus({ type: "success", shops, lat: loc.lat, lng: loc.lng });
      } catch {
        if (cancelled) return;
        setStatus({ type: "error", message: "お店の情報を取得できませんでした。電波の良い場所で再度お試しください。" });
      }
    }

    run();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (status.type === "locating" || status.type === "searching") {
    return <LoadingView status={status.type} />;
  }

  if (status.type === "error") {
    return <ErrorView message={status.message} onRetry={onRetry} onBack={onBack} />;
  }

  const { shops } = status;

  return (
    <div>
      <p className="text-xs tracking-widest text-gray-400 mb-8">近くのおすすめ</p>

      {!shops[0] ? (
        <p className="text-center text-gray-300 text-sm py-12">
          800m以内に飲食店が見つかりませんでした。
        </p>
      ) : (
        <div className="mb-10">
          <ShopCard shop={shops[0]} />
        </div>
      )}

      <div className="space-y-4">
        <button
          onClick={onRetry}
          className="w-full bg-gray-900 hover:bg-gray-700 text-white rounded-2xl py-5 text-sm font-medium transition-colors"
        >
          もう一度選ぶ
        </button>
        <button
          onClick={onBack}
          className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-2xl py-5 text-sm font-medium transition-colors"
        >
          トップに戻る
        </button>
      </div>
    </div>
  );
}
