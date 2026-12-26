cd "$(dirname "$0")"
echo "SVG FILE COUNT"

for shape in 2x1 3x2 square circle; do
  echo "$shape: $(find "dist-library/flags/$shape" -type f -name '*.svg' | wc -l)"
done

echo
echo "FILENAME CONSISTENCY"

for shape in 3x2 square circle; do
  echo "Comparing 2x1 with $shape:"
  diff <(ls dist-library/flags/2x1) <(ls "dist-library/flags/$shape")
done

echo
echo "SVG VIEWBOX DIMENSIONS"

for shape in 2x1 3x2 square circle; do
  echo "$shape:"
  grep -hoE 'viewBox="[^"]+"' dist-library/flags/"$shape"/*.svg | sort | uniq -c
done

echo
echo "SVG XML VALIDITY"

find dist-library/flags -type f -name '*.svg' -exec xmllint --noout {} +

echo "Exit code: $?"

echo
echo "TOTAL SVG ELEMENTS"

find dist-library/flags -type f -name '*.svg' -exec grep -oE '<svg([[:space:]]|>)' {} + | wc -l

echo
echo "NESTED SVG VERIFICATION"

for file in dist-library/flags/*/*.svg; do
  count=$(xmllint --xpath 'count(//*[local-name()="svg"])' "$file")
  if [ "$count" != "1" ]; then
    echo "$file: $count SVG elements"
  fi
done

echo
echo "OPTIMIZED AND DISTRIBUTION CONSISTENCY"

diff -rq src/assets/optimized-flags dist-library/flags

echo "Exit code: $?"

echo
echo "CSS GENERATED SELECTORS"

grep -Fc ':is(flag, .flag)' library/flags.generated.css

echo
echo "CSS DISTRIBUTION SELECTORS"

grep -Fc ':is(flag, .flag)[class~=' dist-library/flags.css

echo
echo "CSS ASSET REFERENCE VALIDATION"

grep -oE "url\('\./flags/[^']+\.svg'\)" dist-library/flags.css |
sed "s|url('./|dist-library/|; s|')||" |
while IFS= read -r file; do
  if [ ! -f "$file" ]; then
    echo "MISSING: $file"
  fi
done

echo
echo "TOTAL CSS ASSET REFERENCES"

grep -oE "url\('\./flags/[^']+\.svg'\)" dist-library/flags.css | wc -l

echo
echo "UNIQUE CSS ASSET REFERENCES"

grep -oE "url\('\./flags/[^']+\.svg'\)" dist-library/flags.css | sort -u | wc -l

echo
echo "DUPLICATE CSS ASSET REFERENCES"

grep -oE "url\('\./flags/[^']+\.svg'\)" dist-library/flags.css | sort | uniq -d

echo
echo "UNREFERENCED SVG ASSETS"

comm -23 \
  <(find dist-library/flags -type f -name '*.svg' | sort) \
  <(grep -oE "url\('\./flags/[^']+\.svg'\)" dist-library/flags.css |
    sed "s|url('./|dist-library/|; s|')||" | sort -u)

echo
echo "LICENSING AND ATTRIBUTION FILES"

for file in LICENSE svg-sources.csv THIRD-PARTY-NOTICES.md; do
  if [ -s "dist-library/$file" ]; then
    echo "$file: PRESENT"
  else
    echo "$file: MISSING OR EMPTY"
  fi
done

echo
echo "AUDIT FINISHED"