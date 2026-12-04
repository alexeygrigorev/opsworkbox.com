"""Capture published tool interfaces after running their built-in examples."""
from io import BytesIO
from pathlib import Path
import sys
from PIL import Image
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip("/")
destination = Path(sys.argv[2])
destination.mkdir(parents=True, exist_ok=True)
tools = (
    ("cnc-rfq", "Try the bracket", "#cnc-rfq-status", "Keep the request open"),
    ("marine-warranty", "Load example", "#marine-credit-result", "$180.00"),
    ("food-supplier-documents", "Try CERT-16", "#decision", "Keep the line open for QA"),
)
with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    for slug, button, output, text in tools:
        page = browser.new_page(viewport={"width": 1280, "height": 1400}, device_scale_factor=1, color_scheme="light")
        page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
        assert page.goto(f"{base}/workflows/{slug}/", wait_until="domcontentloaded").ok
        panel = page.locator("section.workflow-tool")
        panel.get_by_role("button", name=button, exact=True).click()
        result = panel.locator(output)
        result.wait_for(state="visible")
        assert text in result.inner_text(), (slug, result.inner_text())
        page.evaluate("document.activeElement?.blur()")
        page.evaluate("document.fonts.ready")
        snapshot = panel.screenshot(animations="disabled")
        with Image.open(BytesIO(snapshot)) as image:
            image.convert("RGB").save(destination / f"{slug}.webp", quality=86, method=6)
            print(slug, image.width, image.height)
        page.close()
    browser.close()
