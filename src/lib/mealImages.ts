/**
 * 料理名・ジャンル → 絵文字 のマッピング
 *
 * 画像は meals.image フィールドに直接パスを指定する方式に変更。
 * 画像がない場合のフォールバック用絵文字のみを提供する。
 */

// ── 料理名 → 絵文字 ───────────────────────────────────

const NAME_EMOJI_RULES: { pattern: RegExp; emoji: string }[] = [
  { pattern: /ラーメン|担々麺|つけ麺/,                               emoji: "🍜" },
  { pattern: /うどん/,                                               emoji: "🍜" },
  { pattern: /そば/,                                                 emoji: "🍜" },
  { pattern: /そうめん/,                                             emoji: "🍜" },
  { pattern: /焼きそば/,                                             emoji: "🍜" },
  { pattern: /パスタ|スパゲティ|ペペロンチーノ|ナポリタン|カルボナーラ|ちゃんぽん/, emoji: "🍝" },
  { pattern: /カレー/,                                               emoji: "🍛" },
  { pattern: /チャーハン|炒飯|ガーリックライス|キムチ炒飯/,           emoji: "🍚" },
  { pattern: /親子丼/,                                               emoji: "🍚" },
  { pattern: /牛丼/,                                                 emoji: "🍚" },
  { pattern: /豚丼|豚キムチ|豚バラ|鶏そぼろ/,                        emoji: "🍚" },
  { pattern: /カツ丼/,                                               emoji: "🍱" },
  { pattern: /天丼/,                                                 emoji: "🍱" },
  { pattern: /海鮮丼|海鮮/,                                          emoji: "🐟" },
  { pattern: /ハンバーグ/,                                           emoji: "🥩" },
  { pattern: /ステーキ/,                                             emoji: "🥩" },
  { pattern: /唐揚げ|から揚げ/,                                      emoji: "🍗" },
  { pattern: /焼肉/,                                                 emoji: "🥩" },
  { pattern: /とんかつ|チキン南蛮/,                                   emoji: "🍗" },
  { pattern: /焼き魚|鮭|さば|白身魚|ムニエル|西京/,                   emoji: "🐟" },
  { pattern: /アクアパッツァ/,                                        emoji: "🐟" },
  { pattern: /オムライス/,                                           emoji: "🍳" },
  { pattern: /目玉焼き|卵かけご飯|茶碗蒸し/,                         emoji: "🥚" },
  { pattern: /サラダ/,                                               emoji: "🥗" },
  { pattern: /豆腐|冷奴|チャンプルー/,                               emoji: "🍱" },
  { pattern: /おにぎり/,                                             emoji: "🍙" },
  { pattern: /弁当/,                                                 emoji: "🍱" },
  { pattern: /サラダチキン/,                                         emoji: "🍗" },
  { pattern: /肉じゃが/,                                             emoji: "🍲" },
  { pattern: /鍋|豚汁/,                                              emoji: "🍲" },
  { pattern: /天ぷら/,                                               emoji: "🍤" },
  { pattern: /野菜|温野菜|おひたし/,                                  emoji: "🥦" },
  { pattern: /納豆/,                                                 emoji: "🫘" },
  { pattern: /焼き鳥/,                                               emoji: "🍢" },
  { pattern: /ホットドッグ|サンドイッチ/,                             emoji: "🥪" },
  { pattern: /スープ/,                                               emoji: "🍵" },
];

// ── 近くのお店ジャンル → 絵文字 ──────────────────────

const GENRE_EMOJI_MAP: Record<string, string> = {
  ラーメン:   "🍜",
  定食:       "🍱",
  カレー:     "🍛",
  うどん:     "🍜",
  そば:       "🍜",
  中華:       "🥡",
  焼肉:       "🥩",
  カフェ:     "☕",
  // OSM由来のジャンルラベル
  レストラン:     "🍽️",
  ファストフード:  "🍔",
  寿司:           "🍣",
  和食:           "🍱",
  イタリアン:     "🍝",
  フレンチ:       "🥂",
  韓国料理:       "🥘",
  タイ料理:       "🍜",
  インド料理:     "🍛",
  ハンバーガー:   "🍔",
  ピザ:           "🍕",
  とんかつ:       "🍗",
  しゃぶしゃぶ:   "🍲",
  焼き鳥:         "🍢",
  居酒屋:         "🍢",
  ステーキ:       "🥩",
  海鮮:           "🐟",
};

// ── エクスポート ──────────────────────────────────────

export function getMealEmoji(name: string): string {
  for (const rule of NAME_EMOJI_RULES) {
    if (rule.pattern.test(name)) return rule.emoji;
  }
  return "🍽️";
}

export function getGenreEmoji(genre: string): string {
  return GENRE_EMOJI_MAP[genre] ?? "🍽️";
}
