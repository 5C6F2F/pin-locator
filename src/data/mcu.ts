import { MCU_PINS } from "./mcu.generated";
import type { SignalSource } from "./types";

export type McuPinName = (typeof MCU_PINS)[number]["name"];

export type McuPin = {
  readonly name: McuPinName;
  readonly lqfp64: number;
  readonly signals: readonly SignalSource[];
};

/** I/O の構造（DS10693 Rev 11 Table 10）。FT は 5 V トレラント、TTa は 3.3 V までで ADC/DAC に直結。 */
export type IoStructure = "FT" | "FTf" | "TTa";

const IO_STRUCTURE_EXCEPTIONS: Readonly<Partial<Record<McuPinName, IoStructure>>> = {
  PA4: "TTa",
  PA5: "TTa",
  PC6: "FTf",
  PC7: "FTf",
};

export const MCU_PIN_LIST: readonly McuPin[] = MCU_PINS;

const BY_NAME: ReadonlyMap<string, McuPin> = new Map(MCU_PIN_LIST.map((p) => [p.name, p]));

export const isMcuPinName = (value: string): value is McuPinName => BY_NAME.has(value);

export const mcuPin = (name: McuPinName): McuPin => {
  const pin = BY_NAME.get(name);
  if (pin === undefined) {
    throw new Error(`マイコンのピン ${name} がデータにありません`);
  }
  return pin;
};

export const ioStructure = (name: McuPinName): IoStructure => IO_STRUCTURE_EXCEPTIONS[name] ?? "FT";
