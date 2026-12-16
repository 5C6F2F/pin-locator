import {
  CONNECTORS,
  DISCONNECTED_BY_DEFAULT,
  type ArduinoConnector,
  type Connector,
  type ConnectorId,
  type FixedNet,
  type LocationKey,
  type MorphoConnector,
  type Net,
  type Side,
} from "../data/board";
import type { McuPinName } from "../data/mcu";

/** 寸法はすべて mm。原点は表面から見た基板の左上で、上が USB（ST-LINK）側。 */
export const BOARD = { width: 70, height: 82.5 } as const;
export const PITCH = 2.54;
export const MORPHO_ROWS = 19;
/** モルフォの1段目（1・2番ピン）の中心の y */
const ROW1_Y = 33.3;

const MORPHO_X: Readonly<Record<Side, { readonly outer: number; readonly inner: number }>> = {
  left: { outer: 2.9, inner: 2.9 + PITCH },
  right: { outer: BOARD.width - 2.9, inner: BOARD.width - 2.9 - PITCH },
};

export const ARDUINO_X: Readonly<Record<Side, number>> = { left: 10.87, right: 59.13 };

/**
 * Arduino コネクタの各ピンが、モルフォの何段目の高さにあるか。
 * CN5 は D7 と D8 の間が 160 mil 空く Arduino の配置に合わせて 0.6 段ずれる（UM1724 Figure 24）。
 */
const ARDUINO_ROW: Readonly<Record<ArduinoConnector["id"], (pin: number) => number>> = {
  CN6: (pin) => 4 + pin,
  CN8: (pin) => 13 + pin,
  CN9: (pin) => 20 - pin,
  CN5: (pin) => 11.4 - pin,
};

export const rowY = (row: number): number => ROW1_Y + (row - 1) * PITCH;

export type Column = "outer" | "inner";

export type Location = {
  readonly key: LocationKey;
  readonly connector: ConnectorId;
  readonly kind: Connector["kind"];
  readonly side: Side;
  readonly number: number;
  readonly net: Net;
  /** Arduino コネクタ上の呼び名（D13 など）。モルフォでは null */
  readonly arduinoName: string | null;
  /** モルフォは段、Arduino はピンの並びで数える */
  readonly unit: "row" | "pin";
  readonly fromTop: number;
  readonly fromBottom: number;
  readonly column: Column | null;
  readonly x: number;
  readonly y: number;
  /** 既定のソルダーブリッジでは信号が来ていないときの理由 */
  readonly disconnectedBy: string | null;
};

export const locationKey = (connector: ConnectorId, pin: number): LocationKey => `${connector}-${pin}`;

const morphoColumn = (side: Side, pin: number): Column => {
  const odd = pin % 2 === 1;
  // CN7 は奇数列が基板の外側、CN10 は偶数列が外側
  return side === "left" ? (odd ? "outer" : "inner") : odd ? "inner" : "outer";
};

const morphoLocations = (c: MorphoConnector): readonly Location[] =>
  c.pins.map((net, i) => {
    const number = i + 1;
    const row = Math.ceil(number / 2);
    const column = morphoColumn(c.side, number);
    const key = locationKey(c.id, number);
    return {
      key,
      connector: c.id,
      kind: c.kind,
      side: c.side,
      number,
      net,
      arduinoName: null,
      unit: "row",
      fromTop: row,
      fromBottom: MORPHO_ROWS + 1 - row,
      column,
      x: MORPHO_X[c.side][column],
      y: rowY(row),
      disconnectedBy: DISCONNECTED_BY_DEFAULT[key] ?? null,
    };
  });

const arduinoLocations = (c: ArduinoConnector): readonly Location[] =>
  c.pins.map((pin, i) => {
    const number = i + 1;
    const total = c.pins.length;
    const fromTop = c.pin1At === "top" ? number : total + 1 - number;
    const key = locationKey(c.id, number);
    return {
      key,
      connector: c.id,
      kind: c.kind,
      side: c.side,
      number,
      net: pin.net,
      arduinoName: pin.name,
      unit: "pin",
      fromTop,
      fromBottom: total + 1 - fromTop,
      column: null,
      x: ARDUINO_X[c.side],
      y: rowY(ARDUINO_ROW[c.id](number)),
      disconnectedBy: DISCONNECTED_BY_DEFAULT[key] ?? null,
    };
  });

export const LOCATIONS: readonly Location[] = CONNECTORS.flatMap((c) =>
  c.kind === "morpho" ? morphoLocations(c) : arduinoLocations(c),
);

const BY_KEY: ReadonlyMap<LocationKey, Location> = new Map(LOCATIONS.map((l) => [l.key, l]));

export const locationByKey = (key: LocationKey): Location | undefined => BY_KEY.get(key);

export const connectorSize = (id: ConnectorId): number =>
  CONNECTORS.find((c) => c.id === id)?.pins.length ?? 0;

export const isConnectorId = (value: string): value is ConnectorId => CONNECTORS.some((c) => c.id === value);

export const locationsOfPin = (pin: McuPinName): readonly Location[] =>
  LOCATIONS.filter((l) => l.net.kind === "io" && l.net.pin === pin);

export const locationsOfFixed = (net: FixedNet): readonly Location[] =>
  LOCATIONS.filter((l) => l.net.kind === "fixed" && l.net.net === net);

export const arduinoNamesOfPin = (pin: McuPinName): readonly string[] =>
  locationsOfPin(pin).flatMap((l) => (l.arduinoName === null ? [] : [l.arduinoName]));

/** 裏面から見るときは左右だけを反転する（上は USB 側のまま） */
export const viewX = (x: number, face: "top" | "bottom"): number => (face === "top" ? x : BOARD.width - x);
