/**
 * STM32H7 の I/O の種類（I/O structure）と、5 V を受けられるか。
 * 出典: DS13313 Rev 5（H723）Table 7・Table 9、DS12117 Rev 10（H753）Table 8・Table 10。絶対最大定格はどちらも同じ。
 */
import type { IoStructure } from "./board";

const tolerant = (code: string, extra = ""): IoStructure => ({
  label: "5 V トレラント",
  tolerant: true,
  note: `I/O の種類は ${code} です。${extra}絶対最大定格は電源電圧 + 4.0 V なので、ボードに電源が入っていないときは 5 V を加えられません。4 V を超える電圧を受けるときは、内蔵のプルアップとプルダウンも無効にします。`,
});
const intolerant = (code: string): IoStructure => ({
  label: "5 V 非対応",
  tolerant: false,
  note: `I/O の種類は ${code} です。絶対最大定格は 4.0 V なので、5 V は加えられません。`,
});
const ANALOG = "ADC などのアナログ機能に使うときは 4.0 V までです。";

export const H7_IO_STRUCTURES = {
  FT: tolerant("FT"),
  FT_h: tolerant("FT_h"),
  FT_f: tolerant("FT_f"),
  FT_fh: tolerant("FT_fh"),
  FT_u: tolerant("FT_u"),
  FT_a: tolerant("FT_a", ANALOG),
  FT_ha: tolerant("FT_ha", ANALOG),
  FT_fa: tolerant("FT_fa", ANALOG),
  FT_fha: tolerant("FT_fha", ANALOG),
  TT_a: intolerant("TT_a"),
  TT_h: intolerant("TT_h"),
  TT_ha: intolerant("TT_ha"),
} as const satisfies Readonly<Record<string, IoStructure>>;

/** データシートの表を写すときに、種類の打ち間違いを型で見つける */
export type H7IoStructure = keyof typeof H7_IO_STRUCTURES;
