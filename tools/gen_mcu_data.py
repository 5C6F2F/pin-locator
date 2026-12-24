#!/usr/bin/env python3
"""ボードごとに、マイコンのピンと機能の対応表を TypeScript に書き出す。

出典は ST が公開している STM32_open_pin_data（STM32CubeMX と同じデータ）。
コミットを固定しているので、同じ入力からは同じ出力になる。

    python3 tools/gen_mcu_data.py                  # すべてのボードを GitHub から取得して生成
    python3 tools/gen_mcu_data.py nucleo-g431kb    # 1 つのボードだけ生成
    python3 tools/gen_mcu_data.py nucleo-g431kb --mcu a.xml --gpio b.xml   # 手元のファイルから生成

- AF 番号のある機能は mcu/IP/GPIO-*_Modes.xml から取る。
- AF を持たない機能（ADC 入力、DAC 出力、発振子、WKUP など）は mcu/STM32*.xml の Signal から取る。
- GPIO 自体、EXTI 経由のトリガ（ADC1_EXTI15 など）、ほぼすべてのピンにある EVENTOUT は載せない。

ボードを足すときは SOURCES に 1 件加える。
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
NS: Final = {"m": "http://dummy.com"}

ROOT: Final = Path(__file__).resolve().parent.parent

AF_PATTERN: Final = re.compile(r"^GPIO_AF(\d+)_")
# H7 の PC2_C は、アナログスイッチを挟んで PC2 とつながる別の端子
PORT_PIN_PATTERN: Final = re.compile(r"^(P[A-K]\d{1,2})(_C)?")
EXCLUDED_SIGNAL: Final = re.compile(r"^GPIO$|^EVENTOUT$|_EXTI\d+$")


@dataclass(frozen=True)
class Source:
    mcu: str
    gpio: str
    io_count: int
    """パッケージの I/O ピンの数。取り違えに気づけるように確かめる"""
    absent: tuple[str, ...] = ()
    """GPIO の XML をほかのチップと共用していて、名前は出てくるがこのチップにはない周辺機能"""


SOURCES: Final[dict[str, Source]] = {
    "nucleo-f446re": Source("mcu/STM32F446R(C-E)Tx.xml", "mcu/IP/GPIO-STM32F446_gpio_v1_0_Modes.xml", 50),
    "nucleo-g431kb": Source("mcu/STM32G431K(6-8-B)Tx.xml", "mcu/IP/GPIO-STM32G43x_gpio_v1_0_Modes.xml", 26),
    "nucleo-f207zg": Source("mcu/STM32F207Z(C-E-F-G)Tx.xml", "mcu/IP/GPIO-STM32F217_gpio_v1_0_Modes.xml", 114),
    "nucleo-h723zg": Source("mcu/STM32H723ZGTx.xml", "mcu/IP/GPIO-STM32H72_gpio_v1_0_Modes.xml", 114),
    "nucleo-h753zi": Source("mcu/STM32H753ZITx.xml", "mcu/IP/GPIO-STM32H747_gpio_v1_0_Modes.xml", 114, ("DSIHOST",)),
}


class SourceError(Exception):
    """入力 XML が想定した形をしていないときに投げる。"""


@dataclass(frozen=True)
class Signal:
    name: str
    af: int | None


@dataclass(frozen=True)
class McuPin:
    name: str
    position: int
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


def pad_name(raw: str) -> str:
    """'PA0-WKUP' や 'PA13(JTMS/SWDIO)' を 'PA0' や 'PA13' にする。'PC2_C' はそのまま残す。"""
    match = PORT_PIN_PATTERN.match(raw)
    if match is None:
        raise SourceError(f"ポートピン名として解釈できません: {raw}")
    return match.group(0)


def parse_af(value: str, pin: str, signal: str) -> int:
    match = AF_PATTERN.match(value)
    if match is None:
        raise SourceError(f"{pin} の {signal} の AF 値を解釈できません: {value}")
    return int(match.group(1))


def af_table(gpio_root: ET.Element) -> dict[str, dict[str, int]]:
    """GPIO 定義から {端子: {信号: AF 番号}} を作る。"""
    return {
        pad_name(pin.get("Name", "")): {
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
    """パッケージの I/O ピンを (端子名, ピン番号, 信号名一覧) で返す。"""
    return [
        (
            pad_name(pin.get("Name", "")),
            int(pin.get("Position", "0")),
            [s.get("Name", "") for s in pin.findall("m:Signal", NS)],
        )
        for pin in mcu_root.findall("m:Pin", NS)
        if pin.get("Type") == "I/O"
    ]


def build_pin(pad: str, position: int, package_signals: list[str], afs: dict[str, int]) -> McuPin:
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
    return McuPin(name=pad.removesuffix("_C"), position=position, signals=(*with_af, *additional))


def without(afs: dict[str, dict[str, int]], absent: tuple[str, ...]) -> dict[str, dict[str, int]]:
    """チップにない周辺機能の信号を除く。1 つも当たらない名前は書き間違いとみなす。"""
    unused = [name for name in absent if not any(sig.startswith(f"{name}_") for sigs in afs.values() for sig in sigs)]
    if unused:
        raise SourceError(f"除こうとした周辺機能が GPIO の定義にありません: {', '.join(unused)}")
    return {
        pad: {sig: af for sig, af in sigs.items() if not any(sig.startswith(f"{name}_") for name in absent)}
        for pad, sigs in afs.items()
    }


def build(mcu_root: ET.Element, gpio_root: ET.Element, io_count: int, absent: tuple[str, ...]) -> list[McuPin]:
    afs = without(af_table(gpio_root), absent)
    pins = [
        build_pin(pad, position, sigs, afs.get(pad, {}))
        for pad, position, sigs in io_pins(mcu_root)
    ]
    if len(pins) != io_count:
        raise SourceError(f"I/O ピンは {io_count} 本のはずですが {len(pins)} 本でした")
    if len({p.name for p in pins}) != len(pins):
        raise SourceError("同じ名前の I/O ピンが 2 本以上あります")
    return sorted(pins, key=lambda p: (p.name[1], int(p.name[2:])))


def render(pins: list[McuPin], source: Source) -> str:
    def signal_ts(sig: Signal) -> str:
        af = "null" if sig.af is None else str(sig.af)
        return f"{{ name: {json.dumps(sig.name)}, af: {af} }}"

    def pin_ts(pin: McuPin) -> str:
        sigs = "".join(f"      {signal_ts(s)},\n" for s in pin.signals)
        signals = f"[\n{sigs}    ]" if sigs else "[]"
        return (
            "  {\n"
            f"    name: {json.dumps(pin.name)},\n"
            f"    position: {pin.position},\n"
            f"    signals: {signals},\n"
            "  }"
        )

    body = ",\n".join(pin_ts(p) for p in pins)
    names = "\n".join(f"  | {json.dumps(p.name)}" for p in pins)
    return (
        "// このファイルは tools/gen_mcu_data.py が生成します。直接編集しないでください。\n"
        f"// 出典: https://github.com/{SOURCE_REPO} @ {SOURCE_COMMIT}\n"
        f"//   {source.mcu}\n"
        f"//   {source.gpio}\n"
        "// af が null の機能は AF レジスタを使わない機能（ADC 入力、DAC 出力、発振子など）です。\n"
        "//\n"
        "// 元のデータ: Copyright (c) 2020, STMicroelectronics. BSD 3-Clause License.\n"
        "// ライセンスの全文は public/third-party-notices.txt にあります。\n"
        "\n"
        'import type { McuPin } from "../src/data/types";\n'
        "\n"
        f"export type McuPinName =\n{names};\n"
        "\n"
        f"export const MCU_PINS: readonly McuPin<McuPinName>[] = [\n{body},\n];\n"
    )


def generate(board: str, mcu: Path | None, gpio: Path | None) -> str:
    source = SOURCES[board]
    pins = build(load(mcu, source.mcu), load(gpio, source.gpio), source.io_count, source.absent)
    out = ROOT / board / "mcu.generated.ts"
    out.write_text(render(pins, source), encoding="utf-8")
    return f"{out.relative_to(ROOT)} に {len(pins)} ピン分を書き出しました"


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("boards", nargs="*", metavar="board", help=f"省略するとすべて。{', '.join(SOURCES)}")
    parser.add_argument("--mcu", type=Path, help="mcu/STM32*.xml の手元のコピー")
    parser.add_argument("--gpio", type=Path, help="mcu/IP/GPIO-*_Modes.xml の手元のコピー")
    args = parser.parse_args(argv)

    boards: list[str] = args.boards or list(SOURCES)
    unknown = [b for b in boards if b not in SOURCES]
    if unknown:
        parser.error(f"知らないボードです: {', '.join(unknown)}")
    if (args.mcu or args.gpio) and len(boards) != 1:
        parser.error("--mcu と --gpio は、ボードを 1 つだけ指定したときに使えます")

    for board in boards:
        try:
            print(generate(board, args.mcu, args.gpio))
        except (SourceError, OSError) as err:
            print(f"error: {board}: {err}", file=sys.stderr)
            return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
