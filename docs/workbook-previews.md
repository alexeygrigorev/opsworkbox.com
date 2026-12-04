# Workbook previews

Each workflow guide shows the published Excel worksheet before its download link. The preview is a screenshot of the file's Worked example tab in LibreOffice Calc. The tab uses fictional records. The displayed crop contains the heading and sample rows. Visitors can scroll the preview horizontally to read the captured columns at their original size.

The browser-based checks for CNC, marine warranty, and food supplier documents keep their own screenshots. Use the workbook preview for the Excel download and the browser preview for the interactive tool.

## Capture

From the repository root on Linux, install LibreOffice Calc, Python UNO, Xvfb, xauth, and ImageMagick. Run the capture script in a 1920 × 840 display.

```sh
xvfb-run -a -s '-screen 0 1920x840x24' /usr/bin/python3 scripts/capture-workbook-previews.py
```

The script opens the same workbook shipped in `assets/worksheets` in read-only mode with macros disabled. It uses a temporary Calc profile and writes the unscaled WebP grid screenshots to `assets/workbook-previews`. Check the example rows at full size and on mobile before publishing. The manifest in `_data/workbook_previews.json` supplies intrinsic dimensions and binds each image to its source workbook.

The worksheet remains usable with JavaScript off. Viewing the screenshot does not trigger a download or a download metric.
