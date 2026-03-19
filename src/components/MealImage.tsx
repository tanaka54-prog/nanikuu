"use client";

import { useState } from "react";
import { getMealEmoji, getGenreEmoji } from "@/lib/mealImages";

interface Props {
  /** 料理名（絵文字フォールバック用） */
  name?: string;
  /** 店ジャンル（近くのお店用） */
  genre?: string;
  /** meals.image から渡す静的画像パス */
  image?: string;
  /** カード内上部に配置する場合 true（角丸を上だけにする） */
  topOfCard?: boolean;
}

/**
 * 料理画像を表示するコンポーネント。
 * image パスが渡された場合はそれを表示し、
 * ない場合または読み込み失敗時は default 画像→絵文字の順でフォールバックする。
 */
export default function MealImage({ name, genre, image, topOfCard = false }: Props) {
  const [failed, setFailed] = useState(false);

  const radiusClass = topOfCard
    ? "rounded-t-3xl rounded-b-none"
    : "rounded-2xl";

  const primarySrc = image ?? "/meals/default.svg";

  if (!failed) {
    return (
      <div
        className={`w-full overflow-hidden ${radiusClass}`}
        style={{ aspectRatio: "4/3" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={primarySrc}
          alt={name ?? genre ?? "料理"}
          className="w-full h-full object-cover"
          onError={() => setFailed(true)}
          loading="lazy"
        />
      </div>
    );
  }

  const emoji = genre
    ? getGenreEmoji(genre)
    : name
    ? getMealEmoji(name)
    : "🍽️";

  return (
    <div
      className={`w-full bg-gray-50 flex items-center justify-center ${radiusClass}`}
      style={{ aspectRatio: "4/3" }}
    >
      <span style={{ fontSize: "4rem", lineHeight: 1 }}>{emoji}</span>
    </div>
  );
}
