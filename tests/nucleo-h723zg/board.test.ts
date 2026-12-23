import { describe, expect, it } from "vitest";
import { NUCLEO_H723ZG } from "../../nucleo-h723zg/board";
import { probe } from "../helpers";

const { model, af, at, io, disconnected, found } = probe(NUCLEO_H723ZG);

describe("NUCLEO-H723ZG のデータ", () => {
  it("LQFP144 の I/O は 114 本、コネクタのピン数", () => {
    expect(NUCLEO_H723ZG.mcu.pins).toHaveLength(114);
    expect(Object.fromEntries(NUCLEO_H723ZG.connectors.map((c) => [c.id, c.pins.length]))).toEqual({
      CN7: 20,
      CN8: 16,
      CN9: 30,
      CN10: 34,
      CN11: 70,
      CN12: 70,
    });
  });

  it("すべての I/O がモルフォコネクタのどこかに出ている", () => {
    const missing = NUCLEO_H723ZG.mcu.pins
      .map((p) => p.name)
      .filter((name) => !model.locationsOfPin(name).some((l) => l.kind === "morpho"));
    expect(missing).toEqual([]);
  });

  it.each([
    ["PD0", "FDCAN1_RX", 9],
    ["PD1", "FDCAN1_TX", 9],
    ["PD8", "USART3_TX", 7],
    ["PB6", "LPUART1_TX", 8],
    ["PG13", "ETH_TXD0", 11],
    ["PE9", "TIM1_CH1", 1],
  ] as const)("%s の %s は AF%i（DS13313 Table 8）", (pin, signal, expected) => {
    expect(af(pin, signal)).toBe(expected);
  });

  it.each([
    ["CN7", 14, "PB5"],
    ["CN7", 6, "VREFP"],
    ["CN9", 9, "PC2"],
    ["CN9", 13, "PB2"],
    ["CN10", 1, "VDDA"],
    ["CN10", 7, "PF4"],
    ["CN10", 28, "PE6"],
    ["CN11", 6, "5V_EXT"],
    ["CN11", 14, "NRST"],
    ["CN12", 8, "5V_USB_STLK"],
  ] as const)("%s の %i 番は %s（UM2407 Table 18〜22）", (connector, pin, expected) => {
    expect(at(connector, pin)).toBe(expected);
  });

  it("出荷時に未接続の位置（UM2407 Table 14）", () => {
    expect(disconnected().toSorted()).toEqual([
      "CN10-28",
      "CN11-25",
      "CN11-27",
      "CN11-29",
      "CN11-31",
      "CN12-12",
      "CN12-14",
      "CN9-13",
      "CN9-15",
    ]);
  });

  it("5 V 非対応のピン（DS13313 Table 7）。PC2 と PC3 は PC2_C と PC3_C の端子なので含む", () => {
    expect([...io("TT_a"), ...io("TT_h"), ...io("TT_ha")].toSorted()).toEqual([
      "PA4",
      "PA5",
      "PA7",
      "PB0",
      "PC2",
      "PC3",
      "PC4",
      "PC5",
      "PE7",
      "PE8",
      "PE9",
      "PG1",
    ]);
  });

  it("検索", () => {
    expect(found("LED").slice(0, 3)).toEqual(["PB0", "PE1", "PB14"]);
    expect(found("CAN1")[0]).toBe("FDCAN1_RX");
    expect(found("ADC1/0")).toEqual([]);
    expect(found("ADC3/0")).toEqual(["ADC3_INP0"]);
    expect(found("PC2_C")[0]).toBe("PC2");
    expect(found("3V3")[0]).toBe("3V3");
    expect(found("+3V3")[0]).toBe("3V3");
  });
});
