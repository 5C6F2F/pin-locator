import { describe, expect, it } from "vitest";
import { NUCLEO_F207ZG } from "../nucleo-f207zg/board";
import { NUCLEO_H723ZG } from "../nucleo-h723zg/board";
import { NUCLEO_H753ZI } from "../nucleo-h753zi/board";
import { createBoardModel } from "../src/domain/board-model";
import { search } from "../src/domain/search";
import { INITIAL_STATE, reduce, stateToSearchParams } from "../src/domain/state";

const ETHERNET = [
  ["PA1", "REF_CLK"],
  ["PA2", "MDIO"],
  ["PA7", "CRS_DV"],
  ["PB13", "TXD1"],
  ["PC1", "MDC"],
  ["PC4", "RXD0"],
  ["PC5", "RXD1"],
  ["PG11", "TX_EN"],
  ["PG13", "TXD0"],
] as const;

/**
 * USB の電源スイッチのピンはボードで違う（UM1974 Table 10、UM2407 Table 12）。
 * PB13 は CN7 と CN12 の 2 か所にあるので 9 本で 10 か所。F207ZG の PA7 はさらに D11 と D71 にも出ている。
 */
const BOARDS = [
  { board: NUCLEO_F207ZG, powerSwitch: "PG6", ethernetPlaces: 12 },
  { board: NUCLEO_H723ZG, powerSwitch: "PD10", ethernetPlaces: 10 },
  { board: NUCLEO_H753ZI, powerSwitch: "PD10", ethernetPlaces: 10 },
] as const;

describe.each(BOARDS.map((b) => [b.board.name, b] as const))(
  "%s のコネクタ",
  (_name, { board, powerSwitch, ethernetPlaces }) => {
    const model = createBoardModel(board);
    const wired = (query: string) =>
      search(model, query).hits.map((hit) =>
        hit.kind === "target" && hit.target.kind === "pin" ? [hit.target.pin, hit.signal] : [hit.kind],
      );
    const press = (query: string) => ({ type: "toggleQuery", query }) as const;

    it("RJ45 は、PHY につながる 9 本", () => {
      expect(wired("RJ45")).toEqual(ETHERNET);
    });

    it("USB OTG は 7 本", () => {
      expect(wired("CN13")).toEqual([
        ["PA8", "SOF"],
        ["PA9", "VBUS"],
        ["PA10", "ID"],
        ["PA11", "D-"],
        ["PA12", "D+"],
        [powerSwitch, "PWR_EN"],
        ["PG7", "OVCR"],
      ]);
    });

    it("ピンが出ているすべての位置で、図のラベルに信号名を出す", () => {
      const { marks } = search(model, "RJ45");
      expect(marks.size).toBe(ethernetPlaces);
      expect([marks.get("CN7-5"), marks.get("CN12-30")]).toEqual(["TXD1", "TXD1"]);
    });

    it("信号名は、ST のピンデータでそのピンに割り当てられる機能と合う", () => {
      const missing = ETHERNET.filter(
        ([pin, signal]) => !model.mcuPin(pin).signals.some((s) => s.name === `ETH_${signal}`),
      );
      expect(missing).toEqual([]);
    });

    it("押すと検索語が入り、もう一度押すと消える", () => {
      const pressed = reduce(model, INITIAL_STATE, press("RJ45"));
      expect(stateToSearchParams(pressed).toString()).toBe("q=RJ45");
      expect(reduce(model, pressed, press("RJ45"))).toEqual(INITIAL_STATE);
      expect(reduce(model, pressed, press("CN13")).query).toBe("CN13");
    });

    it("手で打った小文字の検索語も、押した状態とみなして消す", () => {
      expect(reduce(model, { ...INITIAL_STATE, query: "rj45 " }, press("RJ45")).query).toBe("");
    });
  },
);
