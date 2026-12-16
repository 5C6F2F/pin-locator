export type Category =
  | "pwm"
  | "timer"
  | "uart"
  | "spi"
  | "i2c"
  | "can"
  | "adc"
  | "dac"
  | "usb"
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
  "usb",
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
  usb: "USB",
  system: "システム",
  other: "その他",
};

const RULES: readonly (readonly [RegExp, Category])[] = [
  [/^TIM\d+_CH\d+N?$/, "pwm"],
  [/^TIM\d+_/, "timer"],
  [/^US?ART\d+_/, "uart"],
  [/^(SPI\d+|I2S\d*)_/, "spi"],
  [/^(FMP)?I2C\d+_/, "i2c"],
  [/^CAN\d+_/, "can"],
  [/^ADC\d+_IN\d+$/, "adc"],
  [/^DAC_OUT\d+$/, "dac"],
  [/^USB_/, "usb"],
  [/^(SYS|RCC|RTC)_/, "system"],
];

export const categoryOf = (signal: string): Category =>
  RULES.find(([pattern]) => pattern.test(signal))?.[1] ?? "other";
