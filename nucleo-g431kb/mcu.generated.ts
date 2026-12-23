// このファイルは tools/gen_mcu_data.py が生成します。直接編集しないでください。
// 出典: https://github.com/STMicroelectronics/STM32_open_pin_data @ 45c04599e2e0a788c5ed9b6218dc5a28a36041f7
//   mcu/STM32G431K(6-8-B)Tx.xml
//   mcu/IP/GPIO-STM32G43x_gpio_v1_0_Modes.xml
// af が null の機能は AF レジスタを使わない機能（ADC 入力、DAC 出力、発振子など）です。
//
// 元のデータ: Copyright (c) 2020, STMicroelectronics. BSD 3-Clause License.
// ライセンスの全文は public/third-party-notices.txt にあります。

import type { McuPin } from "../src/data/types";

export type McuPinName =
  | "PA0"
  | "PA1"
  | "PA2"
  | "PA3"
  | "PA4"
  | "PA5"
  | "PA6"
  | "PA7"
  | "PA8"
  | "PA9"
  | "PA10"
  | "PA11"
  | "PA12"
  | "PA13"
  | "PA14"
  | "PA15"
  | "PB0"
  | "PB3"
  | "PB4"
  | "PB5"
  | "PB6"
  | "PB7"
  | "PB8"
  | "PF0"
  | "PF1"
  | "PG10";

export const MCU_PINS: readonly McuPin<McuPinName>[] = [
  {
    name: "PA0",
    position: 5,
    signals: [
      { name: "TIM2_CH1", af: 1 },
      { name: "USART2_CTS", af: 7 },
      { name: "USART2_NSS", af: 7 },
      { name: "COMP1_OUT", af: 8 },
      { name: "TIM8_BKIN", af: 9 },
      { name: "TIM8_ETR", af: 10 },
      { name: "TIM2_ETR", af: 14 },
      { name: "ADC1_IN1", af: null },
      { name: "ADC2_IN1", af: null },
      { name: "COMP1_INM", af: null },
      { name: "COMP3_INP", af: null },
      { name: "RTC_TAMP2", af: null },
      { name: "SYS_WKUP1", af: null },
    ],
  },
  {
    name: "PA1",
    position: 6,
    signals: [
      { name: "RTC_REFIN", af: 0 },
      { name: "TIM2_CH2", af: 1 },
      { name: "USART2_DE", af: 7 },
      { name: "USART2_RTS", af: 7 },
      { name: "TIM15_CH1N", af: 9 },
      { name: "ADC1_IN2", af: null },
      { name: "ADC2_IN2", af: null },
      { name: "COMP1_INP", af: null },
      { name: "OPAMP1_VINP", af: null },
      { name: "OPAMP1_VINP_SEC", af: null },
      { name: "OPAMP3_VINP", af: null },
      { name: "OPAMP3_VINP_SEC", af: null },
    ],
  },
  {
    name: "PA2",
    position: 7,
    signals: [
      { name: "TIM2_CH3", af: 1 },
      { name: "USART2_TX", af: 7 },
      { name: "COMP2_OUT", af: 8 },
      { name: "TIM15_CH1", af: 9 },
      { name: "LPUART1_TX", af: 12 },
      { name: "UCPD1_FRSTX1", af: 14 },
      { name: "UCPD1_FRSTX2", af: 14 },
      { name: "ADC1_IN3", af: null },
      { name: "COMP2_INM", af: null },
      { name: "OPAMP1_VOUT", af: null },
      { name: "RCC_LSCO", af: null },
      { name: "SYS_WKUP4", af: null },
    ],
  },
  {
    name: "PA3",
    position: 8,
    signals: [
      { name: "TIM2_CH4", af: 1 },
      { name: "SAI1_CK1", af: 3 },
      { name: "USART2_RX", af: 7 },
      { name: "TIM15_CH2", af: 9 },
      { name: "LPUART1_RX", af: 12 },
      { name: "SAI1_MCLK_A", af: 13 },
      { name: "ADC1_IN4", af: null },
      { name: "COMP2_INP", af: null },
      { name: "OPAMP1_VINM", af: null },
      { name: "OPAMP1_VINM0", af: null },
      { name: "OPAMP1_VINM_SEC", af: null },
      { name: "OPAMP1_VINP", af: null },
      { name: "OPAMP1_VINP_SEC", af: null },
    ],
  },
  {
    name: "PA4",
    position: 9,
    signals: [
      { name: "TIM3_CH2", af: 2 },
      { name: "SPI1_NSS", af: 5 },
      { name: "I2S3_WS", af: 6 },
      { name: "SPI3_NSS", af: 6 },
      { name: "USART2_CK", af: 7 },
      { name: "SAI1_FS_B", af: 13 },
      { name: "ADC2_IN17", af: null },
      { name: "COMP1_INM", af: null },
      { name: "DAC1_OUT1", af: null },
    ],
  },
  {
    name: "PA5",
    position: 10,
    signals: [
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 2 },
      { name: "SPI1_SCK", af: 5 },
      { name: "UCPD1_FRSTX1", af: 14 },
      { name: "UCPD1_FRSTX2", af: 14 },
      { name: "ADC2_IN13", af: null },
      { name: "COMP2_INM", af: null },
      { name: "DAC1_OUT2", af: null },
      { name: "OPAMP2_VINM", af: null },
      { name: "OPAMP2_VINM0", af: null },
      { name: "OPAMP2_VINM_SEC", af: null },
    ],
  },
  {
    name: "PA6",
    position: 11,
    signals: [
      { name: "TIM16_CH1", af: 1 },
      { name: "TIM3_CH1", af: 2 },
      { name: "TIM8_BKIN", af: 4 },
      { name: "SPI1_MISO", af: 5 },
      { name: "TIM1_BKIN", af: 6 },
      { name: "COMP1_OUT", af: 8 },
      { name: "LPUART1_CTS", af: 12 },
      { name: "ADC2_IN3", af: null },
      { name: "OPAMP2_VOUT", af: null },
    ],
  },
  {
    name: "PA7",
    position: 12,
    signals: [
      { name: "TIM17_CH1", af: 1 },
      { name: "TIM3_CH2", af: 2 },
      { name: "TIM8_CH1N", af: 4 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "TIM1_CH1N", af: 6 },
      { name: "COMP2_OUT", af: 8 },
      { name: "UCPD1_FRSTX1", af: 14 },
      { name: "UCPD1_FRSTX2", af: 14 },
      { name: "ADC2_IN4", af: null },
      { name: "COMP2_INP", af: null },
      { name: "OPAMP1_VINP", af: null },
      { name: "OPAMP1_VINP_SEC", af: null },
      { name: "OPAMP2_VINP", af: null },
      { name: "OPAMP2_VINP_SEC", af: null },
    ],
  },
  {
    name: "PA8",
    position: 18,
    signals: [
      { name: "RCC_MCO", af: 0 },
      { name: "I2C3_SCL", af: 2 },
      { name: "I2C2_SDA", af: 4 },
      { name: "I2S2_MCK", af: 5 },
      { name: "TIM1_CH1", af: 6 },
      { name: "USART1_CK", af: 7 },
      { name: "TIM4_ETR", af: 10 },
      { name: "SAI1_CK2", af: 12 },
      { name: "SAI1_SCK_A", af: 14 },
    ],
  },
  {
    name: "PA9",
    position: 19,
    signals: [
      { name: "I2C3_SMBA", af: 2 },
      { name: "I2C2_SCL", af: 4 },
      { name: "I2S3_MCK", af: 5 },
      { name: "TIM1_CH2", af: 6 },
      { name: "USART1_TX", af: 7 },
      { name: "TIM15_BKIN", af: 9 },
      { name: "TIM2_CH3", af: 10 },
      { name: "SAI1_FS_A", af: 14 },
      { name: "UCPD1_DBCC1", af: null },
    ],
  },
  {
    name: "PA10",
    position: 20,
    signals: [
      { name: "TIM17_BKIN", af: 1 },
      { name: "CRS_SYNC", af: 3 },
      { name: "I2C2_SMBA", af: 4 },
      { name: "SPI2_MISO", af: 5 },
      { name: "TIM1_CH3", af: 6 },
      { name: "USART1_RX", af: 7 },
      { name: "TIM2_CH4", af: 10 },
      { name: "TIM8_BKIN", af: 11 },
      { name: "SAI1_D1", af: 12 },
      { name: "SAI1_SD_A", af: 14 },
      { name: "SYS_PVD_IN", af: null },
      { name: "UCPD1_DBCC2", af: null },
    ],
  },
  {
    name: "PA11",
    position: 21,
    signals: [
      { name: "I2S2_SD", af: 5 },
      { name: "SPI2_MOSI", af: 5 },
      { name: "TIM1_CH1N", af: 6 },
      { name: "USART1_CTS", af: 7 },
      { name: "USART1_NSS", af: 7 },
      { name: "COMP1_OUT", af: 8 },
      { name: "FDCAN1_RX", af: 9 },
      { name: "TIM4_CH1", af: 10 },
      { name: "TIM1_CH4", af: 11 },
      { name: "TIM1_BKIN2", af: 12 },
      { name: "USB_DM", af: null },
    ],
  },
  {
    name: "PA12",
    position: 22,
    signals: [
      { name: "TIM16_CH1", af: 1 },
      { name: "I2S_CKIN", af: 5 },
      { name: "TIM1_CH2N", af: 6 },
      { name: "USART1_DE", af: 7 },
      { name: "USART1_RTS", af: 7 },
      { name: "COMP2_OUT", af: 8 },
      { name: "FDCAN1_TX", af: 9 },
      { name: "TIM4_CH2", af: 10 },
      { name: "TIM1_ETR", af: 11 },
      { name: "USB_DP", af: null },
    ],
  },
  {
    name: "PA13",
    position: 23,
    signals: [
      { name: "SYS_JTMS-SWDIO", af: 0 },
      { name: "TIM16_CH1N", af: 1 },
      { name: "I2C1_SCL", af: 4 },
      { name: "IR_OUT", af: 5 },
      { name: "USART3_CTS", af: 7 },
      { name: "USART3_NSS", af: 7 },
      { name: "TIM4_CH3", af: 10 },
      { name: "SAI1_SD_B", af: 13 },
    ],
  },
  {
    name: "PA14",
    position: 24,
    signals: [
      { name: "SYS_JTCK-SWCLK", af: 0 },
      { name: "LPTIM1_OUT", af: 1 },
      { name: "I2C1_SDA", af: 4 },
      { name: "TIM8_CH2", af: 5 },
      { name: "TIM1_BKIN", af: 6 },
      { name: "USART2_TX", af: 7 },
      { name: "SAI1_FS_B", af: 13 },
    ],
  },
  {
    name: "PA15",
    position: 25,
    signals: [
      { name: "SYS_JTDI", af: 0 },
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM8_CH1", af: 2 },
      { name: "I2C1_SCL", af: 4 },
      { name: "SPI1_NSS", af: 5 },
      { name: "I2S3_WS", af: 6 },
      { name: "SPI3_NSS", af: 6 },
      { name: "USART2_RX", af: 7 },
      { name: "UART4_DE", af: 8 },
      { name: "UART4_RTS", af: 8 },
      { name: "TIM1_BKIN", af: 9 },
      { name: "TIM2_ETR", af: 14 },
    ],
  },
  {
    name: "PB0",
    position: 13,
    signals: [
      { name: "TIM3_CH3", af: 2 },
      { name: "TIM8_CH2N", af: 4 },
      { name: "TIM1_CH2N", af: 6 },
      { name: "UCPD1_FRSTX1", af: 14 },
      { name: "UCPD1_FRSTX2", af: 14 },
      { name: "ADC1_IN15", af: null },
      { name: "COMP4_INP", af: null },
      { name: "OPAMP2_VINP", af: null },
      { name: "OPAMP2_VINP_SEC", af: null },
      { name: "OPAMP3_VINP", af: null },
      { name: "OPAMP3_VINP_SEC", af: null },
    ],
  },
  {
    name: "PB3",
    position: 26,
    signals: [
      { name: "SYS_JTDO-SWO", af: 0 },
      { name: "TIM2_CH2", af: 1 },
      { name: "TIM4_ETR", af: 2 },
      { name: "CRS_SYNC", af: 3 },
      { name: "TIM8_CH1N", af: 4 },
      { name: "SPI1_SCK", af: 5 },
      { name: "I2S3_CK", af: 6 },
      { name: "SPI3_SCK", af: 6 },
      { name: "USART2_TX", af: 7 },
      { name: "TIM3_ETR", af: 10 },
      { name: "SAI1_SCK_B", af: 14 },
    ],
  },
  {
    name: "PB4",
    position: 27,
    signals: [
      { name: "SYS_JTRST", af: 0 },
      { name: "TIM16_CH1", af: 1 },
      { name: "TIM3_CH1", af: 2 },
      { name: "TIM8_CH2N", af: 4 },
      { name: "SPI1_MISO", af: 5 },
      { name: "SPI3_MISO", af: 6 },
      { name: "USART2_RX", af: 7 },
      { name: "TIM17_BKIN", af: 10 },
      { name: "SAI1_MCLK_B", af: 14 },
      { name: "UCPD1_CC2", af: null },
    ],
  },
  {
    name: "PB5",
    position: 28,
    signals: [
      { name: "TIM16_BKIN", af: 1 },
      { name: "TIM3_CH2", af: 2 },
      { name: "TIM8_CH3N", af: 3 },
      { name: "I2C1_SMBA", af: 4 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "I2S3_SD", af: 6 },
      { name: "SPI3_MOSI", af: 6 },
      { name: "USART2_CK", af: 7 },
      { name: "I2C3_SDA", af: 8 },
      { name: "TIM17_CH1", af: 10 },
      { name: "LPTIM1_IN1", af: 11 },
      { name: "SAI1_SD_B", af: 12 },
    ],
  },
  {
    name: "PB6",
    position: 29,
    signals: [
      { name: "TIM16_CH1N", af: 1 },
      { name: "TIM4_CH1", af: 2 },
      { name: "TIM8_CH1", af: 5 },
      { name: "TIM8_ETR", af: 6 },
      { name: "USART1_TX", af: 7 },
      { name: "COMP4_OUT", af: 8 },
      { name: "TIM8_BKIN2", af: 10 },
      { name: "LPTIM1_ETR", af: 11 },
      { name: "SAI1_FS_B", af: 14 },
      { name: "UCPD1_CC1", af: null },
    ],
  },
  {
    name: "PB7",
    position: 30,
    signals: [
      { name: "TIM17_CH1N", af: 1 },
      { name: "TIM4_CH2", af: 2 },
      { name: "I2C1_SDA", af: 4 },
      { name: "TIM8_BKIN", af: 5 },
      { name: "USART1_RX", af: 7 },
      { name: "COMP3_OUT", af: 8 },
      { name: "TIM3_CH4", af: 10 },
      { name: "LPTIM1_IN2", af: 11 },
      { name: "UART4_CTS", af: 14 },
    ],
  },
  {
    name: "PB8",
    position: 31,
    signals: [
      { name: "TIM16_CH1", af: 1 },
      { name: "TIM4_CH3", af: 2 },
      { name: "SAI1_CK1", af: 3 },
      { name: "I2C1_SCL", af: 4 },
      { name: "USART3_RX", af: 7 },
      { name: "COMP1_OUT", af: 8 },
      { name: "FDCAN1_RX", af: 9 },
      { name: "TIM8_CH2", af: 10 },
      { name: "TIM1_BKIN", af: 12 },
      { name: "SAI1_MCLK_A", af: 14 },
    ],
  },
  {
    name: "PF0",
    position: 2,
    signals: [
      { name: "I2C2_SDA", af: 4 },
      { name: "I2S2_WS", af: 5 },
      { name: "SPI2_NSS", af: 5 },
      { name: "TIM1_CH3N", af: 6 },
      { name: "ADC1_IN10", af: null },
      { name: "RCC_OSC_IN", af: null },
    ],
  },
  {
    name: "PF1",
    position: 3,
    signals: [
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "ADC2_IN10", af: null },
      { name: "COMP3_INM", af: null },
      { name: "RCC_OSC_OUT", af: null },
    ],
  },
  {
    name: "PG10",
    position: 4,
    signals: [
      { name: "RCC_MCO", af: 0 },
    ],
  },
];
