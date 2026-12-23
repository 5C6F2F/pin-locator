import type { BoardDefinition, Connector, ConnectorId, LocationKey, Net } from "../data/board";
import { rowY, type BoardLayout, type Column, type ConnectorGeometry, type Side } from "../layouts/layout";

export type Location = {
  readonly key: LocationKey;
  readonly connector: ConnectorId;
  readonly kind: Connector["kind"];
  readonly side: Side;
  readonly number: number;
  readonly net: Net;
  /** Arduino コネクタ上の呼び名（D13 など）。モルフォでは null */
  readonly arduinoName: string | null;
  /** 2 列のコネクタは段、1 列のコネクタはピンの並びで数える */
  readonly unit: "row" | "pin";
  readonly fromTop: number;
  readonly fromBottom: number;
  /** 2 列のコネクタでの列。1 列のコネクタでは null */
  readonly column: Column | null;
  readonly x: number;
  readonly y: number;
  /** 出荷時のはんだブリッジでは信号が来ていないときの理由 */
  readonly disconnectedBy: string | null;
};

export const locationKey = (connector: ConnectorId, pin: number): LocationKey => `${connector}-${pin}`;

export const rowCount = (geometry: ConnectorGeometry, pinCount: number): number =>
  geometry.grid.columns === 2 ? Math.ceil(pinCount / 2) : pinCount;

type Place = { readonly row: number; readonly column: Column | null; readonly x: number };

const placeOf = ({ grid }: ConnectorGeometry, number: number, pinCount: number): Place => {
  if (grid.columns === 1) {
    return { row: grid.pin1At === "top" ? number : pinCount + 1 - number, column: null, x: grid.x };
  }
  const other: Column = grid.odd === "outer" ? "inner" : "outer";
  const column = number % 2 === 1 ? grid.odd : other;
  return { row: Math.ceil(number / 2), column, x: grid.x[column] };
};

export const geometryOf = (layout: BoardLayout, id: ConnectorId): ConnectorGeometry => {
  const geometry = layout.connectors.find((c) => c.id === id);
  if (geometry === undefined) {
    throw new Error(`コネクタ ${id} の位置がレイアウトにありません`);
  }
  return geometry;
};

const connectorLocations = (board: BoardDefinition, connector: Connector): readonly Location[] => {
  const geometry = geometryOf(board.layout, connector.id);
  const pins: readonly { readonly net: Net; readonly name: string | null }[] =
    connector.kind === "arduino" ? connector.pins : connector.pins.map((net) => ({ net, name: null }));
  const rows = rowCount(geometry, pins.length);
  return pins.map(({ net, name }, i) => {
    const number = i + 1;
    const { row, column, x } = placeOf(geometry, number, pins.length);
    const key = locationKey(connector.id, number);
    return {
      key,
      connector: connector.id,
      kind: connector.kind,
      side: geometry.side,
      number,
      net,
      arduinoName: name,
      unit: geometry.grid.columns === 2 ? "row" : "pin",
      fromTop: row,
      fromBottom: rows + 1 - row,
      column,
      x,
      y: rowY(board.layout, geometry.rowOffset + row),
      disconnectedBy: board.disconnected[key] ?? null,
    };
  });
};

export const locationsOfBoard = (board: BoardDefinition): readonly Location[] =>
  board.connectors.flatMap((c) => connectorLocations(board, c));
