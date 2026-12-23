// このファイルは tools/gen_mcu_data.py が生成します。直接編集しないでください。
// 出典: https://github.com/STMicroelectronics/STM32_open_pin_data @ 45c04599e2e0a788c5ed9b6218dc5a28a36041f7
//   mcu/STM32F207Z(C-E-F-G)Tx.xml
//   mcu/IP/GPIO-STM32F217_gpio_v1_0_Modes.xml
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
  | "PB1"
  | "PB2"
  | "PB3"
  | "PB4"
  | "PB5"
  | "PB6"
  | "PB7"
  | "PB8"
  | "PB9"
  | "PB10"
  | "PB11"
  | "PB12"
  | "PB13"
  | "PB14"
  | "PB15"
  | "PC0"
  | "PC1"
  | "PC2"
  | "PC3"
  | "PC4"
  | "PC5"
  | "PC6"
  | "PC7"
  | "PC8"
  | "PC9"
  | "PC10"
  | "PC11"
  | "PC12"
  | "PC13"
  | "PC14"
  | "PC15"
  | "PD0"
  | "PD1"
  | "PD2"
  | "PD3"
  | "PD4"
  | "PD5"
  | "PD6"
  | "PD7"
  | "PD8"
  | "PD9"
  | "PD10"
  | "PD11"
  | "PD12"
  | "PD13"
  | "PD14"
  | "PD15"
  | "PE0"
  | "PE1"
  | "PE2"
  | "PE3"
  | "PE4"
  | "PE5"
  | "PE6"
  | "PE7"
  | "PE8"
  | "PE9"
  | "PE10"
  | "PE11"
  | "PE12"
  | "PE13"
  | "PE14"
  | "PE15"
  | "PF0"
  | "PF1"
  | "PF2"
  | "PF3"
  | "PF4"
  | "PF5"
  | "PF6"
  | "PF7"
  | "PF8"
  | "PF9"
  | "PF10"
  | "PF11"
  | "PF12"
  | "PF13"
  | "PF14"
  | "PF15"
  | "PG0"
  | "PG1"
  | "PG2"
  | "PG3"
  | "PG4"
  | "PG5"
  | "PG6"
  | "PG7"
  | "PG8"
  | "PG9"
  | "PG10"
  | "PG11"
  | "PG12"
  | "PG13"
  | "PG14"
  | "PG15"
  | "PH0"
  | "PH1";

export const MCU_PINS: readonly McuPin<McuPinName>[] = [
  {
    name: "PA0",
    position: 34,
    signals: [
      { name: "SYS_WKUP", af: 0 },
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "TIM5_CH1", af: 2 },
      { name: "TIM8_ETR", af: 3 },
      { name: "USART2_CTS", af: 7 },
      { name: "UART4_TX", af: 8 },
      { name: "ETH_CRS", af: 11 },
      { name: "ADC1_IN0", af: null },
      { name: "ADC2_IN0", af: null },
      { name: "ADC3_IN0", af: null },
    ],
  },
  {
    name: "PA1",
    position: 35,
    signals: [
      { name: "TIM2_CH2", af: 1 },
      { name: "TIM5_CH2", af: 2 },
      { name: "USART2_RTS", af: 7 },
      { name: "UART4_RX", af: 8 },
      { name: "ETH_REF_CLK", af: 11 },
      { name: "ETH_RX_CLK", af: 11 },
      { name: "ADC1_IN1", af: null },
      { name: "ADC2_IN1", af: null },
      { name: "ADC3_IN1", af: null },
    ],
  },
  {
    name: "PA2",
    position: 36,
    signals: [
      { name: "TIM2_CH3", af: 1 },
      { name: "TIM5_CH3", af: 2 },
      { name: "TIM9_CH1", af: 3 },
      { name: "USART2_TX", af: 7 },
      { name: "ETH_MDIO", af: 11 },
      { name: "ADC1_IN2", af: null },
      { name: "ADC2_IN2", af: null },
      { name: "ADC3_IN2", af: null },
    ],
  },
  {
    name: "PA3",
    position: 37,
    signals: [
      { name: "TIM2_CH4", af: 1 },
      { name: "TIM5_CH4", af: 2 },
      { name: "TIM9_CH2", af: 3 },
      { name: "USART2_RX", af: 7 },
      { name: "USB_OTG_HS_ULPI_D0", af: 10 },
      { name: "ETH_COL", af: 11 },
      { name: "ADC1_IN3", af: null },
      { name: "ADC2_IN3", af: null },
      { name: "ADC3_IN3", af: null },
    ],
  },
  {
    name: "PA4",
    position: 40,
    signals: [
      { name: "SPI1_NSS", af: 5 },
      { name: "I2S3_WS", af: 6 },
      { name: "SPI3_NSS", af: 6 },
      { name: "USART2_CK", af: 7 },
      { name: "USB_OTG_HS_SOF", af: 12 },
      { name: "DCMI_HSYNC", af: 13 },
      { name: "ADC1_IN4", af: null },
      { name: "ADC2_IN4", af: null },
      { name: "DAC_OUT1", af: null },
    ],
  },
  {
    name: "PA5",
    position: 41,
    signals: [
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "TIM8_CH1N", af: 3 },
      { name: "SPI1_SCK", af: 5 },
      { name: "USB_OTG_HS_ULPI_CK", af: 10 },
      { name: "ADC1_IN5", af: null },
      { name: "ADC2_IN5", af: null },
      { name: "DAC_OUT2", af: null },
    ],
  },
  {
    name: "PA6",
    position: 42,
    signals: [
      { name: "TIM1_BKIN", af: 1 },
      { name: "TIM3_CH1", af: 2 },
      { name: "TIM8_BKIN", af: 3 },
      { name: "SPI1_MISO", af: 5 },
      { name: "TIM13_CH1", af: 9 },
      { name: "DCMI_PIXCLK", af: 13 },
      { name: "ADC1_IN6", af: null },
      { name: "ADC2_IN6", af: null },
    ],
  },
  {
    name: "PA7",
    position: 43,
    signals: [
      { name: "TIM1_CH1N", af: 1 },
      { name: "TIM3_CH2", af: 2 },
      { name: "TIM8_CH1N", af: 3 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "TIM14_CH1", af: 9 },
      { name: "ETH_CRS_DV", af: 11 },
      { name: "ETH_RX_DV", af: 11 },
      { name: "ADC1_IN7", af: null },
      { name: "ADC2_IN7", af: null },
    ],
  },
  {
    name: "PA8",
    position: 100,
    signals: [
      { name: "RCC_MCO_1", af: 0 },
      { name: "TIM1_CH1", af: 1 },
      { name: "I2C3_SCL", af: 4 },
      { name: "USART1_CK", af: 7 },
      { name: "USB_OTG_FS_SOF", af: 10 },
    ],
  },
  {
    name: "PA9",
    position: 101,
    signals: [
      { name: "TIM1_CH2", af: 1 },
      { name: "I2C3_SMBA", af: 4 },
      { name: "USART1_TX", af: 7 },
      { name: "DCMI_D0", af: 13 },
      { name: "USB_OTG_FS_VBUS", af: null },
    ],
  },
  {
    name: "PA10",
    position: 102,
    signals: [
      { name: "TIM1_CH3", af: 1 },
      { name: "USART1_RX", af: 7 },
      { name: "USB_OTG_FS_ID", af: 10 },
      { name: "DCMI_D1", af: 13 },
    ],
  },
  {
    name: "PA11",
    position: 103,
    signals: [
      { name: "TIM1_CH4", af: 1 },
      { name: "USART1_CTS", af: 7 },
      { name: "CAN1_RX", af: 9 },
      { name: "USB_OTG_FS_DM", af: 10 },
    ],
  },
  {
    name: "PA12",
    position: 104,
    signals: [
      { name: "TIM1_ETR", af: 1 },
      { name: "USART1_RTS", af: 7 },
      { name: "CAN1_TX", af: 9 },
      { name: "USB_OTG_FS_DP", af: 10 },
    ],
  },
  {
    name: "PA13",
    position: 105,
    signals: [
      { name: "SYS_JTMS-SWDIO", af: 0 },
    ],
  },
  {
    name: "PA14",
    position: 109,
    signals: [
      { name: "SYS_JTCK-SWCLK", af: 0 },
    ],
  },
  {
    name: "PA15",
    position: 110,
    signals: [
      { name: "SYS_JTDI", af: 0 },
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "SPI1_NSS", af: 5 },
      { name: "I2S3_WS", af: 6 },
      { name: "SPI3_NSS", af: 6 },
    ],
  },
  {
    name: "PB0",
    position: 46,
    signals: [
      { name: "TIM1_CH2N", af: 1 },
      { name: "TIM3_CH3", af: 2 },
      { name: "TIM8_CH2N", af: 3 },
      { name: "USB_OTG_HS_ULPI_D1", af: 10 },
      { name: "ETH_RXD2", af: 11 },
      { name: "ADC1_IN8", af: null },
      { name: "ADC2_IN8", af: null },
    ],
  },
  {
    name: "PB1",
    position: 47,
    signals: [
      { name: "TIM1_CH3N", af: 1 },
      { name: "TIM3_CH4", af: 2 },
      { name: "TIM8_CH3N", af: 3 },
      { name: "USB_OTG_HS_ULPI_D2", af: 10 },
      { name: "ETH_RXD3", af: 11 },
      { name: "ADC1_IN9", af: null },
      { name: "ADC2_IN9", af: null },
    ],
  },
  {
    name: "PB2",
    position: 48,
    signals: [],
  },
  {
    name: "PB3",
    position: 133,
    signals: [
      { name: "SYS_JTDO-SWO", af: 0 },
      { name: "TIM2_CH2", af: 1 },
      { name: "SPI1_SCK", af: 5 },
      { name: "I2S3_SCK", af: 6 },
      { name: "SPI3_SCK", af: 6 },
    ],
  },
  {
    name: "PB4",
    position: 134,
    signals: [
      { name: "SYS_JTRST", af: 0 },
      { name: "TIM3_CH1", af: 2 },
      { name: "SPI1_MISO", af: 5 },
      { name: "SPI3_MISO", af: 6 },
    ],
  },
  {
    name: "PB5",
    position: 135,
    signals: [
      { name: "TIM3_CH2", af: 2 },
      { name: "I2C1_SMBA", af: 4 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "I2S3_SD", af: 6 },
      { name: "SPI3_MOSI", af: 6 },
      { name: "CAN2_RX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D7", af: 10 },
      { name: "ETH_PPS_OUT", af: 11 },
      { name: "DCMI_D10", af: 13 },
    ],
  },
  {
    name: "PB6",
    position: 136,
    signals: [
      { name: "TIM4_CH1", af: 2 },
      { name: "I2C1_SCL", af: 4 },
      { name: "USART1_TX", af: 7 },
      { name: "CAN2_TX", af: 9 },
      { name: "DCMI_D5", af: 13 },
    ],
  },
  {
    name: "PB7",
    position: 137,
    signals: [
      { name: "TIM4_CH2", af: 2 },
      { name: "I2C1_SDA", af: 4 },
      { name: "USART1_RX", af: 7 },
      { name: "FSMC_NL", af: 12 },
      { name: "DCMI_VSYNC", af: 13 },
    ],
  },
  {
    name: "PB8",
    position: 139,
    signals: [
      { name: "TIM4_CH3", af: 2 },
      { name: "TIM10_CH1", af: 3 },
      { name: "I2C1_SCL", af: 4 },
      { name: "CAN1_RX", af: 9 },
      { name: "ETH_TXD3", af: 11 },
      { name: "SDIO_D4", af: 12 },
      { name: "DCMI_D6", af: 13 },
    ],
  },
  {
    name: "PB9",
    position: 140,
    signals: [
      { name: "TIM4_CH4", af: 2 },
      { name: "TIM11_CH1", af: 3 },
      { name: "I2C1_SDA", af: 4 },
      { name: "I2S2_WS", af: 5 },
      { name: "SPI2_NSS", af: 5 },
      { name: "CAN1_TX", af: 9 },
      { name: "SDIO_D5", af: 12 },
      { name: "DCMI_D7", af: 13 },
    ],
  },
  {
    name: "PB10",
    position: 69,
    signals: [
      { name: "TIM2_CH3", af: 1 },
      { name: "I2C2_SCL", af: 4 },
      { name: "I2S2_SCK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "USART3_TX", af: 7 },
      { name: "USB_OTG_HS_ULPI_D3", af: 10 },
      { name: "ETH_RX_ER", af: 11 },
    ],
  },
  {
    name: "PB11",
    position: 70,
    signals: [
      { name: "TIM2_CH4", af: 1 },
      { name: "I2C2_SDA", af: 4 },
      { name: "USART3_RX", af: 7 },
      { name: "USB_OTG_HS_ULPI_D4", af: 10 },
      { name: "ETH_TX_EN", af: 11 },
    ],
  },
  {
    name: "PB12",
    position: 73,
    signals: [
      { name: "TIM1_BKIN", af: 1 },
      { name: "I2C2_SMBA", af: 4 },
      { name: "I2S2_WS", af: 5 },
      { name: "SPI2_NSS", af: 5 },
      { name: "USART3_CK", af: 7 },
      { name: "CAN2_RX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D5", af: 10 },
      { name: "ETH_TXD0", af: 11 },
      { name: "USB_OTG_HS_ID", af: 12 },
    ],
  },
  {
    name: "PB13",
    position: 74,
    signals: [
      { name: "TIM1_CH1N", af: 1 },
      { name: "I2S2_SCK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "USART3_CTS", af: 7 },
      { name: "CAN2_TX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D6", af: 10 },
      { name: "ETH_TXD1", af: 11 },
      { name: "USB_OTG_HS_VBUS", af: 12 },
    ],
  },
  {
    name: "PB14",
    position: 75,
    signals: [
      { name: "TIM1_CH2N", af: 1 },
      { name: "TIM8_CH2N", af: 3 },
      { name: "SPI2_MISO", af: 5 },
      { name: "USART3_RTS", af: 7 },
      { name: "TIM12_CH1", af: 9 },
      { name: "USB_OTG_HS_DM", af: 12 },
    ],
  },
  {
    name: "PB15",
    position: 76,
    signals: [
      { name: "RTC_REFIN", af: 0 },
      { name: "TIM1_CH3N", af: 1 },
      { name: "TIM8_CH3N", af: 3 },
      { name: "I2S2_SD", af: 5 },
      { name: "SPI2_MOSI", af: 5 },
      { name: "TIM12_CH2", af: 9 },
      { name: "USB_OTG_HS_DP", af: 12 },
    ],
  },
  {
    name: "PC0",
    position: 26,
    signals: [
      { name: "USB_OTG_HS_ULPI_STP", af: 10 },
      { name: "ADC1_IN10", af: null },
      { name: "ADC2_IN10", af: null },
      { name: "ADC3_IN10", af: null },
    ],
  },
  {
    name: "PC1",
    position: 27,
    signals: [
      { name: "ETH_MDC", af: 11 },
      { name: "ADC1_IN11", af: null },
      { name: "ADC2_IN11", af: null },
      { name: "ADC3_IN11", af: null },
    ],
  },
  {
    name: "PC2",
    position: 28,
    signals: [
      { name: "SPI2_MISO", af: 5 },
      { name: "USB_OTG_HS_ULPI_DIR", af: 10 },
      { name: "ETH_TXD2", af: 11 },
      { name: "ADC1_IN12", af: null },
      { name: "ADC2_IN12", af: null },
      { name: "ADC3_IN12", af: null },
    ],
  },
  {
    name: "PC3",
    position: 29,
    signals: [
      { name: "I2S2_SD", af: 5 },
      { name: "SPI2_MOSI", af: 5 },
      { name: "USB_OTG_HS_ULPI_NXT", af: 10 },
      { name: "ETH_TX_CLK", af: 11 },
      { name: "ADC1_IN13", af: null },
      { name: "ADC2_IN13", af: null },
      { name: "ADC3_IN13", af: null },
    ],
  },
  {
    name: "PC4",
    position: 44,
    signals: [
      { name: "ETH_RXD0", af: 11 },
      { name: "ADC1_IN14", af: null },
      { name: "ADC2_IN14", af: null },
    ],
  },
  {
    name: "PC5",
    position: 45,
    signals: [
      { name: "ETH_RXD1", af: 11 },
      { name: "ADC1_IN15", af: null },
      { name: "ADC2_IN15", af: null },
    ],
  },
  {
    name: "PC6",
    position: 96,
    signals: [
      { name: "TIM3_CH1", af: 2 },
      { name: "TIM8_CH1", af: 3 },
      { name: "I2S2_MCK", af: 5 },
      { name: "USART6_TX", af: 8 },
      { name: "SDIO_D6", af: 12 },
      { name: "DCMI_D0", af: 13 },
    ],
  },
  {
    name: "PC7",
    position: 97,
    signals: [
      { name: "TIM3_CH2", af: 2 },
      { name: "TIM8_CH2", af: 3 },
      { name: "I2S3_MCK", af: 6 },
      { name: "USART6_RX", af: 8 },
      { name: "SDIO_D7", af: 12 },
      { name: "DCMI_D1", af: 13 },
    ],
  },
  {
    name: "PC8",
    position: 98,
    signals: [
      { name: "TIM3_CH3", af: 2 },
      { name: "TIM8_CH3", af: 3 },
      { name: "USART6_CK", af: 8 },
      { name: "SDIO_D0", af: 12 },
      { name: "DCMI_D2", af: 13 },
    ],
  },
  {
    name: "PC9",
    position: 99,
    signals: [
      { name: "RCC_MCO_2", af: 0 },
      { name: "TIM3_CH4", af: 2 },
      { name: "TIM8_CH4", af: 3 },
      { name: "I2C3_SDA", af: 4 },
      { name: "I2S_CKIN", af: 5 },
      { name: "SDIO_D1", af: 12 },
      { name: "DCMI_D3", af: 13 },
    ],
  },
  {
    name: "PC10",
    position: 111,
    signals: [
      { name: "I2S3_SCK", af: 6 },
      { name: "SPI3_SCK", af: 6 },
      { name: "USART3_TX", af: 7 },
      { name: "UART4_TX", af: 8 },
      { name: "SDIO_D2", af: 12 },
      { name: "DCMI_D8", af: 13 },
    ],
  },
  {
    name: "PC11",
    position: 112,
    signals: [
      { name: "SPI3_MISO", af: 6 },
      { name: "USART3_RX", af: 7 },
      { name: "UART4_RX", af: 8 },
      { name: "SDIO_D3", af: 12 },
      { name: "DCMI_D4", af: 13 },
    ],
  },
  {
    name: "PC12",
    position: 113,
    signals: [
      { name: "I2S3_SD", af: 6 },
      { name: "SPI3_MOSI", af: 6 },
      { name: "USART3_CK", af: 7 },
      { name: "UART5_TX", af: 8 },
      { name: "SDIO_CK", af: 12 },
      { name: "DCMI_D9", af: 13 },
    ],
  },
  {
    name: "PC13",
    position: 7,
    signals: [
      { name: "RTC_AF1", af: 0 },
    ],
  },
  {
    name: "PC14",
    position: 8,
    signals: [
      { name: "RCC_OSC32_IN", af: null },
    ],
  },
  {
    name: "PC15",
    position: 9,
    signals: [
      { name: "RCC_OSC32_OUT", af: null },
    ],
  },
  {
    name: "PD0",
    position: 114,
    signals: [
      { name: "CAN1_RX", af: 9 },
      { name: "FSMC_D2", af: 12 },
      { name: "FSMC_DA2", af: 12 },
    ],
  },
  {
    name: "PD1",
    position: 115,
    signals: [
      { name: "CAN1_TX", af: 9 },
      { name: "FSMC_D3", af: 12 },
      { name: "FSMC_DA3", af: 12 },
    ],
  },
  {
    name: "PD2",
    position: 116,
    signals: [
      { name: "TIM3_ETR", af: 2 },
      { name: "UART5_RX", af: 8 },
      { name: "SDIO_CMD", af: 12 },
      { name: "DCMI_D11", af: 13 },
    ],
  },
  {
    name: "PD3",
    position: 117,
    signals: [
      { name: "USART2_CTS", af: 7 },
      { name: "FSMC_CLK", af: 12 },
    ],
  },
  {
    name: "PD4",
    position: 118,
    signals: [
      { name: "USART2_RTS", af: 7 },
      { name: "FSMC_NOE", af: 12 },
    ],
  },
  {
    name: "PD5",
    position: 119,
    signals: [
      { name: "USART2_TX", af: 7 },
      { name: "FSMC_NWE", af: 12 },
    ],
  },
  {
    name: "PD6",
    position: 122,
    signals: [
      { name: "USART2_RX", af: 7 },
      { name: "FSMC_NWAIT", af: 12 },
    ],
  },
  {
    name: "PD7",
    position: 123,
    signals: [
      { name: "USART2_CK", af: 7 },
      { name: "FSMC_NCE2", af: 12 },
      { name: "FSMC_NE1", af: 12 },
    ],
  },
  {
    name: "PD8",
    position: 77,
    signals: [
      { name: "USART3_TX", af: 7 },
      { name: "FSMC_D13", af: 12 },
      { name: "FSMC_DA13", af: 12 },
    ],
  },
  {
    name: "PD9",
    position: 78,
    signals: [
      { name: "USART3_RX", af: 7 },
      { name: "FSMC_D14", af: 12 },
      { name: "FSMC_DA14", af: 12 },
    ],
  },
  {
    name: "PD10",
    position: 79,
    signals: [
      { name: "USART3_CK", af: 7 },
      { name: "FSMC_D15", af: 12 },
      { name: "FSMC_DA15", af: 12 },
    ],
  },
  {
    name: "PD11",
    position: 80,
    signals: [
      { name: "USART3_CTS", af: 7 },
      { name: "FSMC_A16", af: 12 },
      { name: "FSMC_CLE", af: 12 },
    ],
  },
  {
    name: "PD12",
    position: 81,
    signals: [
      { name: "TIM4_CH1", af: 2 },
      { name: "USART3_RTS", af: 7 },
      { name: "FSMC_A17", af: 12 },
      { name: "FSMC_ALE", af: 12 },
    ],
  },
  {
    name: "PD13",
    position: 82,
    signals: [
      { name: "TIM4_CH2", af: 2 },
      { name: "FSMC_A18", af: 12 },
    ],
  },
  {
    name: "PD14",
    position: 85,
    signals: [
      { name: "TIM4_CH3", af: 2 },
      { name: "FSMC_D0", af: 12 },
      { name: "FSMC_DA0", af: 12 },
    ],
  },
  {
    name: "PD15",
    position: 86,
    signals: [
      { name: "TIM4_CH4", af: 2 },
      { name: "FSMC_D1", af: 12 },
      { name: "FSMC_DA1", af: 12 },
    ],
  },
  {
    name: "PE0",
    position: 141,
    signals: [
      { name: "TIM4_ETR", af: 2 },
      { name: "FSMC_NBL0", af: 12 },
      { name: "DCMI_D2", af: 13 },
    ],
  },
  {
    name: "PE1",
    position: 142,
    signals: [
      { name: "FSMC_NBL1", af: 12 },
      { name: "DCMI_D3", af: 13 },
    ],
  },
  {
    name: "PE2",
    position: 1,
    signals: [
      { name: "SYS_TRACECLK", af: 0 },
      { name: "ETH_TXD3", af: 11 },
      { name: "FSMC_A23", af: 12 },
    ],
  },
  {
    name: "PE3",
    position: 2,
    signals: [
      { name: "SYS_TRACED0", af: 0 },
      { name: "FSMC_A19", af: 12 },
    ],
  },
  {
    name: "PE4",
    position: 3,
    signals: [
      { name: "SYS_TRACED1", af: 0 },
      { name: "FSMC_A20", af: 12 },
      { name: "DCMI_D4", af: 13 },
    ],
  },
  {
    name: "PE5",
    position: 4,
    signals: [
      { name: "SYS_TRACED2", af: 0 },
      { name: "TIM9_CH1", af: 3 },
      { name: "FSMC_A21", af: 12 },
      { name: "DCMI_D6", af: 13 },
    ],
  },
  {
    name: "PE6",
    position: 5,
    signals: [
      { name: "SYS_TRACED3", af: 0 },
      { name: "TIM9_CH2", af: 3 },
      { name: "FSMC_A22", af: 12 },
      { name: "DCMI_D7", af: 13 },
    ],
  },
  {
    name: "PE7",
    position: 58,
    signals: [
      { name: "TIM1_ETR", af: 1 },
      { name: "FSMC_D4", af: 12 },
      { name: "FSMC_DA4", af: 12 },
    ],
  },
  {
    name: "PE8",
    position: 59,
    signals: [
      { name: "TIM1_CH1N", af: 1 },
      { name: "FSMC_D5", af: 12 },
      { name: "FSMC_DA5", af: 12 },
    ],
  },
  {
    name: "PE9",
    position: 60,
    signals: [
      { name: "TIM1_CH1", af: 1 },
      { name: "FSMC_D6", af: 12 },
      { name: "FSMC_DA6", af: 12 },
    ],
  },
  {
    name: "PE10",
    position: 63,
    signals: [
      { name: "TIM1_CH2N", af: 1 },
      { name: "FSMC_D7", af: 12 },
      { name: "FSMC_DA7", af: 12 },
    ],
  },
  {
    name: "PE11",
    position: 64,
    signals: [
      { name: "TIM1_CH2", af: 1 },
      { name: "FSMC_D8", af: 12 },
      { name: "FSMC_DA8", af: 12 },
    ],
  },
  {
    name: "PE12",
    position: 65,
    signals: [
      { name: "TIM1_CH3N", af: 1 },
      { name: "FSMC_D9", af: 12 },
      { name: "FSMC_DA9", af: 12 },
    ],
  },
  {
    name: "PE13",
    position: 66,
    signals: [
      { name: "TIM1_CH3", af: 1 },
      { name: "FSMC_D10", af: 12 },
      { name: "FSMC_DA10", af: 12 },
    ],
  },
  {
    name: "PE14",
    position: 67,
    signals: [
      { name: "TIM1_CH4", af: 1 },
      { name: "FSMC_D11", af: 12 },
      { name: "FSMC_DA11", af: 12 },
    ],
  },
  {
    name: "PE15",
    position: 68,
    signals: [
      { name: "TIM1_BKIN", af: 1 },
      { name: "FSMC_D12", af: 12 },
      { name: "FSMC_DA12", af: 12 },
    ],
  },
  {
    name: "PF0",
    position: 10,
    signals: [
      { name: "I2C2_SDA", af: 4 },
      { name: "FSMC_A0", af: 12 },
    ],
  },
  {
    name: "PF1",
    position: 11,
    signals: [
      { name: "I2C2_SCL", af: 4 },
      { name: "FSMC_A1", af: 12 },
    ],
  },
  {
    name: "PF2",
    position: 12,
    signals: [
      { name: "I2C2_SMBA", af: 4 },
      { name: "FSMC_A2", af: 12 },
    ],
  },
  {
    name: "PF3",
    position: 13,
    signals: [
      { name: "FSMC_A3", af: 12 },
      { name: "ADC3_IN9", af: null },
    ],
  },
  {
    name: "PF4",
    position: 14,
    signals: [
      { name: "FSMC_A4", af: 12 },
      { name: "ADC3_IN14", af: null },
    ],
  },
  {
    name: "PF5",
    position: 15,
    signals: [
      { name: "FSMC_A5", af: 12 },
      { name: "ADC3_IN15", af: null },
    ],
  },
  {
    name: "PF6",
    position: 18,
    signals: [
      { name: "TIM10_CH1", af: 3 },
      { name: "FSMC_NIORD", af: 12 },
      { name: "ADC3_IN4", af: null },
    ],
  },
  {
    name: "PF7",
    position: 19,
    signals: [
      { name: "TIM11_CH1", af: 3 },
      { name: "FSMC_NREG", af: 12 },
      { name: "ADC3_IN5", af: null },
    ],
  },
  {
    name: "PF8",
    position: 20,
    signals: [
      { name: "TIM13_CH1", af: 9 },
      { name: "FSMC_NIOWR", af: 12 },
      { name: "ADC3_IN6", af: null },
    ],
  },
  {
    name: "PF9",
    position: 21,
    signals: [
      { name: "TIM14_CH1", af: 9 },
      { name: "FSMC_CD", af: 12 },
      { name: "ADC3_IN7", af: null },
    ],
  },
  {
    name: "PF10",
    position: 22,
    signals: [
      { name: "FSMC_INTR", af: 12 },
      { name: "ADC3_IN8", af: null },
    ],
  },
  {
    name: "PF11",
    position: 49,
    signals: [
      { name: "DCMI_D12", af: 13 },
    ],
  },
  {
    name: "PF12",
    position: 50,
    signals: [
      { name: "FSMC_A6", af: 12 },
    ],
  },
  {
    name: "PF13",
    position: 53,
    signals: [
      { name: "FSMC_A7", af: 12 },
    ],
  },
  {
    name: "PF14",
    position: 54,
    signals: [
      { name: "FSMC_A8", af: 12 },
    ],
  },
  {
    name: "PF15",
    position: 55,
    signals: [
      { name: "FSMC_A9", af: 12 },
    ],
  },
  {
    name: "PG0",
    position: 56,
    signals: [
      { name: "FSMC_A10", af: 12 },
    ],
  },
  {
    name: "PG1",
    position: 57,
    signals: [
      { name: "FSMC_A11", af: 12 },
    ],
  },
  {
    name: "PG2",
    position: 87,
    signals: [
      { name: "FSMC_A12", af: 12 },
    ],
  },
  {
    name: "PG3",
    position: 88,
    signals: [
      { name: "FSMC_A13", af: 12 },
    ],
  },
  {
    name: "PG4",
    position: 89,
    signals: [
      { name: "FSMC_A14", af: 12 },
    ],
  },
  {
    name: "PG5",
    position: 90,
    signals: [
      { name: "FSMC_A15", af: 12 },
    ],
  },
  {
    name: "PG6",
    position: 91,
    signals: [
      { name: "FSMC_INT2", af: 12 },
    ],
  },
  {
    name: "PG7",
    position: 92,
    signals: [
      { name: "USART6_CK", af: 8 },
      { name: "FSMC_INT3", af: 12 },
    ],
  },
  {
    name: "PG8",
    position: 93,
    signals: [
      { name: "USART6_RTS", af: 8 },
      { name: "ETH_PPS_OUT", af: 11 },
    ],
  },
  {
    name: "PG9",
    position: 124,
    signals: [
      { name: "USART6_RX", af: 8 },
      { name: "FSMC_NCE3", af: 12 },
      { name: "FSMC_NE2", af: 12 },
    ],
  },
  {
    name: "PG10",
    position: 125,
    signals: [
      { name: "FSMC_NCE4_1", af: 12 },
      { name: "FSMC_NE3", af: 12 },
    ],
  },
  {
    name: "PG11",
    position: 126,
    signals: [
      { name: "ETH_TX_EN", af: 11 },
      { name: "FSMC_NCE4_2", af: 12 },
    ],
  },
  {
    name: "PG12",
    position: 127,
    signals: [
      { name: "USART6_RTS", af: 8 },
      { name: "FSMC_NE4", af: 12 },
    ],
  },
  {
    name: "PG13",
    position: 128,
    signals: [
      { name: "USART6_CTS", af: 8 },
      { name: "ETH_TXD0", af: 11 },
      { name: "FSMC_A24", af: 12 },
    ],
  },
  {
    name: "PG14",
    position: 129,
    signals: [
      { name: "USART6_TX", af: 8 },
      { name: "ETH_TXD1", af: 11 },
      { name: "FSMC_A25", af: 12 },
    ],
  },
  {
    name: "PG15",
    position: 132,
    signals: [
      { name: "USART6_CTS", af: 8 },
      { name: "DCMI_D13", af: 13 },
    ],
  },
  {
    name: "PH0",
    position: 23,
    signals: [
      { name: "RCC_OSC_IN", af: 0 },
    ],
  },
  {
    name: "PH1",
    position: 24,
    signals: [
      { name: "RCC_OSC_OUT", af: 0 },
    ],
  },
];
