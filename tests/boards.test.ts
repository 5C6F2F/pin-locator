import { describe, expect, it } from "vitest";
import { NUCLEO_F207ZG } from "../nucleo-f207zg/board";
import { NUCLEO_F446RE } from "../nucleo-f446re/board";
import { NUCLEO_G431KB } from "../nucleo-g431kb/board";
import { NUCLEO_H723ZG } from "../nucleo-h723zg/board";
import { NUCLEO_H753ZI } from "../nucleo-h753zi/board";
import type { Note } from "../src/data/board";
import { createBoardModel } from "../src/domain/board-model";
import { search } from "../src/domain/search";

/** どのボードにも当てはまる約束。ボードを足したらここに加える */
const BOARDS = [NUCLEO_G431KB, NUCLEO_F446RE, NUCLEO_F207ZG, NUCLEO_H723ZG, NUCLEO_H753ZI];

describe.each(BOARDS.map((board) => [board.name, board] as const))("%s", (_name, board) => {
  const model = createBoardModel(board);

  it("コネクタとレイアウトが過不足なく対応している", () => {
    expect(board.connectors.map((c) => c.id).toSorted()).toEqual(board.layout.connectors.map((c) => c.id).toSorted());
  });

  it("ピンの位置が重ならず、基板の中に収まっている", () => {
    const places = model.locations.map((l) => `${l.x.toFixed(2)},${l.y.toFixed(2)}`);
    expect(new Set(places).size).toBe(places.length);
    const { width, height } = board.layout.size;
    expect(model.locations.filter((l) => l.x < 0 || l.x > width || l.y < 0 || l.y > height)).toEqual([]);
  });

  it("未接続と書いた位置が実在し、マイコンのピンの位置である", () => {
    const kinds = Object.keys(board.disconnected).map((key) => model.locations.find((l) => l.key === key)?.net.kind);
    expect(kinds.filter((kind) => kind !== "io")).toEqual([]);
  });

  it("すべてのピンに I/O の種類の説明がある", () => {
    expect(() => board.mcu.pins.map((p) => model.ioInfo(p.name))).not.toThrow();
  });

  it("電源などの配線は、どれもコネクタのどこかに出ている", () => {
    const unused = Object.keys(board.fixedNets).filter(
      (name) => model.locationsOf({ kind: "fixed", net: name }).length === 0,
    );
    expect(unused).toEqual([]);
  });

  it("検索の例は、どれも何かに当たる", () => {
    expect([...board.examples, ...board.filters].filter((q) => search(model, q).status !== "found")).toEqual([]);
  });

  it("図のコネクタを押すと、信号名の付いたピンだけが光る", () => {
    const hits = board.ports.map((port) => [port.id, search(model, port.query).hits] as const);
    expect(hits.filter(([, list]) => list.length === 0).map(([id]) => id)).toEqual([]);
    expect(hits.flatMap(([, list]) => list).filter((hit) => hit.kind !== "target" || hit.signal === undefined)).toEqual([]);
  });

  it("説明の名前は、アイコンの横に収まる短さである", () => {
    const notes: readonly Note[] = [
      ...Object.values(board.pinNotes).flatMap((list) => list ?? []),
      ...Object.values(board.fixedNets).flatMap((info) => info.notes),
    ];
    // 全角を 1、半角を 0.5 と数える
    const width = (s: string): number => [...s].reduce((sum, ch) => sum + (ch.charCodeAt(0) > 0xff ? 1 : 0.5), 0);
    expect(notes.map((n) => n.label).filter((label) => width(label) > 14)).toEqual([]);
  });
});
