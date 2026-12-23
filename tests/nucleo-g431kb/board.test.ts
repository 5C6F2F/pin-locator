import { describe, expect, it } from "vitest";
import { NUCLEO_G431KB } from "../../nucleo-g431kb/board";
import { probe } from "../helpers";

const { model, af, at, io, disconnected, found } = probe(NUCLEO_G431KB);

describe("NUCLEO-G431KB のデータ", () => {
  it("LQFP32 の I/O は 26 本、コネクタは 15 ピンが 2 本", () => {
    expect(NUCLEO_G431KB.mcu.pins).toHaveLength(26);
    expect(NUCLEO_G431KB.connectors.map((c) => [c.id, c.pins.length])).toEqual([
      ["CN4", 15],
      ["CN3", 15],
    ]);
  });

  it.each([
    ["PA11", "FDCAN1_RX", 9],
    ["PA12", "FDCAN1_TX", 9],
    ["PA2", "USART2_TX", 7],
    ["PA8", "TIM1_CH1", 6],
    ["PB7", "I2C1_SDA", 4],
    ["PA15", "I2C1_SCL", 4],
    ["PB3", "SPI1_SCK", 5],
  ] as const)("%s の %s は AF%i（DS12589 Table 13）", (pin, signal, expected) => {
    expect(af(pin, signal)).toBe(expected);
  });

  it.each([
    ["CN4", 1, "PA9"],
    ["CN4", 15, "PB4"],
    ["CN3", 1, "VIN"],
    ["CN3", 12, "PA0"],
    ["CN3", 15, "PB3"],
  ] as const)("%s の %i 番は %s（UM2397 Table 11）", (connector, pin, expected) => {
    expect(at(connector, pin)).toBe(expected);
  });

  it("A4 と A5 には、はんだブリッジで 2 本のピンがつながっている", () => {
    expect([at("CN3", 8), at("CN3", 7)]).toEqual(["PA5/PB7", "PA6/PA15"]);
    expect(model.locationsOfPin("PB7").map((l) => l.key)).toEqual(["CN4-7", "CN3-8"]);
    expect(model.arduinoNamesOfPin("PA15")).toEqual(["D5", "A5"]);
  });

  it("出荷時に未接続の位置（UM2397 Table 9）", () => {
    expect(disconnected()).toEqual(["CN4-10", "CN4-11", "CN3-10"]);
  });

  it("コネクタに出ていないピン", () => {
    const hidden = NUCLEO_G431KB.mcu.pins.map((p) => p.name).filter((name) => model.locationsOfPin(name).length === 0);
    expect(hidden).toEqual(["PA13", "PA14", "PB8"]);
  });

  it("5 V 非対応のピン（DS12589 Table 12）", () => {
    expect(io("TT_a")).toEqual(["PA0", "PA1", "PA2", "PA3", "PA4", "PA5", "PA6", "PA7", "PB0"]);
  });

  it("検索", () => {
    expect(found("LED")[0]).toBe("PB8");
    expect(found("CAN1")).toEqual(["FDCAN1_RX", "FDCAN1_TX"]);
    expect(found("PG10")[0]).toBe("PG10");
    expect(found("RESET")[0]).toBe("NRST");
    expect(found("PB1")).toEqual([]);
  });

  it("PG10 を選ぶと NRST の位置を示す", () => {
    expect(model.locationsOfPin("PG10").map((l) => l.key)).toEqual(["CN4-3", "CN3-3"]);
  });
});
