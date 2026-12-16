#!/usr/bin/env python3
"""STM32F446RE (LQFP64) のピンと機能の対応表を TypeScript に書き出す。

出典は ST が公開している STM32_open_pin_data（STM32CubeMX と同じデータ）。
コミットを固定しているので、同じ入力からは同じ出力になる。

    python3 tools/gen_mcu_data.py                 # GitHub から取得して生成
    python3 tools/gen_mcu_data.py --mcu a.xml --gpio b.xml   # 手元のファイルから生成

- AF 番号のある機能は GPIO-STM32F446_gpio_v1_0_Modes.xml から取る。
- AF を持たない機能（ADC 入力、DAC 出力、発振子、WKUP など）は
  STM32F446R(C-E)Tx.xml の Signal から取る。
- EXTI 経由のトリガ（ADC1_EXTI15 など）と GPIO 自体は載せない。
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from dataclasses import dataclass
from pathlib import Path
from typing import Final

SOURCE_REPO: Final = "STMicroelectronics/STM32_open_pin_data"
SOURCE_COMMIT: Final = "45c04599e2e0a788c5ed9b6218dc5a28a36041f7"
MCU_PATH: Final = "mcu/STM32F446R(C-E)Tx.xml"
GPIO_PATH: Final = "mcu/IP/GPIO-STM32F446_gpio_v1_0_Modes.xml"
NS: Final = {"m": "http://dummy.com"}

DEFAULT_OUT: Final = Path(__file__).resolve().parent.parent / "src/data/mcu.generated.ts"

AF_PATTERN: Final = re.compile(r"^GPIO_AF(\d+)_")
PORT_PIN_PATTERN: Final = re.compile(r"^(P[A-K]\d{1,2})")
EXCLUDED_SIGNAL: Final = re.compile(r"^GPIO$|_EXTI\d+$")


class SourceError(Exception):
    """入力 XML が想定した形をしていないときに投げる。"""


@dataclass(frozen=True)
class Signal:
    name: str
    af: int | None


@dataclass(frozen=True)
class McuPin:
    name: str
    lqfp64: int
    signals: tuple[Signal, ...]


def raw_url(path: str) -> str:
    quoted = urllib.request.quote(path)
    return f"https://raw.githubusercontent.com/{SOURCE_REPO}/{SOURCE_COMMIT}/{quoted}"


def fetch(path: str) -> bytes:
    url = raw_url(path)
    try:
        with urllib.request.urlopen(url, timeout=30) as res:
            body: bytes = res.read()
            return body
    except OSError as err:
        raise SourceError(f"{url} を取得できませんでした: {err}") from err


def load(local: Path | None, remote: str) -> ET.Element:
    data = local.read_bytes() if local is not None else fetch(remote)
    try:
        return ET.fromstring(data)
    except ET.ParseError as err:
        raise SourceError(f"{local or remote} を XML として読めませんでした: {err}") from err


def port_pin_name(raw: str) -> str:
    """'PA0-WKUP' や 'PC14-OSC32_IN' を 'PA0' や 'PC14' にする。"""
    match = PORT_PIN_PATTERN.match(raw)
    if match is None:
        raise SourceError(f"ポートピン名として解釈できません: {raw}")
    return match.group(1)


def parse_af(value: str, pin: str, signal: str) -> int:
    match = AF_PATTERN.match(value)
    if match is None:
        raise SourceError(f"{pin} の {signal} の AF 値を解釈できません: {value}")
    return int(match.group(1))


def af_table(gpio_root: ET.Element) -> dict[str, dict[str, int]]:
    """GPIO 定義から {ピン: {信号: AF 番号}} を作る。"""
    return {
        port_pin_name(pin.get("Name", "")): {
            sig.get("Name", ""): parse_af(
                (sig.findtext("m:SpecificParameter/m:PossibleValue", default="", namespaces=NS)),
                pin.get("Name", ""),
                sig.get("Name", ""),
            )
            for sig in pin.findall("m:PinSignal", NS)
        }
        for pin in gpio_root.findall("m:GPIO_Pin", NS)
        # PDR_ON のようなポート以外の端子は AF を持たないので除く
        if PORT_PIN_PATTERN.match(pin.get("Name", ""))
    }


def io_pins(mcu_root: ET.Element) -> list[tuple[str, int, list[str]]]:
    """パッケージの I/O ピンを (名前, ピン番号, 信号名一覧) で返す。"""
    return [
        (
            port_pin_name(pin.get("Name", "")),
            int(pin.get("Position", "0")),
            [s.get("Name", "") for s in pin.findall("m:Signal", NS)],
        )
        for pin in mcu_root.findall("m:Pin", NS)
        if pin.get("Type") == "I/O"
    ]


def build_pin(name: str, position: int, package_signals: list[str], afs: dict[str, int]) -> McuPin:
    with_af = sorted(
        (Signal(sig, af) for sig, af in afs.items() if not EXCLUDED_SIGNAL.search(sig)),
        key=lambda s: (s.af if s.af is not None else 99, s.name),
    )
    additional = sorted(
        (
            Signal(sig, None)
            for sig in set(package_signals)
            if sig not in afs and not EXCLUDED_SIGNAL.search(sig)
        ),
        key=lambda s: s.name,
    )
    return McuPin(name=name, lqfp64=position, signals=(*with_af, *additional))


def build(mcu_root: ET.Element, gpio_root: ET.Element) -> list[McuPin]:
    afs = af_table(gpio_root)
    pins = [
        build_pin(name, position, sigs, afs.get(name, {}))
        for name, position, sigs in io_pins(mcu_root)
    ]
    if len(pins) != 50:
        raise SourceError(f"LQFP64 の I/O ピンは 50 本のはずですが {len(pins)} 本でした")
    return sorted(pins, key=lambda p: (p.name[1], int(p.name[2:])))


def render(pins: list[McuPin]) -> str:
    def signal_ts(sig: Signal) -> str:
        af = "null" if sig.af is None else str(sig.af)
        return f"{{ name: {json.dumps(sig.name)}, af: {af} }}"

    def pin_ts(pin: McuPin) -> str:
        sigs = ",\n".join(f"      {signal_ts(s)}" for s in pin.signals)
        return (
            "  {\n"
            f"    name: {json.dumps(pin.name)},\n"
            f"    lqfp64: {pin.lqfp64},\n"
            f"    signals: [\n{sigs},\n    ],\n"
            "  }"
        )

    body = ",\n".join(pin_ts(p) for p in pins)
    return (
        "// このファイルは tools/gen_mcu_data.py が生成します。直接編集しないでください。\n"
        f"// 出典: https://github.com/{SOURCE_REPO} @ {SOURCE_COMMIT}\n"
        f"//   {MCU_PATH}\n"
        f"//   {GPIO_PATH}\n"
        "// af が null の機能は AF レジスタを使わない機能（ADC 入力、DAC 出力、発振子など）です。\n"
        "//\n"
        "// 元のデータ: Copyright (c) 2020, STMicroelectronics. BSD 3-Clause License.\n"
        "// ライセンスの全文は public/third-party-notices.txt にあります。\n"
        "\n"
        'import type { McuPinSource } from "./types";\n'
        "\n"
        f"export const MCU_PINS = [\n{body},\n] as const satisfies readonly McuPinSource[];\n"
    )


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--mcu", type=Path, help=f"{MCU_PATH} の手元のコピー")
    parser.add_argument("--gpio", type=Path, help=f"{GPIO_PATH} の手元のコピー")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    args = parser.parse_args(argv)

    try:
        pins = build(load(args.mcu, MCU_PATH), load(args.gpio, GPIO_PATH))
    except SourceError as err:
        print(f"error: {err}", file=sys.stderr)
        return 1

    args.out.write_text(render(pins), encoding="utf-8")
    print(f"{args.out} に {len(pins)} ピン分を書き出しました")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
