/**
 * NUCLEO-F446RE（MB1136）のコネクタ配置と、ボード上の配線についての注意。
 * 出典: UM1724 Rev 17
 *   - Table 29「ST morpho connector on NUCLEO-F401RE, NUCLEO-F411RE, NUCLEO-F446RE」
 *   - Table 19「ARDUINO connectors on NUCLEO-F446RE」、Figure 24
 *   - Table 10「Solder bridges」、7.5〜7.10 節
 * ソルダーブリッジ（SB）の状態は出荷時の既定値。
 */
import type { McuPinName } from "./mcu";

export type FixedNet =
  | "GND"
  | "AGND"
  | "VDD"
  | "+3V3"
  | "+5V"
  | "U5V"
  | "E5V"
  | "VIN"
  | "IOREF"
  | "AVDD"
  | "VBAT"
  | "BOOT0"
  | "RESET";

export type Net =
  | { readonly kind: "io"; readonly pin: McuPinName }
  | { readonly kind: "fixed"; readonly net: FixedNet }
  | { readonly kind: "nc" };

export type MorphoId = "CN7" | "CN10";
export type ArduinoId = "CN5" | "CN6" | "CN8" | "CN9";
export type ConnectorId = MorphoId | ArduinoId;
export type Side = "left" | "right";

export type MorphoConnector = {
  readonly id: MorphoId;
  readonly kind: "morpho";
  readonly side: Side;
  /** 添字 i がピン番号 i + 1 */
  readonly pins: readonly Net[];
};

export type ArduinoPin = {
  readonly net: Net;
  /** シルク印刷と同じ呼び名（D13、A0、AREF など） */
  readonly name: string;
};

export type ArduinoConnector = {
  readonly id: ArduinoId;
  readonly kind: "arduino";
  readonly side: Side;
  /** 1番ピンが上（USB 側）にあるか下にあるか */
  readonly pin1At: "top" | "bottom";
  /** 添字 i がピン番号 i + 1 */
  readonly pins: readonly ArduinoPin[];
};

export type Connector = MorphoConnector | ArduinoConnector;

/** コネクタ上の位置。例: "CN7-21" */
export type LocationKey = `${ConnectorId}-${number}`;

export type Note = {
  readonly text: string;
  readonly tone: "info" | "caution";
};

const io = (pin: McuPinName): Net => ({ kind: "io", pin });
const fx = (net: FixedNet): Net => ({ kind: "fixed", net });
const NC: Net = { kind: "nc" };

export const CN7: MorphoConnector = {
  id: "CN7",
  kind: "morpho",
  side: "left",
  pins: [
    io("PC10"), io("PC11"),
    io("PC12"), io("PD2"),
    fx("VDD"), fx("E5V"),
    fx("BOOT0"), fx("GND"),
    NC, NC,
    NC, fx("IOREF"),
    io("PA13"), fx("RESET"),
    io("PA14"), fx("+3V3"),
    io("PA15"), fx("+5V"),
    fx("GND"), fx("GND"),
    io("PB7"), fx("GND"),
    io("PC13"), fx("VIN"),
    io("PC14"), NC,
    io("PC15"), io("PA0"),
    io("PH0"), io("PA1"),
    io("PH1"), io("PA4"),
    fx("VBAT"), io("PB0"),
    io("PC2"), io("PC1"),
    io("PC3"), io("PC0"),
  ],
};

export const CN10: MorphoConnector = {
  id: "CN10",
  kind: "morpho",
  side: "right",
  pins: [
    io("PC9"), io("PC8"),
    io("PB8"), io("PC6"),
    io("PB9"), io("PC5"),
    fx("AVDD"), fx("U5V"),
    fx("GND"), NC,
    io("PA5"), io("PA12"),
    io("PA6"), io("PA11"),
    io("PA7"), io("PB12"),
    io("PB6"), NC,
    io("PC7"), fx("GND"),
    io("PA9"), io("PB2"),
    io("PA8"), io("PB1"),
    io("PB10"), io("PB15"),
    io("PB4"), io("PB14"),
    io("PB5"), io("PB13"),
    io("PB3"), fx("AGND"),
    io("PA10"), io("PC4"),
    io("PA2"), NC,
    io("PA3"), NC,
  ],
};

export const CN6: ArduinoConnector = {
  id: "CN6",
  kind: "arduino",
  side: "left",
  pin1At: "top",
  pins: [
    { net: NC, name: "NC" },
    { net: fx("IOREF"), name: "IOREF" },
    { net: fx("RESET"), name: "RESET" },
    { net: fx("+3V3"), name: "3V3" },
    { net: fx("+5V"), name: "5V" },
    { net: fx("GND"), name: "GND" },
    { net: fx("GND"), name: "GND" },
    { net: fx("VIN"), name: "VIN" },
  ],
};

export const CN8: ArduinoConnector = {
  id: "CN8",
  kind: "arduino",
  side: "left",
  pin1At: "top",
  pins: [
    { net: io("PA0"), name: "A0" },
    { net: io("PA1"), name: "A1" },
    { net: io("PA4"), name: "A2" },
    { net: io("PB0"), name: "A3" },
    { net: io("PC1"), name: "A4" },
    { net: io("PC0"), name: "A5" },
  ],
};

export const CN5: ArduinoConnector = {
  id: "CN5",
  kind: "arduino",
  side: "right",
  pin1At: "bottom",
  pins: [
    { net: io("PA9"), name: "D8" },
    { net: io("PC7"), name: "D9" },
    { net: io("PB6"), name: "D10" },
    { net: io("PA7"), name: "D11" },
    { net: io("PA6"), name: "D12" },
    { net: io("PA5"), name: "D13" },
    { net: fx("GND"), name: "GND" },
    { net: fx("AVDD"), name: "AREF" },
    { net: io("PB9"), name: "D14" },
    { net: io("PB8"), name: "D15" },
  ],
};

export const CN9: ArduinoConnector = {
  id: "CN9",
  kind: "arduino",
  side: "right",
  pin1At: "bottom",
  pins: [
    { net: io("PA3"), name: "D0" },
    { net: io("PA2"), name: "D1" },
    { net: io("PA10"), name: "D2" },
    { net: io("PB3"), name: "D3" },
    { net: io("PB5"), name: "D4" },
    { net: io("PB4"), name: "D5" },
    { net: io("PB10"), name: "D6" },
    { net: io("PA8"), name: "D7" },
  ],
};

export const CONNECTORS: readonly Connector[] = [CN7, CN6, CN8, CN5, CN9, CN10];

export const FIXED_NETS: Readonly<Record<FixedNet, { readonly summary: string; readonly notes: readonly Note[] }>> = {
  GND: { summary: "グラウンド", notes: [] },
  AGND: { summary: "アナログ用のグラウンド", notes: [] },
  VDD: { summary: "マイコンの電源 VDD", notes: [] },
  "+3V3": {
    summary: "3.3 V の電源",
    notes: [
      { tone: "info", text: "レギュレータ U4 の出力で、最大 500 mA まで取り出せます。" },
      {
        tone: "info",
        text: "ST-LINK 部を切り離したとき、または SB2 と SB12 を OFF にしたときは、3.0〜3.6 V の入力にも使えます。",
      },
    ],
  },
  "+5V": {
    summary: "5 V の電源",
    notes: [
      {
        tone: "info",
        text: "USB、VIN、E5V のどれかで給電しているときに出力として使えます。電流は給電元の上限を超えないようにします。",
      },
    ],
  },
  U5V: {
    summary: "ST-LINK の USB から来る 5 V",
    notes: [{ tone: "info", text: "+5V より先に立ち上がります。" }],
  },
  E5V: {
    summary: "外部 5 V の入力",
    notes: [
      { tone: "info", text: "4.75〜5.25 V、最大 500 mA。" },
      { tone: "caution", text: "使うときは JP5 を 2-3 側に付け替え、JP1 を外します。" },
    ],
  },
  VIN: {
    summary: "外部電源の入力（7〜12 V）",
    notes: [
      {
        tone: "info",
        text: "流せる電流は電圧で変わります。7 V で 800 mA、9 V 以下で 450 mA、12 V 以下で 250 mA。",
      },
      { tone: "caution", text: "使うときは JP5 を 2-3 側に付け替え、JP1 を外します。" },
    ],
  },
  IOREF: {
    summary: "Arduino シールド向けの I/O 電圧（3.3 V）",
    notes: [],
  },
  AVDD: {
    summary: "マイコンのアナログ電源 VDDA",
    notes: [
      { tone: "info", text: "既定では VDD につながっています（SB57 が ON）。" },
      { tone: "info", text: "CN5 の 8 番は Arduino の AREF にあたります。" },
    ],
  },
  VBAT: {
    summary: "RTC などのバックアップ電源",
    notes: [{ tone: "info", text: "既定では VDD につながっています（SB45 が ON）。" }],
  },
  BOOT0: {
    summary: "起動モードの選択",
    notes: [
      {
        tone: "info",
        text: "既定は Low です。CN7 の 5 番（VDD）と 7 番をジャンパでつなぐと High になります。",
      },
    ],
  },
  RESET: {
    summary: "マイコンの NRST（Low でリセット）",
    notes: [{ tone: "info", text: "黒い RESET ボタン（B2）と ST-LINK もここにつながっています。" }],
  },
};

/** ボード上で何かにつながっているピンの注意。 */
export const PIN_NOTES: Readonly<Partial<Record<McuPinName, readonly Note[]>>> = {
  PA2: [
    { tone: "caution", text: "ST-LINK の仮想 COM ポート（USART2_TX）につながっています（SB13・SB14 が ON）。" },
    {
      tone: "caution",
      text: "既定では D1（CN9 の 2 番）と CN10 の 35 番には出ていません。使うには SB62・SB63 を ON、SB13・SB14 を OFF にします。",
    },
  ],
  PA3: [
    { tone: "caution", text: "ST-LINK の仮想 COM ポート（USART2_RX）につながっています（SB13・SB14 が ON）。" },
    {
      tone: "caution",
      text: "既定では D0（CN9 の 1 番）と CN10 の 37 番には出ていません。使うには SB62・SB63 を ON、SB13・SB14 を OFF にします。",
    },
  ],
  PA5: [{ tone: "info", text: "緑のユーザー LED（LD2）につながっています（SB21 が ON）。High で点灯します。" }],
  PA13: [
    {
      tone: "caution",
      text: "ST-LINK の SWDIO です。ST-LINK 部を切り離さないまま GPIO に使うことは推奨されていません。",
    },
  ],
  PA14: [
    {
      tone: "caution",
      text: "ST-LINK の SWCLK です。ST-LINK 部を切り離さないまま GPIO に使うことは推奨されていません。",
    },
  ],
  PB2: [{ tone: "info", text: "BOOT1 を兼ねています。" }],
  PB3: [{ tone: "info", text: "ST-LINK の SWO（CN4）につながっています（SB15 が ON）。" }],
  PC13: [
    { tone: "info", text: "青いユーザーボタン（B1）につながっています（SB17 が ON）。" },
    { tone: "caution", text: "出力は ±3 mA まで、速さは 2 MHz（負荷 30 pF）までです。" },
  ],
  PC14: [
    {
      tone: "caution",
      text: "32.768 kHz の水晶（X2）につながっていて、既定では CN7 の 25 番には出ていません（SB48・SB49 が OFF）。",
    },
    { tone: "caution", text: "出力は ±3 mA まで、速さは 2 MHz（負荷 30 pF）までです。" },
  ],
  PC15: [
    {
      tone: "caution",
      text: "32.768 kHz の水晶（X2）につながっていて、既定では CN7 の 27 番には出ていません（SB48・SB49 が OFF）。",
    },
    { tone: "caution", text: "出力は ±3 mA まで、速さは 2 MHz（負荷 30 pF）までです。" },
  ],
  PH0: [
    {
      tone: "caution",
      text: "ST-LINK の MCO（8 MHz）がクロック入力としてつながっていて、既定では CN7 の 29 番には出ていません（SB55 が OFF）。",
    },
  ],
  PH1: [{ tone: "info", text: "既定で CN7 の 31 番につながっています（SB54 が ON）。" }],
  PC0: [
    {
      tone: "info",
      text: "既定で A5（CN8 の 6 番）につながっています。SB51・SB56 を OFF、SB46・SB52 を ON にすると、A4・A5 は PB9・PB8 に切り替わります。",
    },
  ],
  PC1: [
    {
      tone: "info",
      text: "既定で A4（CN8 の 5 番）につながっています。SB51・SB56 を OFF、SB46・SB52 を ON にすると、A4・A5 は PB9・PB8 に切り替わります。",
    },
  ],
};

/** 既定のソルダーブリッジでは信号が出ていないコネクタ上の位置。 */
export const DISCONNECTED_BY_DEFAULT: Readonly<Partial<Record<LocationKey, string>>> = {
  "CN10-35": "SB62・SB63 が OFF",
  "CN9-2": "SB62・SB63 が OFF",
  "CN10-37": "SB62・SB63 が OFF",
  "CN9-1": "SB62・SB63 が OFF",
  "CN7-25": "SB48・SB49 が OFF",
  "CN7-27": "SB48・SB49 が OFF",
  "CN7-29": "SB55 が OFF",
};
