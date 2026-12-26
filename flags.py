from pathlib import Path
import xml.etree.ElementTree as ET
import re
import csv

root = Path(__file__).resolve().parent / "dist-library"
css = (root / "flags.css").read_text(encoding="utf-8")
references = re.findall(
  r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""",
  css
)

assets = set((root / "flags").glob("*/*.svg"))
referenced = {(root / ref.strip()).resolve() for ref in references}
missing = referenced - assets
unreferenced = assets - referenced
files = sorted(assets)
errors = []
tag = "{http://www.w3.org/2000/svg}svg"

print("SVG and CSS integrity")
for file in sorted(missing):
  print(f"Invalid reference: {file}")

for file in sorted(unreferenced):
  print(f"Unreferenced SVG: {file}")

for file in files:
  try:
    svg = ET.parse(file).getroot()
    
    if svg.tag != tag:
      errors.append(f"{file}: Invalid root element")
    elif sum(1 for _ in svg.iter(tag)) != 1:
      errors.append(f"{file}: Nested SVG detected")

  except ET.ParseError as error:
    errors.append(f"{file}: {error}")

for error in errors:
  print(error)

print(f"Total SVG files: {len(files)}")
print(f"SVG Passed: {len(files) - len(errors)}")
print(f"SVG Failed: {len(errors)}")
print(f"Total CSS references: {len(references)}")
print(f"Unique CSS references: {len(referenced)}")
print(f"Duplicate CSS references: {len(references) - len(referenced)}")
print(f"Invalid references: {len(missing)}")
print(f"Unreferenced assets: {len(unreferenced)}")

print("\nLicensing and attribution files")
for name in ["LICENSE", "svg-sources.csv", "THIRD-PARTY-NOTICES.md"]:
  file = root / name
  
  if file.is_file() and file.stat().st_size > 0:
    print(f"{name}: PRESENT")
  else:
    print(f"{name}: MISSING OR EMPTY")

print("\nCSV attribution inventory")
with (root / "svg-sources.csv").open(
  encoding="utf-8-sig",
  newline=""
) as file:
  reader = csv.DictReader(file, skipinitialspace=True)
  reader.fieldnames = [
    field.strip() for field in (reader.fieldnames or [])
  ]
  rows = list(reader)
countries = {
  (row.get("flag_name") or "").strip()
  for row in rows
} - {""}

print(f"Total country entries: {len(rows)}")
print(f"Unique country entries: {len(countries)}")

print("\nMissing license information")
incomplete = 0
for row in rows:
  for field in ["source_url", "original_author", "license", "license_url"]:
    if not (row.get(field) or "").strip():
      print(f"{row.get('flag_name')}: Missing {field}")
      incomplete += 1
print(f"Missing attribution fields: {incomplete}")

print("\nUnresolved country entries")
unresolved = 0
for row in rows:
  status = (row.get("verification_status") or "").strip().lower()
  
  if status not in {"verified", "source-checked", "replacement-checked"}:
    print(f"{row.get('flag_name')}: {status}")
    unresolved += 1
print(f"Unresolved entries: {unresolved}")