/**
 * 近くのお店検索ロジック — OpenStreetMap Overpass API 版
 *
 * 有料APIを使わず、Overpass APIで半径800m以内の飲食店を取得。
 * 取得した候補からランダムで1件を提案する。
 */

import type { Mood, Budget, Energy } from "@/data/meals";

// ── 型定義 ────────────────────────────────────────────

export interface Shop {
  id: string;
  name: string;
  genre: string;
  description: string;
  distanceMeters: number;
  mapsUrl: string;
}

export interface NearbySearchParams {
  lat: number;
  lng: number;
  mood: Mood;
  budget: Budget;
  energy: Energy;
  notes: string;
}

// ── ジャンルマッピング ────────────────────────────────

/** OSM amenity タグ → 日本語ラベル */
const AMENITY_LABEL: Record<string, string> = {
  restaurant: "レストラン",
  fast_food:  "ファストフード",
  cafe:       "カフェ",
};

/** OSM cuisine タグ → 日本語ラベル（セミコロン区切りの先頭を使用） */
const CUISINE_LABEL: Record<string, string> = {
  ramen:      "ラーメン",
  sushi:      "寿司",
  japanese:   "和食",
  chinese:    "中華",
  italian:    "イタリアン",
  french:     "フレンチ",
  korean:     "韓国料理",
  thai:       "タイ料理",
  indian:     "インド料理",
  burger:     "ハンバーガー",
  pizza:      "ピザ",
  curry:      "カレー",
  udon:       "うどん",
  soba:       "そば",
  tonkatsu:   "とんかつ",
  yakiniku:   "焼肉",
  tempura:    "天ぷら",
  seafood:    "海鮮",
  sashimi:    "海鮮",
  sandwich:   "サンドイッチ",
  noodle:     "麺料理",
  asian:      "アジア料理",
  american:   "アメリカン",
  mexican:    "メキシカン",
  izakaya:    "居酒屋",
  barbecue:   "バーベキュー",
  steak:      "ステーキ",
  shabu:      "しゃぶしゃぶ",
  yakitori:   "焼き鳥",
};

function getGenre(tags: Record<string, string>): string {
  if (tags.cuisine) {
    const primary = tags.cuisine.split(";")[0].trim().toLowerCase();
    if (CUISINE_LABEL[primary]) return CUISINE_LABEL[primary];
  }
  return AMENITY_LABEL[tags.amenity] ?? "飲食店";
}

function getDisplayName(tags: Record<string, string>, genre: string): string {
  return tags.name ?? tags["name:ja"] ?? `近くの${genre}`;
}

function getDescription(tags: Record<string, string>, genre: string): string {
  const notes: string[] = [];
  if (tags.takeaway === "yes" || tags.takeaway === "only") notes.push("テイクアウト可");
  if (tags.delivery  === "yes") notes.push("デリバリー対応");
  if (notes.length > 0) return notes.join(" / ");
  return `近くで見つかった${genre}です。`;
}

// ── 距離計算 ──────────────────────────────────────────

function calcDistance(
  lat1: number, lon1: number,
  lat2: number, lon2: number
): number {
  const R = 6371000;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function formatDistance(meters: number): string {
  if (meters < 100)  return "徒歩1分以内";
  if (meters < 1000) return `${meters}m（徒歩約${Math.ceil(meters / 80)}分）`;
  return `${(meters / 1000).toFixed(1)}km（徒歩約${Math.ceil(meters / 80)}分）`;
}

// ── Google Maps URL ───────────────────────────────────

function buildMapsUrl(name: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`;
}

// ── Overpass API ─────────────────────────────────────

interface OverpassElement {
  id: number;
  lat: number;
  lon: number;
  tags?: Record<string, string>;
}

interface OverpassResponse {
  elements: OverpassElement[];
}

const OVERPASS_URL = "https://overpass-api.de/api/interpreter";
const RADIUS_METERS = 800;

/**
 * Overpass APIで現在地周辺の飲食店を取得し、ランダムで1件返す。
 * 有料APIは一切使用しない。
 */
export async function searchNearbyShops(
  params: NearbySearchParams
): Promise<Shop[]> {
  const { lat, lng } = params;

  const query = [
    "[out:json][timeout:15];",
    "(",
    `  node["amenity"="restaurant"](around:${RADIUS_METERS},${lat},${lng});`,
    `  node["amenity"="fast_food"](around:${RADIUS_METERS},${lat},${lng});`,
    `  node["amenity"="cafe"](around:${RADIUS_METERS},${lat},${lng});`,
    ");",
    "out body;",
  ].join("");

  const res = await fetch(
    `${OVERPASS_URL}?data=${encodeURIComponent(query)}`
  );
  if (!res.ok) throw new Error(`Overpass API error: ${res.status}`);

  const data: OverpassResponse = await res.json();
  const nodes = data.elements.filter((e) => e.tags);

  if (nodes.length === 0) return [];

  // ランダムで1件選択
  const picked = nodes[Math.floor(Math.random() * nodes.length)];
  const tags  = picked.tags!;
  const genre = getGenre(tags);
  const name  = getDisplayName(tags, genre);

  return [
    {
      id:             String(picked.id),
      name,
      genre,
      description:    getDescription(tags, genre),
      distanceMeters: calcDistance(lat, lng, picked.lat, picked.lon),
      mapsUrl:        buildMapsUrl(name),
    },
  ];
}
