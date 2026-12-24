/**
 * NUCLEO-G431KB（MB1430）のコネクタ配置と、ボード上の配線についての注意。
 * 出典: UM2397 Rev 2
 *   - Table 11「ARDUINO connector pinout」、Table 12「Nucleo-32 I/O assignment」
 *   - Table 9「Solder bridge configuration」、6.4〜6.9 節
 * はんだブリッジ（SB）の状態は出荷時の既定値。
 */
import {
  caution,
  defineBoard,
  info,
  net,
  type ArduinoConnector,
  type FixedNetInfo,
  type Net,
} from "../src/data/board";
import { NUCLEO_32 } from "../src/layouts/nucleo32";
import { MCU_PINS, type McuPinName } from "./mcu.generated";

const FIXED_NETS = {
  GND: { tone: "ground", summary: "グラウンド", notes: [] },
  "+3V3": {
    tone: "power",
    summary: "3.3 V の電源",
    notes: [
      info("power", "最大 500 mA", "レギュレータ U9 の出力で、最大 500 mA まで取り出せます。"),
      info(
        "switch",
        "3.3 V の入力にもなる",
        "3.0〜3.6 V、最大 1.3 A の入力にも使えます。その場合は ST-LINK に電源が入らないので、書き込みとデバッグはできません。",
      ),
    ],
  },
  "+5V": {
    tone: "power",
    summary: "5 V の電源",
    notes: [
      info("power", "給電中は出力になる", "USB か VIN で給電しているときに出力として使えます。電流は給電元の上限を超えないようにします。"),
      info(
        "switch",
        "5 V の入力にもなる",
        "4.75〜5.25 V、最大 500 mA の入力にも使えます。その場合は ST-LINK に電源が入らないので、書き込みとデバッグはできません。",
      ),
    ],
  },
  VIN: {
    tone: "power",
    summary: "外部電源の入力（7〜12 V）",
    notes: [
      info(
        "limit",
        "最大 250〜800 mA",
        "流せる電流は電圧で変わります。7 V で 800 mA、9 V 以下で 450 mA、12 V 以下で 250 mA。",
      ),
    ],
  },
  AVDD: {
    tone: "power",
    summary: "アナログ用の電源 VDDA と基準電圧",
    notes: [info("bridge-closed", "VDD につながっている", "既定では VDD につながっています（SB5 が ON）。")],
  },
  NRST: {
    tone: "control",
    summary: "リセット（Low で有効）",
    notes: [
      info("reset", "B1 と ST-LINK", "RESET ボタン（B1）と ST-LINK のリセット出力につながっています。"),
      info("switch", "PG10 と兼用", "オプションバイトで設定すると、GPIO の PG10 としても使えます。"),
    ],
    pin: "PG10",
  },
} as const satisfies Readonly<Record<string, FixedNetInfo<McuPinName>>>;

type FixedNet = keyof typeof FIXED_NETS;

const pin = (name: string, cell: McuPinName | FixedNet): { readonly name: string; readonly net: Net<McuPinName, FixedNet> } => ({
  name,
  net: net<McuPinName, FixedNet>(cell),
});
/** はんだブリッジで、もう 1 本のピンも同じ位置につながっているところ */
const shared = (name: string, main: McuPinName, other: McuPinName) =>
  ({ name, net: { kind: "io", pin: main, shared: [other] } }) as const;

export const CN4: ArduinoConnector<McuPinName, FixedNet> = {
  id: "CN4",
  kind: "arduino",
  pins: [
    pin("D1", "PA9"),
    pin("D0", "PA10"),
    pin("NRST", "NRST"),
    pin("GND", "GND"),
    pin("D2", "PA12"),
    pin("D3", "PB0"),
    pin("D4", "PB7"),
    pin("D5", "PA15"),
    pin("D6", "PB6"),
    pin("D7", "PF0"),
    pin("D8", "PF1"),
    pin("D9", "PA8"),
    pin("D10", "PA11"),
    pin("D11", "PB5"),
    pin("D12", "PB4"),
  ],
};

export const CN3: ArduinoConnector<McuPinName, FixedNet> = {
  id: "CN3",
  kind: "arduino",
  pins: [
    pin("VIN", "VIN"),
    pin("GND", "GND"),
    pin("NRST", "NRST"),
    pin("+5V", "+5V"),
    pin("A7", "PA2"),
    pin("A6", "PA7"),
    shared("A5", "PA6", "PA15"),
    shared("A4", "PA5", "PB7"),
    pin("A3", "PA4"),
    pin("A2", "PA3"),
    pin("A1", "PA1"),
    pin("A0", "PA0"),
    pin("AREF", "AVDD"),
    pin("+3V3", "+3V3"),
    pin("D13", "PB3"),
  ],
};

const joined = (self: string, other: string, name: string, bridge: string) =>
  caution(
    "bridge-closed",
    `${other} とつながっている`,
    `A4・A5 を I2C として使えるように、${name} で ${self} と ${other} がつながっています（${bridge} が ON）。片方を使うときは、もう片方をフローティング入力にします。切り離すには ${bridge} を OFF にします。`,
  );

const tolerant = (code: string, extra = "") => ({
  label: "5 V トレラント",
  tolerant: true,
  note: `I/O の種類は ${code} です。${extra}絶対最大定格は電源電圧 + 4.0 V なので、ボードに電源が入っていないときは 5 V を加えられません。4 V を超える電圧を受けるときは、内蔵のプルアップとプルダウンも無効にします。`,
});

export const NUCLEO_G431KB = defineBoard<McuPinName, FixedNet>({
  slug: "nucleo-g431kb",
  name: "NUCLEO-G431KB",
  mcu: {
    marking: ["STM32", "G431KBT6"],
    package: "LQFP32",
    pins: MCU_PINS,
    // DS12589 Rev 6 Table 12 と Table 14
    io: {
      structures: {
        FT: tolerant("FT"),
        FT_a: tolerant("FT_a"),
        FT_fa: tolerant("FT_fa"),
        FT_f: tolerant("FT_f"),
        FT_fd: tolerant("FT_fd"),
        FT_da: tolerant("FT_da"),
        FT_u: tolerant("FT_u"),
        FT_c: {
          label: "5 V トレラント",
          tolerant: true,
          note: "I/O の種類は USB Type-C の PD に対応した FT_c です。推奨動作条件の入力電圧は 5 V まで、絶対最大定格は 5.5 V です。",
        },
        TT_a: {
          label: "5 V 非対応",
          tolerant: false,
          note: "I/O の種類は TT_a です。絶対最大定格は 4.0 V なので、5 V は加えられません。",
        },
      },
      standard: "TT_a",
      exceptions: {
        PA8: "FT_f",
        PA9: "FT_fd",
        PA10: "FT_da",
        PA11: "FT_u",
        PA12: "FT_u",
        PA13: "FT_f",
        PA14: "FT_f",
        PA15: "FT_f",
        PB3: "FT",
        PB4: "FT_c",
        PB5: "FT_f",
        PB6: "FT_c",
        PB7: "FT_f",
        PB8: "FT_f",
        PF0: "FT_fa",
        PF1: "FT_a",
        PG10: "FT",
      },
    },
  },
  connectors: [CN4, CN3],
  fixedNets: FIXED_NETS,
  fixedAliases: {
    グラウンド: "GND",
    グランド: "GND",
    "3V3": "+3V3",
    "3.3V": "+3V3",
    "+3.3V": "+3V3",
    "5V": "+5V",
    VDDA: "AVDD",
    AREF: "AVDD",
    "VREF+": "AVDD",
    RESET: "NRST",
    RST: "NRST",
    リセット: "NRST",
    B1: "NRST",
  },
  features: [
    { terms: ["LED", "LD2", "USERLED"], pins: ["PB8"], via: "LD2（緑）" },
    { terms: ["SWD"], pins: ["PA13", "PA14"], via: "ST-LINK の SWD" },
    { terms: ["SWDIO"], pins: ["PA13"], via: "ST-LINK の SWDIO" },
    { terms: ["SWCLK"], pins: ["PA14"], via: "ST-LINK の SWCLK" },
    { terms: ["SWO"], pins: ["PB3"], via: "ST-LINK の SWO" },
    { terms: ["VCP", "STLINK", "仮想COM"], pins: ["PA2", "PA3"], via: "ST-LINK の仮想 COM ポート" },
    { terms: ["HSE", "OSC", "X2"], pins: ["PF0", "PF1"], via: "HSE（既定では使っていない）" },
    { terms: ["BOOT0"], pins: ["PB8"], via: "BOOT0" },
  ],
  pinNotes: {
    PA2: [caution("serial", "仮想 COM の TX", "ST-LINK の仮想 COM ポート（USART2_TX）につながっています（SB1 が ON）。")],
    PA3: [
      caution("serial", "仮想 COM の RX", "ST-LINK の仮想 COM ポート（USART2_RX）につながっています（SB12 が ON）。"),
      info("bridge-open", "A2 で使うには", "SB14 を ON にすると、A2（CN3 の 10 番）につながります。"),
    ],
    PA5: [joined("PA5", "PB7", "A4（CN3 の 8 番）", "SB2")],
    PA6: [joined("PA6", "PA15", "A5（CN3 の 7 番）", "SB3")],
    PA13: [caution("debug", "SWDIO", "ST-LINK の SWDIO です。GPIO に使うと、デバッグや書き込みに支障が出ます。")],
    PA14: [caution("debug", "SWCLK", "ST-LINK の SWCLK です。GPIO に使うと、デバッグや書き込みに支障が出ます。")],
    PA15: [joined("PA15", "PA6", "A5（CN3 の 7 番）", "SB3")],
    PB3: [
      info("debug", "SWO", "ST-LINK の SWO につながっています（SB4 が ON）。"),
      info("led", "LD2 に切り替え可", "SB7 を OFF、SB6 を ON にすると、緑の LED（LD2）が PB8 ではなくここにつながります。"),
    ],
    PB7: [joined("PB7", "PA5", "A4（CN3 の 8 番）", "SB2")],
    PB8: [
      info("led", "LD2（緑）", "緑のユーザー LED（LD2）につながっています（SB7 が ON）。High で点灯します。"),
      info("boot", "BOOT0", "BOOT0 を兼ねています。"),
    ],
    PF0: [info("bridge-open", "D7 で使うには", "SB8 を ON にすると、D7（CN4 の 10 番）につながります。既定のクロックは内蔵の HSI です。")],
    PF1: [info("bridge-open", "D8 で使うには", "SB11 を ON にすると、D8（CN4 の 11 番）につながります。既定のクロックは内蔵の HSI です。")],
    PG10: [info("reset", "NRST と兼用", "既定ではリセットの端子です。オプションバイトで設定すると GPIO になります。")],
  },
  disconnected: {
    "CN3-10": "SB14 が OFF",
    "CN4-10": "SB8 が OFF",
    "CN4-11": "SB11 が OFF",
  },
  controls: [
    { id: "B1", look: "reset", label: "B1 RESET", title: "B1 RESET（NRST）", target: { kind: "fixed", net: "NRST" } },
  ],
  ports: [],
  filters: ["TIM", "UART", "SPI", "I2C", "CAN", "ADC", "DAC", "USB"],
  examples: ["PA5", "D13", "CN3-8", "TIM2_CH1", "FDCAN1", "TX", "LED"],
  layout: NUCLEO_32,
});
