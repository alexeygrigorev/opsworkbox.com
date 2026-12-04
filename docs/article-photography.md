# Public article illustration style

Use the editorial ink illustrations for new OpsWorkbox articles and workflow entries. The [CNC drawing](../assets/illustrations/cnc-rfq.webp), [food supplier files](../assets/illustrations/food-supplier-documents.webp), and [workflow interview](../assets/illustrations/capture-how-the-work-actually-happens.webp) are reference images.

## Art direction

- Draw two or three objects from the specific job in navy and slate-blue technical ink. Use powder blue and a small amber accent. Keep the 3:2 background white all the way to the edges.
- Give the objects breathing room. A reader should recognize the subject in a small directory thumbnail. Keep people, hands and human reflections out of frame. Avoid generated words, logos, checkboxes and pictograms.
- Choose objects that show the article's subject. When a visual needs to explain a decision, handoff or exception, use an accurate workflow diagram in the body.
- Open the actual image and check subject accuracy, palette, legibility, document orientation and the absence of stray marks. At 360 and 1280 pixels, check the rendered article and its map entry for cropping and spacing.

## Repeat the process

Use built-in ImageGen and provide one reference image for visual style. Start the prompt with “Wide 3:2 editorial ink illustration on a pure white background. Navy and slate-blue outlines, flat powder blue and a small warm amber accent. Two or three large recognizable objects. No people, hands, human reflections, words, logos, or checkbox marks.” Add the specific artifacts from the article.

Keep the selected source PNG with the project art files. Export a WebP about 1080 pixels wide to `assets/illustrations`. Add the intrinsic size and a concise description to `_data/article_art.json` under the article slug. The article layout uses that entry for the lead illustration. The directory uses the same image where there is no tool preview.

## Browser tool screenshots

Capture the working page after running one of the tool's built-in examples. Keep the form and result together, and use WebP. The capture script blocks external requests so demonstration runs stay out of analytics.

```sh
uv run --with playwright --with pillow playwright install chromium
uv run --with playwright --with pillow python scripts/capture-tool-previews.py https://opsworkbox.com assets/tool-previews
```

Record the image dimensions, alt text and tool heading fragment in `_data/workflow_tools.yml`. Verify that the preview link lands at the working tool and the screenshot reflects its current interface.
