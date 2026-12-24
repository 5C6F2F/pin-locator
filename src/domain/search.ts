import type { ConnectorId, LocationKey, Target } from "../data/board";
import {
  compact,
  targetKey,
  targetOfLocation,
  type BoardModel,
  type SignalIndexEntry,
  type SignalPin,
} from "./board-model";
import type { Category } from "./categories";
import { locationKey } from "./locations";

export type Hit =
  | {
      readonly kind: "target";
      readonly target: Target;
      readonly via: string | null;
      /** 図のラベルでピン名と並べる信号名 */
      readonly signal?: string;
    }
  | { readonly kind: "connector"; readonly connector: ConnectorId }
  | {
      readonly kind: "signal";
      readonly signal: string;
      readonly category: Category;
      readonly pins: readonly SignalPin[];
    };

export type SearchResult = {
  readonly status: "empty" | "found" | "none";
  readonly hits: readonly Hit[];
  /** 基板上で目立たせる位置と、そこに出すラベル（null ならピン名のまま） */
  readonly marks: ReadonlyMap<LocationKey, string | null>;
};

/* ---------- 文字列の正規化 ---------- */

export const normalize = (raw: string): string => raw.normalize("NFKC").trim().toUpperCase();

const isDigit = (ch: string | undefined): boolean => ch !== undefined && ch >= "0" && ch <= "9";

/** "TIM1" が "TIM10_CH1" に前方一致しないように、数字の途中で切れる一致を除く */
const prefixMatches = (query: string, value: string): boolean =>
  value.startsWith(query) && (value.length === query.length || !(isDigit(query.at(-1)) && isDigit(value[query.length])));

/* ---------- 種類の別名 ---------- */

const CATEGORY_ALIASES: Readonly<Record<string, readonly Category[]>> = {
  PWM: ["pwm"],
  TIM: ["pwm", "timer"],
  TIMER: ["pwm", "timer"],
  タイマ: ["pwm", "timer"],
  タイマー: ["pwm", "timer"],
  UART: ["uart"],
  USART: ["uart"],
  SERIAL: ["uart"],
  シリアル: ["uart"],
  SPI: ["spi"],
  I2C: ["i2c"],
  CAN: ["can"],
  CANFD: ["can"],
  FDCAN: ["can"],
  ADC: ["adc"],
  ANALOG: ["adc"],
  アナログ: ["adc"],
  DAC: ["dac"],
  USB: ["usb"],
  OTG: ["usb"],
  ETH: ["eth"],
  ETHERNET: ["eth"],
  イーサネット: ["eth"],
};

/* ---------- 信号の検索 ---------- */

/** H7 では ADC1_IN0 にあたる信号が ADC1_INP0 という名前になっている */
const adcVariants = (unit: string, channel: string): readonly string[] => [
  `ADC${unit}IN${channel}`,
  `ADC${unit}INP${channel}`,
];

/**
 * mbed の表記（PWM2/1、ADC1/0）や UART2 のような呼び方を ST の信号名に読み替える。
 * PWM1 や PWM1/ のように途中まで打った段階でも、TIM1 のチャネルを出す。
 */
const signalQueryVariants = (q: string): readonly string[] => {
  const pwm = /^PWM(\d+)(?:\/(\d*)(N?))?$/.exec(q);
  if (pwm !== null) return [`TIM${pwm[1]}CH${pwm[2] ?? ""}${pwm[3] ?? ""}`];
  const adc = /^ADC(\d)\/(\d+)$/.exec(q);
  if (adc !== null) return adcVariants(adc[1] ?? "", adc[2] ?? "");
  const c = compact(q);
  const adcInput = /^ADC(\d)IN(\d+)$/.exec(c);
  if (adcInput !== null) return adcVariants(adcInput[1] ?? "", adcInput[2] ?? "");
  // CAN FD に対応したチップでは、CAN1 が FDCAN1 という名前になっている
  if (/^CAN\d/.test(c)) return [c, `FD${c}`];
  const serial = /^(?:SERIAL|UART)(\d.*)$/.exec(c);
  if (serial !== null) return [`UART${serial[1]}`, `USART${serial[1]}`];
  return [c];
};

const toSignalHit = (e: SignalIndexEntry): Hit => ({
  kind: "signal",
  signal: e.name,
  category: e.category,
  pins: e.pins,
});

const signalHitsByPrefix = (model: BoardModel, q: string): readonly Hit[] => {
  const variants = signalQueryVariants(q);
  return model.signals
    .filter((e) => variants.some((v) => v.length > 0 && prefixMatches(v, e.compact)))
    .map(toSignalHit);
};

const signalHitsByToken = (model: BoardModel, q: string): readonly Hit[] => {
  const c = compact(q);
  if (c.length < 2) return [];
  return model.signals.filter((e) => e.tokens.some((t) => prefixMatches(c, t))).map(toSignalHit);
};

const signalHitsByCategory = (model: BoardModel, categories: readonly Category[]): readonly Hit[] =>
  model.signals.filter((e) => categories.includes(e.category)).map(toSignalHit);

/* ---------- 位置・ピン・電源の検索 ---------- */

/** CN721 を CN7 の 21 番と読めるように、ボードにあるコネクタの番号だけを、長いものから順に当てる */
const connectorPattern = (model: BoardModel): RegExp => {
  const ids = model.board.connectors
    .map((c) => c.id.slice(2))
    .sort((a, b) => b.length - a.length || Number(a) - Number(b))
    .join("|");
  return new RegExp(`^CN(${ids})\\s*(?:[-_:#.,/]|の)?\\s*(?:PIN|ピン)?\\s*(\\d{1,2})?\\s*(?:番ピン|番|ピン)?$`);
};

const connectorHits = (model: BoardModel, q: string): readonly Hit[] => {
  const m = connectorPattern(model).exec(q);
  if (m === null) return [];
  const id: ConnectorId = `CN${Number(m[1])}`;
  if (m[2] === undefined) return [{ kind: "connector", connector: id }];
  const loc = model.locationByKey(locationKey(id, Number(m[2])));
  return loc === undefined ? [] : [{ kind: "target", target: targetOfLocation(loc), via: null }];
};

const pinHits = (model: BoardModel, c: string): readonly Hit[] => {
  if (model.isMcuPinName(c)) return [{ kind: "target", target: { kind: "pin", pin: c }, via: null }];
  if (!/^P[A-K]\d?$/.test(c)) return [];
  return model.board.mcu.pins
    .filter((p) => prefixMatches(c, p.name))
    .map((p) => ({ kind: "target", target: { kind: "pin", pin: p.name }, via: null }));
};

const arduinoHits = (model: BoardModel, c: string): readonly Hit[] =>
  /^(D\d{1,2}|A\d)$/.test(c)
    ? model.locations
        .filter((l) => l.arduinoName === c)
        .map((l) => ({ kind: "target", target: targetOfLocation(l), via: `Arduino ${c}` }))
    : [];

const fixedHits = (model: BoardModel, c: string): readonly Hit[] => {
  if (c === "NC") return [{ kind: "target", target: { kind: "nc" }, via: null }];
  const net = Object.keys(model.board.fixedNets).find((name) => compact(name) === c) ?? model.board.fixedAliases[c];
  return net === undefined ? [] : [{ kind: "target", target: { kind: "fixed", net }, via: null }];
};

const featureHits = (model: BoardModel, c: string): readonly Hit[] =>
  model.board.features
    .filter((f) => f.terms.includes(c))
    .flatMap(({ pins, via, signal }) =>
      pins.map((pin): Hit => ({
        kind: "target",
        target: { kind: "pin", pin },
        via,
        ...(signal === undefined ? {} : { signal }),
      })),
    );

/* ---------- 基板上の目印 ---------- */

type Mark = readonly [LocationKey, string | null];

const marksOf = (model: BoardModel, hits: readonly Hit[]): ReadonlyMap<LocationKey, string | null> => {
  const entries = hits.flatMap((hit): readonly Mark[] => {
    switch (hit.kind) {
      case "target":
        return model.locationsOf(hit.target).map((l): Mark => [l.key, hit.signal ?? null]);
      case "connector":
        return model.locations.filter((l) => l.connector === hit.connector).map((l): Mark => [l.key, null]);
      case "signal":
        return hit.pins.flatMap((p) => model.locationsOfPin(p.pin).map((l): Mark => [l.key, hit.signal]));
    }
  });
  // 1つのピンに複数の信号が当たったときは、最初の信号名と残りの数を出す
  return new Map(
    [...Map.groupBy(entries, ([key]) => key).entries()].map(([key, list]) => {
      const [first, ...rest] = new Set(list.flatMap(([, label]) => (label === null ? [] : [label])));
      return [key, first === undefined ? null : rest.length === 0 ? first : `${first} +${rest.length}`];
    }),
  );
};

/* ---------- 入口 ---------- */

const uniqueHits = (hits: readonly Hit[]): readonly Hit[] => {
  const keyOf = (h: Hit): string => {
    switch (h.kind) {
      case "target":
        return `t:${targetKey(h.target)}`;
      case "connector":
        return `c:${h.connector}`;
      case "signal":
        return `s:${h.signal}`;
    }
  };
  return hits.filter((h, i) => hits.findIndex((o) => keyOf(o) === keyOf(h)) === i);
};

export const parseTargetKey = (model: BoardModel, key: string): Target | null => {
  const k = normalize(key);
  if (model.isMcuPinName(k)) return { kind: "pin", pin: k };
  if (k === "NC") return { kind: "nc" };
  return Object.hasOwn(model.board.fixedNets, k) ? { kind: "fixed", net: k } : null;
};

export const search = (model: BoardModel, raw: string): SearchResult => {
  const q = normalize(raw);
  if (q.length === 0) return { status: "empty", hits: [], marks: new Map() };

  const c = compact(q);
  const primary = uniqueHits([
    ...connectorHits(model, q),
    ...pinHits(model, c),
    ...arduinoHits(model, c),
    ...fixedHits(model, c),
    ...featureHits(model, c),
  ]);
  const categories = CATEGORY_ALIASES[c];
  const signals =
    categories !== undefined
      ? signalHitsByCategory(model, categories)
      : ((): readonly Hit[] => {
          const byPrefix = signalHitsByPrefix(model, q);
          return byPrefix.length > 0 || primary.length > 0 ? byPrefix : signalHitsByToken(model, q);
        })();

  const hits = uniqueHits([...primary, ...signals]);
  return { status: hits.length === 0 ? "none" : "found", hits, marks: marksOf(model, hits) };
};
