import { describe, expect, it } from "vitest";
import { WHEEL_AT_REST, shiftZoom, turnWheel, zoomScales, type ZoomDirection } from "../src/domain/zoom";
import { NUCLEO_32 } from "../src/layouts/nucleo32";
import { NUCLEO_64 } from "../src/layouts/nucleo64";
import { nucleo144 } from "../src/layouts/nucleo144";

const NUCLEO_144 = nucleo144({ stlink: { cx: 29, cy: 13.4, size: 10, leads: 0 }, separationY: null });

describe("図の大きさの段階", () => {
  it("3 段階を 1 つずつ動き、端で止まる", () => {
    expect(shiftZoom("whole", "in")).toBe("wide");
    expect(shiftZoom("wide", "in")).toBe("max");
    expect(shiftZoom("max", "in")).toBe("max");
    expect(shiftZoom("max", "out")).toBe("wide");
    expect(shiftZoom("whole", "out")).toBe("whole");
  });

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
    ["Nucleo-144", NUCLEO_144],
  ] as const)("%s は、どの画面でも段階ごとにはっきり大きくなる", (_name, layout) => {
    const ratios = frames.map((frame) => {
      const { whole, wide, max } = zoomScales(layout, frame);
      return [wide / whole, max / wide];
    });
    expect(ratios.flat().filter((ratio) => ratio < 1.07)).toEqual([]);
  });

  it("Nucleo-144 の拡大は枠の幅に合わせ、横にはみ出すのは 8% ほどまで", () => {
    const overflow = frames.map((frame) => (zoomScales(NUCLEO_144, frame).wide * NUCLEO_144.viewBox.width) / frame.width);
    expect(overflow.filter((ratio) => ratio > 1.09)).toEqual([]);
  });
});

describe("Ctrl を押しながらのスクロール", () => {
  /** [時刻, 回転の量] を順に送り、動いた向きを並べる */
  const moves = (events: readonly (readonly [at: number, delta: number])[]): readonly ZoomDirection[] =>
    events.reduce<{ readonly state: typeof WHEEL_AT_REST; readonly moved: readonly ZoomDirection[] }>(
      ({ state, moved }, [at, delta]) => {
        const next = turnWheel(state, { at, delta });
        return { state: next.state, moved: next.direction === null ? moved : [...moved, next.direction] };
      },
      { state: WHEEL_AT_REST, moved: [] },
    ).moved;

  it("マウスのホイールは 1 目盛りで 1 段階。上に回すと拡大", () => {
    expect(moves([[1000, -100]])).toEqual(["in"]);
    expect(moves([[1000, 100]])).toEqual(["out"]);
    expect(moves([[1000, -120], [1400, -120]])).toEqual(["in", "in"]);
  });

  it("1 目盛りを細かく分けて送るホイールでも、1 段階だけ動く", () => {
    expect(moves(Array.from({ length: 8 }, (_, i) => [1000 + i * 10, -15] as const))).toEqual(["in"]);
  });

  it("ピンチの小さな値は、たまってから 1 段階動く", () => {
    expect(moves([[1000, -8], [1016, -8]])).toEqual([]);
    expect(moves(Array.from({ length: 6 }, (_, i) => [1000 + i * 16, -8] as const))).toEqual(["in"]);
  });

  it("間が空いたときや逆に回したときは、数え直す", () => {
    expect(moves([[1000, -30], [2000, -30]])).toEqual([]);
    expect(moves([[1000, -30], [1050, 30]])).toEqual([]);
  });
});
