import type { Location } from "./locations";

/** 図のうち画面に見えている、縦の範囲（mm） */
export type VerticalRange = { readonly top: number; readonly bottom: number };

type Place = Pick<Location, "y">;

/** 見えている範囲の上と下に隠れている位置。どちらも、見えている範囲に近い順に並べる */
export const hiddenPlaces = <L extends Place>(
  places: readonly L[],
  { top, bottom }: VerticalRange,
): { readonly above: readonly L[]; readonly below: readonly L[] } => ({
  above: places.filter((p) => p.y < top).sort((a, b) => b.y - a.y),
  below: places.filter((p) => p.y > bottom).sort((a, b) => a.y - b.y),
});

/** ピンのある範囲の中央。拡大した図を最初に開いたとき、ここを枠の中央に置く */
export const middleOf = (places: readonly Place[]): number => {
  const ys = places.map((p) => p.y);
  return (Math.min(...ys) + Math.max(...ys)) / 2;
};
