import { describe, expect, it } from "vitest";
import { MCU_PINS as F207ZG } from "../nucleo-f207zg/mcu.generated";
import { MCU_PINS as F446RE } from "../nucleo-f446re/mcu.generated";
import { MCU_PINS as G431KB } from "../nucleo-g431kb/mcu.generated";
import { MCU_PINS as H723ZG } from "../nucleo-h723zg/mcu.generated";
import { MCU_PINS as H753ZI } from "../nucleo-h753zi/mcu.generated";
import { categoryOf } from "../src/domain/categories";

const CHIPS = { F446RE, G431KB, F207ZG, H723ZG, H753ZI } as const;

describe.each(Object.entries(CHIPS))("%s の信号の分類", (_name, pins) => {
  const signals = [...new Set(pins.flatMap((p) => p.signals.map((s) => s.name)))];

  it.each([
    [/TIM/, ["pwm", "timer"]],
    [/ART\d/, ["uart"]],
    [/CAN\d/, ["can"]],
    [/^ADC/, ["adc"]],
    [/^DAC/, ["dac"]],
    [/^ETH/, ["eth"]],
    [/^USB/, ["usb"]],
    [/^(SYS|RCC|RTC|PWR|CRS|DEBUG)_/, ["system"]],
  ] as const)("%s を取りこぼさない", (pattern, expected) => {
    const actual = signals.filter((s) => pattern.test(s)).map((s) => [s, categoryOf(s)] as const);
    expect(actual.filter(([, category]) => !(expected as readonly string[]).includes(category))).toEqual([]);
  });
});

describe("名前の付き方が違う信号", () => {
  it.each([
    ["LPTIM1_IN1", "timer"],
    ["LPUART1_TX", "uart"],
    ["FDCAN2_RX", "can"],
    ["ADC1_INN4", "adc"],
    ["DAC1_OUT2", "dac"],
    ["COMP1_OUT", "analog"],
    ["ETH_REF_CLK", "eth"],
    ["TIM1_CH3N", "pwm"],
    ["TIM1_BKIN2", "timer"],
    ["HRTIM_CHA1", "pwm"],
    ["HRTIM_EEV10", "timer"],
  ] as const)("%s は %s", (signal, category) => {
    expect(categoryOf(signal)).toBe(category);
  });
});
