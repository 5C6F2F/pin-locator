/** マイコンの1ピンが持つ機能。af が null の機能は AF レジスタを使わない（ADC 入力など）。 */
export type SignalSource = {
  readonly name: string;
  readonly af: number | null;
};

/** マイコンのピン1本。tools/gen_mcu_data.py が書き出す */
export type McuPin<P extends string = string> = {
  readonly name: P;
  /** パッケージのピン番号 */
  readonly position: number;
  readonly signals: readonly SignalSource[];
};
