import { describe, expect, it } from "vitest";
import { NUCLEO_H723ZG } from "../../nucleo-h723zg/board";
import { NUCLEO_H753ZI } from "../../nucleo-h753zi/board";
import { probe } from "../helpers";

const { model, af, at, io, disconnected, found } = probe(NUCLEO_H753ZI);
const h723 = probe(NUCLEO_H723ZG);

describe("NUCLEO-H753ZI のデータ", () => {
  it("LQFP144 の I/O は 114 本。名前と端子の番号は H723ZG と同じ", () => {
    const places = (board: typeof NUCLEO_H753ZI) => board.mcu.pins.map((p) => `${p.name}:${p.position}`);
    expect(NUCLEO_H753ZI.mcu.pins).toHaveLength(114);
    expect(places(NUCLEO_H753ZI)).toEqual(places(NUCLEO_H723ZG));
  });

  it("すべての I/O がモルフォコネクタのどこかに出ている", () => {
    const missing = NUCLEO_H753ZI.mcu.pins
      .map((p) => p.name)
      .filter((name) => !model.locationsOfPin(name).some((l) => l.kind === "morpho"));
    expect(missing).toEqual([]);
  });

  it.each([
    ["PD0", "FDCAN1_RX", 9],
    ["PD8", "USART3_TX", 7],
    ["PB6", "LPUART1_TX", 8],
    ["PG13", "ETH_TXD0", 11],
    ["PE9", "TIM1_CH1", 1],
    ["PC6", "HRTIM_CHA1", 1],
    ["PA9", "HRTIM_CHC1", 2],
    ["PB14", "USB_OTG_HS_DM", 12],
    ["PB2", "QUADSPI_CLK", 9],
  ] as const)("%s の %s は AF%i（DS12117 Table 9）", (pin, signal, expected) => {
    expect(af(pin, signal)).toBe(expected);
  });

  it("H723 と AF 番号が違う信号がある", () => {
    expect([af("PB2", "SAI4_D1"), h723.af("PB2", "SAI4_D1")]).toEqual([10, 1]);
  });

  it("H723 にだけある周辺機能と、GPIO のデータを共用する H747 の DSI を載せない", () => {
    const names = model.signals.map((s) => s.name);
    expect(names.filter((name) => /^(FDCAN3|I2C5|USART10|UART9|TIM23|TIM24|OCTOSPIM|DSIHOST)/.test(name))).toEqual([]);
  });

  it.each([
    ["CN7", 14, "PB5"],
    ["CN9", 9, "PC2"],
    ["CN10", 28, "PE6"],
    ["CN11", 6, "5V_EXT"],
    ["CN12", 8, "5V_USB_STLK"],
  ] as const)("%s の %i 番は %s（UM2407 Table 18〜22）", (connector, pin, expected) => {
    expect(at(connector, pin)).toBe(expected);
  });

  it("出荷時に未接続の位置は、同じ基板の H723ZG と同じ", () => {
    expect(disconnected()).toEqual(h723.disconnected());
  });

  it("5 V 非対応のピン（DS12117 Table 8）。H723 と違い、PB0 は対応、PB1 は非対応", () => {
    expect([...io("TT_a"), ...io("TT_h"), ...io("TT_ha")].toSorted()).toEqual([
      "PA4",
      "PA5",
      "PA7",
      "PB1",
      "PC2",
      "PC3",
      "PC4",
      "PC5",
      "PE7",
      "PE8",
      "PE9",
      "PG1",
    ]);
    expect([model.ioInfo("PB0").tolerant, h723.model.ioInfo("PB0").tolerant]).toEqual([true, false]);
  });

  it("検索", () => {
    expect(found("LED").slice(0, 3)).toEqual(["PB0", "PE1", "PB14"]);
    expect(found("CAN1")[0]).toBe("FDCAN1_RX");
    expect(found("ADC3/0")).toEqual(["ADC3_INP0"]);
    expect(found("HRTIM_CHA1")).toEqual(["HRTIM_CHA1"]);
    expect(found("TIM")).toContain("HRTIM_CHA1");
    expect(found("HRTIM")).not.toContain("TIM1_CH1");
  });
});
