import type { BoardDefinition, ConnectorId, IoStructure, LocationKey, McuPin, Net, Target } from "../data/board";
import { categoryOf, type Category } from "./categories";
import { locationsOfBoard, type Location } from "./locations";

export type SignalPin = { readonly pin: string; readonly af: number | null };

export type SignalIndexEntry = {
  readonly name: string;
  readonly compact: string;
  readonly tokens: readonly string[];
  readonly category: Category;
  readonly pins: readonly SignalPin[];
};

/** ボードのデータと、検索や描画のたびに作り直さなくて済む索引 */
export type BoardModel = {
  readonly board: BoardDefinition;
  readonly locations: readonly Location[];
  readonly signals: readonly SignalIndexEntry[];
  readonly locationByKey: (key: LocationKey) => Location | undefined;
  readonly locationsOf: (target: Target) => readonly Location[];
  readonly locationsOfPin: (pin: string) => readonly Location[];
  readonly arduinoNamesOfPin: (pin: string) => readonly string[];
  readonly connectorSize: (id: ConnectorId) => number;
  readonly isMcuPinName: (value: string) => boolean;
  readonly mcuPin: (name: string) => McuPin;
  readonly ioStructure: (name: string) => string;
  readonly ioInfo: (name: string) => IoStructure;
};

/** 区切り（空白、_、-）を落として比べやすくする */
export const compact = (s: string): string => s.replace(/[\s_-]/g, "");

const naturalCompare = (a: string, b: string): number => a.localeCompare(b, "en", { numeric: true });

const signalIndex = (pins: readonly McuPin[]): readonly SignalIndexEntry[] => {
  const grouped = Map.groupBy(
    pins.flatMap((pin) => pin.signals.map((s) => ({ name: s.name, pin: pin.name, af: s.af }))),
    (s) => s.name,
  );
  return [...grouped.entries()]
    .map(([name, list]) => ({
      name,
      compact: compact(name),
      tokens: name.split(/[_-]/),
      category: categoryOf(name),
      pins: list.map(({ pin, af }) => ({ pin, af })),
    }))
    .sort((a, b) => naturalCompare(a.name, b.name));
};

export const createBoardModel = (board: BoardDefinition): BoardModel => {
  const locations = locationsOfBoard(board);
  const byKey: ReadonlyMap<LocationKey, Location> = new Map(locations.map((l) => [l.key, l]));
  const byName: ReadonlyMap<string, McuPin> = new Map(board.mcu.pins.map((p) => [p.name, p]));

  /** その位置にマイコンのピンがつながっているか。NRST を兼ねるピンのように、配線の名前で出している位置も含む */
  const carries = (net: Net, pin: string): boolean => {
    switch (net.kind) {
      case "io":
        return net.pin === pin || (net.shared?.includes(pin) ?? false);
      case "fixed":
        return board.fixedNets[net.net]?.pin === pin;
      case "nc":
        return false;
    }
  };
  const locationsOfPin = (pin: string): readonly Location[] => locations.filter((l) => carries(l.net, pin));

  const mcuPin = (name: string): McuPin => {
    const pin = byName.get(name);
    if (pin === undefined) {
      throw new Error(`マイコンのピン ${name} が ${board.name} のデータにありません`);
    }
    return pin;
  };

  const ioStructure = (name: string): string => board.mcu.io.exceptions[name] ?? board.mcu.io.standard;

  return {
    board,
    locations,
    signals: signalIndex(board.mcu.pins),
    locationByKey: (key) => byKey.get(key),
    locationsOf: (target) => {
      switch (target.kind) {
        case "pin":
          return locationsOfPin(target.pin);
        case "fixed":
          return locations.filter((l) => l.net.kind === "fixed" && l.net.net === target.net);
        case "nc":
          return locations.filter((l) => l.net.kind === "nc");
      }
    },
    locationsOfPin,
    arduinoNamesOfPin: (pin) =>
      locationsOfPin(pin).flatMap((l) => (l.arduinoName === null || l.net.kind !== "io" ? [] : [l.arduinoName])),
    connectorSize: (id) => board.connectors.find((c) => c.id === id)?.pins.length ?? 0,
    isMcuPinName: (value) => byName.has(value),
    mcuPin,
    ioStructure,
    ioInfo: (name) => {
      const code = ioStructure(name);
      const info = board.mcu.io.structures[code];
      if (info === undefined) {
        throw new Error(`I/O 構造 ${code} の説明が ${board.name} のデータにありません`);
      }
      return info;
    },
  };
};

export const targetOfLocation = (loc: Location): Target => {
  switch (loc.net.kind) {
    case "io":
      return { kind: "pin", pin: loc.net.pin };
    case "fixed":
      return { kind: "fixed", net: loc.net.net };
    case "nc":
      return { kind: "nc" };
  }
};

export const targetKey = (t: Target): string => {
  switch (t.kind) {
    case "pin":
      return t.pin;
    case "fixed":
      return t.net;
    case "nc":
      return "NC";
  }
};

export const sameTarget = (a: Target | null, b: Target | null): boolean =>
  a === null || b === null ? a === b : targetKey(a) === targetKey(b);
