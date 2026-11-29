
"""Build the Saudi Architecture Revision Atlas as a static site."""
import argparse
import json
import shutil
import tempfile
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

from catalogue import load_catalogue
from render_pages import render_site

HTML_DIR = Path(__file__).resolve().parent
EXPORT_MANIFEST = ".atlas-generated.json"


class PageLinks(HTMLParser):
    def __init__(self, document):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.duplicates = set()
        self.targets = []
        self.feed(document)

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == "id" and value:
                if value in self.ids:
                    self.duplicates.add(value)
                self.ids.add(value)
            if key in {"href", "src"} and value:
                self.targets.append(value)


def validate_export(output_dir: Path) -> None:
    pages = {path.relative_to(output_dir).as_posix(): PageLinks(path.read_text(encoding="utf-8"))
             for path in output_dir.rglob("*.html")}
    prefix = "/atlas/"
    problems = []
    for name, page in pages.items():
        for identifier in sorted(page.duplicates):
            problems.append(f"{name}: duplicate fragment #{identifier}")
        for target in page.targets:
            parsed = urlsplit(target)
            if parsed.scheme or parsed.netloc:
                continue
            resolved = urlsplit(urljoin(prefix + name, target))
            path = unquote(resolved.path)
            local = path.removeprefix(prefix)
            if local.endswith("/"):
                local += "index.html"
            fragment = unquote(resolved.fragment)
            if not path.startswith(prefix) or "\\" in local or not (output_dir / local).is_file():
                problems.append(f"{name}: missing internal target {target}")
            elif fragment and (local not in pages or fragment not in pages[local].ids):
                problems.append(f"{name}: missing fragment {target}")
    if problems:
        raise ValueError("\n".join(problems))


def publish_export(staging: Path, output: Path) -> None:
    output.mkdir(parents=True, exist_ok=True)
    output = output.resolve()
    manifest = output / EXPORT_MANIFEST
    files = {path.relative_to(staging).as_posix() for path in staging.rglob("*") if path.is_file()}
    prior = json.loads(manifest.read_text(encoding="utf-8")) if manifest.is_file() else []
    if not isinstance(prior, list) or not all(isinstance(name, str) for name in prior):
        raise ValueError("invalid prior export manifest")

    targets = {}
    for name in sorted(files.union(prior, {EXPORT_MANIFEST})):
        path = output / name
        if not path.resolve().is_relative_to(output) or path.is_symlink():
            raise ValueError(f"unsafe export path: {name}")
        targets[name] = path
    for name in sorted(files):
        targets[name].parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(staging / name, targets[name])
    for name in set(prior) - files:
        if name != EXPORT_MANIFEST and targets[name].is_file():
            targets[name].unlink()
    manifest.write_text(json.dumps(sorted(files), indent=2) + "\n", encoding="utf-8")


def build_site(content_dir: Path, suite_dir: Path, output_dir: Path, *, release: bool = False) -> None:
    output_dir = output_dir.resolve()
    input_roots = [content_dir.resolve(), suite_dir.resolve(), (HTML_DIR / "assets").resolve()]
    if (output_dir == HTML_DIR or output_dir in HTML_DIR.parents
            or any(output_dir.is_relative_to(root) for root in input_roots)):
        raise ValueError("choose a dedicated output directory")
    catalogue = load_catalogue(content_dir, suite_dir, release=release)
    output_dir.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".atlas-build-", dir=output_dir.parent) as folder:
        staging = Path(folder)
        render_site(catalogue, staging)
        if release:
            validate_export(staging)
        publish_export(staging, output_dir)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=HTML_DIR / "public")
    parser.add_argument("--release", action="store_true")
    options = parser.parse_args()
    try:
        build_site(HTML_DIR / "content", HTML_DIR.parent / "saudi-architect-master",
                   options.output, release=options.release)
    except (ValueError, OSError) as error:
        parser.exit(1, f"Atlas build failed: {error}\n")
    print(f"Built Saudi Architecture Revision Atlas at {options.output.resolve()}")


if __name__ == "__main__":
    main()
