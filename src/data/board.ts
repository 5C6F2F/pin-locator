/**
 * ボード 1 枚分のデータの形。中身は nucleo-xxx/board.ts に置く。
 *
 * P はマイコンのピン名、F は電源やリセットなどの配線の名前。ボードの定義では実在する名前だけを
 * 受け付けるように型を絞り、共通のコードでは string として扱う（BoardDefinition）。
 */
import type { BoardLayout } from "../layouts/layout";
import type { McuPin } from "./types";

/* ---------- コネクタ ---------- */

export type Net<P extends string = string, F extends string = string> =
  | {
      readonly kind: "io";
      readonly pin: P;
      /** 出荷時のはんだブリッジで、同じ位置につながっているほかのピン */
      readonly shared?: readonly P[];
    }
  | { readonly kind: "fixed"; readonly net: F }
  | { readonly kind: "nc" };

export type ConnectorId = `CN${number}`;

/** コネクタ上の位置。例: "CN7-21" */
export type LocationKey = `${ConnectorId}-${number}`;

export type MorphoConnector<P extends string = string, F extends string = string> = {
  readonly id: ConnectorId;
  readonly kind: "morpho";
  /** 添字 i がピン番号 i + 1 */
  readonly pins: readonly Net<P, F>[];
};

export type ArduinoPin<P extends string = string, F extends string = string> = {
  readonly net: Net<P, F>;
  /** シルク印刷と同じ呼び名（D13、A0、AREF など） */
  readonly name: string;
};

/** Arduino の呼び名が付いたコネクタ。Nucleo-144 の Zio と Nucleo-32 の Nano 互換コネクタも含む */
export type ArduinoConnector<P extends string = string, F extends string = string> = {
  readonly id: ConnectorId;
  readonly kind: "arduino";
  /** 添字 i がピン番号 i + 1 */
  readonly pins: readonly ArduinoPin<P, F>[];
};

export type Connector<P extends string = string, F extends string = string> =
  | MorphoConnector<P, F>
  | ArduinoConnector<P, F>;

/* ---------- 選べるもの ---------- */

export type Target<P extends string = string, F extends string = string> =
  | { readonly kind: "pin"; readonly pin: P }
  | { readonly kind: "fixed"; readonly net: F }
  | { readonly kind: "nc" };

/* ---------- 説明 ---------- */

export type NoteIcon =
  | "led"
  | "button"
  | "serial"
  | "debug"
  | "crystal"
  | "clock"
  | "bridge-open"
  | "bridge-closed"
  | "jumper"
  | "switch"
  | "usb"
  | "ethernet"
  | "power"
  | "limit"
  | "boot"
  | "reset"
  | "info";

/** 画面にはアイコンと label だけを出し、text は吹き出しで見せる */
export type Note = {
  readonly icon: NoteIcon;
  /** 見ただけで何のことか分かる短い名前。15 字くらいまで */
  readonly label: string;
  readonly text: string;
  readonly tone: "info" | "caution";
};

export type FixedNetInfo<P extends string = string> = {
  readonly summary: string;
  /** 図とラベルの色分け */
  readonly tone: "power" | "ground" | "control";
  readonly notes: readonly Note[];
  /** マイコンの I/O でもある配線（G431KB の NRST は PG10）では、そのピン */
  readonly pin?: P;
};

/* ---------- マイコン ---------- */

export type { McuPin };

export type IoStructure = {
  readonly label: string;
  /** デジタル入力として使うときに 5 V を受けられるか */
  readonly tolerant: boolean;
  /** 条件や上限。吹き出しで見せる */
  readonly note: string;
};

export type Mcu<P extends string = string> = {
  /** 図のチップに書く文字 */
  readonly marking: readonly string[];
  readonly package: string;
  readonly pins: readonly McuPin<P>[];
  /** データシートの I/O structure。書いていないピンは既定の構造 */
  readonly io: {
    readonly structures: Readonly<Record<string, IoStructure>>;
    readonly standard: string;
    readonly exceptions: Readonly<Partial<Record<P, string>>>;
  };
};

/* ---------- 検索と操作 ---------- */

/** LED や SWD のように、ボード上の役割からピンを探す言葉 */
export type Feature<P extends string = string> = {
  /** 大文字で、空白と _ と - を除いた形で書く */
  readonly terms: readonly string[];
  readonly pins: readonly P[];
  readonly via: string;
  /** 図のラベルでピン名と並べる信号名。何本もつながる部品で、どのピンが何かを見分けられるようにする */
  readonly signal?: string;
};

/** 図の上で押せる部品。位置はレイアウトが id で決める */
export type Control<P extends string = string, F extends string = string> = {
  readonly id: string;
  readonly look: "user" | "reset";
  readonly label: string;
  readonly title: string;
  readonly target: Target<P, F>;
};

/** 図の上で押せる通信用のコネクタ。何本ものピンにつながっているので、ピンではなく検索語で指す */
export type Port = {
  /** 位置はレイアウトが id で決める */
  readonly id: ConnectorId;
  readonly title: string;
  /** つながっているピンだけに当たる検索語。USB OTG では ULPI のピンも出てしまうので、CN13 のように書く */
  readonly query: string;
};

/* ---------- ボード ---------- */

export type BoardSpec<P extends string, F extends string> = {
  /** URL とディレクトリの名前 */
  readonly slug: string;
  readonly name: string;
  readonly mcu: Mcu<P>;
  readonly connectors: readonly Connector<P, F>[];
  readonly fixedNets: Readonly<Record<F, FixedNetInfo<P>>>;
  /** 電源などの別名。キーの書き方は Feature の terms と同じ */
  readonly fixedAliases: Readonly<Record<string, F>>;
  readonly features: readonly Feature<P>[];
  /** ボード上で何かにつながっているピンの注意 */
  readonly pinNotes: Readonly<Partial<Record<P, readonly Note[]>>>;
  /** 出荷時のはんだブリッジでは信号が出ていない位置と、その理由 */
  readonly disconnected: Readonly<Partial<Record<LocationKey, string>>>;
  readonly controls: readonly Control<P, F>[];
  readonly ports: readonly Port[];
  /** 検索欄の下に並べる絞り込み */
  readonly filters: readonly string[];
  /** 何も入力していないときに出す検索の例 */
  readonly examples: readonly string[];
  readonly layout: BoardLayout;
};

export type BoardDefinition = BoardSpec<string, string>;

/** 名前の型を確かめたうえで、共通のコードが扱う形にそろえる */
export const defineBoard = <P extends string, F extends string>(spec: BoardSpec<P, F>): BoardDefinition => spec;

/* ---------- データを短く書くための補助 ---------- */

export const info = (icon: NoteIcon, label: string, text: string): Note => ({ icon, label, text, tone: "info" });
export const caution = (icon: NoteIcon, label: string, text: string): Note => ({ icon, label, text, tone: "caution" });

/** 部品の信号とピンの対応から、信号ごとの Feature を作る。ピンは書いた順に出る */
export const wiring = <P extends string>(
  terms: readonly string[],
  signals: readonly (readonly [signal: string, pin: P])[],
): readonly Feature<P>[] => signals.map(([signal, pin]) => ({ terms, pins: [pin], via: signal, signal }));

type PinName = `P${string}`;
type Cell<P extends PinName, F extends string> = P | F | "NC";

const isPinCell = <P extends PinName, F extends string>(cell: Cell<P, F>): cell is P => /^P[A-K]\d{1,2}$/.test(cell);

/** マニュアルの表の 1 マス（PA5、GND、NC など）を配線にする */
export const net = <P extends PinName, F extends string>(cell: Cell<P, F>): Net<P, F> => {
  if (cell === "NC") return { kind: "nc" };
  return isPinCell<P, F>(cell) ? { kind: "io", pin: cell } : { kind: "fixed", net: cell as F };
};

/** 奇数番と偶数番の 2 列で書いた表を、ピン番号の順に並べ直す */
export const zigzag = <T>(odd: readonly T[], even: readonly T[]): readonly T[] => {
  if (odd.length !== even.length) {
    throw new Error(`2 列の長さが違います（奇数番 ${odd.length}、偶数番 ${even.length}）`);
  }
  return odd.flatMap((cell, i) => [cell, ...even.slice(i, i + 1)]);
};
