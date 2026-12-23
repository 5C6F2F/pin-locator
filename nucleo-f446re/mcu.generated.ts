// このファイルは tools/gen_mcu_data.py が生成します。直接編集しないでください。
// 出典: https://github.com/STMicroelectronics/STM32_open_pin_data @ 45c04599e2e0a788c5ed9b6218dc5a28a36041f7
//   mcu/STM32F446R(C-E)Tx.xml
//   mcu/IP/GPIO-STM32F446_gpio_v1_0_Modes.xml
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
  | "PD2"
  | "PH0"
  | "PH1";

export const MCU_PINS: readonly McuPin<McuPinName>[] = [
  {
    name: "PA0",
    position: 14,
    signals: [
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "TIM5_CH1", af: 2 },
      { name: "TIM8_ETR", af: 3 },
      { name: "USART2_CTS", af: 7 },
      { name: "UART4_TX", af: 8 },
      { name: "ADC1_IN0", af: null },
      { name: "ADC2_IN0", af: null },
      { name: "ADC3_IN0", af: null },
      { name: "RTC_AF2", af: null },
      { name: "SYS_WKUP0", af: null },
    ],
  },
  {
    name: "PA1",
    position: 15,
    signals: [
      { name: "TIM2_CH2", af: 1 },
      { name: "TIM5_CH2", af: 2 },
      { name: "USART2_RTS", af: 7 },
      { name: "UART4_RX", af: 8 },
      { name: "QUADSPI_BK1_IO3", af: 9 },
      { name: "SAI2_MCLK_B", af: 10 },
      { name: "ADC1_IN1", af: null },
      { name: "ADC2_IN1", af: null },
      { name: "ADC3_IN1", af: null },
    ],
  },
  {
    name: "PA2",
    position: 16,
    signals: [
      { name: "TIM2_CH3", af: 1 },
      { name: "TIM5_CH3", af: 2 },
      { name: "TIM9_CH1", af: 3 },
      { name: "USART2_TX", af: 7 },
      { name: "SAI2_SCK_B", af: 8 },
      { name: "ADC1_IN2", af: null },
      { name: "ADC2_IN2", af: null },
      { name: "ADC3_IN2", af: null },
    ],
  },
  {
    name: "PA3",
    position: 17,
    signals: [
      { name: "TIM2_CH4", af: 1 },
      { name: "TIM5_CH4", af: 2 },
      { name: "TIM9_CH2", af: 3 },
      { name: "SAI1_FS_A", af: 6 },
      { name: "USART2_RX", af: 7 },
      { name: "USB_OTG_HS_ULPI_D0", af: 10 },
      { name: "ADC1_IN3", af: null },
      { name: "ADC2_IN3", af: null },
      { name: "ADC3_IN3", af: null },
    ],
  },
  {
    name: "PA4",
    position: 20,
    signals: [
      { name: "I2S1_WS", af: 5 },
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
    position: 21,
    signals: [
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "TIM8_CH1N", af: 3 },
      { name: "I2S1_CK", af: 5 },
      { name: "SPI1_SCK", af: 5 },
      { name: "USB_OTG_HS_ULPI_CK", af: 10 },
      { name: "ADC1_IN5", af: null },
      { name: "ADC2_IN5", af: null },
      { name: "DAC_OUT2", af: null },
    ],
  },
  {
    name: "PA6",
    position: 22,
    signals: [
      { name: "TIM1_BKIN", af: 1 },
      { name: "TIM3_CH1", af: 2 },
      { name: "TIM8_BKIN", af: 3 },
      { name: "SPI1_MISO", af: 5 },
      { name: "I2S2_MCK", af: 6 },
      { name: "TIM13_CH1", af: 9 },
      { name: "DCMI_PIXCLK", af: 13 },
      { name: "ADC1_IN6", af: null },
      { name: "ADC2_IN6", af: null },
    ],
  },
  {
    name: "PA7",
    position: 23,
    signals: [
      { name: "TIM1_CH1N", af: 1 },
      { name: "TIM3_CH2", af: 2 },
      { name: "TIM8_CH1N", af: 3 },
      { name: "I2S1_SD", af: 5 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "TIM14_CH1", af: 9 },
      { name: "FMC_SDNWE", af: 12 },
      { name: "ADC1_IN7", af: null },
      { name: "ADC2_IN7", af: null },
    ],
  },
  {
    name: "PA8",
    position: 41,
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
    position: 42,
    signals: [
      { name: "TIM1_CH2", af: 1 },
      { name: "I2C3_SMBA", af: 4 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "SAI1_SD_B", af: 6 },
      { name: "USART1_TX", af: 7 },
      { name: "DCMI_D0", af: 13 },
      { name: "USB_OTG_FS_VBUS", af: null },
    ],
  },
  {
    name: "PA10",
    position: 43,
    signals: [
      { name: "TIM1_CH3", af: 1 },
      { name: "USART1_RX", af: 7 },
      { name: "USB_OTG_FS_ID", af: 10 },
      { name: "DCMI_D1", af: 13 },
    ],
  },
  {
    name: "PA11",
    position: 44,
    signals: [
      { name: "TIM1_CH4", af: 1 },
      { name: "USART1_CTS", af: 7 },
      { name: "CAN1_RX", af: 9 },
      { name: "USB_OTG_FS_DM", af: 10 },
    ],
  },
  {
    name: "PA12",
    position: 45,
    signals: [
      { name: "TIM1_ETR", af: 1 },
      { name: "USART1_RTS", af: 7 },
      { name: "SAI2_FS_B", af: 8 },
      { name: "CAN1_TX", af: 9 },
      { name: "USB_OTG_FS_DP", af: 10 },
    ],
  },
  {
    name: "PA13",
    position: 46,
    signals: [
      { name: "SYS_JTMS-SWDIO", af: 0 },
    ],
  },
  {
    name: "PA14",
    position: 49,
    signals: [
      { name: "SYS_JTCK-SWCLK", af: 0 },
    ],
  },
  {
    name: "PA15",
    position: 50,
    signals: [
      { name: "SYS_JTDI", af: 0 },
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "CEC", af: 4 },
      { name: "I2S1_WS", af: 5 },
      { name: "SPI1_NSS", af: 5 },
      { name: "I2S3_WS", af: 6 },
      { name: "SPI3_NSS", af: 6 },
      { name: "UART4_RTS", af: 8 },
    ],
  },
  {
    name: "PB0",
    position: 26,
    signals: [
      { name: "TIM1_CH2N", af: 1 },
      { name: "TIM3_CH3", af: 2 },
      { name: "TIM8_CH2N", af: 3 },
      { name: "I2S3_SD", af: 7 },
      { name: "SPI3_MOSI", af: 7 },
      { name: "UART4_CTS", af: 8 },
      { name: "USB_OTG_HS_ULPI_D1", af: 10 },
      { name: "SDIO_D1", af: 12 },
      { name: "ADC1_IN8", af: null },
      { name: "ADC2_IN8", af: null },
    ],
  },
  {
    name: "PB1",
    position: 27,
    signals: [
      { name: "TIM1_CH3N", af: 1 },
      { name: "TIM3_CH4", af: 2 },
      { name: "TIM8_CH3N", af: 3 },
      { name: "USB_OTG_HS_ULPI_D2", af: 10 },
      { name: "SDIO_D2", af: 12 },
      { name: "ADC1_IN9", af: null },
      { name: "ADC2_IN9", af: null },
    ],
  },
  {
    name: "PB2",
    position: 28,
    signals: [
      { name: "TIM2_CH4", af: 1 },
      { name: "SAI1_SD_A", af: 6 },
      { name: "I2S3_SD", af: 7 },
      { name: "SPI3_MOSI", af: 7 },
      { name: "QUADSPI_CLK", af: 9 },
      { name: "USB_OTG_HS_ULPI_D4", af: 10 },
      { name: "SDIO_CK", af: 12 },
    ],
  },
  {
    name: "PB3",
    position: 55,
    signals: [
      { name: "SYS_JTDO-SWO", af: 0 },
      { name: "TIM2_CH2", af: 1 },
      { name: "I2C2_SDA", af: 4 },
      { name: "I2S1_CK", af: 5 },
      { name: "SPI1_SCK", af: 5 },
      { name: "I2S3_CK", af: 6 },
      { name: "SPI3_SCK", af: 6 },
    ],
  },
  {
    name: "PB4",
    position: 56,
    signals: [
      { name: "SYS_JTRST", af: 0 },
      { name: "TIM3_CH1", af: 2 },
      { name: "I2C3_SDA", af: 4 },
      { name: "SPI1_MISO", af: 5 },
      { name: "SPI3_MISO", af: 6 },
      { name: "I2S2_WS", af: 7 },
      { name: "SPI2_NSS", af: 7 },
    ],
  },
  {
    name: "PB5",
    position: 57,
    signals: [
      { name: "TIM3_CH2", af: 2 },
      { name: "I2C1_SMBA", af: 4 },
      { name: "I2S1_SD", af: 5 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "I2S3_SD", af: 6 },
      { name: "SPI3_MOSI", af: 6 },
      { name: "CAN2_RX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D7", af: 10 },
      { name: "FMC_SDCKE1", af: 12 },
      { name: "DCMI_D10", af: 13 },
    ],
  },
  {
    name: "PB6",
    position: 58,
    signals: [
      { name: "TIM4_CH1", af: 2 },
      { name: "CEC", af: 3 },
      { name: "I2C1_SCL", af: 4 },
      { name: "USART1_TX", af: 7 },
      { name: "CAN2_TX", af: 9 },
      { name: "QUADSPI_BK1_NCS", af: 10 },
      { name: "FMC_SDNE1", af: 12 },
      { name: "DCMI_D5", af: 13 },
    ],
  },
  {
    name: "PB7",
    position: 59,
    signals: [
      { name: "TIM4_CH2", af: 2 },
      { name: "I2C1_SDA", af: 4 },
      { name: "USART1_RX", af: 7 },
      { name: "SPDIFRX_IN0", af: 8 },
      { name: "FMC_NL", af: 12 },
      { name: "DCMI_VSYNC", af: 13 },
    ],
  },
  {
    name: "PB8",
    position: 61,
    signals: [
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "TIM4_CH3", af: 2 },
      { name: "TIM10_CH1", af: 3 },
      { name: "I2C1_SCL", af: 4 },
      { name: "CAN1_RX", af: 9 },
      { name: "SDIO_D4", af: 12 },
      { name: "DCMI_D6", af: 13 },
    ],
  },
  {
    name: "PB9",
    position: 62,
    signals: [
      { name: "TIM2_CH2", af: 1 },
      { name: "TIM4_CH4", af: 2 },
      { name: "TIM11_CH1", af: 3 },
      { name: "I2C1_SDA", af: 4 },
      { name: "I2S2_WS", af: 5 },
      { name: "SPI2_NSS", af: 5 },
      { name: "SAI1_FS_B", af: 6 },
      { name: "CAN1_TX", af: 9 },
      { name: "SDIO_D5", af: 12 },
      { name: "DCMI_D7", af: 13 },
    ],
  },
  {
    name: "PB10",
    position: 29,
    signals: [
      { name: "TIM2_CH3", af: 1 },
      { name: "I2C2_SCL", af: 4 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "SAI1_SCK_A", af: 6 },
      { name: "USART3_TX", af: 7 },
      { name: "USB_OTG_HS_ULPI_D3", af: 10 },
    ],
  },
  {
    name: "PB12",
    position: 33,
    signals: [
      { name: "TIM1_BKIN", af: 1 },
      { name: "I2C2_SMBA", af: 4 },
      { name: "I2S2_WS", af: 5 },
      { name: "SPI2_NSS", af: 5 },
      { name: "SAI1_SCK_B", af: 6 },
      { name: "USART3_CK", af: 7 },
      { name: "CAN2_RX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D5", af: 10 },
      { name: "USB_OTG_HS_ID", af: 12 },
    ],
  },
  {
    name: "PB13",
    position: 34,
    signals: [
      { name: "TIM1_CH1N", af: 1 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "USART3_CTS", af: 7 },
      { name: "CAN2_TX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D6", af: 10 },
      { name: "USB_OTG_HS_VBUS", af: null },
    ],
  },
  {
    name: "PB14",
    position: 35,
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
    position: 36,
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
    position: 8,
    signals: [
      { name: "SAI1_MCLK_B", af: 6 },
      { name: "USB_OTG_HS_ULPI_STP", af: 10 },
      { name: "FMC_SDNWE", af: 12 },
      { name: "ADC1_IN10", af: null },
      { name: "ADC2_IN10", af: null },
      { name: "ADC3_IN10", af: null },
    ],
  },
  {
    name: "PC1",
    position: 9,
    signals: [
      { name: "I2S3_SD", af: 5 },
      { name: "SPI3_MOSI", af: 5 },
      { name: "SAI1_SD_A", af: 6 },
      { name: "I2S2_SD", af: 7 },
      { name: "SPI2_MOSI", af: 7 },
      { name: "ADC1_IN11", af: null },
      { name: "ADC2_IN11", af: null },
      { name: "ADC3_IN11", af: null },
    ],
  },
  {
    name: "PC2",
    position: 10,
    signals: [
      { name: "SPI2_MISO", af: 5 },
      { name: "USB_OTG_HS_ULPI_DIR", af: 10 },
      { name: "FMC_SDNE0", af: 12 },
      { name: "ADC1_IN12", af: null },
      { name: "ADC2_IN12", af: null },
      { name: "ADC3_IN12", af: null },
    ],
  },
  {
    name: "PC3",
    position: 11,
    signals: [
      { name: "I2S2_SD", af: 5 },
      { name: "SPI2_MOSI", af: 5 },
      { name: "USB_OTG_HS_ULPI_NXT", af: 10 },
      { name: "FMC_SDCKE0", af: 12 },
      { name: "ADC1_IN13", af: null },
      { name: "ADC2_IN13", af: null },
      { name: "ADC3_IN13", af: null },
    ],
  },
  {
    name: "PC4",
    position: 24,
    signals: [
      { name: "I2S1_MCK", af: 5 },
      { name: "SPDIFRX_IN2", af: 8 },
      { name: "FMC_SDNE0", af: 12 },
      { name: "ADC1_IN14", af: null },
      { name: "ADC2_IN14", af: null },
    ],
  },
  {
    name: "PC5",
    position: 25,
    signals: [
      { name: "USART3_RX", af: 7 },
      { name: "SPDIFRX_IN3", af: 8 },
      { name: "FMC_SDCKE0", af: 12 },
      { name: "ADC1_IN15", af: null },
      { name: "ADC2_IN15", af: null },
    ],
  },
  {
    name: "PC6",
    position: 37,
    signals: [
      { name: "TIM3_CH1", af: 2 },
      { name: "TIM8_CH1", af: 3 },
      { name: "FMPI2C1_SCL", af: 4 },
      { name: "I2S2_MCK", af: 5 },
      { name: "USART6_TX", af: 8 },
      { name: "SDIO_D6", af: 12 },
      { name: "DCMI_D0", af: 13 },
    ],
  },
  {
    name: "PC7",
    position: 38,
    signals: [
      { name: "TIM3_CH2", af: 2 },
      { name: "TIM8_CH2", af: 3 },
      { name: "FMPI2C1_SDA", af: 4 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "I2S3_MCK", af: 6 },
      { name: "SPDIFRX_IN1", af: 7 },
      { name: "USART6_RX", af: 8 },
      { name: "SDIO_D7", af: 12 },
      { name: "DCMI_D1", af: 13 },
    ],
  },
  {
    name: "PC8",
    position: 39,
    signals: [
      { name: "SYS_TRACED0", af: 0 },
      { name: "TIM3_CH3", af: 2 },
      { name: "TIM8_CH3", af: 3 },
      { name: "UART5_RTS", af: 7 },
      { name: "USART6_CK", af: 8 },
      { name: "SDIO_D0", af: 12 },
      { name: "DCMI_D2", af: 13 },
    ],
  },
  {
    name: "PC9",
    position: 40,
    signals: [
      { name: "RCC_MCO_2", af: 0 },
      { name: "TIM3_CH4", af: 2 },
      { name: "TIM8_CH4", af: 3 },
      { name: "I2C3_SDA", af: 4 },
      { name: "I2S_CKIN", af: 5 },
      { name: "UART5_CTS", af: 7 },
      { name: "QUADSPI_BK1_IO0", af: 9 },
      { name: "SDIO_D1", af: 12 },
      { name: "DCMI_D3", af: 13 },
    ],
  },
  {
    name: "PC10",
    position: 51,
    signals: [
      { name: "I2S3_CK", af: 6 },
      { name: "SPI3_SCK", af: 6 },
      { name: "USART3_TX", af: 7 },
      { name: "UART4_TX", af: 8 },
      { name: "QUADSPI_BK1_IO1", af: 9 },
      { name: "SDIO_D2", af: 12 },
      { name: "DCMI_D8", af: 13 },
    ],
  },
  {
    name: "PC11",
    position: 52,
    signals: [
      { name: "SPI3_MISO", af: 6 },
      { name: "USART3_RX", af: 7 },
      { name: "UART4_RX", af: 8 },
      { name: "QUADSPI_BK2_NCS", af: 9 },
      { name: "SDIO_D3", af: 12 },
      { name: "DCMI_D4", af: 13 },
    ],
  },
  {
    name: "PC12",
    position: 53,
    signals: [
      { name: "I2C2_SDA", af: 4 },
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
    position: 2,
    signals: [
      { name: "RTC_AF1", af: null },
      { name: "SYS_WKUP1", af: null },
    ],
  },
  {
    name: "PC14",
    position: 3,
    signals: [
      { name: "RCC_OSC32_IN", af: null },
    ],
  },
  {
    name: "PC15",
    position: 4,
    signals: [
      { name: "RCC_OSC32_OUT", af: null },
    ],
  },
  {
    name: "PD2",
    position: 54,
    signals: [
      { name: "TIM3_ETR", af: 2 },
      { name: "UART5_RX", af: 8 },
      { name: "SDIO_CMD", af: 12 },
      { name: "DCMI_D11", af: 13 },
    ],
  },
  {
    name: "PH0",
    position: 5,
    signals: [
      { name: "RCC_OSC_IN", af: null },
    ],
  },
  {
    name: "PH1",
    position: 6,
    signals: [
      { name: "RCC_OSC_OUT", af: null },
    ],
  },
];
