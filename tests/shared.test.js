// Tests for pure utility functions in tools/shared.js

const { suite, test, assert, eq, approx, summary } = require("./harness");
const {
  autoDetectSep,
  fixDecimalCommas,
  niceStep,
  makeTicks,
  hexToRgb,
  rgbToHex,
  shadeColor,
  seededRandom,
  arrayMin,
  arrayMax,
  parseDecimal,
  isNumericValue,
  toNumericValue,
  wideToLong,
  reshapeWide,
  computeStats,
  quartiles,
  kde,
  computeGroupStats,
  fileBaseName,
} = require("./helpers/shared-loader");

// ── autoDetectSep ─────────────────────────────────────────────────────────────

suite("autoDetectSep");

test("returns override immediately when provided", () => {
  eq(autoDetectSep("a,b;c\td", ";"), ";");
  eq(autoDetectSep("a,b,c", ","), ",");
});

test("detects comma separator", () => {
  eq(autoDetectSep("a,b,c\n1,2,3"), ",");
});

test("detects semicolon separator", () => {
  eq(autoDetectSep("a;b;c\n1;2;3"), ";");
});

test("detects tab separator", () => {
  eq(autoDetectSep("a\tb\tc\n1\t2\t3"), "\t");
});

test("falls back to space regex when no delimiters", () => {
  const sep = autoDetectSep("a b c\n1 2 3");
  // Can't use instanceof RegExp (vm cross-realm), use duck-typing instead
  assert(typeof sep.test === "function", "expected a RegExp-like for space-delimited input");
});

test("prefers the most frequent delimiter", () => {
  // 6 commas vs 2 semicolons
  eq(autoDetectSep("a,b,c,d;e\n1,2,3,4;5"), ",");
});

test("ignores delimiters inside quoted cells when ranking (audit M1)", () => {
  // Header has three commas in a single quoted free-text cell, data rows
  // are tab-delimited. The old heuristic counted raw occurrences and would
  // pick `,` because 3 header-commas outnumber the 2 tabs in the first data
  // row. Now the per-line quote-aware counter ignores commas inside "..."
  // entirely, so the tab wins.
  const text = '"Sample, description, notes"\tvalue\n' + "s1\t1.2\n" + "s2\t3.4\n" + "s3\t5.6\n";
  eq(autoDetectSep(text), "\t");
});

test("prefers the consistent-per-line delimiter over the high-count one (audit M1)", () => {
  // Header has commas in free-text; data rows have only tabs. Commas appear
  // exactly in the header line (count 2) and never after; tabs appear in
  // every row (count 1 per line). Median-based detection picks tab.
  const text = "Sample, Description\tValue\n" + "A\t10\n" + "B\t20\n" + "C\t30\n" + "D\t40\n";
  eq(autoDetectSep(text), "\t");
});

test("picks the stable-per-line delimiter when total counts tie", () => {
  // Comma appears 4x (once per row) — perfectly uniform.
  // Semicolon also 4x but all in row 1 — spiky, high CV.
  // Should pick comma (lower coefficient of variation).
  const text = "a,b;c;d;e\n" + "1,2\n" + "3,4\n" + "5,6\n";
  eq(autoDetectSep(text), ",");
});

// ── fixDecimalCommas ──────────────────────────────────────────────────────────

suite("fixDecimalCommas");

test("does nothing when sep is comma", () => {
  const { text, commaFixed } = fixDecimalCommas("1,5\n2,3", ",");
  eq(text, "1,5\n2,3");
  eq(commaFixed, false);
});

test("replaces decimal commas when sep is semicolon", () => {
  // Per-column detection needs at least a header + one data row.
  const { text, commaFixed, count } = fixDecimalCommas("a;b\n1,5;2,3", ";");
  eq(text, "a;b\n1.5;2.3");
  eq(commaFixed, true);
  eq(count, 2);
});

test("replaces decimal commas when sep is tab", () => {
  const { text, commaFixed } = fixDecimalCommas("a\tb\n1,5\t2,3", "\t");
  eq(text, "a\tb\n1.5\t2.3");
  eq(commaFixed, true);
});

test("does not replace commas when auto-detect finds comma dominance", () => {
  // No explicit sep, but many commas → treat as column separator, don't fix
  const { commaFixed } = fixDecimalCommas("a,b,c\n1,5,2,3", "");
  eq(commaFixed, false);
});

test("does not replace non-digit commas", () => {
  const { text } = fixDecimalCommas("hello,world", ";");
  eq(text, "hello,world"); // no digit on either side
});

// ── niceStep ─────────────────────────────────────────────────────────────────

suite("niceStep");

test("produces 1 for range 10, approx 10 ticks", () => {
  eq(niceStep(10, 10), 1);
});

test("produces 0.1 for range 1, approx 10 ticks", () => {
  approx(niceStep(1, 10), 0.1);
});

test("produces 5 for range 100, approx 25 ticks", () => {
  eq(niceStep(100, 25), 5);
});

test("produces 10 for range 100, approx 10 ticks", () => {
  eq(niceStep(100, 10), 10);
});

test("handles range 0 gracefully (callers always use 'range || 1' guard)", () => {
  // niceStep(0) returns 0 — but makeTicks calls niceStep(max-min || 1, n) so range=0 never reaches it raw.
  // The guarded form must always return a positive finite step:
  const range = 0;
  const step = niceStep(range || 1, 5);
  assert(isFinite(step) && step > 0, `expected positive finite step, got ${step}`);
});

// ── makeTicks ─────────────────────────────────────────────────────────────────

suite("makeTicks");

test("generates ticks from 0 to 10", () => {
  const ticks = makeTicks(0, 10, 5);
  assert(ticks.length >= 2, "expected at least 2 ticks");
  assert(ticks[0] >= 0, "first tick should be >= min");
  assert(ticks[ticks.length - 1] <= 10 + 1e-6, "last tick should be <= max");
});

test("all ticks are evenly spaced", () => {
  const ticks = makeTicks(0, 100, 10);
  const gaps = ticks.slice(1).map((v, i) => parseFloat((v - ticks[i]).toPrecision(6)));
  const first = gaps[0];
  gaps.forEach((g) => approx(g, first, 1e-6, `uneven tick gap: ${g} vs ${first}`));
});

test("works with negative range", () => {
  const ticks = makeTicks(-50, 50, 10);
  assert(
    ticks.some((t) => t < 0),
    "expected some negative ticks"
  );
  assert(
    ticks.some((t) => t > 0),
    "expected some positive ticks"
  );
});

test("handles zero-range without crashing", () => {
  const ticks = makeTicks(5, 5, 5);
  assert(Array.isArray(ticks), "should return an array");
});

test("does not produce ticks beyond max", () => {
  // Test ranges that are prone to floating-point accumulation errors
  const ticks = makeTicks(0, 1, 10);
  assert(
    ticks.every((t) => t <= 1 + 1e-9),
    `last tick ${ticks[ticks.length - 1]} exceeds max 1`
  );
  const ticks2 = makeTicks(0, 0.3, 3);
  assert(
    ticks2.every((t) => t <= 0.3 + 1e-9),
    `tick exceeds max 0.3`
  );
});

test("terminates when the step is below float spacing (|values| ≥ 1e16)", () => {
  // `v += 1` is a no-op at 1e16, so an accumulating loop never ended.
  eq(makeTicks(1e16, 1e16 + 4, 5), [1e16]);
  eq(makeTicks(-1e17, -1e17 + 8, 5), [-1e17]);
});

test("returns no ticks for non-finite bounds instead of looping", () => {
  eq(makeTicks(0, NaN, 5), []);
  eq(makeTicks(-Infinity, 0, 5), []);
  eq(makeTicks(0, Infinity, 5), []);
});

// ── arrayMin / arrayMax ───────────────────────────────────────────────────────

suite("arrayMin / arrayMax");

test("match Math.min / Math.max on small arrays", () => {
  eq(arrayMin([3, -1, 2]), -1);
  eq(arrayMax([3, -1, 2]), 3);
  eq(arrayMin([]), Infinity);
  eq(arrayMax([]), -Infinity);
});

test("propagate NaN like Math.min / Math.max", () => {
  assert(Number.isNaN(arrayMin([1, NaN, 0])));
  assert(Number.isNaN(arrayMax([1, NaN, 0])));
});

test("handle 500k elements (spread form throws RangeError)", () => {
  const big = Array.from({ length: 500000 }, (_, i) => (i * 7919) % 500000);
  eq(arrayMin(big), 0);
  eq(arrayMax(big), 499999);
});

// ── parseDecimal ──────────────────────────────────────────────────────────────

suite("parseDecimal");

test("decimal point and decimal comma", () => {
  eq(parseDecimal("1.5"), 1.5);
  eq(parseDecimal("1,5"), 1.5);
  eq(parseDecimal(" -0,25 "), -0.25);
  eq(parseDecimal("2,5e-3"), 0.0025);
});

test("both separators: the last one is the decimal mark", () => {
  eq(parseDecimal("1,234.5"), 1234.5);
  eq(parseDecimal("1.234,5"), 1234.5);
  eq(parseDecimal("1,234,567"), 1234567);
});

test("Unicode minus / thin-space thousands and parseFloat trailing text", () => {
  eq(parseDecimal("\u22121,5"), -1.5);
  eq(parseDecimal("1\u202F234,5"), 1234.5);
  eq(parseDecimal("150 mM"), 150);
  assert(Number.isNaN(parseDecimal("")));
  assert(Number.isNaN(parseDecimal("abc")));
});

// ── Color helpers ─────────────────────────────────────────────────────────────

suite("hexToRgb / rgbToHex");

test("parses standard hex colour", () => {
  eq(hexToRgb("#ff8800"), [255, 136, 0]);
});

test("round-trips hex → rgb → hex", () => {
  const hex = "#4a7fce";
  const [r, g, b] = hexToRgb(hex);
  eq(rgbToHex(r, g, b), hex);
});

test("clamps out-of-range rgb values", () => {
  const result = rgbToHex(300, -10, 128);
  eq(result, "#ff0080");
});

// ── shadeColor ───────────────────────────────────────────────────────────────

suite("shadeColor");

test("positive factor lightens the colour", () => {
  const original = hexToRgb("#648fff");
  const lightened = hexToRgb(shadeColor("#648fff", 0.5));
  assert(
    lightened[0] >= original[0] && lightened[1] >= original[1] && lightened[2] >= original[2],
    "lightened colour should have higher or equal RGB components"
  );
});

test("negative factor darkens the colour", () => {
  const original = hexToRgb("#648fff");
  const darkened = hexToRgb(shadeColor("#648fff", -0.5));
  assert(
    darkened[0] <= original[0] && darkened[1] <= original[1] && darkened[2] <= original[2],
    "darkened colour should have lower or equal RGB components"
  );
});

test("factor 0 returns same colour", () => {
  eq(shadeColor("#648fff", 0), "#648fff");
});

// ── seededRandom ─────────────────────────────────────────────────────────────

suite("seededRandom");

test("same seed produces same sequence", () => {
  const r1 = seededRandom(42);
  const r2 = seededRandom(42);
  const seq1 = Array.from({ length: 10 }, () => r1());
  const seq2 = Array.from({ length: 10 }, () => r2());
  eq(seq1, seq2);
});

test("different seeds produce different sequences", () => {
  const r1 = seededRandom(1);
  const r2 = seededRandom(2);
  const v1 = r1(),
    v2 = r2();
  assert(v1 !== v2, "different seeds should yield different first values");
});

test("output is in [0, 1)", () => {
  const r = seededRandom(99);
  for (let i = 0; i < 100; i++) {
    const v = r();
    assert(v >= 0 && v < 1, `value out of range: ${v}`);
  }
});

// ── isNumericValue ────────────────────────────────────────────────────────────

suite("isNumericValue");

test("accepts plain integers", () => {
  assert(isNumericValue("0"));
  assert(isNumericValue("42"));
  assert(isNumericValue("-7"));
});

test("accepts decimals and scientific notation", () => {
  assert(isNumericValue("3.14"));
  assert(isNumericValue(".5"));
  assert(isNumericValue("1e10"));
  assert(isNumericValue("-2.5e-3"));
});

test("accepts values with surrounding whitespace", () => {
  assert(isNumericValue("  42  "));
});

test("rejects alphanumeric strings like '6wpi'", () => {
  assert(!isNumericValue("6wpi"));
  assert(!isNumericValue("8wpi"));
  assert(!isNumericValue("12abc"));
});

test("rejects empty string", () => {
  assert(!isNumericValue(""));
});

test("rejects 'Infinity' and 'NaN'", () => {
  assert(!isNumericValue("Infinity"));
  assert(!isNumericValue("-Infinity"));
  assert(!isNumericValue("NaN"));
});

test("rejects hex literals that Number() would accept", () => {
  assert(!isNumericValue("0xFF"));
});

test("rejects plain text", () => {
  assert(!isNumericValue("ctrl"));
  assert(!isNumericValue("treatment"));
});

test("rejects overflow strings like '1e999' (would coerce to Infinity)", () => {
  assert(!isNumericValue("1e999"));
  assert(!isNumericValue("-1e999"));
});

test("rejects leading-zero integer IDs like '007' / '00012' (well plates, accession codes)", () => {
  assert(!isNumericValue("007"));
  assert(!isNumericValue("00012"));
  assert(!isNumericValue("-007"));
  // But zero by itself and decimals starting with 0 stay valid.
  assert(isNumericValue("0"));
  assert(isNumericValue("-0"));
  assert(isNumericValue("0.5"));
  assert(isNumericValue("0e3"));
});

test("accepts Unicode minus / en-dash / em-dash variants (Excel, PDFs, Word)", () => {
  assert(isNumericValue("−5")); // U+2212 minus
  assert(isNumericValue("–5")); // U+2013 en-dash
  assert(isNumericValue("—5")); // U+2014 em-dash
  assert(isNumericValue("−3.14"));
});

test("accepts an explicit plus sign, with the same rules as a minus", () => {
  for (const v of ["+1.5", "+7", "+.5", "+2.5e-3"]) assert(isNumericValue(v), v);
  for (const v of ["+", "++1", "+-1", "+007", "+1+1", "+A1"]) assert(!isNumericValue(v), v);
  eq(toNumericValue("+1.5"), 1.5);
});

test("strips NBSP / thin spaces from numeric candidates", () => {
  assert(isNumericValue("5 000")); // U+00A0 NBSP
  assert(isNumericValue("5 000")); // U+2009 thin space
  assert(isNumericValue("5 000")); // U+202F narrow NBSP
});

// ── toNumericValue / normalizeNumericString ──────────────────────────────────

suite("toNumericValue (normalise + parse)");

test("returns the same value Number() would for ASCII inputs", () => {
  eq(toNumericValue("42"), 42);
  eq(toNumericValue("-3.14"), -3.14);
  eq(toNumericValue("1e2"), 100);
});

test("converts Unicode-minus values to a real negative Number", () => {
  eq(toNumericValue("−5"), -5);
  eq(toNumericValue("–3.14"), -3.14);
});

test("parses NBSP-separated thousands", () => {
  // Build the NBSP input from escape codes so no editor / prettier pass can
  // silently normalise it to a plain ASCII space.
  const NBSP = String.fromCharCode(0x00a0);
  eq(toNumericValue("5" + NBSP + "000"), 5000);
});

test("returns NaN for non-numeric input", () => {
  assert(Number.isNaN(toNumericValue("abc")));
  assert(Number.isNaN(toNumericValue("007"))); // leading-zero ID rejected
  assert(Number.isNaN(toNumericValue("1e999"))); // overflow rejected
});

// ── computeStats ──────────────────────────────────────────────────────────────

suite("computeStats");

test("returns null for empty array", () => {
  eq(computeStats([]), null);
});

test("computes correct mean and median for odd-length array", () => {
  const s = computeStats([1, 2, 3, 4, 5]);
  approx(s.mean, 3);
  approx(s.median, 3);
  eq(s.n, 5);
  eq(s.min, 1);
  eq(s.max, 5);
});

test("computes correct median for even-length array", () => {
  const s = computeStats([1, 2, 3, 4]);
  approx(s.median, 2.5);
});

test("sd is 0 for a single-element array", () => {
  const s = computeStats([7]);
  eq(s.sd, 0);
  eq(s.sem, 0);
  eq(s.n, 1);
});

test("computes sample sd (n-1 denominator)", () => {
  // [0, 2, 4]: mean=2, variance=(4+0+4)/2=4, sd=2
  const s = computeStats([0, 2, 4]);
  approx(s.sd, 2, 1e-9);
});

test("sem equals sd / sqrt(n)", () => {
  const arr = [1, 2, 3, 4, 5];
  const s = computeStats(arr);
  approx(s.sem, s.sd / Math.sqrt(5), 1e-9);
});

test("drops non-finite samples (NaN / ±Infinity) instead of poisoning the result", () => {
  // A single non-finite value used to propagate through mean / sd / min / max.
  // Now it's filtered, so the result equals the finite subset's stats.
  const withGarbage = computeStats([1, 2, NaN, 3, Infinity, 4, -Infinity, 5]);
  const clean = computeStats([1, 2, 3, 4, 5]);
  eq(withGarbage.n, 5);
  approx(withGarbage.mean, clean.mean, 1e-12);
  approx(withGarbage.sd, clean.sd, 1e-12);
  eq(withGarbage.min, 1);
  eq(withGarbage.max, 5);
  assert(Number.isFinite(withGarbage.median), "median must be finite");
});

test("returns null when every sample is non-finite", () => {
  eq(computeStats([NaN, Infinity, -Infinity]), null);
});

// ── quartiles ─────────────────────────────────────────────────────────────────

suite("quartiles");

test("returns null for empty array", () => {
  eq(quartiles([]), null);
});

test("computes q1, median, q3 correctly", () => {
  const q = quartiles([1, 2, 3, 4, 5, 6, 7]);
  assert(q.q1 <= q.med && q.med <= q.q3, "q1 ≤ med ≤ q3");
  eq(q.n, 7);
  eq(q.min, 1);
  eq(q.max, 7);
});

test("wLo and wHi are within 1.5×IQR of the box", () => {
  const q = quartiles([1, 2, 3, 4, 5, 100]); // 100 is an outlier
  assert(q.wHi < 100, "whisker hi should exclude the outlier 100");
});

test("iqr equals q3 - q1", () => {
  const q = quartiles([1, 2, 3, 4, 5]);
  approx(q.iqr, q.q3 - q.q1, 1e-9);
});

test("drops non-finite samples so min / max / whiskers stay finite", () => {
  // sort() pushes NaN to the end, so max used to come back NaN; ±Infinity
  // poisoned the whiskers. Filtering first keeps every field finite.
  const q = quartiles([5, 1, NaN, 3, Infinity, 2, 4, -Infinity]);
  eq(q.n, 5);
  eq(q.min, 1);
  eq(q.max, 5);
  for (const k of ["q1", "med", "q3", "iqr", "wLo", "wHi"]) {
    assert(Number.isFinite(q[k]), `${k} must be finite, got ${q[k]}`);
  }
});

test("returns null when every sample is non-finite", () => {
  eq(quartiles([NaN, Infinity]), null);
});

// ── kde ───────────────────────────────────────────────────────────────────────

suite("kde");

test("drops non-finite samples so the density curve stays finite", () => {
  const pts = kde([1, 2, NaN, 3, Infinity, 4, 5], 16);
  assert(pts.length === 16, "expected nPoints density samples");
  for (const p of pts) {
    assert(
      Number.isFinite(p.x) && Number.isFinite(p.d),
      `non-finite KDE point ${JSON.stringify(p)}`
    );
  }
});

test("returns [] when every sample is non-finite", () => {
  eq(kde([NaN, Infinity, -Infinity]).length, 0);
});

// ── computeGroupStats ────────────────────────────────────────────────────────

suite("computeGroupStats");

test("returns stats for each group", () => {
  const groups = { A: ["1", "2", "3"], B: ["4", "5", "6"] };
  const stats = computeGroupStats(groups);
  eq(stats.length, 2);
  const a = stats.find((s) => s.name === "A");
  approx(a.mean, 2);
  eq(a.n, 3);
});

test("handles group with no valid numerics", () => {
  const groups = { empty: ["", "x", "y"] };
  const stats = computeGroupStats(groups);
  eq(stats[0].n, 0);
  eq(stats[0].mean, null);
});

test("ignores empty strings and non-numeric values within a group", () => {
  // "6wpi" should NOT be counted as numeric
  const groups = { mixed: ["1", "6wpi", "2", ""] };
  const stats = computeGroupStats(groups);
  eq(stats[0].n, 2);
  approx(stats[0].mean, 1.5);
});

// ── wideToLong ────────────────────────────────────────────────────────────────

suite("wideToLong");

test("converts wide format to long format with Group/Value headers", () => {
  const headers = ["ctrl", "treat"];
  const rows = [
    ["1", "4"],
    ["2", "5"],
    ["3", "6"],
  ];
  const { headers: h, rows: r } = wideToLong(headers, rows);
  eq(h, ["Group", "Value"]);
  eq(r.length, 6);
  assert(r.some((row) => row[0] === "ctrl" && row[1] === "1"));
  assert(r.some((row) => row[0] === "treat" && row[1] === "6"));
});

test("skips empty and non-numeric cells", () => {
  const headers = ["A", "B"];
  const rows = [
    ["1", ""],
    ["x", "2"],
  ];
  const { rows: r } = wideToLong(headers, rows);
  eq(r.length, 2); // only "1" and "2" are valid
});

// ── reshapeWide ───────────────────────────────────────────────────────────────

suite("reshapeWide");

test("groups rows by group column index and pivots to wide format", () => {
  // gi=0 (group), vi=1 (value)
  const rows = [
    ["ctrl", "1"],
    ["ctrl", "2"],
    ["treat", "3"],
    ["treat", "4"],
  ];
  const { headers, rows: wide } = reshapeWide(rows, 0, 1);
  assert(headers.includes("ctrl") && headers.includes("treat"), "headers should be group names");
  const ctrlCol = headers.indexOf("ctrl");
  const vals = wide.map((r) => r[ctrlCol]).filter((v) => v !== "");
  eq(vals.length, 2);
});

test("returns empty result for empty rows", () => {
  const { headers, rows } = reshapeWide([], 0, 1);
  eq(headers, []);
  eq(rows, []);
});

// ── fileBaseName ──────────────────────────────────────────────────────────────

suite("fileBaseName");

test("strips extension from a normal filename", () => {
  eq(fileBaseName("analysis1.csv", "data"), "analysis1");
});

test("strips only the last extension", () => {
  eq(fileBaseName("my.data.file.tsv", "data"), "my.data.file");
});

test("returns fallback for empty string", () => {
  eq(fileBaseName("", "scatter"), "scatter");
});

test("returns fallback for null/undefined", () => {
  eq(fileBaseName(null, "venn"), "venn");
  eq(fileBaseName(undefined, "groupplot"), "groupplot");
});

test("returns fallback for whitespace-only string", () => {
  eq(fileBaseName("   ", "aequorin"), "aequorin");
});

test("returns 'data' when fallback is omitted", () => {
  eq(fileBaseName(""), "data");
  eq(fileBaseName(null), "data");
});

test("handles filename with no extension", () => {
  eq(fileBaseName("mydata", "x"), "mydata");
});

summary();
