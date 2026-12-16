import type { ConnectorId, FixedNet, LocationKey } from "../data/board";
import { MCU_PIN_LIST, isMcuPinName, type McuPinName } from "../data/mcu";
import { categoryOf, type Category } from "./categories";
import {
  LOCATIONS,
  connectorSize,
  isConnectorId,
  locationByKey,
  locationKey,
  locationsOfFixed,
  locationsOfPin,
  type Location,
} from "./locations";

export type Target =
  | { readonly kind: "pin"; readonly pin: McuPinName }
  | { readonly kind: "fixed"; readonly net: FixedNet }
  | { readonly kind: "nc" };

export type SignalPin = { readonly pin: McuPinName; readonly af: number | null };

export type Hit =
  | { readonly kind: "target"; readonly target: Target; readonly via: string | null }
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

/** 区切り（空白、_、-）を落として比べやすくする */
const compact = (s: string): string => s.replace(/[\s_-]/g, "");

const isDigit = (ch: string | undefined): boolean => ch !== undefined && ch >= "0" && ch <= "9";

/** "TIM1" が "TIM10_CH1" に前方一致しないように、数字の途中で切れる一致を除く */
const prefixMatches = (query: string, value: string): boolean =>
  value.startsWith(query) && (value.length === query.length || !(isDigit(query.at(-1)) && isDigit(value[query.length])));

const naturalCompare = (a: string, b: string): number => a.localeCompare(b, "en", { numeric: true });

/* ---------- 対象の別名 ---------- */

const FIXED_ALIASES: Readonly<Record<string, FixedNet>> = {
  GND: "GND",
  グラウンド: "GND",
  グランド: "GND",
  AGND: "AGND",
  VDD: "VDD",
  "+3V3": "+3V3",
  "3V3": "+3V3",
  "3.3V": "+3V3",
  "+3.3V": "+3V3",
  "+5V": "+5V",
  "5V": "+5V",
  U5V: "U5V",
  E5V: "E5V",
  VIN: "VIN",
  IOREF: "IOREF",
  AVDD: "AVDD",
  VDDA: "AVDD",
  AREF: "AVDD",
  VBAT: "VBAT",
  BOOT0: "BOOT0",
  RESET: "RESET",
  NRST: "RESET",
  RST: "RESET",
  リセット: "RESET",
  B2: "RESET",
};

type Feature = { readonly pins: readonly McuPinName[]; readonly via: string };

const LED: Feature = { pins: ["PA5"], via: "LD2（ユーザー LED）" };
const BUTTON: Feature = { pins: ["PC13"], via: "B1（ユーザーボタン）" };
const VCP: Feature = { pins: ["PA2", "PA3"], via: "ST-LINK の仮想 COM ポート" };
const LSE: Feature = { pins: ["PC14", "PC15"], via: "32.768 kHz の水晶（X2）" };
const HSE: Feature = { pins: ["PH0", "PH1"], via: "HSE（ST-LINK の MCO を入力）" };

const FEATURE_ALIASES: Readonly<Record<string, Feature>> = {
  LED,
  LD2: LED,
  USERLED: LED,
  B1: BUTTON,
  USER: BUTTON,
  BUTTON,
  USERBUTTON: BUTTON,
  ボタン: BUTTON,
  SWD: { pins: ["PA13", "PA14"], via: "ST-LINK の SWD" },
  SWDIO: { pins: ["PA13"], via: "ST-LINK の SWDIO" },
  SWCLK: { pins: ["PA14"], via: "ST-LINK の SWCLK" },
  SWO: { pins: ["PB3"], via: "ST-LINK の SWO" },
  VCP,
  STLINK: VCP,
  仮想COM: VCP,
  LSE,
  X2: LSE,
  "32K": LSE,
  "32KHZ": LSE,
  HSE,
  OSC: HSE,
  BOOT1: { pins: ["PB2"], via: "BOOT1" },
};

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
  ADC: ["adc"],
  ANALOG: ["adc"],
  アナログ: ["adc"],
  DAC: ["dac"],
  USB: ["usb"],
  OTG: ["usb"],
};

/* ---------- 信号の一覧 ---------- */

type SignalIndexEntry = {
  readonly name: string;
  readonly compact: string;
  readonly tokens: readonly string[];
  readonly category: Category;
  readonly pins: readonly SignalPin[];
};

const SIGNAL_INDEX: readonly SignalIndexEntry[] = (() => {
  const grouped = MCU_PIN_LIST.flatMap((pin) => pin.signals.map((s) => ({ name: s.name, pin: pin.name, af: s.af })))
    .reduce<ReadonlyMap<string, readonly SignalPin[]>>(
      (acc, s) => new Map(acc).set(s.name, [...(acc.get(s.name) ?? []), { pin: s.pin, af: s.af }]),
      new Map(),
    );
  return [...grouped.entries()]
    .map(([name, pins]) => ({
      name,
      compact: compact(name),
      tokens: name.split(/[_-]/),
      category: categoryOf(name),
      pins,
    }))
    .sort((a, b) => naturalCompare(a.name, b.name));
})();

/**
 * mbed の表記（PWM2/1、ADC1/0）や UART2 のような呼び方を ST の信号名に読み替える。
 * PWM1 や PWM1/ のように途中まで打った段階でも、TIM1 のチャネルを出す。
 */
const signalQueryVariants = (q: string): readonly string[] => {
  const pwm = /^PWM(\d+)(?:\/(\d*)(N?))?$/.exec(q);
  if (pwm !== null) return [`TIM${pwm[1]}CH${pwm[2] ?? ""}${pwm[3] ?? ""}`];
  const adc = /^ADC(\d)\/(\d+)$/.exec(q);
  if (adc !== null) return [`ADC${adc[1]}IN${adc[2]}`];
  const c = compact(q);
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

const signalHitsByPrefix = (q: string): readonly Hit[] => {
  const variants = signalQueryVariants(q);
  return SIGNAL_INDEX.filter((e) => variants.some((v) => v.length > 0 && prefixMatches(v, e.compact))).map(
    toSignalHit,
  );
};

const signalHitsByToken = (q: string): readonly Hit[] => {
  const c = compact(q);
  if (c.length < 2) return [];
  return SIGNAL_INDEX.filter((e) => e.tokens.some((t) => prefixMatches(c, t))).map(toSignalHit);
};

const signalHitsByCategory = (categories: readonly Category[]): readonly Hit[] =>
  SIGNAL_INDEX.filter((e) => categories.includes(e.category)).map(toSignalHit);

/* ---------- 位置・ピン・電源の検索 ---------- */

const CONNECTOR_PATTERN = /^CN(10|[5-9])\s*(?:[-_:#.,/]|の)?\s*(?:PIN|ピン)?\s*(\d{1,2})?\s*(?:番ピン|番|ピン)?$/;

const targetOfLocation = (loc: Location): Target => {
  switch (loc.net.kind) {
    case "io":
      return { kind: "pin", pin: loc.net.pin };
    case "fixed":
      return { kind: "fixed", net: loc.net.net };
    case "nc":
      return { kind: "nc" };
  }
};

const connectorHits = (q: string): readonly Hit[] | null => {
  const m = CONNECTOR_PATTERN.exec(q);
  if (m === null) return null;
  const id = `CN${m[1] ?? ""}`;
  if (!isConnectorId(id)) return null;
  if (m[2] === undefined) return [{ kind: "connector", connector: id }];
  const pin = Number(m[2]);
  if (pin < 1 || pin > connectorSize(id)) return [];
  const loc = locationByKey(locationKey(id, pin));
  return loc === undefined ? [] : [{ kind: "target", target: targetOfLocation(loc), via: null }];
};

const pinHits = (c: string): readonly Hit[] => {
  if (isMcuPinName(c)) return [{ kind: "target", target: { kind: "pin", pin: c }, via: null }];
  if (!/^P[A-H]\d?$/.test(c)) return [];
  return MCU_PIN_LIST.filter((p) => prefixMatches(c, p.name)).map((p) => ({
    kind: "target",
    target: { kind: "pin", pin: p.name },
    via: null,
  }));
};

const arduinoHits = (c: string): readonly Hit[] =>
  /^(D\d{1,2}|A\d)$/.test(c)
    ? LOCATIONS.filter((l) => l.arduinoName === c).map((l) => ({
        kind: "target",
        target: targetOfLocation(l),
        via: `Arduino ${c}`,
      }))
    : [];

const fixedHits = (c: string): readonly Hit[] => {
  if (c === "NC") return [{ kind: "target", target: { kind: "nc" }, via: null }];
  const net = FIXED_ALIASES[c];
  return net === undefined ? [] : [{ kind: "target", target: { kind: "fixed", net }, via: null }];
};

const featureHits = (c: string): readonly Hit[] => {
  const f = FEATURE_ALIASES[c];
  return f === undefined
    ? []
    : f.pins.map((pin) => ({ kind: "target", target: { kind: "pin", pin }, via: f.via }));
};

/* ---------- 基板上の目印 ---------- */

const locationsOfTarget = (t: Target): readonly Location[] => {
  switch (t.kind) {
    case "pin":
      return locationsOfPin(t.pin);
    case "fixed":
      return locationsOfFixed(t.net);
    case "nc":
      return LOCATIONS.filter((l) => l.net.kind === "nc");
  }
};

export const locationsOf = locationsOfTarget;

const marksOf = (hits: readonly Hit[]): ReadonlyMap<LocationKey, string | null> => {
  const entries = hits.flatMap((hit): readonly (readonly [LocationKey, string | null])[] => {
    switch (hit.kind) {
      case "target":
        return locationsOfTarget(hit.target).map((l) => [l.key, null] as const);
      case "connector":
        return LOCATIONS.filter((l) => l.connector === hit.connector).map((l) => [l.key, null] as const);
      case "signal":
        return hit.pins.flatMap((p) => locationsOfPin(p.pin).map((l) => [l.key, hit.signal] as const));
    }
  });
  // 1つのピンに複数の信号が当たったときは、最初の信号名と残りの数を出す
  const labels = entries.reduce<ReadonlyMap<LocationKey, readonly string[]>>((acc, [key, label]) => {
    const prev = acc.get(key) ?? [];
    return new Map(acc).set(key, label === null || prev.includes(label) ? prev : [...prev, label]);
  }, new Map());
  return new Map(
    [...labels.entries()].map(([key, list]) => {
      const [first, ...rest] = list;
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

export const targetKey = (t: Target): string => {
  switch (t.kind) {
    case "pin":
      return t.pin;
    case "fixed":
      return t.net;
    case "nc":
      return "NC";
  }
};

export const parseTargetKey = (key: string): Target | null => {
  const k = normalize(key);
  if (isMcuPinName(k)) return { kind: "pin", pin: k };
  if (k === "NC") return { kind: "nc" };
  const net = Object.values(FIXED_ALIASES).find((n) => n === k);
  return net === undefined ? null : { kind: "fixed", net };
};

export const search = (raw: string): SearchResult => {
  const q = normalize(raw);
  if (q.length === 0) return { status: "empty", hits: [], marks: new Map() };

  const c = compact(q);
  const primary = uniqueHits([
    ...(connectorHits(q) ?? []),
    ...pinHits(c),
    ...arduinoHits(c),
    ...fixedHits(c),
    ...featureHits(c),
  ]);
  const categories = CATEGORY_ALIASES[c];
  const signals =
    categories !== undefined
      ? signalHitsByCategory(categories)
      : ((): readonly Hit[] => {
          const byPrefix = signalHitsByPrefix(q);
          return byPrefix.length > 0 || primary.length > 0 ? byPrefix : signalHitsByToken(q);
        })();

  const hits = uniqueHits([...primary, ...signals]);
  return { status: hits.length === 0 ? "none" : "found", hits, marks: marksOf(hits) };
};
