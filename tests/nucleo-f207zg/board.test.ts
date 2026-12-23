import { describe, expect, it } from "vitest";
import { NUCLEO_F207ZG } from "../../nucleo-f207zg/board";
import { probe } from "../helpers";

const { model, af, at, io, disconnected, found } = probe(NUCLEO_F207ZG);

describe("NUCLEO-F207ZG のデータ", () => {
  it("LQFP144 の I/O は 114 本、コネクタのピン数", () => {
    expect(NUCLEO_F207ZG.mcu.pins).toHaveLength(114);
    expect(Object.fromEntries(NUCLEO_F207ZG.connectors.map((c) => [c.id, c.pins.length]))).toEqual({
      CN7: 20,
      CN8: 16,
      CN9: 30,
      CN10: 34,
      CN11: 70,
      CN12: 70,
    });
  });

  it("すべての I/O がモルフォコネクタのどこかに出ている", () => {
    const missing = NUCLEO_F207ZG.mcu.pins
      .map((p) => p.name)
      .filter((name) => !model.locationsOfPin(name).some((l) => l.kind === "morpho"));
    expect(missing).toEqual([]);
  });

  it.each([
    ["PD0", "CAN1_RX", 9],
    ["PD8", "USART3_TX", 7],
    ["PG13", "ETH_TXD0", 11],
    ["PA5", "TIM2_CH1", 1],
    ["PB8", "I2C1_SCL", 4],
  ] as const)("%s の %s は AF%i（DS6329 Table 10）", (pin, signal, expected) => {
    expect(af(pin, signal)).toBe(expected);
  });

  it.each([
    ["CN7", 14, "PA7"],
    ["CN8", 15, "VIN"],
    ["CN9", 9, "PF5"],
    ["CN9", 13, "NC"],
    ["CN10", 7, "PB1"],
    ["CN10", 34, "PB11"],
    ["CN11", 1, "PC10"],
    ["CN11", 69, "PD9"],
    ["CN12", 7, "AVDD"],
    ["CN12", 70, "PG6"],
  ] as const)("%s の %i 番は %s（UM1974 Table 13・21）", (connector, pin, expected) => {
    expect(at(connector, pin)).toBe(expected);
  });

  it("出荷時に未接続の位置（UM1974 Table 12）", () => {
    expect(disconnected()).toEqual(["CN11-25", "CN11-27", "CN11-29"]);
  });

  it("5 V 非対応のピン（DS6329 Table 8）", () => {
    expect(io("TTa")).toEqual(["PA4", "PA5"]);
  });

  it("検索", () => {
    expect(found("LED").slice(0, 3)).toEqual(["PB0", "PB7", "PB14"]);
    expect(found("CN11-21")).toEqual(["PB7"]);
    expect(found("CN12")).toEqual(["CN12"]);
    expect(found("RMII")).toHaveLength(9);
    expect(found("ETH").every((name) => name.startsWith("ETH_"))).toBe(true);
    expect(found("D50")).toEqual(["PG3"]);
  });
});
