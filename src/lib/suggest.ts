/**
 * 提案ロジック
 *
 * 設計方針:
 *  - データ（meals）とロジック（この関数）を完全分離
 *  - ロジック内に料理名を直接書かない
 *  - 将来の AI 対応: SuggestFn 型を維持したまま非同期実装に差し替え可能
 */

import { meals } from "@/data/meals";
import type { Category, Meal, Mood, Budget, Energy } from "@/data/meals";

// ── 型定義 ────────────────────────────────────────────

export interface SuggestParams {
  category: Category;
  mood: Mood;
  budget: Budget;
  energy: Energy;
  notes: string;
}

/** AI実装に差し替え可能な関数型 */
export type SuggestFn = (params: SuggestParams) => Meal | null;

// ── notes キーワード抽出 ──────────────────────────────

const KEYWORD_RULES: { pattern: RegExp; tag: string }[] = [
  { pattern: /卵|たまご/,                         tag: "卵"   },
  { pattern: /麺|めん|うどん|そば|ラーメン|パスタ/, tag: "麺"   },
  { pattern: /野菜|やさい|ベジ|サラダ/,            tag: "野菜" },
  { pattern: /辛|から|スパイシー|キムチ|担々/,     tag: "辛い" },
  { pattern: /魚|さかな|シーフード|鮭|さば/,       tag: "魚"   },
  { pattern: /肉|にく|ミート|チキン|ポーク/,       tag: "肉"   },
];

function extractTags(notes: string): string[] {
  if (!notes.trim()) return [];
  return KEYWORD_RULES
    .filter(({ pattern }) => pattern.test(notes))
    .map(({ tag }) => tag);
}

// ── スコアリング ──────────────────────────────────────

/**
 * メニュー名と説明文に対してキーワードがマッチするか採点する。
 * ロジック内に料理名は書かず、すべてデータから判定する。
 */
function scoreKeywords(meal: Meal, tags: string[]): number {
  if (tags.length === 0) return 0;
  const text = `${meal.name} ${meal.description}`;
  return tags.reduce((acc, tag) => {
    const rule = KEYWORD_RULES.find((r) => r.tag === tag);
    return rule && rule.pattern.test(text) ? acc + 1 : acc;
  }, 0);
}

/**
 * 条件ごとのスコア（各 +3）:
 *   mood   : meal.mood.includes(selectedMood)
 *   budget : meal.budget.includes(selectedBudget)
 *   energy : meal.energy.includes(selectedEnergy)
 * + notes キーワードの一致数（各 +1）
 */
function scoreMeal(meal: Meal, params: SuggestParams, tags: string[]): number {
  let score = 0;
  if (meal.mood.includes(params.mood))     score += 3;
  if (meal.budget.includes(params.budget)) score += 3;
  if (meal.energy.includes(params.energy)) score += 3;
  score += scoreKeywords(meal, tags);
  return score;
}

// ── メイン提案関数 ────────────────────────────────────

export const suggest: SuggestFn = (params) => {
  const tags = extractTags(params.notes);

  // Step 1: カテゴリで絞り込み（ロジック内に料理名を書かない）
  const pool = meals.filter((m) => m.category === params.category);
  if (pool.length === 0) return null;

  // Step 2: スコアリング
  const scored = pool.map((meal) => ({
    meal,
    score: scoreMeal(meal, params, tags),
  }));

  // Step 3: 最高スコアの候補を抽出
  const maxScore = Math.max(...scored.map((s) => s.score));
  const topCandidates = scored
    .filter((s) => s.score === maxScore)
    .map((s) => s.meal);

  // Step 4: 上位候補からランダムで 1 件だけ提案
  return topCandidates[Math.floor(Math.random() * topCandidates.length)];
};
