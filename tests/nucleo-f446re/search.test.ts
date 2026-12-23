import { describe, expect, it } from "vitest";
import { NUCLEO_F446RE } from "../../nucleo-f446re/board";
import { createBoardModel } from "../../src/domain/board-model";
import { search as searchBoard, type Hit, type SearchResult } from "../../src/domain/search";
import {
  INITIAL_STATE,
  reduce as reduceState,
  stateFromSearchParams as stateFromParams,
  stateToSearchParams,
  type Action,
  type AppState,
} from "../../src/domain/state";

const model = createBoardModel(NUCLEO_F446RE);
const search = (q: string): SearchResult => searchBoard(model, q);
const reduce = (state: AppState, action: Action): AppState => reduceState(model, state, action);
const stateFromSearchParams = (params: URLSearchParams): AppState => stateFromParams(model, params);

const targets = (q: string): readonly string[] =>
  search(q).hits.flatMap((h: Hit) => {
    if (h.kind !== "target") return [];
    switch (h.target.kind) {
      case "pin":
        return [h.target.pin];
      case "fixed":
        return [h.target.net];
      case "nc":
        return ["NC"];
    }
  });

const signals = (q: string): readonly string[] =>
  search(q).hits.flatMap((h) => (h.kind === "signal" ? [h.signal] : []));

describe("ピン名・Arduino・コネクタ位置", () => {
  it.each(["PA5", "pa5", "PA_5", "ＰＡ５", " pa5 "])("%s は PA5 だけ", (q) => {
    expect(targets(q)).toEqual(["PA5"]);
    expect(signals(q)).toEqual([]);
  });

  it("PB はポート B のピンを並べる", () => {
    expect(targets("PB")).toContain("PB15");
    expect(targets("PB")).not.toContain("PA5");
  });

  it.each([
    ["D13", "PA5"],
    ["d0", "PA3"],
    ["A0", "PA0"],
    ["A5", "PC0"],
  ])("%s は %s", (q, pin) => {
    expect(targets(q)).toEqual([pin]);
  });

  it("D1 は Arduino の D1 で、DCMI_D1 などは出さない", () => {
    expect(targets("D1")).toEqual(["PA2"]);
    expect(signals("D1")).toEqual([]);
  });

  it.each(["CN7-21", "cn7 21", "CN7:21", "CN7の21番", "CN721"])("%s は PB7", (q) => {
    expect(targets(q)).toEqual(["PB7"]);
  });

  it("CN10 だけならコネクタ全体", () => {
    const { hits, marks } = search("CN10");
    expect(hits).toEqual([{ kind: "connector", connector: "CN10" }]);
    expect(marks.size).toBe(38);
  });

  it("範囲外のピン番号は見つからない", () => {
    expect(search("CN7-39").status).toBe("none");
  });

  it.each([
    ["GND", "GND"],
    ["3.3V", "+3V3"],
    ["5v", "+5V"],
    ["AREF", "AVDD"],
    ["reset", "RESET"],
    ["NC", "NC"],
  ])("%s は %s", (q, net) => {
    expect(targets(q)).toEqual([net]);
  });

  it("LED は LD2 のつながる PA5", () => {
    expect(targets("LED")).toEqual(["PA5"]);
  });
});

describe("機能の検索", () => {
  it("CAN は CAN1 と CAN2 の送受信", () => {
    expect(signals("CAN")).toEqual(["CAN1_RX", "CAN1_TX", "CAN2_RX", "CAN2_TX"]);
  });

  it("TIM1 で TIM10〜14 は出ない", () => {
    expect(signals("TIM1").every((s) => s.startsWith("TIM1_"))).toBe(true);
    expect(signals("TIM1")).toContain("TIM1_CH1N");
  });

  it("TIM はタイマの信号をすべて出す", () => {
    const list = signals("TIM");
    expect(list).toContain("TIM1_CH1");
    expect(list).toContain("TIM2_ETR");
    expect(list.every((s) => s.startsWith("TIM"))).toBe(true);
  });

  it("PWM1 や PWM1/ と打った途中でも TIM1 のチャネルを出す", () => {
    for (const q of ["PWM1", "pwm1", "PWM1/"]) {
      const list = signals(q);
      expect(list).toContain("TIM1_CH1");
      expect(list).toContain("TIM1_CH3N");
      expect(list.every((s) => /^TIM1_CH\d+N?$/.test(s))).toBe(true);
    }
    expect(signals("PWM10")).toEqual(["TIM10_CH1"]);
  });

  it("PWM はタイマのチャネルだけ", () => {
    const list = signals("PWM");
    expect(list).toContain("TIM3_CH1");
    expect(list.some((s) => s.endsWith("_ETR") || s.endsWith("_BKIN"))).toBe(false);
  });

  it("mbed の表記を読み替える", () => {
    expect(signals("PWM2/1")).toEqual(["TIM2_CH1"]);
    expect(signals("PWM1/2N")).toEqual(["TIM1_CH2N"]);
    expect(signals("ADC1/0")).toEqual(["ADC1_IN0"]);
  });

  it("UART2 は USART2 として探す", () => {
    expect(signals("uart2")).toEqual(["USART2_CK", "USART2_CTS", "USART2_RTS", "USART2_RX", "USART2_TX"]);
  });

  it("ADC1_IN1 で ADC1_IN10 以降は出ない", () => {
    expect(signals("ADC1_IN1")).toEqual(["ADC1_IN1"]);
  });

  it("SCL のような末尾の語でも探せる", () => {
    expect(signals("SCL")).toEqual(["FMPI2C1_SCL", "I2C1_SCL", "I2C2_SCL", "I2C3_SCL"]);
  });

  it("基板上の目印に信号名を出す", () => {
    const { marks } = search("CAN");
    expect(marks.get("CN10-14")).toBe("CAN1_RX");
    expect(marks.get("CN5-10")).toBe("CAN1_RX");
  });

  it("1本に複数の信号が当たるときは残りの数を添える", () => {
    expect(search("TIM2").marks.get("CN7-28")).toBe("TIM2_CH1 +1");
  });

  it("当てはまらない語", () => {
    expect(search("xyz").status).toBe("none");
    expect(search("   ").status).toBe("empty");
  });
});

describe("状態", () => {
  it("結果が1つなら選ぶ", () => {
    const next = reduce(INITIAL_STATE, { type: "query", query: "D13" });
    expect(next.selected).toEqual({ kind: "pin", pin: "PA5" });
  });

  it("結果が複数なら選択を変えない", () => {
    const selected = reduce(INITIAL_STATE, { type: "query", query: "PA5" });
    const next = reduce(selected, { type: "query", query: "CAN" });
    expect(next.selected).toEqual({ kind: "pin", pin: "PA5" });
  });

  it("選んでいるものをもう一度クリックすると選択を外す", () => {
    const pa5 = { kind: "pin", pin: "PA5" } as const;
    const selected = reduce(INITIAL_STATE, { type: "toggle", target: pa5 });
    expect(selected.selected).toEqual(pa5);
    expect(reduce(selected, { type: "toggle", target: pa5 }).selected).toBeNull();
  });

  it("別のものをクリックすると選び直す", () => {
    const selected = reduce(INITIAL_STATE, { type: "toggle", target: { kind: "pin", pin: "PA5" } });
    const next = reduce(selected, { type: "toggle", target: { kind: "fixed", net: "GND" } });
    expect(next.selected).toEqual({ kind: "fixed", net: "GND" });
  });

  it("Enter での選択は外さない", () => {
    const pa5 = { kind: "pin", pin: "PA5" } as const;
    const selected = reduce(INITIAL_STATE, { type: "select", target: pa5 });
    expect(reduce(selected, { type: "select", target: pa5 }).selected).toEqual(pa5);
  });

  it("URL と行き来できる", () => {
    const state = { query: "CAN", selected: { kind: "pin", pin: "PB8" }, face: "bottom", countFrom: "bottom" } as const;
    const params = stateToSearchParams(state);
    expect(params.toString()).toBe("q=CAN&pin=PB8&face=bottom&count=bottom");
    expect(stateFromSearchParams(params)).toEqual(state);
  });

  it("URL に余計な値があっても既定に戻す", () => {
    const state = stateFromSearchParams(new URLSearchParams("face=side&pin=PZ9"));
    expect(state.face).toBe("top");
    expect(state.selected).toBeNull();
  });
});
