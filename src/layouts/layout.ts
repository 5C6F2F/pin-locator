import type { ConnectorId } from "../data/board";
import type { Child } from "../view/dom";

export type Side = "left" | "right";
export type Column = "outer" | "inner";
export type Face = "top" | "bottom";

/** ピンヘッダーの間隔（mm） */
export const PITCH = 2.54;

/** コネクタの形と位置。寸法はすべて mm で、原点は表面から見た基板の左上。上が ST-LINK の USB 側 */
export type ConnectorGeometry = {
  readonly id: ConnectorId;
  readonly side: Side;
  readonly grid:
    | {
        readonly columns: 2;
        /** 奇数番のピンがある列。2 列のコネクタはどれも 1 番ピンが上にある */
        readonly odd: Column;
        readonly x: Readonly<Record<Column, number>>;
      }
    | { readonly columns: 1; readonly pin1At: "top" | "bottom"; readonly x: number };
  /** 上から 1 段目の、BoardLayout.rowOrigin からのずれ（段数） */
  readonly rowOffset: number;
  readonly body: "male" | "female" | "holes";
  readonly title: { readonly x: number; readonly y: number };
  readonly ruler: { readonly x: number; readonly size: "large" | "small" };
  /** 基板の外にピン名を並べるコネクタか */
  readonly gutter: boolean;
  /** 基板上に書く Arduino の呼び名の x。1 列のコネクタは inner だけを使う */
  readonly nameX: Readonly<Record<Column, number>> | null;
};

/** 押しボタンの大きさと、名前を書く位置 */
export type ControlLook = { readonly size: number; readonly label: "below" | "right" };

export type Area = { readonly x: number; readonly y: number; readonly width: number; readonly height: number };

/** 基板の部品を描くときに、ボードごとの違いを埋める道具 */
export type PartKit = {
  readonly marking: readonly string[];
  readonly control: (id: string, cx: number, cy: number, look?: ControlLook) => Child;
  /** 押せるコネクタ。area は、押せる範囲を示す枠 */
  readonly port: (id: ConnectorId, area: Area, drawing: Child) => Child;
};

export type BoardLayout = {
  readonly size: { readonly width: number; readonly height: number };
  readonly viewBox: { readonly x: number; readonly y: number; readonly width: number; readonly height: number };
  /** 段の位置の基準になる y */
  readonly rowOrigin: number;
  /** 描く順に並べる */
  readonly connectors: readonly ConnectorGeometry[];
  /** 基板上に書く呼び名の文字の大きさ */
  readonly nameFont: number;
  readonly legendY: number;
  /** ST-LINK の USB コネクタの中心。裏面の図で向きの手がかりにする */
  readonly usbX: number;
  /** 表面の部品 */
  readonly drawParts: (kit: PartKit) => Child;
  /** 表と裏の両方に見えるもの（切り離し用の溝など） */
  readonly drawSlots: () => Child;
  /** 裏面の図の中央に書く「裏面」の文字 */
  readonly watermark: { readonly y: number; readonly size: number; readonly noteSize: number; readonly note: readonly string[] };
  /** 文字が読めるように保つ、1 mm あたりの画素数の下限。narrow はスマートフォンなどの狭い画面 */
  readonly minScale: { readonly wide: number; readonly narrow: number };
  /** 全体を画面の高さに収めると文字が小さくなる縦長の基板か。広い画面で、拡大と全体を切り替えられるようにする */
  readonly zoomable: boolean;
};

/** 基板の端から、ラベルの列までの距離 */
const GUTTER_OFFSET: Readonly<Record<Column, number>> = { inner: 5.4, outer: 24.8 };

export const gutterX = (layout: BoardLayout, side: Side, column: Column): number =>
  side === "left" ? -GUTTER_OFFSET[column] : layout.size.width + GUTTER_OFFSET[column];

/** 段（1 始まり、小数も可）の中心の y */
export const rowY = (layout: BoardLayout, row: number): number => layout.rowOrigin + (row - 1) * PITCH;

/** 裏面から見るときは左右だけを反転する（上は USB 側のまま） */
export const viewX = (layout: BoardLayout, x: number, face: Face): number =>
  face === "top" ? x : layout.size.width - x;
