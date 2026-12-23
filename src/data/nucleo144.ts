/**
 * Nucleo-144 のコネクタのうち、どのボードでも同じ部分。
 * 出典: UM1974 Rev 11 Table 19〜22・Table 31、UM2407 Rev 6 Table 17〜22
 */
import { net, zigzag, type ArduinoConnector, type MorphoConnector } from "./board";

type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
/** LQFP144 の I/O。どのチップでも同じ 114 本 */
export type Pin144 = `P${"A" | "B" | "C" | "D" | "E" | "F" | "G"}${Digit}` | "PH0" | "PH1";

/** 同じ位置でも、マニュアルによって電源の書き方が違う */
type SupplyNames<F extends string> = {
  readonly vdd: F;
  readonly ext5v: F;
  readonly reset: F;
  readonly v33: F;
  readonly v5: F;
  readonly analogRef: F;
  readonly stlink5v: F;
};
type CommonNet = "GND" | "AGND" | "BOOT0" | "VBAT" | "IOREF" | "VIN";

export type NamedPin<F extends string> = readonly [name: string, cell: Pin144 | F | "NC"];

/** 呼び名と配線を、奇数番と偶数番の列に分けて書いた表からコネクタを作る */
export const zio = <F extends string>(
  id: ArduinoConnector["id"],
  odd: readonly NamedPin<F>[],
  even: readonly NamedPin<F>[],
): ArduinoConnector<Pin144, F> => ({
  id,
  kind: "arduino",
  pins: zigzag(odd, even).map(([name, cell]) => ({ name, net: net<Pin144, F>(cell) })),
});

export const cn11 = <F extends string>(n: SupplyNames<F>): MorphoConnector<Pin144, F | CommonNet> => ({
  id: "CN11",
  kind: "morpho",
  // prettier-ignore
  pins: zigzag<Pin144 | F | CommonNet | "NC">(
    ["PC10", "PC12", n.vdd, "BOOT0", "PF6", "PF7", "PA13", "PA14", "PA15", "GND", "PB7", "PC13", "PC14", "PC15", "PH0", "PH1", "VBAT", "PC2",
     "PC3", "PD4", "PD5", "PD6", "PD7", "PE3", "GND", "PF1", "PF0", "PD1", "PD0", "PG0", "PE1", "PG9", "PG12", "NC", "PD9"],
    ["PC11", "PD2", n.ext5v, "GND", "NC", "IOREF", n.reset, n.v33, n.v5, "GND", "GND", "VIN", "NC", "PA0", "PA1", "PA4", "PB0", "PC1",
     "PC0", "PD3", "PG2", "PG3", "PE2", "PE4", "PE5", "PF2", "PF8", "PF9", "PG1", "GND", "PE6", "PG15", "PG10", "PG13", "PG11"],
  ).map((cell) => net<Pin144, F | CommonNet>(cell)),
});

export const cn12 = <F extends string>(n: SupplyNames<F>): MorphoConnector<Pin144, F | CommonNet> => ({
  id: "CN12",
  kind: "morpho",
  // prettier-ignore
  pins: zigzag<Pin144 | F | CommonNet | "NC">(
    ["PC9", "PB8", "PB9", n.analogRef, "GND", "PA5", "PA6", "PA7", "PB6", "PC7", "PA9", "PA8", "PB10", "PB4", "PB5", "PB3", "PA10", "PA2",
     "PA3", "GND", "PD13", "PD12", "PD11", "PE10", "PE12", "PE14", "PE15", "PE13", "PF13", "PF12", "PG14", "GND", "PD10", "PG7", "PG4"],
    ["PC8", "PC6", "PC5", n.stlink5v, "PD8", "PA12", "PA11", "PB12", "PB11", "GND", "PB2", "PB1", "PB15", "PB14", "PB13", "AGND", "PC4", "PF5",
     "PF4", "PE8", "PF10", "PE7", "PD14", "PD15", "PF14", "PE9", "GND", "PE11", "PF3", "PF15", "PF11", "PE0", "PG8", "PG5", "PG6"],
  ).map((cell) => net<Pin144, F | CommonNet>(cell)),
});

export const cn8 = <F extends string>(n: SupplyNames<F>): ArduinoConnector<Pin144, F | CommonNet> =>
  zio<F | CommonNet>(
    "CN8",
    [
      ["NC", "NC"],
      ["IOREF", "IOREF"],
      [n.reset, n.reset],
      [n.v33, n.v33],
      [n.v5, n.v5],
      ["GND", "GND"],
      ["GND", "GND"],
      ["VIN", "VIN"],
    ],
    [
      ["D43", "PC8"],
      ["D44", "PC9"],
      ["D45", "PC10"],
      ["D46", "PC11"],
      ["D47", "PC12"],
      ["D48", "PD2"],
      ["D49", "PG2"],
      ["D50", "PG3"],
    ],
  );

/** CN9 の偶数番。SAI、USART、TIM の名前が付いた列 */
export const CN9_EVEN: readonly NamedPin<"GND">[] = [
  ["D51", "PD7"],
  ["D52", "PD6"],
  ["D53", "PD5"],
  ["D54", "PD4"],
  ["D55", "PD3"],
  ["GND", "GND"],
  ["D56", "PE2"],
  ["D57", "PE4"],
  ["D58", "PE5"],
  ["D59", "PE6"],
  ["D60", "PE3"],
  ["D61", "PF8"],
  ["D62", "PF7"],
  ["D63", "PF9"],
  ["D64", "PG1"],
];

/** CN7 の奇数番。I2S と SPI の名前が付いた列 */
export const CN7_ODD: readonly NamedPin<never>[] = [
  ["D16", "PC6"],
  ["D17", "PB15"],
  ["D18", "PB13"],
  ["D19", "PB12"],
  ["D20", "PA15"],
  ["D21", "PC7"],
  ["D22", "PB5"],
  ["D23", "PB3"],
  ["D24", "PA4"],
  ["D25", "PB4"],
];
