/** マイコンの1ピンが持つ機能。af が null の機能は AF レジスタを使わない（ADC 入力など）。 */
export type SignalSource = {
  readonly name: string;
  readonly af: number | null;
};

/** tools/gen_mcu_data.py が書き出すピン1本分の形。 */
export type McuPinSource = {
  readonly name: string;
  /** パッケージのピン番号 */
  readonly position: number;
  readonly signals: readonly SignalSource[];
};
