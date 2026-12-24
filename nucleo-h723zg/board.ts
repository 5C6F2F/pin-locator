/**
 * NUCLEO-H723ZG（MB1364）のコネクタ配置と、ボード上の配線についての注意。
 * 出典: UM2407 Rev 6
 *   - Table 18〜21「ZIO connector (CN7〜CN10) pinout」
 *   - Table 22「Pin assignment of the ST morpho connector」
 *   - Table 12「USB pin configuration」、Table 13「Ethernet pin configuration」、
 *     Table 14「Solder bridge and jumper configuration」、7.4〜7.6 節
 * はんだブリッジ（SB）の状態は出荷時の既定値。
 */
import { caution, defineBoard, info, wiring, type FixedNetInfo } from "../src/data/board";
import { CN7_ODD, CN9_EVEN, cn11, cn12, cn8, zio } from "../src/data/nucleo144";
import { nucleo144 } from "../src/layouts/nucleo144";
import { MCU_PINS, type McuPinName } from "./mcu.generated";

const FIXED_NETS = {
  GND: { tone: "ground", summary: "グラウンド", notes: [] },
  AGND: { tone: "ground", summary: "アナログ用のグラウンド", notes: [] },
  "3V3_VDD": {
    tone: "power",
    summary: "マイコンの電源につながる 3.3 V",
    notes: [
      info("jumper", "JP5 で 1.8 V にもできる", "マイコンの電圧（VDD_MCU）は JP5 の 1-2 側で 3.3 V、2-3 側で 1.8 V になります。"),
    ],
  },
  "3V3": {
    tone: "power",
    summary: "3.3 V の電源",
    notes: [
      info(
        "switch",
        "3.3 V の入力にもなる",
        "3.0〜3.6 V、最大 1.3 A の入力にも使えます。その場合は ST-LINK に電源が入らないので、書き込みとデバッグはできません。",
      ),
    ],
  },
  "5V": {
    tone: "power",
    summary: "5 V の電源",
    notes: [
      info(
        "power",
        "給電中は出力になる",
        "USB、VIN、5V_EXT のどれかで給電しているときに出力として使えます。電流は給電元の上限を超えないようにします。",
      ),
    ],
  },
  "5V_USB_STLK": { tone: "power", summary: "ST-LINK の USB から来る 5 V", notes: [] },
  "5V_EXT": {
    tone: "power",
    summary: "外部 5 V の入力",
    notes: [
      info("limit", "4.75〜5.25 V、500 mA", "4.75〜5.25 V を入力します。電流は最大 500 mA です。"),
      caution("jumper", "JP2 の付け替え", "使うときは JP2 を 5-6 側（EXT）に付け替えます。"),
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
      caution("jumper", "JP2 の付け替え", "使うときは JP2 を 3-4 側（VIN）に付け替えます。"),
    ],
  },
  IOREF: { tone: "power", summary: "Arduino シールド向けの I/O 電圧（3.3 V）", notes: [] },
  VDDA: { tone: "power", summary: "アナログ用の電源 VDDA", notes: [] },
  VREFP: { tone: "power", summary: "ADC と DAC の基準電圧 VREF+", notes: [] },
  VBAT: {
    tone: "power",
    summary: "バックアップ用の電源",
    notes: [info("bridge-closed", "VDD_MCU につながっている", "既定では VDD_MCU につながっています（SB52 が ON）。")],
  },
  BOOT0: {
    tone: "control",
    summary: "起動するメモリの選択",
    notes: [
      info("boot", "既定は Low", "既定は Low です。CN11 の 5 番と 7 番をジャンパでつなぐと High になります。"),
    ],
  },
  NRST: {
    tone: "control",
    summary: "リセット（Low で有効）",
    notes: [info("reset", "B2 と ST-LINK", "黒い RESET ボタン（B2）と ST-LINK のリセット出力につながっています。")],
  },
} as const satisfies Readonly<Record<string, FixedNetInfo<McuPinName>>>;

type FixedNet = keyof typeof FIXED_NETS;

const NAMES = {
  vdd: "3V3_VDD",
  ext5v: "5V_EXT",
  reset: "NRST",
  v33: "3V3",
  v5: "5V",
  analogRef: "VREFP",
  stlink5v: "5V_USB_STLK",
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
    ["A3", "PB1"],
    ["A4", "PC2"],
    ["A5", "PF10"],
    ["D72", "PB2"],
    ["D71", "PE9"],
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
  ["AREF", "VREFP"],
  ["GND", "GND"],
  ["D13", "PA5"],
  ["D12", "PA6"],
  ["D11", "PB5"],
  ["D10", "PD14"],
  ["D9", "PD15"],
  ["D8", "PF3"],
]);

export const CN10 = zio<FixedNet>(
  "CN10",
  [
    ["AVDD", "VDDA"],
    ["AGND", "AGND"],
    ["GND", "GND"],
    ["A6", "PF4"],
    ["A7", "PF5"],
    ["A8", "PF6"],
    ["D26", "PG6"],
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
    ["D7", "PG12"],
    ["D6", "PE9"],
    ["D5", "PE11"],
    ["D4", "PE14"],
    ["D3", "PE13"],
    ["D2", "PG14"],
    ["D1", "PB6"],
    ["D0", "PB7"],
    ["D42", "PE8"],
    ["D41", "PE7"],
    ["GND", "GND"],
    ["D40", "PE10"],
    ["D39", "PE12"],
    ["D38", "PE6"],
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
    `ST-LINK の仮想 COM ポート（USART3_${signal}）につながっています（SB12・SB19 が ON）。モルフォコネクタで使うときは SB12・SB19 を OFF にします。`,
  );
const CRYSTAL = caution(
  "crystal",
  "32.768 kHz の水晶",
  "32.768 kHz の水晶（X2）につながっています。GPIO として使うには、R38 と R39 を外して SB40・SB41 を ON にします。",
);
const A4_A5 = (name: string, i2c: string) =>
  info(
    "switch",
    "A4・A5 の切り替え",
    `既定で ${name} につながっています（SB53・SB60 が ON）。SB53・SB60 を OFF、SB55・SB62 を ON にすると、${name} は ${i2c} につながります。`,
  );
const ANALOG_PAD = (pin: string) =>
  info(
    "info",
    `端子は ${pin}_C`,
    `チップの端子は ${pin}_C です。${pin} のデジタル機能は、SYSCFG で設定する内部のアナログスイッチが閉じているときに使えます。`,
  );
const PE2_SHARED = caution(
  "bridge-closed",
  "D31 と D56 は同じピン",
  "CN9 の 14 番（D56）と CN10 の 25 番（D31）の両方につながっているので、同時には使えません。D56 から切り離すには SB67 を OFF にします。",
);

const tolerant = (code: string, extra = "") => ({
  label: "5 V トレラント",
  tolerant: true,
  note: `I/O の種類は ${code} です。${extra}絶対最大定格は電源電圧 + 4.0 V なので、ボードに電源が入っていないときは 5 V を加えられません。4 V を超える電圧を受けるときは、内蔵のプルアップとプルダウンも無効にします。`,
});
const intolerant = (code: string) => ({
  label: "5 V 非対応",
  tolerant: false,
  note: `I/O の種類は ${code} です。絶対最大定格は 4.0 V なので、5 V は加えられません。`,
});
const ANALOG = "ADC などのアナログ機能に使うときは 4.0 V までです。";

export const NUCLEO_H723ZG = defineBoard<McuPinName, FixedNet>({
  slug: "nucleo-h723zg",
  name: "NUCLEO-H723ZG",
  mcu: {
    marking: ["STM32", "H723ZGT6"],
    package: "LQFP144",
    pins: MCU_PINS,
    // DS13313 Rev 5 Table 7 と Table 9
    io: {
      structures: {
        FT: tolerant("FT"),
        FT_h: tolerant("FT_h"),
        FT_f: tolerant("FT_f"),
        FT_fh: tolerant("FT_fh"),
        FT_u: tolerant("FT_u"),
        FT_ha: tolerant("FT_ha", ANALOG),
        FT_fa: tolerant("FT_fa", ANALOG),
        FT_fha: tolerant("FT_fha", ANALOG),
        TT_a: intolerant("TT_a"),
        TT_h: intolerant("TT_h"),
        TT_ha: intolerant("TT_ha"),
      },
      standard: "FT_h",
      // PC2 と PC3 は、LQFP144 では PC2_C と PC3_C の端子に出ている
      exceptions: {
        PA0: "FT_ha",
        PA1: "FT_ha",
        PA2: "FT_ha",
        PA3: "FT_ha",
        PA4: "TT_ha",
        PA5: "TT_ha",
        PA6: "FT_ha",
        PA7: "TT_ha",
        PA8: "FT_fh",
        PA9: "FT_u",
        PA10: "FT_u",
        PA11: "FT_u",
        PA12: "FT_u",
        PA13: "FT",
        PA14: "FT",
        PA15: "FT",
        PB0: "TT_ha",
        PB1: "FT_ha",
        PB2: "FT_ha",
        PB6: "FT_fh",
        PB7: "FT_fa",
        PB8: "FT_fh",
        PB9: "FT_fh",
        PB10: "FT_fh",
        PB11: "FT_f",
        PC0: "FT_ha",
        PC1: "FT_ha",
        PC2: "TT_a",
        PC3: "TT_a",
        PC4: "TT_ha",
        PC5: "TT_ha",
        PC9: "FT_fh",
        PC10: "FT_fh",
        PC11: "FT_fh",
        PC13: "FT",
        PC14: "FT",
        PC15: "FT",
        PD12: "FT_fh",
        PD13: "FT_fh",
        PE7: "TT_ha",
        PE8: "TT_ha",
        PE9: "TT_ha",
        PE10: "FT_ha",
        PE11: "FT_ha",
        PF0: "FT_fh",
        PF1: "FT_fh",
        PF3: "FT_ha",
        PF4: "FT_ha",
        PF5: "FT_ha",
        PF6: "FT_ha",
        PF7: "FT_ha",
        PF8: "FT_ha",
        PF9: "FT_ha",
        PF10: "FT_ha",
        PF11: "FT_ha",
        PF12: "FT_ha",
        PF13: "FT_ha",
        PF14: "FT_fha",
        PF15: "FT_fh",
        PG1: "TT_h",
        PH0: "FT",
        PH1: "FT",
      },
    },
  },
  connectors: [CN11, CN8, CN9, CN7, CN10, CN12],
  fixedNets: FIXED_NETS,
  fixedAliases: {
    グラウンド: "GND",
    グランド: "GND",
    "+3V3": "3V3",
    "3.3V": "3V3",
    "+3.3V": "3V3",
    "+5V": "5V",
    VDD: "3V3_VDD",
    E5V: "5V_EXT",
    U5V: "5V_USB_STLK",
    AVDD: "VDDA",
    AREF: "VREFP",
    "VREF+": "VREFP",
    RESET: "NRST",
    RST: "NRST",
    リセット: "NRST",
    B2: "NRST",
  },
  features: [
    { terms: ["LED", "LD1", "USERLED"], pins: ["PB0"], via: "LD1（緑）" },
    { terms: ["LED", "LD2", "USERLED"], pins: ["PE1"], via: "LD2（黄）" },
    { terms: ["LED", "LD3", "USERLED"], pins: ["PB14"], via: "LD3（赤）" },
    { terms: ["B1", "USER", "BUTTON", "USERBUTTON", "ボタン"], pins: ["PC13"], via: "B1（ユーザーボタン）" },
    { terms: ["SWD"], pins: ["PA13", "PA14"], via: "ST-LINK の SWD" },
    { terms: ["SWDIO"], pins: ["PA13"], via: "ST-LINK の SWDIO" },
    { terms: ["SWCLK"], pins: ["PA14"], via: "ST-LINK の SWCLK" },
    { terms: ["SWO"], pins: ["PB3"], via: "ST-LINK の SWO" },
    { terms: ["VCP", "STLINK", "仮想COM"], pins: ["PD8", "PD9"], via: "ST-LINK の仮想 COM ポート" },
    { terms: ["LSE", "X2", "32K", "32KHZ"], pins: ["PC14", "PC15"], via: "32.768 kHz の水晶（X2）" },
    { terms: ["HSE", "OSC"], pins: ["PH0", "PH1"], via: "HSE（ST-LINK の MCO を入力）" },
    { terms: ["PC2C"], pins: ["PC2"], via: "チップの端子名 PC2_C" },
    { terms: ["PC3C"], pins: ["PC3"], via: "チップの端子名 PC3_C" },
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
        ["PWR_EN", "PD10"],
        ["OVCR", "PG7"],
      ],
    ),
  ],
  pinNotes: {
    PA1: [ethernet("REF_CLK", "SB57")],
    PA2: [ethernet("MDIO", "SB72")],
    PA5: [
      info("led", "LD1 に切り替え可", "SB39 を OFF、SB47 を ON にすると、緑の LED（LD1）が PB0 ではなくここにつながります。"),
    ],
    PA7: [
      ethernet("CRS_DV", "SB31"),
      info("switch", "D11 の切り替え", "SB35 を OFF、SB33 を ON にすると、D11 が PB5 からここに切り替わります。"),
    ],
    PA8: [info("usb", "USB の SOF", "USB OTG の SOF を確かめるテストポイント（TP4）につながっています。")],
    PA9: [
      caution("usb", "USB の VBUS", "USB OTG（CN13）の VBUS につながっています（SB23 が ON）。GPIO として使うときは SB23 を OFF にします。"),
    ],
    PA10: [
      caution("usb", "USB の ID", "USB OTG（CN13）の ID につながっています（SB24 が ON）。GPIO として使うときは SB24 を OFF にします。"),
    ],
    PA11: [
      caution(
        "usb",
        "USB の D-",
        "USB OTG（CN13）の D- につながっています（SB21 が ON）。モルフォコネクタで使うときは SB21 を OFF、SB16 を ON にします。",
      ),
    ],
    PA12: [
      caution(
        "usb",
        "USB の D+",
        "USB OTG（CN13）の D+ につながっています（SB22 が ON）。モルフォコネクタで使うときは SB22 を OFF、SB17 を ON にします。",
      ),
    ],
    PA13: [caution("debug", "SWDIO", "ST-LINK の SWDIO です。GPIO に使うと、デバッグや書き込みに支障が出ます。")],
    PA14: [caution("debug", "SWCLK", "ST-LINK の SWCLK です。GPIO に使うと、デバッグや書き込みに支障が出ます。")],
    PB0: [info("led", "LD1（緑）", "緑のユーザー LED（LD1）につながっています（SB39 が ON）。High で点灯します。")],
    PB2: [
      info("switch", "D27 と D72 の切り替え", "既定で D27 につながっています（SB63 が ON）。SB63 を OFF、SB69 を ON にすると D72 に切り替わります。"),
    ],
    PB3: [info("debug", "SWO", "ST-LINK の SWO につながっています（SB32 が ON）。")],
    PB5: [
      info("switch", "D11 の切り替え", "既定で D11 につながっています（SB35 が ON）。SB35 を OFF、SB33 を ON にすると、D11 は PA7 につながります。"),
    ],
    PB8: [info("switch", "A5 に切り替え可", "SB62 を ON、SB60 を OFF にすると、A5 にもつながります。")],
    PB9: [info("switch", "A4 に切り替え可", "SB55 を ON、SB53 を OFF にすると、A4 にもつながります。")],
    PB13: [
      caution(
        "ethernet",
        "Ethernet の TXD1",
        "Ethernet の PHY につながっています（JP6 が ON）。D18 として使うときは JP6 を外します。",
      ),
    ],
    PB14: [info("led", "LD3（赤）", "赤のユーザー LED（LD3）につながっています。High で点灯します。")],
    PC1: [ethernet("MDC", "SB64")],
    PC2: [ANALOG_PAD("PC2"), A4_A5("A4", "PB9")],
    PC3: [ANALOG_PAD("PC3")],
    PC4: [ethernet("RXD0", "SB36")],
    PC5: [ethernet("RXD1", "SB29")],
    PC13: [info("button", "B1（USER）", "青いユーザーボタン（B1）につながっています（SB51 が ON）。")],
    PC14: [CRYSTAL],
    PC15: [CRYSTAL],
    PD8: [vcp("TX")],
    PD9: [vcp("RX")],
    PD10: [
      caution(
        "usb",
        "USB の電源スイッチ",
        "USB OTG（CN13）に 5 V を送る電源スイッチにつながっています（SB77 が ON）。GPIO として使うときは SB77 を OFF にします。",
      ),
    ],
    PE1: [info("led", "LD2（黄）", "黄のユーザー LED（LD2）につながっています。High で点灯します。")],
    PE2: [PE2_SHARED],
    PE6: [
      info("switch", "D59 と D38 の切り替え", "既定で D59 につながっています（SB71 が ON）。SB71 を OFF、SB73 を ON にすると D38 に切り替わります。"),
    ],
    PE9: [
      info("switch", "D6 と D71 の切り替え", "既定で D6 につながっています（SB28 が ON）。SB28 を OFF、SB70 を ON にすると D71 に切り替わります。"),
    ],
    PF10: [A4_A5("A5", "PB8")],
    PF11: [caution("limit", "ADC には使えない", "このボードでは CN12 の 62 番の GPIO としてだけ使えます。ADC の入力には使えません。")],
    PG7: [
      caution(
        "usb",
        "USB の過電流検出",
        "USB OTG（CN13）の過電流検出につながっています（SB76 が ON）。GPIO として使うときは SB76 を OFF にします。",
      ),
    ],
    PG11: [ethernet("TX_EN", "SB27")],
    PG13: [ethernet("TXD0", "SB30")],
    PH0: [
      caution(
        "clock",
        "MCO（8 MHz）の入力",
        "ST-LINK の MCO（8 MHz）が HSE に入力されています（SB45 が ON）。GPIO として使うには、SB45 を OFF、SB44・SB46 を ON にします。",
      ),
    ],
    PH1: [info("bridge-open", "CN11-31 で使うには", "SB44 を ON にすると、CN11 の 31 番につながります。")],
  },
  disconnected: {
    "CN9-13": "SB69 が OFF",
    "CN9-15": "SB70 が OFF",
    "CN10-28": "SB73 が OFF",
    "CN11-25": "SB40・SB41 が OFF",
    "CN11-27": "SB40・SB41 が OFF",
    "CN11-29": "SB46 が OFF",
    "CN11-31": "SB44 が OFF",
    "CN12-12": "SB17 が OFF",
    "CN12-14": "SB16 が OFF",
  },
  controls: [
    { id: "B1", look: "user", label: "B1 USER", title: "B1 USER（PC13）", target: { kind: "pin", pin: "PC13" } },
    { id: "B2", look: "reset", label: "B2 RESET", title: "B2 RESET（NRST）", target: { kind: "fixed", net: "NRST" } },
  ],
  ports: [
    { id: "CN13", title: "USB OTG（CN13）", query: "CN13" },
    { id: "CN14", title: "Ethernet（CN14、RJ45）", query: "RJ45" },
  ],
  filters: ["TIM", "UART", "SPI", "I2C", "CAN", "ADC", "DAC", "USB", "ETH"],
  examples: ["PA5", "D13", "CN11-21", "TIM2_CH1", "FDCAN1", "RMII", "LED"],
  layout: nucleo144({ stlink: { cx: 29, cy: 13.4, size: 10, leads: 0 }, separationY: null }),
});
