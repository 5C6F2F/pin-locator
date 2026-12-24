import { describe, expect, it } from "vitest";
import {
  ZOOM_MIN,
  baseScale,
  clampZoom,
  minZoom,
  narrowBaseScale,
  nudgeZoom,
  parseZoom,
  sliderToZoom,
  wheelRatio,
  zoomToSlider,
} from "../src/domain/zoom";
import { NUCLEO_32 } from "../src/layouts/nucleo32";
import { NUCLEO_64 } from "../src/layouts/nucleo64";
import { nucleo144 } from "../src/layouts/nucleo144";

const NUCLEO_144 = nucleo144({ stlink: { cx: 29, cy: 13.4, size: 10, leads: 0 }, separationY: null });

describe("100% の大きさ", () => {
  // 幅は 2560、1920、1536、1366 px の画面で、右の欄と余白を除いた図の枠
  const frames = [
    { width: 1928, height: 1225 },
    { width: 1288, height: 870 },
    { width: 1012, height: 655 },
    { width: 894, height: 575 },
  ];

  it.each([
    ["Nucleo-32", NUCLEO_32],
    ["Nucleo-64", NUCLEO_64],
  ] as const)("%s は、どの画面でも全体がほぼ枠に収まる", (_name, layout) => {
    const overflow = frames.map((frame) => {
      const scale = baseScale(layout, frame);
      return Math.max((scale * layout.viewBox.width) / frame.width, (scale * layout.viewBox.height) / frame.height);
    });
    expect(overflow.filter((ratio) => ratio > 1.01)).toEqual([]);
  });

  it("Nucleo-144 は枠の幅に合わせ、横にはみ出すのは 8% ほどまで", () => {
    const widths = frames.map((frame) => (baseScale(NUCLEO_144, frame) * NUCLEO_144.viewBox.width) / frame.width);
    expect(widths.filter((ratio) => ratio < 0.98 || ratio > 1.09)).toEqual([]);
  });

  it("Nucleo-144 も、50% にすれば全体が枠に収まる", () => {
    const heights = frames.map((frame) => (baseScale(NUCLEO_144, frame) * 0.5 * NUCLEO_144.viewBox.height) / frame.height);
    expect(heights.filter((ratio) => ratio > 1)).toEqual([]);
  });
});

describe("狭い画面の大きさ", () => {
  // 幅 320、390、768 px の画面で、余白を除いた図の枠
  const frames = [
    { width: 304, height: 440 },
    { width: 374, height: 659 },
    { width: 752, height: 803 },
  ];

  it.each([
    ["Nucleo-32", NUCLEO_32],
    ["Nucleo-64", NUCLEO_64],
    ["Nucleo-144", NUCLEO_144],
  ] as const)("%s は、100% では文字が読める大きさを保ち、いちばん小さくすると全体が収まる", (_name, layout) => {
    const { viewBox, minScale } = layout;
    frames.forEach((frame) => {
      const base = narrowBaseScale(layout, frame.width);
      expect(base).toBeGreaterThanOrEqual(minScale.narrow);
      const min = minZoom(layout, frame, base);
      expect(min).toBeLessThanOrEqual(ZOOM_MIN);
      expect(viewBox.width * base * min).toBeLessThanOrEqual(frame.width + 0.001);
      expect(viewBox.height * base * min).toBeLessThanOrEqual(frame.height + 0.001);
    });
  });

  it("下限が 50% より小さくても、スライダーの左端と中央と右端にそろう", () => {
    expect([-1, 0, 1].map((position) => sliderToZoom(position, 0.35))).toEqual([0.35, 1, 2]);
    expect([0.35, 1, 2].map((zoom) => zoomToSlider(zoom, 0.35))).toEqual([-1, 0, 1]);
    expect(sliderToZoom(zoomToSlider(0.6, 0.35), 0.35)).toBeCloseTo(0.6, 10);
  });
});

describe("スライダー", () => {
  const toZoom = (position: number): number => sliderToZoom(position, ZOOM_MIN);

  it("左端・中央・右端が 50%・100%・200%", () => {
    expect([-1, 0, 1].map(toZoom)).toEqual([0.5, 1, 2]);
    expect([0.5, 1, 2].map((zoom) => zoomToSlider(zoom, ZOOM_MIN))).toEqual([-1, 0, 1]);
  });

  it("丸の近くは丸の値にそろい、離れると連続して変わる", () => {
    expect([-0.93, -0.05, 0.08, 0.95].map(toZoom)).toEqual([0.5, 1, 1, 2]);
    expect(toZoom(0.5)).toBeCloseTo(1.414, 3);
    expect(toZoom(0.51)).toBeGreaterThan(toZoom(0.5));
  });

  it("矢印キーで丸から離れられ、10 回で隣の丸にちょうど着き、端で止まる", () => {
    const press = (zoom: number, direction: 1 | -1, times: number): number =>
      Array.from({ length: times }).reduce<number>((current) => nudgeZoom(current, direction, ZOOM_MIN), zoom);
    expect(press(1, 1, 1)).toBeCloseTo(1.072, 3);
    expect(press(1, 1, 10)).toBe(2);
    expect(press(1, -1, 10)).toBe(0.5);
    expect(press(2, 1, 3)).toBe(2);
  });

  it("保存した値は、使える数だけ読み、その画面の下限にそろえる", () => {
    expect(["0.35", "0.5", "1.25", "2"].map(parseZoom)).toEqual([0.35, 0.5, 1.25, 2]);
    expect(["", " ", "wide", "0", "-1", "2.1", "NaN", "Infinity"].map(parseZoom)).toEqual(Array(8).fill(null));
    expect(clampZoom(0.35, ZOOM_MIN)).toBe(ZOOM_MIN);
  });
});

describe("ピンチと、Ctrl を押しながらのスクロール", () => {
  const turn = (zoom: number, deltas: readonly number[], gesture: "pinch" | "scroll"): number =>
    deltas.reduce((current, delta) => clampZoom(current * wheelRatio(delta, gesture), ZOOM_MIN), zoom);

  it("マウスのホイールは 1 目盛りで 2 割ほど変わる。上に回すと拡大", () => {
    expect(turn(1, [-100], "scroll")).toBeCloseTo(1.221, 3);
    expect(turn(1, [100], "scroll")).toBeCloseTo(0.819, 3);
  });

  it("1 目盛りを細かく分けて送るホイールでも、変わる量は同じ", () => {
    expect(turn(1, Array(8).fill(-15), "scroll")).toBeCloseTo(turn(1, [-120], "scroll"), 10);
  });

  it("ピンチは、広げた比のとおりに変わる", () => {
    const spread = Array.from({ length: 30 }, () => (-100 * Math.log(1.5)) / 30);
    expect(turn(1, spread, "pinch")).toBeCloseTo(1.5, 10);
  });

  it("行って戻ると元の大きさに戻り、端で止まる", () => {
    expect(turn(1, [-8, -8, 8, 8], "pinch")).toBeCloseTo(1, 10);
    expect(turn(1, Array(20).fill(-100), "scroll")).toBe(2);
    expect(turn(1, Array(20).fill(100), "scroll")).toBe(0.5);
  });

  it("大きな回転をピンチと取り違えても、一度に飛ばない", () => {
    expect(turn(1, [-120], "pinch")).toBeCloseTo(1.221, 3);
  });
});
