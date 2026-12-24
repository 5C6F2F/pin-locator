// このファイルは tools/gen_mcu_data.py が生成します。直接編集しないでください。
// 出典: https://github.com/STMicroelectronics/STM32_open_pin_data @ 45c04599e2e0a788c5ed9b6218dc5a28a36041f7
//   mcu/STM32H753ZITx.xml
//   mcu/IP/GPIO-STM32H747_gpio_v1_0_Modes.xml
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
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "TIM5_CH1", af: 2 },
      { name: "TIM8_ETR", af: 3 },
      { name: "TIM15_BKIN", af: 4 },
      { name: "USART2_CTS", af: 7 },
      { name: "USART2_NSS", af: 7 },
      { name: "UART4_TX", af: 8 },
      { name: "SDMMC2_CMD", af: 9 },
      { name: "SAI2_SD_B", af: 10 },
      { name: "ETH_CRS", af: 11 },
      { name: "ADC1_INP16", af: null },
      { name: "PWR_WKUP1", af: null },
    ],
  },
  {
    name: "PA1",
    position: 35,
    signals: [
      { name: "TIM2_CH2", af: 1 },
      { name: "TIM5_CH2", af: 2 },
      { name: "LPTIM3_OUT", af: 3 },
      { name: "TIM15_CH1N", af: 4 },
      { name: "USART2_DE", af: 7 },
      { name: "USART2_RTS", af: 7 },
      { name: "UART4_RX", af: 8 },
      { name: "QUADSPI_BK1_IO3", af: 9 },
      { name: "SAI2_MCLK_B", af: 10 },
      { name: "ETH_REF_CLK", af: 11 },
      { name: "ETH_RX_CLK", af: 11 },
      { name: "LTDC_R2", af: 14 },
      { name: "ADC1_INN16", af: null },
      { name: "ADC1_INP17", af: null },
    ],
  },
  {
    name: "PA2",
    position: 36,
    signals: [
      { name: "TIM2_CH3", af: 1 },
      { name: "TIM5_CH3", af: 2 },
      { name: "LPTIM4_OUT", af: 3 },
      { name: "TIM15_CH1", af: 4 },
      { name: "USART2_TX", af: 7 },
      { name: "SAI2_SCK_B", af: 8 },
      { name: "ETH_MDIO", af: 11 },
      { name: "MDIOS_MDIO", af: 12 },
      { name: "LTDC_R1", af: 14 },
      { name: "ADC1_INP14", af: null },
      { name: "ADC2_INP14", af: null },
      { name: "PWR_WKUP2", af: null },
    ],
  },
  {
    name: "PA3",
    position: 37,
    signals: [
      { name: "TIM2_CH4", af: 1 },
      { name: "TIM5_CH4", af: 2 },
      { name: "LPTIM5_OUT", af: 3 },
      { name: "TIM15_CH2", af: 4 },
      { name: "USART2_RX", af: 7 },
      { name: "LTDC_B2", af: 9 },
      { name: "USB_OTG_HS_ULPI_D0", af: 10 },
      { name: "ETH_COL", af: 11 },
      { name: "LTDC_B5", af: 14 },
      { name: "ADC1_INP15", af: null },
      { name: "ADC2_INP15", af: null },
    ],
  },
  {
    name: "PA4",
    position: 40,
    signals: [
      { name: "TIM5_ETR", af: 2 },
      { name: "I2S1_WS", af: 5 },
      { name: "SPI1_NSS", af: 5 },
      { name: "I2S3_WS", af: 6 },
      { name: "SPI3_NSS", af: 6 },
      { name: "USART2_CK", af: 7 },
      { name: "SPI6_NSS", af: 8 },
      { name: "USB_OTG_HS_SOF", af: 12 },
      { name: "DCMI_HSYNC", af: 13 },
      { name: "LTDC_VSYNC", af: 14 },
      { name: "ADC1_INP18", af: null },
      { name: "ADC2_INP18", af: null },
      { name: "DAC1_OUT1", af: null },
    ],
  },
  {
    name: "PA5",
    position: 41,
    signals: [
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "TIM8_CH1N", af: 3 },
      { name: "I2S1_CK", af: 5 },
      { name: "SPI1_SCK", af: 5 },
      { name: "SPI6_SCK", af: 8 },
      { name: "USB_OTG_HS_ULPI_CK", af: 10 },
      { name: "LTDC_R4", af: 14 },
      { name: "ADC1_INN18", af: null },
      { name: "ADC1_INP19", af: null },
      { name: "ADC2_INN18", af: null },
      { name: "ADC2_INP19", af: null },
      { name: "DAC1_OUT2", af: null },
      { name: "PWR_NDSTOP2", af: null },
    ],
  },
  {
    name: "PA6",
    position: 42,
    signals: [
      { name: "TIM1_BKIN", af: 1 },
      { name: "TIM3_CH1", af: 2 },
      { name: "TIM8_BKIN", af: 3 },
      { name: "I2S1_SDI", af: 5 },
      { name: "SPI1_MISO", af: 5 },
      { name: "SPI6_MISO", af: 8 },
      { name: "TIM13_CH1", af: 9 },
      { name: "TIM8_BKIN_COMP1", af: 10 },
      { name: "TIM8_BKIN_COMP2", af: 10 },
      { name: "MDIOS_MDC", af: 11 },
      { name: "TIM1_BKIN_COMP1", af: 12 },
      { name: "TIM1_BKIN_COMP2", af: 12 },
      { name: "DCMI_PIXCLK", af: 13 },
      { name: "LTDC_G2", af: 14 },
      { name: "ADC1_INP3", af: null },
      { name: "ADC2_INP3", af: null },
    ],
  },
  {
    name: "PA7",
    position: 43,
    signals: [
      { name: "TIM1_CH1N", af: 1 },
      { name: "TIM3_CH2", af: 2 },
      { name: "TIM8_CH1N", af: 3 },
      { name: "I2S1_SDO", af: 5 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "SPI6_MOSI", af: 8 },
      { name: "TIM14_CH1", af: 9 },
      { name: "ETH_CRS_DV", af: 11 },
      { name: "ETH_RX_DV", af: 11 },
      { name: "FMC_SDNWE", af: 12 },
      { name: "ADC1_INN3", af: null },
      { name: "ADC1_INP7", af: null },
      { name: "ADC2_INN3", af: null },
      { name: "ADC2_INP7", af: null },
      { name: "OPAMP1_VINM", af: null },
      { name: "OPAMP1_VINM1", af: null },
    ],
  },
  {
    name: "PA8",
    position: 100,
    signals: [
      { name: "RCC_MCO_1", af: 0 },
      { name: "TIM1_CH1", af: 1 },
      { name: "HRTIM_CHB2", af: 2 },
      { name: "TIM8_BKIN2", af: 3 },
      { name: "I2C3_SCL", af: 4 },
      { name: "USART1_CK", af: 7 },
      { name: "USB_OTG_FS_SOF", af: 10 },
      { name: "UART7_RX", af: 11 },
      { name: "TIM8_BKIN2_COMP1", af: 12 },
      { name: "TIM8_BKIN2_COMP2", af: 12 },
      { name: "LTDC_B3", af: 13 },
      { name: "LTDC_R6", af: 14 },
    ],
  },
  {
    name: "PA9",
    position: 101,
    signals: [
      { name: "TIM1_CH2", af: 1 },
      { name: "HRTIM_CHC1", af: 2 },
      { name: "LPUART1_TX", af: 3 },
      { name: "I2C3_SMBA", af: 4 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "USART1_TX", af: 7 },
      { name: "ETH_TX_ER", af: 11 },
      { name: "DCMI_D0", af: 13 },
      { name: "LTDC_R5", af: 14 },
      { name: "USB_OTG_FS_VBUS", af: null },
    ],
  },
  {
    name: "PA10",
    position: 102,
    signals: [
      { name: "TIM1_CH3", af: 1 },
      { name: "HRTIM_CHC2", af: 2 },
      { name: "LPUART1_RX", af: 3 },
      { name: "USART1_RX", af: 7 },
      { name: "USB_OTG_FS_ID", af: 10 },
      { name: "MDIOS_MDIO", af: 11 },
      { name: "LTDC_B4", af: 12 },
      { name: "DCMI_D1", af: 13 },
      { name: "LTDC_B1", af: 14 },
    ],
  },
  {
    name: "PA11",
    position: 103,
    signals: [
      { name: "TIM1_CH4", af: 1 },
      { name: "HRTIM_CHD1", af: 2 },
      { name: "LPUART1_CTS", af: 3 },
      { name: "I2S2_WS", af: 5 },
      { name: "SPI2_NSS", af: 5 },
      { name: "UART4_RX", af: 6 },
      { name: "USART1_CTS", af: 7 },
      { name: "USART1_NSS", af: 7 },
      { name: "FDCAN1_RX", af: 9 },
      { name: "USB_OTG_FS_DM", af: 10 },
      { name: "LTDC_R4", af: 14 },
    ],
  },
  {
    name: "PA12",
    position: 104,
    signals: [
      { name: "TIM1_ETR", af: 1 },
      { name: "HRTIM_CHD2", af: 2 },
      { name: "LPUART1_DE", af: 3 },
      { name: "LPUART1_RTS", af: 3 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "UART4_TX", af: 6 },
      { name: "USART1_DE", af: 7 },
      { name: "USART1_RTS", af: 7 },
      { name: "SAI2_FS_B", af: 8 },
      { name: "FDCAN1_TX", af: 9 },
      { name: "USB_OTG_FS_DP", af: 10 },
      { name: "LTDC_R5", af: 14 },
    ],
  },
  {
    name: "PA13",
    position: 105,
    signals: [
      { name: "DEBUG_JTMS-SWDIO", af: 0 },
    ],
  },
  {
    name: "PA14",
    position: 109,
    signals: [
      { name: "DEBUG_JTCK-SWCLK", af: 0 },
    ],
  },
  {
    name: "PA15",
    position: 110,
    signals: [
      { name: "DEBUG_JTDI", af: 0 },
      { name: "TIM2_CH1", af: 1 },
      { name: "TIM2_ETR", af: 1 },
      { name: "HRTIM_FLT1", af: 2 },
      { name: "CEC", af: 4 },
      { name: "I2S1_WS", af: 5 },
      { name: "SPI1_NSS", af: 5 },
      { name: "I2S3_WS", af: 6 },
      { name: "SPI3_NSS", af: 6 },
      { name: "SPI6_NSS", af: 7 },
      { name: "UART4_DE", af: 8 },
      { name: "UART4_RTS", af: 8 },
      { name: "UART7_TX", af: 11 },
    ],
  },
  {
    name: "PB0",
    position: 46,
    signals: [
      { name: "TIM1_CH2N", af: 1 },
      { name: "TIM3_CH3", af: 2 },
      { name: "TIM8_CH2N", af: 3 },
      { name: "DFSDM1_CKOUT", af: 6 },
      { name: "UART4_CTS", af: 8 },
      { name: "LTDC_R3", af: 9 },
      { name: "USB_OTG_HS_ULPI_D1", af: 10 },
      { name: "ETH_RXD2", af: 11 },
      { name: "LTDC_G1", af: 14 },
      { name: "ADC1_INN5", af: null },
      { name: "ADC1_INP9", af: null },
      { name: "ADC2_INN5", af: null },
      { name: "ADC2_INP9", af: null },
      { name: "COMP1_INP", af: null },
      { name: "OPAMP1_VINP", af: null },
    ],
  },
  {
    name: "PB1",
    position: 47,
    signals: [
      { name: "TIM1_CH3N", af: 1 },
      { name: "TIM3_CH4", af: 2 },
      { name: "TIM8_CH3N", af: 3 },
      { name: "DFSDM1_DATIN1", af: 6 },
      { name: "LTDC_R6", af: 9 },
      { name: "USB_OTG_HS_ULPI_D2", af: 10 },
      { name: "ETH_RXD3", af: 11 },
      { name: "LTDC_G0", af: 14 },
      { name: "ADC1_INP5", af: null },
      { name: "ADC2_INP5", af: null },
      { name: "COMP1_INM", af: null },
    ],
  },
  {
    name: "PB2",
    position: 48,
    signals: [
      { name: "RTC_OUT_ALARM", af: 0 },
      { name: "RTC_OUT_CALIB", af: 0 },
      { name: "SAI1_D1", af: 2 },
      { name: "DFSDM1_CKIN1", af: 4 },
      { name: "SAI1_SD_A", af: 6 },
      { name: "I2S3_SDO", af: 7 },
      { name: "SPI3_MOSI", af: 7 },
      { name: "SAI4_SD_A", af: 8 },
      { name: "QUADSPI_CLK", af: 9 },
      { name: "SAI4_D1", af: 10 },
      { name: "ETH_TX_ER", af: 11 },
      { name: "COMP1_INP", af: null },
    ],
  },
  {
    name: "PB3",
    position: 133,
    signals: [
      { name: "DEBUG_JTDO-SWO", af: 0 },
      { name: "TIM2_CH2", af: 1 },
      { name: "HRTIM_FLT4", af: 2 },
      { name: "I2S1_CK", af: 5 },
      { name: "SPI1_SCK", af: 5 },
      { name: "I2S3_CK", af: 6 },
      { name: "SPI3_SCK", af: 6 },
      { name: "SPI6_SCK", af: 8 },
      { name: "SDMMC2_D2", af: 9 },
      { name: "CRS_SYNC", af: 10 },
      { name: "UART7_RX", af: 11 },
    ],
  },
  {
    name: "PB4",
    position: 134,
    signals: [
      { name: "SYS_JTRST", af: 0 },
      { name: "TIM16_BKIN", af: 1 },
      { name: "TIM3_CH1", af: 2 },
      { name: "HRTIM_EEV6", af: 3 },
      { name: "I2S1_SDI", af: 5 },
      { name: "SPI1_MISO", af: 5 },
      { name: "I2S3_SDI", af: 6 },
      { name: "SPI3_MISO", af: 6 },
      { name: "I2S2_WS", af: 7 },
      { name: "SPI2_NSS", af: 7 },
      { name: "SPI6_MISO", af: 8 },
      { name: "SDMMC2_D3", af: 9 },
      { name: "UART7_TX", af: 11 },
      { name: "DEBUG_JTRST", af: null },
    ],
  },
  {
    name: "PB5",
    position: 135,
    signals: [
      { name: "TIM17_BKIN", af: 1 },
      { name: "TIM3_CH2", af: 2 },
      { name: "HRTIM_EEV7", af: 3 },
      { name: "I2C1_SMBA", af: 4 },
      { name: "I2S1_SDO", af: 5 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "I2C4_SMBA", af: 6 },
      { name: "I2S3_SDO", af: 7 },
      { name: "SPI3_MOSI", af: 7 },
      { name: "SPI6_MOSI", af: 8 },
      { name: "FDCAN2_RX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D7", af: 10 },
      { name: "ETH_PPS_OUT", af: 11 },
      { name: "FMC_SDCKE1", af: 12 },
      { name: "DCMI_D10", af: 13 },
      { name: "UART5_RX", af: 14 },
    ],
  },
  {
    name: "PB6",
    position: 136,
    signals: [
      { name: "TIM16_CH1N", af: 1 },
      { name: "TIM4_CH1", af: 2 },
      { name: "HRTIM_EEV8", af: 3 },
      { name: "I2C1_SCL", af: 4 },
      { name: "CEC", af: 5 },
      { name: "I2C4_SCL", af: 6 },
      { name: "USART1_TX", af: 7 },
      { name: "LPUART1_TX", af: 8 },
      { name: "FDCAN2_TX", af: 9 },
      { name: "QUADSPI_BK1_NCS", af: 10 },
      { name: "DFSDM1_DATIN5", af: 11 },
      { name: "FMC_SDNE1", af: 12 },
      { name: "DCMI_D5", af: 13 },
      { name: "UART5_TX", af: 14 },
    ],
  },
  {
    name: "PB7",
    position: 137,
    signals: [
      { name: "TIM17_CH1N", af: 1 },
      { name: "TIM4_CH2", af: 2 },
      { name: "HRTIM_EEV9", af: 3 },
      { name: "I2C1_SDA", af: 4 },
      { name: "I2C4_SDA", af: 6 },
      { name: "USART1_RX", af: 7 },
      { name: "LPUART1_RX", af: 8 },
      { name: "DFSDM1_CKIN5", af: 11 },
      { name: "FMC_NL", af: 12 },
      { name: "DCMI_VSYNC", af: 13 },
      { name: "PWR_PVD_IN", af: null },
    ],
  },
  {
    name: "PB8",
    position: 139,
    signals: [
      { name: "TIM16_CH1", af: 1 },
      { name: "TIM4_CH3", af: 2 },
      { name: "DFSDM1_CKIN7", af: 3 },
      { name: "I2C1_SCL", af: 4 },
      { name: "I2C4_SCL", af: 6 },
      { name: "SDMMC1_CKIN", af: 7 },
      { name: "UART4_RX", af: 8 },
      { name: "FDCAN1_RX", af: 9 },
      { name: "SDMMC2_D4", af: 10 },
      { name: "ETH_TXD3", af: 11 },
      { name: "SDMMC1_D4", af: 12 },
      { name: "DCMI_D6", af: 13 },
      { name: "LTDC_B6", af: 14 },
    ],
  },
  {
    name: "PB9",
    position: 140,
    signals: [
      { name: "TIM17_CH1", af: 1 },
      { name: "TIM4_CH4", af: 2 },
      { name: "DFSDM1_DATIN7", af: 3 },
      { name: "I2C1_SDA", af: 4 },
      { name: "I2S2_WS", af: 5 },
      { name: "SPI2_NSS", af: 5 },
      { name: "I2C4_SDA", af: 6 },
      { name: "SDMMC1_CDIR", af: 7 },
      { name: "UART4_TX", af: 8 },
      { name: "FDCAN1_TX", af: 9 },
      { name: "SDMMC2_D5", af: 10 },
      { name: "I2C4_SMBA", af: 11 },
      { name: "SDMMC1_D5", af: 12 },
      { name: "DCMI_D7", af: 13 },
      { name: "LTDC_B7", af: 14 },
    ],
  },
  {
    name: "PB10",
    position: 69,
    signals: [
      { name: "TIM2_CH3", af: 1 },
      { name: "HRTIM_SCOUT", af: 2 },
      { name: "LPTIM2_IN1", af: 3 },
      { name: "I2C2_SCL", af: 4 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "DFSDM1_DATIN7", af: 6 },
      { name: "USART3_TX", af: 7 },
      { name: "QUADSPI_BK1_NCS", af: 9 },
      { name: "USB_OTG_HS_ULPI_D3", af: 10 },
      { name: "ETH_RX_ER", af: 11 },
      { name: "LTDC_G4", af: 14 },
    ],
  },
  {
    name: "PB11",
    position: 70,
    signals: [
      { name: "TIM2_CH4", af: 1 },
      { name: "HRTIM_SCIN", af: 2 },
      { name: "LPTIM2_ETR", af: 3 },
      { name: "I2C2_SDA", af: 4 },
      { name: "DFSDM1_CKIN7", af: 6 },
      { name: "USART3_RX", af: 7 },
      { name: "USB_OTG_HS_ULPI_D4", af: 10 },
      { name: "ETH_TX_EN", af: 11 },
      { name: "LTDC_G5", af: 14 },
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
      { name: "DFSDM1_DATIN1", af: 6 },
      { name: "USART3_CK", af: 7 },
      { name: "FDCAN2_RX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D5", af: 10 },
      { name: "ETH_TXD0", af: 11 },
      { name: "USB_OTG_HS_ID", af: 12 },
      { name: "TIM1_BKIN_COMP1", af: 13 },
      { name: "TIM1_BKIN_COMP2", af: 13 },
      { name: "UART5_RX", af: 14 },
    ],
  },
  {
    name: "PB13",
    position: 74,
    signals: [
      { name: "TIM1_CH1N", af: 1 },
      { name: "LPTIM2_OUT", af: 3 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "DFSDM1_CKIN1", af: 6 },
      { name: "USART3_CTS", af: 7 },
      { name: "USART3_NSS", af: 7 },
      { name: "FDCAN2_TX", af: 9 },
      { name: "USB_OTG_HS_ULPI_D6", af: 10 },
      { name: "ETH_TXD1", af: 11 },
      { name: "UART5_TX", af: 14 },
      { name: "USB_OTG_HS_VBUS", af: null },
    ],
  },
  {
    name: "PB14",
    position: 75,
    signals: [
      { name: "TIM1_CH2N", af: 1 },
      { name: "TIM12_CH1", af: 2 },
      { name: "TIM8_CH2N", af: 3 },
      { name: "USART1_TX", af: 4 },
      { name: "I2S2_SDI", af: 5 },
      { name: "SPI2_MISO", af: 5 },
      { name: "DFSDM1_DATIN2", af: 6 },
      { name: "USART3_DE", af: 7 },
      { name: "USART3_RTS", af: 7 },
      { name: "UART4_DE", af: 8 },
      { name: "UART4_RTS", af: 8 },
      { name: "SDMMC2_D0", af: 9 },
      { name: "USB_OTG_HS_DM", af: 12 },
    ],
  },
  {
    name: "PB15",
    position: 76,
    signals: [
      { name: "RTC_REFIN", af: 0 },
      { name: "TIM1_CH3N", af: 1 },
      { name: "TIM12_CH2", af: 2 },
      { name: "TIM8_CH3N", af: 3 },
      { name: "USART1_RX", af: 4 },
      { name: "I2S2_SDO", af: 5 },
      { name: "SPI2_MOSI", af: 5 },
      { name: "DFSDM1_CKIN2", af: 6 },
      { name: "UART4_CTS", af: 8 },
      { name: "SDMMC2_D1", af: 9 },
      { name: "USB_OTG_HS_DP", af: 12 },
    ],
  },
  {
    name: "PC0",
    position: 26,
    signals: [
      { name: "DFSDM1_CKIN0", af: 3 },
      { name: "DFSDM1_DATIN4", af: 6 },
      { name: "SAI2_FS_B", af: 8 },
      { name: "USB_OTG_HS_ULPI_STP", af: 10 },
      { name: "FMC_SDNWE", af: 12 },
      { name: "LTDC_R5", af: 14 },
      { name: "ADC1_INP10", af: null },
      { name: "ADC2_INP10", af: null },
      { name: "ADC3_INP10", af: null },
    ],
  },
  {
    name: "PC1",
    position: 27,
    signals: [
      { name: "DEBUG_TRACED0", af: 0 },
      { name: "SAI1_D1", af: 2 },
      { name: "DFSDM1_DATIN0", af: 3 },
      { name: "DFSDM1_CKIN4", af: 4 },
      { name: "I2S2_SDO", af: 5 },
      { name: "SPI2_MOSI", af: 5 },
      { name: "SAI1_SD_A", af: 6 },
      { name: "SAI4_SD_A", af: 8 },
      { name: "SDMMC2_CK", af: 9 },
      { name: "SAI4_D1", af: 10 },
      { name: "ETH_MDC", af: 11 },
      { name: "MDIOS_MDC", af: 12 },
      { name: "ADC1_INN10", af: null },
      { name: "ADC1_INP11", af: null },
      { name: "ADC2_INN10", af: null },
      { name: "ADC2_INP11", af: null },
      { name: "ADC3_INN10", af: null },
      { name: "ADC3_INP11", af: null },
      { name: "PWR_WKUP6", af: null },
      { name: "RTC_TAMP3", af: null },
    ],
  },
  {
    name: "PC2",
    position: 28,
    signals: [
      { name: "DFSDM1_CKIN1", af: 3 },
      { name: "I2S2_SDI", af: 5 },
      { name: "SPI2_MISO", af: 5 },
      { name: "DFSDM1_CKOUT", af: 6 },
      { name: "USB_OTG_HS_ULPI_DIR", af: 10 },
      { name: "ETH_TXD2", af: 11 },
      { name: "FMC_SDNE0", af: 12 },
      { name: "ADC3_INN1", af: null },
      { name: "ADC3_INP0", af: null },
      { name: "PWR_CSTOP", af: null },
    ],
  },
  {
    name: "PC3",
    position: 29,
    signals: [
      { name: "DFSDM1_DATIN1", af: 3 },
      { name: "I2S2_SDO", af: 5 },
      { name: "SPI2_MOSI", af: 5 },
      { name: "USB_OTG_HS_ULPI_NXT", af: 10 },
      { name: "ETH_TX_CLK", af: 11 },
      { name: "FMC_SDCKE0", af: 12 },
      { name: "ADC3_INP1", af: null },
      { name: "PWR_CSLEEP", af: null },
    ],
  },
  {
    name: "PC4",
    position: 44,
    signals: [
      { name: "DFSDM1_CKIN2", af: 3 },
      { name: "I2S1_MCK", af: 5 },
      { name: "SPDIFRX1_IN2", af: 9 },
      { name: "ETH_RXD0", af: 11 },
      { name: "FMC_SDNE0", af: 12 },
      { name: "ADC1_INP4", af: null },
      { name: "ADC2_INP4", af: null },
      { name: "COMP1_INM", af: null },
      { name: "OPAMP1_VOUT", af: null },
    ],
  },
  {
    name: "PC5",
    position: 45,
    signals: [
      { name: "SAI1_D3", af: 2 },
      { name: "DFSDM1_DATIN2", af: 3 },
      { name: "SPDIFRX1_IN3", af: 9 },
      { name: "SAI4_D3", af: 10 },
      { name: "ETH_RXD1", af: 11 },
      { name: "FMC_SDCKE0", af: 12 },
      { name: "COMP1_OUT", af: 13 },
      { name: "ADC1_INN4", af: null },
      { name: "ADC1_INP8", af: null },
      { name: "ADC2_INN4", af: null },
      { name: "ADC2_INP8", af: null },
      { name: "OPAMP1_VINM", af: null },
      { name: "OPAMP1_VINM0", af: null },
    ],
  },
  {
    name: "PC6",
    position: 96,
    signals: [
      { name: "HRTIM_CHA1", af: 1 },
      { name: "TIM3_CH1", af: 2 },
      { name: "TIM8_CH1", af: 3 },
      { name: "DFSDM1_CKIN3", af: 4 },
      { name: "I2S2_MCK", af: 5 },
      { name: "USART6_TX", af: 7 },
      { name: "SDMMC1_D0DIR", af: 8 },
      { name: "FMC_NWAIT", af: 9 },
      { name: "SDMMC2_D6", af: 10 },
      { name: "SDMMC1_D6", af: 12 },
      { name: "DCMI_D0", af: 13 },
      { name: "LTDC_HSYNC", af: 14 },
      { name: "SWPMI1_IO", af: null },
    ],
  },
  {
    name: "PC7",
    position: 97,
    signals: [
      { name: "DEBUG_TRGIO", af: 0 },
      { name: "HRTIM_CHA2", af: 1 },
      { name: "TIM3_CH2", af: 2 },
      { name: "TIM8_CH2", af: 3 },
      { name: "DFSDM1_DATIN3", af: 4 },
      { name: "I2S3_MCK", af: 6 },
      { name: "USART6_RX", af: 7 },
      { name: "SDMMC1_D123DIR", af: 8 },
      { name: "FMC_NE1", af: 9 },
      { name: "SDMMC2_D7", af: 10 },
      { name: "SWPMI1_TX", af: 11 },
      { name: "SDMMC1_D7", af: 12 },
      { name: "DCMI_D1", af: 13 },
      { name: "LTDC_G6", af: 14 },
    ],
  },
  {
    name: "PC8",
    position: 98,
    signals: [
      { name: "DEBUG_TRACED1", af: 0 },
      { name: "HRTIM_CHB1", af: 1 },
      { name: "TIM3_CH3", af: 2 },
      { name: "TIM8_CH3", af: 3 },
      { name: "USART6_CK", af: 7 },
      { name: "UART5_DE", af: 8 },
      { name: "UART5_RTS", af: 8 },
      { name: "FMC_NCE", af: 9 },
      { name: "FMC_NE2", af: 9 },
      { name: "SWPMI1_RX", af: 11 },
      { name: "SDMMC1_D0", af: 12 },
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
      { name: "UART5_CTS", af: 8 },
      { name: "QUADSPI_BK1_IO0", af: 9 },
      { name: "LTDC_G3", af: 10 },
      { name: "SWPMI1_SUSPEND", af: 11 },
      { name: "SDMMC1_D1", af: 12 },
      { name: "DCMI_D3", af: 13 },
      { name: "LTDC_B2", af: 14 },
    ],
  },
  {
    name: "PC10",
    position: 111,
    signals: [
      { name: "HRTIM_EEV1", af: 2 },
      { name: "DFSDM1_CKIN5", af: 3 },
      { name: "I2S3_CK", af: 6 },
      { name: "SPI3_SCK", af: 6 },
      { name: "USART3_TX", af: 7 },
      { name: "UART4_TX", af: 8 },
      { name: "QUADSPI_BK1_IO1", af: 9 },
      { name: "SDMMC1_D2", af: 12 },
      { name: "DCMI_D8", af: 13 },
      { name: "LTDC_R2", af: 14 },
    ],
  },
  {
    name: "PC11",
    position: 112,
    signals: [
      { name: "HRTIM_FLT2", af: 2 },
      { name: "DFSDM1_DATIN5", af: 3 },
      { name: "I2S3_SDI", af: 6 },
      { name: "SPI3_MISO", af: 6 },
      { name: "USART3_RX", af: 7 },
      { name: "UART4_RX", af: 8 },
      { name: "QUADSPI_BK2_NCS", af: 9 },
      { name: "SDMMC1_D3", af: 12 },
      { name: "DCMI_D4", af: 13 },
    ],
  },
  {
    name: "PC12",
    position: 113,
    signals: [
      { name: "DEBUG_TRACED3", af: 0 },
      { name: "HRTIM_EEV2", af: 2 },
      { name: "I2S3_SDO", af: 6 },
      { name: "SPI3_MOSI", af: 6 },
      { name: "USART3_CK", af: 7 },
      { name: "UART5_TX", af: 8 },
      { name: "SDMMC1_CK", af: 12 },
      { name: "DCMI_D9", af: 13 },
    ],
  },
  {
    name: "PC13",
    position: 7,
    signals: [
      { name: "PWR_WKUP4", af: null },
      { name: "RTC_OUT_ALARM", af: null },
      { name: "RTC_OUT_CALIB", af: null },
      { name: "RTC_TAMP1", af: null },
      { name: "RTC_TS", af: null },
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
      { name: "DFSDM1_CKIN6", af: 3 },
      { name: "SAI3_SCK_A", af: 6 },
      { name: "UART4_RX", af: 8 },
      { name: "FDCAN1_RX", af: 9 },
      { name: "FMC_D2", af: 12 },
      { name: "FMC_DA2", af: 12 },
    ],
  },
  {
    name: "PD1",
    position: 115,
    signals: [
      { name: "DFSDM1_DATIN6", af: 3 },
      { name: "SAI3_SD_A", af: 6 },
      { name: "UART4_TX", af: 8 },
      { name: "FDCAN1_TX", af: 9 },
      { name: "FMC_D3", af: 12 },
      { name: "FMC_DA3", af: 12 },
    ],
  },
  {
    name: "PD2",
    position: 116,
    signals: [
      { name: "DEBUG_TRACED2", af: 0 },
      { name: "TIM3_ETR", af: 2 },
      { name: "UART5_RX", af: 8 },
      { name: "SDMMC1_CMD", af: 12 },
      { name: "DCMI_D11", af: 13 },
    ],
  },
  {
    name: "PD3",
    position: 117,
    signals: [
      { name: "DFSDM1_CKOUT", af: 3 },
      { name: "I2S2_CK", af: 5 },
      { name: "SPI2_SCK", af: 5 },
      { name: "USART2_CTS", af: 7 },
      { name: "USART2_NSS", af: 7 },
      { name: "FMC_CLK", af: 12 },
      { name: "DCMI_D5", af: 13 },
      { name: "LTDC_G7", af: 14 },
    ],
  },
  {
    name: "PD4",
    position: 118,
    signals: [
      { name: "HRTIM_FLT3", af: 2 },
      { name: "SAI3_FS_A", af: 6 },
      { name: "USART2_DE", af: 7 },
      { name: "USART2_RTS", af: 7 },
      { name: "FMC_NOE", af: 12 },
    ],
  },
  {
    name: "PD5",
    position: 119,
    signals: [
      { name: "HRTIM_EEV3", af: 2 },
      { name: "USART2_TX", af: 7 },
      { name: "FMC_NWE", af: 12 },
    ],
  },
  {
    name: "PD6",
    position: 122,
    signals: [
      { name: "SAI1_D1", af: 2 },
      { name: "DFSDM1_CKIN4", af: 3 },
      { name: "DFSDM1_DATIN1", af: 4 },
      { name: "I2S3_SDO", af: 5 },
      { name: "SPI3_MOSI", af: 5 },
      { name: "SAI1_SD_A", af: 6 },
      { name: "USART2_RX", af: 7 },
      { name: "SAI4_SD_A", af: 8 },
      { name: "SAI4_D1", af: 10 },
      { name: "SDMMC2_CK", af: 11 },
      { name: "FMC_NWAIT", af: 12 },
      { name: "DCMI_D10", af: 13 },
      { name: "LTDC_B2", af: 14 },
    ],
  },
  {
    name: "PD7",
    position: 123,
    signals: [
      { name: "DFSDM1_DATIN4", af: 3 },
      { name: "I2S1_SDO", af: 5 },
      { name: "SPI1_MOSI", af: 5 },
      { name: "DFSDM1_CKIN1", af: 6 },
      { name: "USART2_CK", af: 7 },
      { name: "SPDIFRX1_IN0", af: 9 },
      { name: "SDMMC2_CMD", af: 11 },
      { name: "FMC_NE1", af: 12 },
    ],
  },
  {
    name: "PD8",
    position: 77,
    signals: [
      { name: "DFSDM1_CKIN3", af: 3 },
      { name: "SAI3_SCK_B", af: 6 },
      { name: "USART3_TX", af: 7 },
      { name: "SPDIFRX1_IN1", af: 9 },
      { name: "FMC_D13", af: 12 },
      { name: "FMC_DA13", af: 12 },
    ],
  },
  {
    name: "PD9",
    position: 78,
    signals: [
      { name: "DFSDM1_DATIN3", af: 3 },
      { name: "SAI3_SD_B", af: 6 },
      { name: "USART3_RX", af: 7 },
      { name: "FMC_D14", af: 12 },
      { name: "FMC_DA14", af: 12 },
    ],
  },
  {
    name: "PD10",
    position: 79,
    signals: [
      { name: "DFSDM1_CKOUT", af: 3 },
      { name: "SAI3_FS_B", af: 6 },
      { name: "USART3_CK", af: 7 },
      { name: "FMC_D15", af: 12 },
      { name: "FMC_DA15", af: 12 },
      { name: "LTDC_B3", af: 14 },
    ],
  },
  {
    name: "PD11",
    position: 80,
    signals: [
      { name: "LPTIM2_IN2", af: 3 },
      { name: "I2C4_SMBA", af: 4 },
      { name: "USART3_CTS", af: 7 },
      { name: "USART3_NSS", af: 7 },
      { name: "QUADSPI_BK1_IO0", af: 9 },
      { name: "SAI2_SD_A", af: 10 },
      { name: "FMC_A16", af: 12 },
      { name: "FMC_CLE", af: null },
    ],
  },
  {
    name: "PD12",
    position: 81,
    signals: [
      { name: "LPTIM1_IN1", af: 1 },
      { name: "TIM4_CH1", af: 2 },
      { name: "LPTIM2_IN1", af: 3 },
      { name: "I2C4_SCL", af: 4 },
      { name: "USART3_DE", af: 7 },
      { name: "USART3_RTS", af: 7 },
      { name: "QUADSPI_BK1_IO1", af: 9 },
      { name: "SAI2_FS_A", af: 10 },
      { name: "FMC_A17", af: 12 },
      { name: "FMC_ALE", af: null },
    ],
  },
  {
    name: "PD13",
    position: 82,
    signals: [
      { name: "LPTIM1_OUT", af: 1 },
      { name: "TIM4_CH2", af: 2 },
      { name: "I2C4_SDA", af: 4 },
      { name: "QUADSPI_BK1_IO3", af: 9 },
      { name: "SAI2_SCK_A", af: 10 },
      { name: "FMC_A18", af: 12 },
    ],
  },
  {
    name: "PD14",
    position: 85,
    signals: [
      { name: "TIM4_CH3", af: 2 },
      { name: "SAI3_MCLK_B", af: 6 },
      { name: "UART8_CTS", af: 8 },
      { name: "FMC_D0", af: 12 },
      { name: "FMC_DA0", af: 12 },
    ],
  },
  {
    name: "PD15",
    position: 86,
    signals: [
      { name: "TIM4_CH4", af: 2 },
      { name: "SAI3_MCLK_A", af: 6 },
      { name: "UART8_DE", af: 8 },
      { name: "UART8_RTS", af: 8 },
      { name: "FMC_D1", af: 12 },
      { name: "FMC_DA1", af: 12 },
    ],
  },
  {
    name: "PE0",
    position: 141,
    signals: [
      { name: "LPTIM1_ETR", af: 1 },
      { name: "TIM4_ETR", af: 2 },
      { name: "HRTIM_SCIN", af: 3 },
      { name: "LPTIM2_ETR", af: 4 },
      { name: "UART8_RX", af: 8 },
      { name: "SAI2_MCLK_A", af: 10 },
      { name: "FMC_NBL0", af: 12 },
      { name: "DCMI_D2", af: 13 },
    ],
  },
  {
    name: "PE1",
    position: 142,
    signals: [
      { name: "LPTIM1_IN2", af: 1 },
      { name: "HRTIM_SCOUT", af: 3 },
      { name: "UART8_TX", af: 8 },
      { name: "FMC_NBL1", af: 12 },
      { name: "DCMI_D3", af: 13 },
    ],
  },
  {
    name: "PE2",
    position: 1,
    signals: [
      { name: "DEBUG_TRACECLK", af: 0 },
      { name: "SAI1_CK1", af: 2 },
      { name: "SPI4_SCK", af: 5 },
      { name: "SAI1_MCLK_A", af: 6 },
      { name: "SAI4_MCLK_A", af: 8 },
      { name: "QUADSPI_BK1_IO2", af: 9 },
      { name: "SAI4_CK1", af: 10 },
      { name: "ETH_TXD3", af: 11 },
      { name: "FMC_A23", af: 12 },
    ],
  },
  {
    name: "PE3",
    position: 2,
    signals: [
      { name: "DEBUG_TRACED0", af: 0 },
      { name: "TIM15_BKIN", af: 4 },
      { name: "SAI1_SD_B", af: 6 },
      { name: "SAI4_SD_B", af: 8 },
      { name: "FMC_A19", af: 12 },
    ],
  },
  {
    name: "PE4",
    position: 3,
    signals: [
      { name: "DEBUG_TRACED1", af: 0 },
      { name: "SAI1_D2", af: 2 },
      { name: "DFSDM1_DATIN3", af: 3 },
      { name: "TIM15_CH1N", af: 4 },
      { name: "SPI4_NSS", af: 5 },
      { name: "SAI1_FS_A", af: 6 },
      { name: "SAI4_FS_A", af: 8 },
      { name: "SAI4_D2", af: 10 },
      { name: "FMC_A20", af: 12 },
      { name: "DCMI_D4", af: 13 },
      { name: "LTDC_B0", af: 14 },
    ],
  },
  {
    name: "PE5",
    position: 4,
    signals: [
      { name: "DEBUG_TRACED2", af: 0 },
      { name: "SAI1_CK2", af: 2 },
      { name: "DFSDM1_CKIN3", af: 3 },
      { name: "TIM15_CH1", af: 4 },
      { name: "SPI4_MISO", af: 5 },
      { name: "SAI1_SCK_A", af: 6 },
      { name: "SAI4_SCK_A", af: 8 },
      { name: "SAI4_CK2", af: 10 },
      { name: "FMC_A21", af: 12 },
      { name: "DCMI_D6", af: 13 },
      { name: "LTDC_G0", af: 14 },
    ],
  },
  {
    name: "PE6",
    position: 5,
    signals: [
      { name: "DEBUG_TRACED3", af: 0 },
      { name: "TIM1_BKIN2", af: 1 },
      { name: "SAI1_D1", af: 2 },
      { name: "TIM15_CH2", af: 4 },
      { name: "SPI4_MOSI", af: 5 },
      { name: "SAI1_SD_A", af: 6 },
      { name: "SAI4_SD_A", af: 8 },
      { name: "SAI4_D1", af: 9 },
      { name: "SAI2_MCLK_B", af: 10 },
      { name: "TIM1_BKIN2_COMP1", af: 11 },
      { name: "TIM1_BKIN2_COMP2", af: 11 },
      { name: "FMC_A22", af: 12 },
      { name: "DCMI_D7", af: 13 },
      { name: "LTDC_G1", af: 14 },
    ],
  },
  {
    name: "PE7",
    position: 58,
    signals: [
      { name: "TIM1_ETR", af: 1 },
      { name: "DFSDM1_DATIN2", af: 3 },
      { name: "UART7_RX", af: 7 },
      { name: "QUADSPI_BK2_IO0", af: 10 },
      { name: "FMC_D4", af: 12 },
      { name: "FMC_DA4", af: 12 },
      { name: "COMP2_INM", af: null },
      { name: "OPAMP2_VOUT", af: null },
    ],
  },
  {
    name: "PE8",
    position: 59,
    signals: [
      { name: "TIM1_CH1N", af: 1 },
      { name: "DFSDM1_CKIN2", af: 3 },
      { name: "UART7_TX", af: 7 },
      { name: "QUADSPI_BK2_IO1", af: 10 },
      { name: "FMC_D5", af: 12 },
      { name: "FMC_DA5", af: 12 },
      { name: "COMP2_OUT", af: 13 },
      { name: "OPAMP2_VINM", af: null },
      { name: "OPAMP2_VINM0", af: null },
    ],
  },
  {
    name: "PE9",
    position: 60,
    signals: [
      { name: "TIM1_CH1", af: 1 },
      { name: "DFSDM1_CKOUT", af: 3 },
      { name: "UART7_DE", af: 7 },
      { name: "UART7_RTS", af: 7 },
      { name: "QUADSPI_BK2_IO2", af: 10 },
      { name: "FMC_D6", af: 12 },
      { name: "FMC_DA6", af: 12 },
      { name: "COMP2_INP", af: null },
      { name: "OPAMP2_VINP", af: null },
    ],
  },
  {
    name: "PE10",
    position: 63,
    signals: [
      { name: "TIM1_CH2N", af: 1 },
      { name: "DFSDM1_DATIN4", af: 3 },
      { name: "UART7_CTS", af: 7 },
      { name: "QUADSPI_BK2_IO3", af: 10 },
      { name: "FMC_D7", af: 12 },
      { name: "FMC_DA7", af: 12 },
      { name: "COMP2_INM", af: null },
    ],
  },
  {
    name: "PE11",
    position: 64,
    signals: [
      { name: "TIM1_CH2", af: 1 },
      { name: "DFSDM1_CKIN4", af: 3 },
      { name: "SPI4_NSS", af: 5 },
      { name: "SAI2_SD_B", af: 10 },
      { name: "FMC_D8", af: 12 },
      { name: "FMC_DA8", af: 12 },
      { name: "LTDC_G3", af: 14 },
      { name: "COMP2_INP", af: null },
    ],
  },
  {
    name: "PE12",
    position: 65,
    signals: [
      { name: "TIM1_CH3N", af: 1 },
      { name: "DFSDM1_DATIN5", af: 3 },
      { name: "SPI4_SCK", af: 5 },
      { name: "SAI2_SCK_B", af: 10 },
      { name: "FMC_D9", af: 12 },
      { name: "FMC_DA9", af: 12 },
      { name: "COMP1_OUT", af: 13 },
      { name: "LTDC_B4", af: 14 },
    ],
  },
  {
    name: "PE13",
    position: 66,
    signals: [
      { name: "TIM1_CH3", af: 1 },
      { name: "DFSDM1_CKIN5", af: 3 },
      { name: "SPI4_MISO", af: 5 },
      { name: "SAI2_FS_B", af: 10 },
      { name: "FMC_D10", af: 12 },
      { name: "FMC_DA10", af: 12 },
      { name: "COMP2_OUT", af: 13 },
      { name: "LTDC_DE", af: 14 },
    ],
  },
  {
    name: "PE14",
    position: 67,
    signals: [
      { name: "TIM1_CH4", af: 1 },
      { name: "SPI4_MOSI", af: 5 },
      { name: "SAI2_MCLK_B", af: 10 },
      { name: "FMC_D11", af: 12 },
      { name: "FMC_DA11", af: 12 },
      { name: "LTDC_CLK", af: 14 },
    ],
  },
  {
    name: "PE15",
    position: 68,
    signals: [
      { name: "TIM1_BKIN", af: 1 },
      { name: "FMC_D12", af: 12 },
      { name: "FMC_DA12", af: 12 },
      { name: "COMP_TIM1_BKIN", af: 13 },
      { name: "TIM1_BKIN_COMP1", af: 13 },
      { name: "TIM1_BKIN_COMP2", af: 13 },
      { name: "LTDC_R7", af: 14 },
    ],
  },
  {
    name: "PF0",
    position: 10,
    signals: [
      { name: "I2C2_SDA", af: 4 },
      { name: "FMC_A0", af: 12 },
    ],
  },
  {
    name: "PF1",
    position: 11,
    signals: [
      { name: "I2C2_SCL", af: 4 },
      { name: "FMC_A1", af: 12 },
    ],
  },
  {
    name: "PF2",
    position: 12,
    signals: [
      { name: "I2C2_SMBA", af: 4 },
      { name: "FMC_A2", af: 12 },
    ],
  },
  {
    name: "PF3",
    position: 13,
    signals: [
      { name: "FMC_A3", af: 12 },
      { name: "ADC3_INP5", af: null },
    ],
  },
  {
    name: "PF4",
    position: 14,
    signals: [
      { name: "FMC_A4", af: 12 },
      { name: "ADC3_INN5", af: null },
      { name: "ADC3_INP9", af: null },
    ],
  },
  {
    name: "PF5",
    position: 15,
    signals: [
      { name: "FMC_A5", af: 12 },
      { name: "ADC3_INP4", af: null },
    ],
  },
  {
    name: "PF6",
    position: 18,
    signals: [
      { name: "TIM16_CH1", af: 1 },
      { name: "SPI5_NSS", af: 5 },
      { name: "SAI1_SD_B", af: 6 },
      { name: "UART7_RX", af: 7 },
      { name: "SAI4_SD_B", af: 8 },
      { name: "QUADSPI_BK1_IO3", af: 9 },
      { name: "ADC3_INN4", af: null },
      { name: "ADC3_INP8", af: null },
    ],
  },
  {
    name: "PF7",
    position: 19,
    signals: [
      { name: "TIM17_CH1", af: 1 },
      { name: "SPI5_SCK", af: 5 },
      { name: "SAI1_MCLK_B", af: 6 },
      { name: "UART7_TX", af: 7 },
      { name: "SAI4_MCLK_B", af: 8 },
      { name: "QUADSPI_BK1_IO2", af: 9 },
      { name: "ADC3_INP3", af: null },
    ],
  },
  {
    name: "PF8",
    position: 20,
    signals: [
      { name: "TIM16_CH1N", af: 1 },
      { name: "SPI5_MISO", af: 5 },
      { name: "SAI1_SCK_B", af: 6 },
      { name: "UART7_DE", af: 7 },
      { name: "UART7_RTS", af: 7 },
      { name: "SAI4_SCK_B", af: 8 },
      { name: "TIM13_CH1", af: 9 },
      { name: "QUADSPI_BK1_IO0", af: 10 },
      { name: "ADC3_INN3", af: null },
      { name: "ADC3_INP7", af: null },
    ],
  },
  {
    name: "PF9",
    position: 21,
    signals: [
      { name: "TIM17_CH1N", af: 1 },
      { name: "SPI5_MOSI", af: 5 },
      { name: "SAI1_FS_B", af: 6 },
      { name: "UART7_CTS", af: 7 },
      { name: "SAI4_FS_B", af: 8 },
      { name: "TIM14_CH1", af: 9 },
      { name: "QUADSPI_BK1_IO1", af: 10 },
      { name: "ADC3_INP2", af: null },
    ],
  },
  {
    name: "PF10",
    position: 22,
    signals: [
      { name: "TIM16_BKIN", af: 1 },
      { name: "SAI1_D3", af: 2 },
      { name: "QUADSPI_CLK", af: 9 },
      { name: "SAI4_D3", af: 10 },
      { name: "DCMI_D11", af: 13 },
      { name: "LTDC_DE", af: 14 },
      { name: "ADC3_INN2", af: null },
      { name: "ADC3_INP6", af: null },
    ],
  },
  {
    name: "PF11",
    position: 49,
    signals: [
      { name: "SPI5_MOSI", af: 5 },
      { name: "SAI2_SD_B", af: 10 },
      { name: "FMC_SDNRAS", af: 12 },
      { name: "DCMI_D12", af: 13 },
      { name: "ADC1_INP2", af: null },
    ],
  },
  {
    name: "PF12",
    position: 50,
    signals: [
      { name: "FMC_A6", af: 12 },
      { name: "ADC1_INN2", af: null },
      { name: "ADC1_INP6", af: null },
    ],
  },
  {
    name: "PF13",
    position: 53,
    signals: [
      { name: "DFSDM1_DATIN6", af: 3 },
      { name: "I2C4_SMBA", af: 4 },
      { name: "FMC_A7", af: 12 },
      { name: "ADC2_INP2", af: null },
    ],
  },
  {
    name: "PF14",
    position: 54,
    signals: [
      { name: "DFSDM1_CKIN6", af: 3 },
      { name: "I2C4_SCL", af: 4 },
      { name: "FMC_A8", af: 12 },
      { name: "ADC2_INN2", af: null },
      { name: "ADC2_INP6", af: null },
    ],
  },
  {
    name: "PF15",
    position: 55,
    signals: [
      { name: "I2C4_SDA", af: 4 },
      { name: "FMC_A9", af: 12 },
    ],
  },
  {
    name: "PG0",
    position: 56,
    signals: [
      { name: "FMC_A10", af: 12 },
    ],
  },
  {
    name: "PG1",
    position: 57,
    signals: [
      { name: "FMC_A11", af: 12 },
      { name: "OPAMP2_VINM", af: null },
      { name: "OPAMP2_VINM1", af: null },
    ],
  },
  {
    name: "PG2",
    position: 87,
    signals: [
      { name: "TIM8_BKIN", af: 3 },
      { name: "TIM8_BKIN_COMP1", af: 11 },
      { name: "TIM8_BKIN_COMP2", af: 11 },
      { name: "FMC_A12", af: 12 },
    ],
  },
  {
    name: "PG3",
    position: 88,
    signals: [
      { name: "TIM8_BKIN2", af: 3 },
      { name: "TIM8_BKIN2_COMP1", af: 11 },
      { name: "TIM8_BKIN2_COMP2", af: 11 },
      { name: "FMC_A13", af: 12 },
    ],
  },
  {
    name: "PG4",
    position: 89,
    signals: [
      { name: "TIM1_BKIN2", af: 1 },
      { name: "TIM1_BKIN2_COMP1", af: 11 },
      { name: "TIM1_BKIN2_COMP2", af: 11 },
      { name: "FMC_A14", af: 12 },
      { name: "FMC_BA0", af: 12 },
    ],
  },
  {
    name: "PG5",
    position: 90,
    signals: [
      { name: "TIM1_ETR", af: 1 },
      { name: "FMC_A15", af: 12 },
      { name: "FMC_BA1", af: 12 },
    ],
  },
  {
    name: "PG6",
    position: 91,
    signals: [
      { name: "TIM17_BKIN", af: 1 },
      { name: "HRTIM_CHE1", af: 2 },
      { name: "QUADSPI_BK1_NCS", af: 10 },
      { name: "FMC_NE3", af: 12 },
      { name: "DCMI_D12", af: 13 },
      { name: "LTDC_R7", af: 14 },
    ],
  },
  {
    name: "PG7",
    position: 92,
    signals: [
      { name: "HRTIM_CHE2", af: 2 },
      { name: "SAI1_MCLK_A", af: 6 },
      { name: "USART6_CK", af: 7 },
      { name: "FMC_INT", af: 12 },
      { name: "DCMI_D13", af: 13 },
      { name: "LTDC_CLK", af: 14 },
    ],
  },
  {
    name: "PG8",
    position: 93,
    signals: [
      { name: "TIM8_ETR", af: 3 },
      { name: "SPI6_NSS", af: 5 },
      { name: "USART6_DE", af: 7 },
      { name: "USART6_RTS", af: 7 },
      { name: "SPDIFRX1_IN2", af: 8 },
      { name: "ETH_PPS_OUT", af: 11 },
      { name: "FMC_SDCLK", af: 12 },
      { name: "LTDC_G7", af: 14 },
    ],
  },
  {
    name: "PG9",
    position: 124,
    signals: [
      { name: "I2S1_SDI", af: 5 },
      { name: "SPI1_MISO", af: 5 },
      { name: "USART6_RX", af: 7 },
      { name: "SPDIFRX1_IN3", af: 8 },
      { name: "QUADSPI_BK2_IO2", af: 9 },
      { name: "SAI2_FS_B", af: 10 },
      { name: "FMC_NCE", af: 12 },
      { name: "FMC_NE2", af: 12 },
      { name: "DCMI_VSYNC", af: 13 },
    ],
  },
  {
    name: "PG10",
    position: 125,
    signals: [
      { name: "HRTIM_FLT5", af: 2 },
      { name: "I2S1_WS", af: 5 },
      { name: "SPI1_NSS", af: 5 },
      { name: "LTDC_G3", af: 9 },
      { name: "SAI2_SD_B", af: 10 },
      { name: "FMC_NE3", af: 12 },
      { name: "DCMI_D2", af: 13 },
      { name: "LTDC_B2", af: 14 },
    ],
  },
  {
    name: "PG11",
    position: 126,
    signals: [
      { name: "LPTIM1_IN2", af: 1 },
      { name: "HRTIM_EEV4", af: 2 },
      { name: "I2S1_CK", af: 5 },
      { name: "SPI1_SCK", af: 5 },
      { name: "SPDIFRX1_IN0", af: 8 },
      { name: "SDMMC2_D2", af: 10 },
      { name: "ETH_TX_EN", af: 11 },
      { name: "DCMI_D3", af: 13 },
      { name: "LTDC_B3", af: 14 },
    ],
  },
  {
    name: "PG12",
    position: 127,
    signals: [
      { name: "LPTIM1_IN1", af: 1 },
      { name: "HRTIM_EEV5", af: 2 },
      { name: "SPI6_MISO", af: 5 },
      { name: "USART6_DE", af: 7 },
      { name: "USART6_RTS", af: 7 },
      { name: "SPDIFRX1_IN1", af: 8 },
      { name: "LTDC_B4", af: 9 },
      { name: "ETH_TXD1", af: 11 },
      { name: "FMC_NE4", af: 12 },
      { name: "LTDC_B1", af: 14 },
    ],
  },
  {
    name: "PG13",
    position: 128,
    signals: [
      { name: "DEBUG_TRACED0", af: 0 },
      { name: "LPTIM1_OUT", af: 1 },
      { name: "HRTIM_EEV10", af: 2 },
      { name: "SPI6_SCK", af: 5 },
      { name: "USART6_CTS", af: 7 },
      { name: "USART6_NSS", af: 7 },
      { name: "ETH_TXD0", af: 11 },
      { name: "FMC_A24", af: 12 },
      { name: "LTDC_R0", af: 14 },
    ],
  },
  {
    name: "PG14",
    position: 129,
    signals: [
      { name: "DEBUG_TRACED1", af: 0 },
      { name: "LPTIM1_ETR", af: 1 },
      { name: "SPI6_MOSI", af: 5 },
      { name: "USART6_TX", af: 7 },
      { name: "QUADSPI_BK2_IO3", af: 9 },
      { name: "ETH_TXD1", af: 11 },
      { name: "FMC_A25", af: 12 },
      { name: "LTDC_B0", af: 14 },
    ],
  },
  {
    name: "PG15",
    position: 132,
    signals: [
      { name: "USART6_CTS", af: 7 },
      { name: "USART6_NSS", af: 7 },
      { name: "FMC_SDNCAS", af: 12 },
      { name: "DCMI_D13", af: 13 },
    ],
  },
  {
    name: "PH0",
    position: 23,
    signals: [
      { name: "RCC_OSC_IN", af: null },
    ],
  },
  {
    name: "PH1",
    position: 24,
    signals: [
      { name: "RCC_OSC_OUT", af: null },
    ],
  },
];
