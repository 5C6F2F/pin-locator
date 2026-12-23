import { describe, expect, it } from "vitest";
import { CN10, CN5, CN6, CN7, CN8, CN9, NUCLEO_F446RE, type McuPinName } from "../../nucleo-f446re/board";
import type { Net } from "../../src/data/board";
import { createBoardModel } from "../../src/domain/board-model";

const { mcuPin, ioStructure, locationByKey, locationsOfPin, locations: LOCATIONS } = createBoardModel(NUCLEO_F446RE);
const MCU_PIN_LIST = NUCLEO_F446RE.mcu.pins;

const netAt = (pins: readonly Net[], number: number): Net => {
  const net = pins[number - 1];
  if (net === undefined) throw new Error(`ピン ${number} がありません`);
  return net;
};

const afOf = (pin: McuPinName, signal: string): number | null | undefined =>
  mcuPin(pin).signals.find((s) => s.name === signal)?.af;

describe("マイコンのデータ", () => {
  it("LQFP64 の I/O は 50 本", () => {
    expect(MCU_PIN_LIST).toHaveLength(50);
  });

  it("すべての I/O がモルフォコネクタのどこかに出ている", () => {
    const missing = MCU_PIN_LIST.filter(
      (p) => !locationsOfPin(p.name).some((l) => l.kind === "morpho"),
    ).map((p) => p.name);
    expect(missing).toEqual([]);
  });

  it.each([
    ["PA11", "CAN1_RX", 9],
    ["PA12", "CAN1_TX", 9],
    ["PB8", "CAN1_RX", 9],
    ["PB9", "CAN1_TX", 9],
    ["PB5", "CAN2_RX", 9],
    ["PB13", "CAN2_TX", 9],
    ["PB8", "I2C1_SCL", 4],
    ["PA2", "USART2_TX", 7],
    ["PA0", "UART4_TX", 8],
    ["PA5", "TIM2_CH1", 1],
    ["PA8", "TIM1_CH1", 1],
    ["PC7", "FMPI2C1_SDA", 4],
    ["PA7", "TIM14_CH1", 9],
  ] as const)("%s の %s は AF%i（DS10693 Table 11）", (pin, signal, af) => {
    expect(afOf(pin, signal)).toBe(af);
  });

  it("ADC と DAC は AF を持たない機能として入っている", () => {
    expect(afOf("PA0", "ADC1_IN0")).toBeNull();
    expect(afOf("PA4", "DAC_OUT1")).toBeNull();
  });

  it("5 V 非対応は PA4 と PA5 だけ", () => {
    expect(MCU_PIN_LIST.filter((p) => ioStructure(p.name) === "TTa").map((p) => p.name)).toEqual(["PA4", "PA5"]);
  });
});

describe("コネクタの定義（UM1724 Table 19・29）", () => {
  it("ピン数", () => {
    expect([CN7, CN10, CN5, CN6, CN8, CN9].map((c) => c.pins.length)).toEqual([38, 38, 10, 8, 6, 8]);
  });

  it("F446RE にないピンは NC", () => {
    expect(netAt(CN7.pins, 9)).toEqual({ kind: "nc" });
    expect(netAt(CN7.pins, 11)).toEqual({ kind: "nc" });
    expect(netAt(CN10.pins, 18)).toEqual({ kind: "nc" });
  });

  it("D15 は CN5 の 10 番（PB8）、D14 は 9 番（PB9）", () => {
    expect(CN5.pins[9]).toEqual({ net: { kind: "io", pin: "PB8" }, name: "D15" });
    expect(CN5.pins[8]).toEqual({ net: { kind: "io", pin: "PB9" }, name: "D14" });
  });

  // Arduino コネクタは隣のモルフォの列と同じ信号が並ぶ
  it.each([
    ["CN6", CN6.pins.length, (k: number) => netAt(CN7.pins, 8 + 2 * k)],
    ["CN8", CN8.pins.length, (k: number) => netAt(CN7.pins, 26 + 2 * k)],
    ["CN5", CN5.pins.length, (k: number) => netAt(CN10.pins, 23 - 2 * k)],
    ["CN9", CN9.pins.length, (k: number) => netAt(CN10.pins, 39 - 2 * k)],
  ] as const)("%s はモルフォの対応する列と同じ信号", (id, size, morpho) => {
    const conn = { CN6, CN8, CN5, CN9 }[id];
    Array.from({ length: size }, (_, i) => i + 1).forEach((k) => {
      expect(conn.pins[k - 1]?.net, `${id}-${k}`).toEqual(morpho(k));
    });
  });
});

describe("位置と数え方", () => {
  it("上からと下からの合計はコネクタの段数 + 1", () => {
    LOCATIONS.forEach((l) => {
      const total = l.kind === "morpho" ? 19 : { CN5: 10, CN6: 8, CN8: 6, CN9: 8 }[l.connector as "CN5"];
      expect(l.fromTop + l.fromBottom, l.key).toBe(total + 1);
    });
  });

  it.each([
    ["CN7-21", 11, 9, "outer"],
    ["CN7-22", 11, 9, "inner"],
    ["CN10-11", 6, 14, "inner"],
    ["CN10-12", 6, 14, "outer"],
    ["CN7-38", 19, 1, "inner"],
  ] as const)("%s は上から %i 段目、下から %i 段目、%s の列", (key, top, bottom, column) => {
    const loc = locationByKey(key);
    expect(loc?.fromTop).toBe(top);
    expect(loc?.fromBottom).toBe(bottom);
    expect(loc?.column).toBe(column);
  });

  it.each([
    ["CN5-6", "D13", 5, 6],
    ["CN5-10", "D15", 1, 10],
    ["CN9-1", "D0", 8, 1],
    ["CN6-1", "NC", 1, 8],
    ["CN8-6", "A5", 6, 1],
  ] as const)("%s（%s）は上から %i 番目、下から %i 番目", (key, name, top, bottom) => {
    const loc = locationByKey(key);
    expect(loc?.arduinoName).toBe(name);
    expect(loc?.fromTop).toBe(top);
    expect(loc?.fromBottom).toBe(bottom);
  });

  it("既定で未接続の位置に理由が付いている", () => {
    expect(locationByKey("CN9-1")?.disconnectedBy).toContain("SB62");
    expect(locationByKey("CN7-25")?.disconnectedBy).toContain("SB48");
    expect(locationByKey("CN7-31")?.disconnectedBy).toBeNull();
  });
});
