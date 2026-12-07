import type { Migration } from "./index";

// SQL の決まりは src/server/store/migrate.ts の冒頭と同じ（tests/migrations.test.ts が確かめる）
export const m004: Migration = {
  version: 4,
  name: "reset_first_set",
  sql: `
-- q001 から q300 は合格に要る連続回数を3回から5回に上げた。そのため、この300問の連続合格の進み具合だけを0に戻す（行が無い＝連続0回・未クリア）
-- 消すのは instant_progress の q001 から q300 の行だけ。全員分（1人用もお試しの名前も）。問題のIDはゼロ埋め3桁なので文字の範囲で取れる
-- 残すもの：回答の記録（instant_attempts）・出題（instant_sessions）・回答の件数と平均（instant_meta）・設定・q301 以降の進み具合
DELETE FROM instant_progress WHERE question_id BETWEEN 'q001' AND 'q300';
`,
};
