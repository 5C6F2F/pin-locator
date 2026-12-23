/**
 * NUCLEO-F446RE（MB1136）のコネクタ配置と、ボード上の配線についての注意。
 * 出典: UM1724 Rev 17
 *   - Table 29「ST morpho connector on NUCLEO-F401RE, NUCLEO-F411RE, NUCLEO-F446RE」
 *   - Table 19「ARDUINO connectors on NUCLEO-F446RE」、Figure 24
 *   - Table 10「Solder bridges」、7.5〜7.10 節
 * はんだブリッジ（SB）の状態は出荷時の既定値。
 */
import { defineBoard, type ArduinoConnector, type FixedNetInfo, type MorphoConnector, type Net } from "../src/data/board";
import { NUCLEO_64 } from "../src/layouts/nucleo64";
import { MCU_PINS } from "./mcu.generated";

export type McuPinName = (typeof MCU_PINS)[number]["name"];

const FIXED_NETS = {
  GND: { tone: "ground", summary: "グラウンド", notes: [] },
  AGND: { tone: "ground", summary: "アナログ用のグラウンド", notes: [] },
  VDD: { tone: "power", summary: "マイコンの電源 VDD", notes: [] },
  "+3V3": {
    tone: "power",
    summary: "3.3 V の電源",
    notes: [
      {
        icon: "power",
        label: "最大 500 mA",
        text: "レギュレータ U4 の出力で、最大 500 mA まで取り出せます。",
        tone: "info",
      },
      {
        icon: "switch",
        label: "3.3 V の入力にもなる",
        text: "ST-LINK 部を切り離したとき、または SB2 と SB12 を OFF にしたときは、3.0〜3.6 V の入力にも使えます。",
        tone: "info",
      },
    ],
  },
  "+5V": {
    tone: "power",
    summary: "5 V の電源",
    notes: [
      {
        icon: "power",
        label: "給電中は出力になる",
        text: "USB、VIN、E5V のどれかで給電しているときに出力として使えます。電流は給電元の上限を超えないようにします。",
        tone: "info",
      },
    ],
  },
  U5V: {
    tone: "power",
    summary: "ST-LINK の USB から来る 5 V",
    notes: [
      {
        icon: "info",
        label: "+5V より先に立ち上がる",
        text: "+5V より先に立ち上がります。",
        tone: "info",
      },
    ],
  },
  E5V: {
    tone: "power",
    summary: "外部 5 V の入力",
    notes: [
      {
        icon: "limit",
        label: "4.75〜5.25 V、500 mA",
        text: "4.75〜5.25 V、最大 500 mA。",
        tone: "info",
      },
      {
        icon: "jumper",
        label: "JP5 と JP1 の付け替え",
        text: "使うときは JP5 を 2-3 側に付け替え、JP1 を外します。",
        tone: "caution",
      },
    ],
  },
  VIN: {
    tone: "power",
    summary: "外部電源の入力（7〜12 V）",
    notes: [
      {
        icon: "limit",
        label: "最大 250〜800 mA",
        text: "流せる電流は電圧で変わります。7 V で 800 mA、9 V 以下で 450 mA、12 V 以下で 250 mA。",
        tone: "info",
      },
      {
        icon: "jumper",
        label: "JP5 と JP1 の付け替え",
        text: "使うときは JP5 を 2-3 側に付け替え、JP1 を外します。",
        tone: "caution",
      },
    ],
  },
  IOREF: {
    tone: "power",
    summary: "Arduino シールド向けの I/O 電圧（3.3 V）",
    notes: [],
  },
  AVDD: {
    tone: "power",
    summary: "マイコンのアナログ電源 VDDA",
    notes: [
      {
        icon: "bridge-closed",
        label: "VDD につながっている",
        text: "既定では VDD につながっています（SB57 が ON）。",
        tone: "info",
      },
      {
        icon: "info",
        label: "CN5-8 は AREF",
        text: "CN5 の 8 番は Arduino の AREF にあたります。",
        tone: "info",
      },
    ],
  },
  VBAT: {
    tone: "power",
    summary: "RTC などのバックアップ電源",
    notes: [
      {
        icon: "bridge-closed",
        label: "VDD につながっている",
        text: "既定では VDD につながっています（SB45 が ON）。",
        tone: "info",
      },
    ],
  },
  BOOT0: {
    tone: "control",
    summary: "起動モードの選択",
    notes: [
      {
        icon: "boot",
        label: "既定は Low",
        text: "既定は Low です。CN7 の 5 番（VDD）と 7 番をジャンパでつなぐと High になります。",
        tone: "info",
      },
    ],
  },
  RESET: {
    tone: "control",
    summary: "マイコンの NRST（Low でリセット）",
    notes: [
      {
        icon: "reset",
        label: "B2 と ST-LINK",
        text: "黒い RESET ボタン（B2）と ST-LINK もここにつながっています。",
        tone: "info",
      },
    ],
  },
} as const satisfies Readonly<Record<string, FixedNetInfo<McuPinName>>>;

export type FixedNet = keyof typeof FIXED_NETS;

const io = (pin: McuPinName): Net<McuPinName, FixedNet> => ({ kind: "io", pin });
const fx = (net: FixedNet): Net<McuPinName, FixedNet> => ({ kind: "fixed", net });
const NC: Net<McuPinName, FixedNet> = { kind: "nc" };

export const CN7: MorphoConnector<McuPinName, FixedNet> = {
  id: "CN7",
  kind: "morpho",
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

export const CN10: MorphoConnector<McuPinName, FixedNet> = {
  id: "CN10",
  kind: "morpho",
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

export const CN6: ArduinoConnector<McuPinName, FixedNet> = {
  id: "CN6",
  kind: "arduino",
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

export const CN8: ArduinoConnector<McuPinName, FixedNet> = {
  id: "CN8",
  kind: "arduino",
  pins: [
    { net: io("PA0"), name: "A0" },
    { net: io("PA1"), name: "A1" },
    { net: io("PA4"), name: "A2" },
    { net: io("PB0"), name: "A3" },
    { net: io("PC1"), name: "A4" },
    { net: io("PC0"), name: "A5" },
  ],
};

export const CN5: ArduinoConnector<McuPinName, FixedNet> = {
  id: "CN5",
  kind: "arduino",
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

export const CN9: ArduinoConnector<McuPinName, FixedNet> = {
  id: "CN9",
  kind: "arduino",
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

export const NUCLEO_F446RE = defineBoard<McuPinName, FixedNet>({
  slug: "nucleo-f446re",
  name: "NUCLEO-F446RE",
  mcu: {
    marking: ["STM32", "F446RET6"],
    package: "LQFP64",
    pins: MCU_PINS,
    // DS10693 Rev 11 Table 10。TTa は ADC/DAC に直結していて 5 V に耐えない
    io: {
      structures: {
        FT: { label: "5 V トレラント（FT）", tolerant: true },
        FTf: { label: "5 V トレラント・I2C Fm+ 対応（FTf）", tolerant: true },
        TTa: { label: "5 V 非対応（TTa、最大 4.0 V）", tolerant: false },
      },
      standard: "FT",
      exceptions: { PA4: "TTa", PA5: "TTa", PC6: "FTf", PC7: "FTf" },
    },
  },
  connectors: [CN7, CN6, CN8, CN5, CN9, CN10],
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
    NRST: "RESET",
    RST: "RESET",
    リセット: "RESET",
    B2: "RESET",
  },
  features: [
    { terms: ["LED", "LD2", "USERLED"], pins: ["PA5"], via: "LD2（ユーザー LED）" },
    { terms: ["B1", "USER", "BUTTON", "USERBUTTON", "ボタン"], pins: ["PC13"], via: "B1（ユーザーボタン）" },
    { terms: ["SWD"], pins: ["PA13", "PA14"], via: "ST-LINK の SWD" },
    { terms: ["SWDIO"], pins: ["PA13"], via: "ST-LINK の SWDIO" },
    { terms: ["SWCLK"], pins: ["PA14"], via: "ST-LINK の SWCLK" },
    { terms: ["SWO"], pins: ["PB3"], via: "ST-LINK の SWO" },
    { terms: ["VCP", "STLINK", "仮想COM"], pins: ["PA2", "PA3"], via: "ST-LINK の仮想 COM ポート" },
    { terms: ["LSE", "X2", "32K", "32KHZ"], pins: ["PC14", "PC15"], via: "32.768 kHz の水晶（X2）" },
    { terms: ["HSE", "OSC"], pins: ["PH0", "PH1"], via: "HSE（ST-LINK の MCO を入力）" },
    { terms: ["BOOT1"], pins: ["PB2"], via: "BOOT1" },
  ],
  pinNotes: {
    PA2: [
      {
        icon: "serial",
        label: "仮想 COM の TX",
        text: "ST-LINK の仮想 COM ポート（USART2_TX）につながっています（SB13・SB14 が ON）。",
        tone: "caution",
      },
      {
        icon: "bridge-open",
        label: "D1 で使うには",
        text: "既定では D1（CN9 の 2 番）と CN10 の 35 番には出ていません。使うには SB62・SB63 を ON、SB13・SB14 を OFF にします。",
        tone: "caution",
      },
    ],
    PA3: [
      {
        icon: "serial",
        label: "仮想 COM の RX",
        text: "ST-LINK の仮想 COM ポート（USART2_RX）につながっています（SB13・SB14 が ON）。",
        tone: "caution",
      },
      {
        icon: "bridge-open",
        label: "D0 で使うには",
        text: "既定では D0（CN9 の 1 番）と CN10 の 37 番には出ていません。使うには SB62・SB63 を ON、SB13・SB14 を OFF にします。",
        tone: "caution",
      },
    ],
    PA5: [
      {
        icon: "led",
        label: "LD2（緑）",
        text: "緑のユーザー LED（LD2）につながっています（SB21 が ON）。High で点灯します。",
        tone: "info",
      },
    ],
    PA13: [
      {
        icon: "debug",
        label: "SWDIO",
        text: "ST-LINK の SWDIO です。ST-LINK 部を切り離さないまま GPIO に使うことは推奨されていません。",
        tone: "caution",
      },
    ],
    PA14: [
      {
        icon: "debug",
        label: "SWCLK",
        text: "ST-LINK の SWCLK です。ST-LINK 部を切り離さないまま GPIO に使うことは推奨されていません。",
        tone: "caution",
      },
    ],
    PB2: [
      {
        icon: "boot",
        label: "BOOT1",
        text: "BOOT1 を兼ねています。",
        tone: "info",
      },
    ],
    PB3: [
      {
        icon: "debug",
        label: "SWO",
        text: "ST-LINK の SWO（CN4）につながっています（SB15 が ON）。",
        tone: "info",
      },
    ],
    PC13: [
      {
        icon: "button",
        label: "B1（USER）",
        text: "青いユーザーボタン（B1）につながっています（SB17 が ON）。",
        tone: "info",
      },
      {
        icon: "limit",
        label: "±3 mA、2 MHz まで",
        text: "出力は ±3 mA まで、速さは 2 MHz（負荷 30 pF）までです。",
        tone: "caution",
      },
    ],
    PC14: [
      {
        icon: "crystal",
        label: "32.768 kHz の水晶",
        text: "32.768 kHz の水晶（X2）につながっていて、既定では CN7 の 25 番には出ていません（SB48・SB49 が OFF）。",
        tone: "caution",
      },
      {
        icon: "limit",
        label: "±3 mA、2 MHz まで",
        text: "出力は ±3 mA まで、速さは 2 MHz（負荷 30 pF）までです。",
        tone: "caution",
      },
    ],
    PC15: [
      {
        icon: "crystal",
        label: "32.768 kHz の水晶",
        text: "32.768 kHz の水晶（X2）につながっていて、既定では CN7 の 27 番には出ていません（SB48・SB49 が OFF）。",
        tone: "caution",
      },
      {
        icon: "limit",
        label: "±3 mA、2 MHz まで",
        text: "出力は ±3 mA まで、速さは 2 MHz（負荷 30 pF）までです。",
        tone: "caution",
      },
    ],
    PH0: [
      {
        icon: "clock",
        label: "MCO（8 MHz）の入力",
        text: "ST-LINK の MCO（8 MHz）がクロック入力としてつながっていて、既定では CN7 の 29 番には出ていません（SB55 が OFF）。",
        tone: "caution",
      },
    ],
    PH1: [
      {
        icon: "bridge-closed",
        label: "CN7-31 につながっている",
        text: "既定で CN7 の 31 番につながっています（SB54 が ON）。",
        tone: "info",
      },
    ],
    PC0: [
      {
        icon: "switch",
        label: "A4・A5 の切り替え",
        text: "既定で A5（CN8 の 6 番）につながっています。SB51・SB56 を OFF、SB46・SB52 を ON にすると、A4・A5 は PB9・PB8 に切り替わります。",
        tone: "info",
      },
    ],
    PC1: [
      {
        icon: "switch",
        label: "A4・A5 の切り替え",
        text: "既定で A4（CN8 の 5 番）につながっています。SB51・SB56 を OFF、SB46・SB52 を ON にすると、A4・A5 は PB9・PB8 に切り替わります。",
        tone: "info",
      },
    ],
  },
  disconnected: {
    "CN10-35": "SB62・SB63 が OFF",
    "CN9-2": "SB62・SB63 が OFF",
    "CN10-37": "SB62・SB63 が OFF",
    "CN9-1": "SB62・SB63 が OFF",
    "CN7-25": "SB48・SB49 が OFF",
    "CN7-27": "SB48・SB49 が OFF",
    "CN7-29": "SB55 が OFF",
  },
  // UM1724 7.7 節: B1 は PC13、B2 は NRST
  controls: [
    { id: "B1", look: "user", label: "B1 USER", title: "B1 USER（PC13）", target: { kind: "pin", pin: "PC13" } },
    { id: "B2", look: "reset", label: "B2 RESET", title: "B2 RESET（NRST）", target: { kind: "fixed", net: "RESET" } },
  ],
  // PWM ではなく TIM にしておくと、続けて 1 を打てば TIM1 に絞り込める
  filters: ["TIM", "UART", "SPI", "I2C", "CAN", "ADC", "DAC", "USB"],
  examples: ["PA5", "D13", "CN7-21", "TIM2_CH1", "CAN", "TX", "LED"],
  layout: NUCLEO_64,
});
