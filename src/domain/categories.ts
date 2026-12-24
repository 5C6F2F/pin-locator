export type Category =
  | "pwm"
  | "timer"
  | "uart"
  | "spi"
  | "i2c"
  | "can"
  | "adc"
  | "dac"
  | "analog"
  | "usb"
  | "eth"
  | "system"
  | "other";

export const CATEGORY_ORDER: readonly Category[] = [
  "pwm",
  "timer",
  "uart",
  "spi",
  "i2c",
  "can",
  "adc",
  "dac",
  "analog",
  "usb",
  "eth",
  "system",
  "other",
];

export const CATEGORY_LABEL: Readonly<Record<Category, string>> = {
  pwm: "PWM",
  timer: "タイマ",
  uart: "UART",
  spi: "SPI・I2S",
  i2c: "I2C",
  can: "CAN",
  adc: "ADC",
  dac: "DAC",
  analog: "アナログ",
  usb: "USB",
  eth: "Ethernet",
  system: "システム",
  other: "その他",
};

const RULES: readonly (readonly [RegExp, Category])[] = [
  [/^TIM\d+_CH\d+N?$/, "pwm"],
  [/^(LP)?TIM\d+_/, "timer"],
  // コンパレータから入るブレーク入力
  [/^COMP_TIM\d+_/, "timer"],
  // H7 の高分解能タイマ。CHA1〜CHE2 が出力で、ほかは外部イベントや同期の端子
  [/^HRTIM\d*_CH[A-F]\d$/, "pwm"],
  [/^HRTIM\d*_/, "timer"],
  [/^(LPU|US?)ART\d+_/, "uart"],
  [/^(SPI\d+|I2S\d*)_/, "spi"],
  [/^(FMP)?I2C\d+_/, "i2c"],
  [/^(FD)?CAN\d+_/, "can"],
  // H7 は差動入力の正と負を INP と INN で分ける
  [/^ADC\d+_IN[NP]?\d+$/, "adc"],
  [/^DAC\d*_OUT\d+$/, "dac"],
  [/^(COMP|OPAMP)\d+_/, "analog"],
  [/^USB_/, "usb"],
  [/^ETH_/, "eth"],
  [/^(SYS|RCC|RTC|PWR|CRS|DEBUG)_/, "system"],
];

export const categoryOf = (signal: string): Category =>
  RULES.find(([pattern]) => pattern.test(signal))?.[1] ?? "other";
