/**
 * NUCLEO-F207ZG（MB1137）のコネクタ配置と、ボード上の配線についての注意。
 * 出典: UM1974 Rev 11
 *   - Table 13「NUCLEO-F207ZG pin assignments」
 *   - Table 21「ST morpho connector for NUCLEO-F207ZG, ...」
 *   - Table 10「USB pins configuration」、Table 11「Ethernet pins」、Table 12「Solder bridges」、6.4〜6.9 節
 * はんだブリッジ（SB）の状態は出荷時の既定値。
 */
import { caution, defineBoard, info, wiring, type FixedNetInfo } from "../src/data/board";
import { CN7_ODD, CN9_EVEN, cn11, cn12, cn8, zio } from "../src/data/nucleo144";
import { nucleo144 } from "../src/layouts/nucleo144";
import { MCU_PINS, type McuPinName } from "./mcu.generated";

const VIN_JUMPER = caution("jumper", "JP3 と JP1 の付け替え", "使うときは JP3 を 5-6 側（VIN-5V）に付け替え、JP1 を外します。");

const FIXED_NETS = {
  GND: { tone: "ground", summary: "グラウンド", notes: [] },
  AGND: { tone: "ground", summary: "アナログ用のグラウンド", notes: [] },
  VDD: { tone: "power", summary: "マイコンの電源 VDD", notes: [] },
  "+3V3": {
    tone: "power",
    summary: "3.3 V の電源",
    notes: [
      info("power", "最大 500 mA", "ボード上のレギュレータの出力で、最大 500 mA まで取り出せます。"),
      info(
        "switch",
        "3.3 V の入力にもなる",
        "ST-LINK 部を切り離したとき、または SB3 と SB111 を OFF にしたときは、3.0〜3.6 V の入力にも使えます。",
      ),
    ],
  },
  "+5V": {
    tone: "power",
    summary: "5 V の電源",
    notes: [
      info(
        "power",
        "給電中は出力になる",
        "USB、VIN、E5V のどれかで給電しているときに出力として使えます。電流は給電元の上限を超えないようにします。",
      ),
    ],
  },
  U5V: { tone: "power", summary: "ST-LINK の USB から来る 5 V", notes: [] },
  E5V: {
    tone: "power",
    summary: "外部 5 V の入力",
    notes: [
      info("limit", "4.75〜5.25 V、500 mA", "4.75〜5.25 V を入力します。電流は最大 500 mA です。"),
      caution("jumper", "JP3 と JP1 の付け替え", "使うときは JP3 を 1-2 側（E5V）に付け替え、JP1 を外します。"),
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
      VIN_JUMPER,
    ],
  },
  IOREF: { tone: "power", summary: "Arduino シールド向けの I/O 電圧（3.3 V）", notes: [] },
  AVDD: {
    tone: "power",
    summary: "アナログ用の電源 VDDA と基準電圧 VREF+",
    notes: [
      info(
        "bridge-closed",
        "VDD につながっている",
        "既定では VDD につながっています（SB12 が ON）。外部の基準電圧を使うときは SB12 を OFF にします。",
      ),
    ],
  },
  VBAT: {
    tone: "power",
    summary: "バックアップ用の電源",
    notes: [info("bridge-closed", "VDD につながっている", "既定では VDD につながっています（SB156 が ON）。")],
  },
  BOOT0: {
    tone: "control",
    summary: "起動するメモリの選択",
    notes: [
      info("boot", "既定は Low", "既定は Low です。CN11 の 5 番と 7 番をジャンパでつなぐと High になります。"),
    ],
  },
  RESET: {
    tone: "control",
    summary: "リセット（NRST、Low で有効）",
    notes: [info("reset", "B2 と ST-LINK", "黒い RESET ボタン（B2）と ST-LINK のリセット出力につながっています。")],
  },
} as const satisfies Readonly<Record<string, FixedNetInfo<McuPinName>>>;

type FixedNet = keyof typeof FIXED_NETS;

const NAMES = {
  vdd: "VDD",
  ext5v: "E5V",
  reset: "RESET",
  v33: "+3V3",
  v5: "+5V",
  analogRef: "AVDD",
  stlink5v: "U5V",
} as const;

export const CN11 = cn11<FixedNet>(NAMES);
export const CN12 = cn12<FixedNet>(NAMES);
export const CN8 = cn8<FixedNet>(NAMES);

export const CN9 = zio<FixedNet>(
  "CN9",
  [
    ["A0", "PA3"],
    ["A1", "PC0"],
    ["A2", "PC3"],
    ["A3", "PF3"],
    ["A4", "PF5"],
    ["A5", "PF10"],
    ["D72", "NC"],
    ["D71", "PA7"],
    ["D70", "PF2"],
    ["D69", "PF1"],
    ["D68", "PF0"],
    ["GND", "GND"],
    ["D67", "PD0"],
    ["D66", "PD1"],
    ["D65", "PG0"],
  ],
  CN9_EVEN,
);

export const CN7 = zio<FixedNet>("CN7", CN7_ODD, [
  ["D15", "PB8"],
  ["D14", "PB9"],
  ["AREF", "AVDD"],
  ["GND", "GND"],
  ["D13", "PA5"],
  ["D12", "PA6"],
  ["D11", "PA7"],
  ["D10", "PD14"],
  ["D9", "PD15"],
  ["D8", "PF12"],
]);

export const CN10 = zio<FixedNet>(
  "CN10",
  [
    ["AVDD", "AVDD"],
    ["AGND", "AGND"],
    ["GND", "GND"],
    ["A6", "PB1"],
    ["A7", "PC2"],
    ["A8", "PF4"],
    ["D26", "PB6"],
    ["D27", "PB2"],
    ["GND", "GND"],
    ["D28", "PD13"],
    ["D29", "PD12"],
    ["D30", "PD11"],
    ["D31", "PE2"],
    ["GND", "GND"],
    ["D32", "PA0"],
    ["D33", "PB0"],
    ["D34", "PE0"],
  ],
  [
    ["D7", "PF13"],
    ["D6", "PE9"],
    ["D5", "PE11"],
    ["D4", "PF14"],
    ["D3", "PE13"],
    ["D2", "PF15"],
    ["D1", "PG14"],
    ["D0", "PG9"],
    ["D42", "PE8"],
    ["D41", "PE7"],
    ["GND", "GND"],
    ["D40", "PE10"],
    ["D39", "PE12"],
    ["D38", "PE14"],
    ["D37", "PE15"],
    ["D36", "PB10"],
    ["D35", "PB11"],
  ],
);

const ethernet = (signal: string, bridge: string) =>
  caution(
    "ethernet",
    `Ethernet の ${signal}`,
    `Ethernet の PHY につながっています（${bridge} が ON）。ほかの用途に使うときは ${bridge} を OFF にします。`,
  );
const vcp = (signal: string) =>
  caution(
    "serial",
    `仮想 COM の ${signal}`,
    `ST-LINK の仮想 COM ポート（USART3_${signal}）につながっています（SB5・SB6 が ON）。モルフォコネクタで使うときは SB5・SB6 を OFF にします。`,
  );
const BACKUP_LIMIT = caution(
  "limit",
  "3 mA、2 MHz まで",
  "出力の速さは 2 MHz（負荷 30 pF）まで、流し込む電流は 3 mA までです。LED を光らせるなど、電流を流し出す使い方はできません。",
);
const CRYSTAL = caution(
  "crystal",
  "32.768 kHz の水晶",
  "32.768 kHz の水晶（X2）につながっています。GPIO として使うには、R37 と R38 を外して SB144・SB145 を ON にします。",
);
const A4_A5 = (name: string, i2c: string) =>
  info(
    "switch",
    "A4・A5 の切り替え",
    `既定で ${name} につながっています（SB147・SB157 が ON）。SB147・SB157 を OFF、SB138・SB143 を ON にすると、${name} は ${i2c} につながります。`,
  );

export const NUCLEO_F207ZG = defineBoard<McuPinName, FixedNet>({
  slug: "nucleo-f207zg",
  name: "NUCLEO-F207ZG",
  mcu: {
    marking: ["STM32", "F207ZGT6"],
    package: "LQFP144",
    pins: MCU_PINS,
    // DS6329 Rev 18 Table 8 と Table 11
    io: {
      structures: {
        FT: {
          label: "5 V トレラント",
          tolerant: true,
          note: "I/O の種類は FT です。アナログ入力や発振子の端子として使うときは、5 V に耐えません。絶対最大定格は VDD + 4 V なので、ボードに電源が入っていないときも 5 V は加えられません。",
        },
        TTa: {
          label: "5 V 非対応",
          tolerant: false,
          note: "I/O の種類は TTa です。絶対最大定格は 4.0 V なので、5 V は加えられません。",
        },
      },
      standard: "FT",
      exceptions: { PA4: "TTa", PA5: "TTa" },
    },
  },
  connectors: [CN11, CN8, CN9, CN7, CN10, CN12],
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
    NRST: "RESET",
    RST: "RESET",
    リセット: "RESET",
    B2: "RESET",
  },
  features: [
    { terms: ["LED", "LD1", "USERLED"], pins: ["PB0"], via: "LD1（緑）" },
    { terms: ["LED", "LD2", "USERLED"], pins: ["PB7"], via: "LD2（青）" },
    { terms: ["LED", "LD3", "USERLED"], pins: ["PB14"], via: "LD3（赤）" },
    { terms: ["B1", "USER", "BUTTON", "USERBUTTON", "ボタン"], pins: ["PC13"], via: "B1（ユーザーボタン）" },
    { terms: ["SWD"], pins: ["PA13", "PA14"], via: "ST-LINK の SWD" },
    { terms: ["SWDIO"], pins: ["PA13"], via: "ST-LINK の SWDIO" },
    { terms: ["SWCLK"], pins: ["PA14"], via: "ST-LINK の SWCLK" },
    { terms: ["SWO"], pins: ["PB3"], via: "ST-LINK の SWO" },
    { terms: ["VCP", "STLINK", "仮想COM"], pins: ["PD8", "PD9"], via: "ST-LINK の仮想 COM ポート" },
    { terms: ["LSE", "X2", "32K", "32KHZ"], pins: ["PC14", "PC15"], via: "32.768 kHz の水晶（X2）" },
    { terms: ["HSE", "OSC"], pins: ["PH0", "PH1"], via: "HSE（ST-LINK の MCO を入力）" },
    { terms: ["BOOT1"], pins: ["PB2"], via: "BOOT1" },
    // ST のピンデータには ETH_ で始まる信号がほかにもあるが、PHY につながっているのはこの 9 本だけ
    ...wiring<McuPinName>(
      ["CN14", "RMII", "RJ45", "PHY"],
      [
        ["REF_CLK", "PA1"],
        ["MDIO", "PA2"],
        ["CRS_DV", "PA7"],
        ["TXD1", "PB13"],
        ["MDC", "PC1"],
        ["RXD0", "PC4"],
        ["RXD1", "PC5"],
        ["TX_EN", "PG11"],
        ["TXD0", "PG13"],
      ],
    ),
    ...wiring<McuPinName>(
      ["CN13", "USBOTG", "OTGFS"],
      [
        ["SOF", "PA8"],
        ["VBUS", "PA9"],
        ["ID", "PA10"],
        ["D-", "PA11"],
        ["D+", "PA12"],
        ["PWR_EN", "PG6"],
        ["OVCR", "PG7"],
      ],
    ),
  ],
  pinNotes: {
    PA1: [ethernet("REF_CLK", "SB13")],
    PA2: [ethernet("MDIO", "SB160")],
    PA5: [
      info("led", "LD1 に切り替え可", "SB120 を OFF、SB119 を ON にすると、緑の LED（LD1）が PB0 ではなくここにつながります。"),
    ],
    PA7: [
      caution(
        "ethernet",
        "Ethernet の CRS_DV",
        "Ethernet の PHY につながっています（JP6 が ON）。D11 として使うときは JP6 を外します。",
      ),
      info("switch", "D11 の切り替え", "既定で D11 につながっています（SB121 が ON）。SB121 を OFF、SB122 を ON にすると、D11 は PB5 につながります。"),
      info("jumper", "D71 は JP6 が必要", "D71（CN9 の 15 番）につながるのは、JP6 が付いているときです。"),
    ],
    PA8: [info("usb", "USB の SOF", "USB OTG の SOF を確かめるテストポイント（TP1）につながっています。")],
    PA9: [caution("usb", "USB の VBUS", "USB OTG（CN13）の VBUS につながっています（SB127 が ON）。")],
    PA10: [caution("usb", "USB の ID", "USB OTG（CN13）の ID につながっています（SB125 が ON）。")],
    PA11: [
      caution("usb", "USB の D-", "USB OTG（CN13）の D- につながっています（SB133 が ON）。GPIO として使うときは SB133 を OFF にします。"),
    ],
    PA12: [
      caution("usb", "USB の D+", "USB OTG（CN13）の D+ につながっています（SB132 が ON）。GPIO として使うときは SB132 を OFF にします。"),
    ],
    PA13: [caution("debug", "SWDIO", "ST-LINK の SWDIO です。ST-LINK 部を切り離さないまま GPIO に使うことは推奨されていません。")],
    PA14: [caution("debug", "SWCLK", "ST-LINK の SWCLK です。ST-LINK 部を切り離さないまま GPIO に使うことは推奨されていません。")],
    PB0: [info("led", "LD1（緑）", "緑のユーザー LED（LD1）につながっています（SB120 が ON）。High で点灯します。")],
    PB2: [info("boot", "BOOT1", "BOOT1 を兼ねています。")],
    PB3: [info("debug", "SWO", "ST-LINK の SWO につながっています（SB110 が ON）。")],
    PB5: [info("switch", "D11 の切り替え", "SB121 を OFF、SB122 を ON にすると、D11 が PA7 からここに切り替わります。")],
    PB7: [info("led", "LD2（青）", "青のユーザー LED（LD2）につながっています（SB139 が ON）。High で点灯します。")],
    PB8: [info("switch", "A5 に切り替え可", "SB143 を ON、SB157 を OFF にすると、A5 にもつながります。")],
    PB9: [info("switch", "A4 に切り替え可", "SB138 を ON、SB147 を OFF にすると、A4 にもつながります。")],
    PB13: [
      caution(
        "ethernet",
        "Ethernet の TXD1",
        "Ethernet の PHY につながっています（JP7 が ON）。D18 として使うときは JP7 を外します。",
      ),
    ],
    PB14: [info("led", "LD3（赤）", "赤のユーザー LED（LD3）につながっています（SB118 が ON）。High で点灯します。")],
    PC1: [ethernet("MDC", "SB164")],
    PC4: [ethernet("RXD0", "SB178")],
    PC5: [ethernet("RXD1", "SB181")],
    PC13: [
      info("button", "B1（USER）", "青いユーザーボタン（B1）につながっています（SB173 が ON）。"),
      BACKUP_LIMIT,
    ],
    PC14: [CRYSTAL, BACKUP_LIMIT],
    PC15: [CRYSTAL, BACKUP_LIMIT],
    PD8: [vcp("TX")],
    PD9: [vcp("RX")],
    PE2: [info("info", "D31 と D56 は同じピン", "CN9 の 14 番（D56）と CN10 の 25 番（D31）の両方に出ています。")],
    PF5: [A4_A5("A4", "PB9")],
    PF10: [A4_A5("A5", "PB8")],
    PG6: [
      caution(
        "usb",
        "USB の電源スイッチ",
        "USB OTG（CN13）に 5 V を送る電源スイッチにつながっています（SB187 が ON）。GPIO として使うときは SB187 を OFF にします。",
      ),
    ],
    PG7: [caution("usb", "USB の過電流検出", "USB OTG（CN13）の過電流検出につながっています（JP4 が ON）。")],
    PG11: [ethernet("TX_EN", "SB183")],
    PG13: [ethernet("TXD0", "SB182")],
    PH0: [
      caution(
        "clock",
        "MCO（8 MHz）の入力",
        "ST-LINK の MCO（8 MHz）が HSE に入力されています（SB112・SB149 が ON）。GPIO として使うには、SB149 を OFF、SB148 を ON にします。",
      ),
    ],
    PH1: [info("bridge-closed", "CN11-31 につながっている", "既定で CN11 の 31 番につながっています（SB163 が ON）。")],
  },
  disconnected: {
    "CN11-25": "SB144・SB145 が OFF",
    "CN11-27": "SB144・SB145 が OFF",
    "CN11-29": "SB148 が OFF",
  },
  controls: [
    { id: "B1", look: "user", label: "B1 USER", title: "B1 USER（PC13）", target: { kind: "pin", pin: "PC13" } },
    { id: "B2", look: "reset", label: "B2 RESET", title: "B2 RESET（NRST）", target: { kind: "fixed", net: "RESET" } },
  ],
  ports: [
    { id: "CN13", title: "USB OTG（CN13）", query: "CN13" },
    { id: "CN14", title: "Ethernet（CN14、RJ45）", query: "RJ45" },
  ],
  filters: ["TIM", "UART", "SPI", "I2C", "CAN", "ADC", "DAC", "USB", "ETH"],
  examples: ["PA5", "D13", "CN11-21", "TIM2_CH1", "CAN", "RMII", "LED"],
  layout: nucleo144({ stlink: { cx: 35.1, cy: 15.3, size: 7, leads: 12 }, separationY: 25 }),
});
