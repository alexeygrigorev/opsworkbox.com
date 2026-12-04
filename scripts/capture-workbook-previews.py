#!/usr/bin/env python3
"""Screenshot the worked-example tabs of the actual public XLSX files in Calc."""

import json
import os
from pathlib import Path
import subprocess
import tempfile
import time
from uuid import uuid4

import uno
from com.sun.star.beans import PropertyValue
from com.sun.star.connection import NoConnectException


DISPLAY_WIDTH = 1920
DISPLAY_HEIGHT = 840
GRID_TOP = 116
WIDTH = 1856
CROP_MAX_HEIGHT = 520


def property_value(name, value):
    arg = PropertyValue()
    arg.Name = name
    arg.Value = value
    return arg


def open_desktop(pipe):
    context = uno.getComponentContext()
    resolver = context.ServiceManager.createInstanceWithContext(
        "com.sun.star.bridge.UnoUrlResolver", context
    )
    for _ in range(40):
        try:
            context = resolver.resolve(f"uno:pipe,name={pipe};urp;StarOffice.ComponentContext")
            return context.ServiceManager.createInstanceWithContext("com.sun.star.frame.Desktop", context)
        except NoConnectException:
            time.sleep(0.25)
    raise RuntimeError("Calc did not start")


def screenshot_book(desktop, path, output):
    workbook = desktop.loadComponentFromURL(
        uno.systemPathToFileUrl(str(path.resolve())),
        "_blank",
        0,
        (
            property_value("ReadOnly", True),
            property_value("MacroExecutionMode", 0),
            property_value("UpdateDocMode", 0),
        ),
    )
    if workbook is None:
        raise RuntimeError(f'Could not open {path} in Calc')
    try:
        example = workbook.Sheets.getByName("Worked example")
        data = example.queryContentCells(23).getRangeAddresses()
        last_row = max(address.EndRow for address in data)
        height_mm = sum(example.Rows.getByIndex(row).Height for row in range(last_row + 1))
        crop_height = min(CROP_MAX_HEIGHT, round(height_mm * 96 / 2540) + 32)
        view = workbook.CurrentController
        view.Frame.ContainerWindow.setPosSize(0, 0, DISPLAY_WIDTH, DISPLAY_HEIGHT, 15)
        view.setActiveSheet(example)
        view.setPropertyValue("ZoomValue", 100)
        view.setFirstVisibleColumn(0)
        view.setFirstVisibleRow(0)
        time.sleep(0.45)
        destination = output / f"{path.stem}.webp"
        subprocess.run(
            [
                "import", "-window", "root", "-crop", f"{WIDTH}x{crop_height}+0+{GRID_TOP}",
                "+repage", "-define", "webp:lossless=true", str(destination),
            ],
            check=True,
        )
        print(f"{destination}: {WIDTH}x{crop_height}", flush=True)
        return {"src": f"/{destination.as_posix()}", "width": WIDTH, "height": crop_height}
    finally:
        workbook.close(True)


def main():
    if not os.environ.get("DISPLAY"):
        raise SystemExit("Run under Xvfb with a 1920x840x24 display.")
    output = Path("assets/workbook-previews")
    output.mkdir(exist_ok=True)
    pipe = f"workbook-preview-{uuid4().hex}"
    with tempfile.TemporaryDirectory(prefix="calc-profile-") as profile:
        process = subprocess.Popen(
            [
                "libreoffice", f"-env:UserInstallation={Path(profile).as_uri()}",
                f"--accept=pipe,name={pipe};urp;StarOffice.ServiceManager",
                "--nologo", "--nodefault", "--norestore", "--nolockcheck", "--nofirststartwizard",
            ],
            env={**os.environ, "SAL_USE_VCLPLUGIN": "gen"},
        )
        try:
            desktop = open_desktop(pipe)
            files = sorted(Path("assets/worksheets").glob("*.xlsx"))
            if not files:
                raise RuntimeError("Run from the repository root with worksheets present")
            entries = {path.stem: screenshot_book(desktop, path, output) for path in files}
            desktop.terminate()
            Path("_data/workbook_previews.json").write_text(json.dumps(entries, indent=2) + "\n")
        finally:
            process.terminate()
            process.wait(timeout=10)


if __name__ == "__main__":
    main()
