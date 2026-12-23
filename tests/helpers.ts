import type { BoardDefinition } from "../src/data/board";
import { createBoardModel, type BoardModel } from "../src/domain/board-model";
import { search } from "../src/domain/search";

export type BoardProbe = {
  readonly model: BoardModel;
  readonly af: (pin: string, signal: string) => number | null | undefined;
  /** その位置につながっているもの。ピン名か配線の名前 */
  readonly at: (connector: `CN${number}`, pin: number) => string;
  readonly io: (code: string) => readonly string[];
  readonly disconnected: () => readonly string[];
  /** 検索で最初に出る行の、ピンや信号の名前 */
  readonly found: (query: string) => readonly string[];
};

export const probe = (board: BoardDefinition): BoardProbe => {
  const model = createBoardModel(board);
  return {
    model,
    af: (pin, signal) => model.mcuPin(pin).signals.find((s) => s.name === signal)?.af,
    at: (connector, pin) => {
      const net = model.locationByKey(`${connector}-${pin}`)?.net;
      if (net === undefined) throw new Error(`${connector} に ${pin} 番ピンがありません`);
      switch (net.kind) {
        case "io":
          return [net.pin, ...(net.shared ?? [])].join("/");
        case "fixed":
          return net.net;
        case "nc":
          return "NC";
      }
    },
    io: (code) => board.mcu.pins.map((p) => p.name).filter((name) => model.ioStructure(name) === code),
    disconnected: () => model.locations.filter((l) => l.disconnectedBy !== null).map((l) => l.key),
    found: (query) =>
      search(model, query).hits.map((hit) => {
        switch (hit.kind) {
          case "target":
            return hit.target.kind === "pin" ? hit.target.pin : hit.target.kind === "fixed" ? hit.target.net : "NC";
          case "connector":
            return hit.connector;
          case "signal":
            return hit.signal;
        }
      }),
  };
};
