#!/bin/bash
set -euo pipefail

cd "$(dirname "$0")"
output="$(mktemp -d)"
trap 'rm -rf "$output"' EXIT
hugo --minify --destination "$output"

# Pages serves the repository root. Only replace files from our last build.
python3 - "$output" <<'PY'
import hashlib
import json
from pathlib import Path
import shutil
import sys

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

build = Path(sys.argv[1])
manifest = Path(".hugo-output.json")
if manifest.is_symlink() or not manifest.is_file():
    sys.exit("Missing or invalid .hugo-output.json. Restore it before rebuilding.")
previous = json.loads(manifest.read_text())
current = {str(f.relative_to(build)): digest(f)
           for f in build.rglob("*") if f.is_file()}
if "index.html" not in current:
    sys.exit("Missing home page. Nothing was updated.")

# Validate all paths before writing anything, including stale pages.
for name in previous.keys() | current.keys():
    path = Path(name)
    if path.is_absolute() or ".." in path.parts or name.startswith(".") or path.resolve() != path.absolute():
        sys.exit(f"Unsafe output path: {name}")
    if path.exists() and (not path.is_file() or digest(path) != previous.get(name)):
        sys.exit(f"Refusing to overwrite an untracked or modified output: {name}")

for name, checksum in current.items():
    path = Path(name)
    if path.exists() and previous.get(name) == checksum:
        continue
    path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(build / name, path)
for name in previous.keys() - current.keys():
    Path(name).unlink(missing_ok=True)

if current != previous:
    manifest.write_text(json.dumps(current, indent=2, sort_keys=True) + "\n")
PY

echo "Pages output updated locally. Review git status before committing and pushing."
