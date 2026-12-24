import { describe, expect, it } from "vitest";
import { NUCLEO_H723ZG } from "../nucleo-h723zg/board";
import { createBoardModel } from "../src/domain/board-model";
import { hiddenPlaces, middleOf } from "../src/domain/visibility";

describe("枠の外に隠れたピン", () => {
  const places = [10, 20, 30, 40, 50].map((y) => ({ y }));

  it("見えている範囲に近い順に、上と下に分ける", () => {
    expect(hiddenPlaces(places, { top: 25, bottom: 35 })).toEqual({
      above: [{ y: 20 }, { y: 10 }],
      below: [{ y: 40 }, { y: 50 }],
    });
  });

  it("端にちょうど重なるピンは、見えているものとして数えない", () => {
    expect(hiddenPlaces(places, { top: 10, bottom: 50 })).toEqual({ above: [], below: [] });
  });

  it("元の並びを変えない", () => {
    hiddenPlaces(places, { top: 45, bottom: 60 });
    expect(places.map((p) => p.y)).toEqual([10, 20, 30, 40, 50]);
  });
});

it("Nucleo-144 で最初に見せる中央は、35 段のモルフォコネクタの 18 段目", () => {
  const { locations } = createBoardModel(NUCLEO_H723ZG);
  const row18 = locations.find((l) => l.key === "CN11-35");
  expect(middleOf(locations)).toBeCloseTo(row18?.y ?? Number.NaN);
});
