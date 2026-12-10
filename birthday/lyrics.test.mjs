import assert from "node:assert/strict";
import test from "node:test";
import { LYRICS, lyricAt } from "./lyrics.mjs";

const SIMPLIFIED = ["乐", "亲", "爱", "个", "愿", "风", "写", "进", "岁", "欢"];

test("the intro and the ending instrumental have no subtitle", () => {
  assert.equal(lyricAt(0), "");
  assert.equal(lyricAt(15.74), "");
  assert.equal(lyricAt(166.5), "");
  assert.equal(lyricAt(180), "");
});

test("each sung line appears at its start and stays until the next", () => {
  for (let i = 0; i < LYRICS.length; i += 1) {
    const row = LYRICS[i];
    assert.equal(lyricAt(row.t), row.line);
    const next = LYRICS[i + 1];
    if (next && row.line) assert.equal(lyricAt(next.t - 0.01), row.line);
  }
});

test("the Chinese lines are traditional and match the song", () => {
  assert.equal(lyricAt(57), "生日快樂，親愛的你，");
  assert.equal(lyricAt(63), "願每個心願都如期；");
  assert.equal(lyricAt(68), "願溫柔的風陪著你，");
  assert.equal(lyricAt(73), "把幸福寫進新一歲裡。");
  assert.equal(lyricAt(130), "生日快樂，願你歡喜；");
  const chinese = LYRICS.map((row) => row.line).join("");
  for (const char of SIMPLIFIED) assert.equal(chinese.includes(char), false);
});

test("the final chorus keeps each language on its own line", () => {
  assert.equal(lyricAt(120), "Happy birthday, lovely you,");
  assert.equal(lyricAt(137), "Joyeux anniversaire, tous tes rêves,");
  assert.equal(lyricAt(145), "Feliz cumpleaños, stay shining through.");
  assert.equal(lyricAt(155), "Buon compleanno, dear one tonight,");
  assert.equal(lyricAt(160), "May love make every moment bright.");
});
