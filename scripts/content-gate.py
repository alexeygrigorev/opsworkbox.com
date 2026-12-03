"""Score the actual page body, description and introductory text before release."""

import re
import subprocess
import sys
from pathlib import Path

import yaml
from stylint.slop import _load_engine, score_text
from stylint.text import strip_frontmatter

THRESHOLD = 0.18
MODEL_REVISION = "a109d591b8b62541f362d873765900380b2bd0ea"
ROOT = Path(__file__).resolve().parents[1]
COLLECTIONS = ("_workflows", "_guides", "_compare")


def content_parts(path):
    raw = path.read_text(encoding="utf-8")
    frontmatter, separator, _ = raw[4:].partition("\n---\n")
    if not raw.startswith("---\n") or not separator:
        raise ValueError("expected YAML front matter")
    metadata = yaml.safe_load(frontmatter)
    if not isinstance(metadata, dict):
        raise ValueError("expected a front matter mapping")

    description = metadata.get("description")
    if not isinstance(description, str) or not description.strip():
        raise ValueError("description is required")
    body = strip_frontmatter(raw)
    lead = next(
        (
            block
            for block in re.split(r"\n[ \t]*\n", body.strip())
            if block
            and not re.match(r"^(?:#{1,6}\s|[-+*]\s|\d+\.\s|[>|<]|!\[|```|~~~)", block)
        ),
        "",
    )
    if not lead.strip():
        raise ValueError("an opening paragraph or lead is required")
    return {
        "body": body,
        "description": description.strip(),
        "lead": lead.strip(),
        "description+lead": f"{description.strip()}\n\n{lead.strip()}",
    }


def check(path, engine):
    try:
        parts = content_parts(path)
    except (OSError, ValueError, yaml.YAMLError) as exc:
        print(f"FAIL {path}: {exc}")
        return False

    scores = {
        label: score_text(value, engine=engine).score for label, value in parts.items()
    }
    style_ok = subprocess.run(["stylint", "--no-next", str(path)], check=False).returncode == 0
    passed = style_ok and max(scores.values()) <= THRESHOLD
    detail = " ".join(f"{label}={score:.6f}" for label, score in scores.items())
    print(f"{'PASS' if passed else 'FAIL'} {path} {detail}")
    return passed


def main(args):
    paths = [Path(arg) for arg in args] if args else sorted(
        path for directory in COLLECTIONS for path in (ROOT / directory).rglob("*.md")
    )
    if not paths:
        print("No collection pages.")
        return 0
    engine = _load_engine()
    resolved = (Path(engine[-1]) / "REVISION").read_text(encoding="utf-8").strip()
    if resolved != MODEL_REVISION:
        print(f"FAIL model revision {resolved}. Expected {MODEL_REVISION}.", file=sys.stderr)
        return 1
    print(f"Stylint model {MODEL_REVISION}. Maximum allowed {THRESHOLD}.")
    results = [check(path, engine) for path in paths]
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
