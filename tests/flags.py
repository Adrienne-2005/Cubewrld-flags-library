from pathlib import Path
import xml.etree.ElementTree as ET
import re
import sys

root = Path(__file__).resolve().parent.parent
assets = root / "src/assets/optimized-flags"
stylesheet = root / "library/flags.generated.css"
licenses = root / "licenses"

dimensions = {
  "2x1": "0 0 1200 600",
  "3x2": "0 0 900 600",
  "square": "0 0 600 600",
  "circle": "0 0 600 600"
}

tag = "{http://www.w3.org/2000/svg}svg"
errors = []
files = set()
names = {}

if not assets.is_dir():
  sys.exit(f"Missing SVG directory: {assets}")

if not stylesheet.is_file():
  sys.exit(f"Missing stylesheet: {stylesheet}")

print("SVG FILE COUNT AND INTEGRITY")

for shape, viewbox in dimensions.items():
  folder = assets / shape
  flags = sorted(folder.glob("*.svg"))
  names[shape] = {file.name for file in flags}

  print(f"{shape}: {len(flags)}")

  if len(flags) != 193:
    errors.append(f"{shape}: Expected 193 SVG files")

  for file in flags:
    files.add(file.resolve())

    try:
      svg = ET.parse(file).getroot()

      if svg.tag != tag:
        errors.append(f"{file}: Invalid SVG root")

      if svg.get("viewBox") != viewbox:
        errors.append(f"{file}: Incorrect viewBox")

      if sum(1 for _ in svg.iter(tag)) != 1:
        errors.append(f"{file}: Nested SVG detected")

    except ET.ParseError as error:
      errors.append(f"{file}: {error}")

print("\nFILENAME CONSISTENCY")

for shape in ("3x2", "square", "circle"):
  missing = names["2x1"] - names[shape]
  extra = names[shape] - names["2x1"]

  print(f"{shape}: {len(missing)} missing, {len(extra)} extra")

  if missing or extra:
    errors.append(f"{shape}: Inconsistent filenames")

print("\nCSS INTEGRITY")

css = stylesheet.read_text(encoding="utf-8")

references = re.findall(
  r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""",
  css
)

references = [
  ref.strip() for ref in references
  if ref.strip().lower().endswith(".svg")
]

referenced = {
  (stylesheet.parent / ref).resolve()
  for ref in references
}

missing = referenced - files
unreferenced = files - referenced
duplicates = len(references) - len(referenced)

print(f"Total SVG files: {len(files)}")
print(f"Total CSS references: {len(references)}")
print(f"Unique CSS references: {len(referenced)}")
print(f"Duplicate CSS references: {duplicates}")
print(f"Unmatched CSS references: {len(missing)}")
print(f"Unreferenced SVG assets: {len(unreferenced)}")

if missing:
  errors.append(f"{len(missing)} unmatched CSS references")
  print(f"Example: {sorted(missing)[0]}")

if unreferenced:
  errors.append(f"{len(unreferenced)} unreferenced SVG assets")

if duplicates:
  errors.append(f"{duplicates} duplicate CSS references")

print("\nLICENSING INVENTORY")

license = root / "LICENSE"

if license.is_file() and license.stat().st_size > 0:
  print("LICENSE: PRESENT")
else:
  errors.append("LICENSE: Missing or empty")

if licenses.is_dir():
  for file in sorted(licenses.rglob("*")):
    if file.is_file():
      print(file.relative_to(root))
else:
  errors.append("licenses/: Missing directory")

print("\nAUDIT SUMMARY")

for error in errors:
  print(f"ERROR: {error}")

print(f"Total issues: {len(errors)}")
print("AUDIT FAILED" if errors else "AUDIT PASSED")

sys.exit(1 if errors else 0)