# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.5.0] - 2026-12-25

> Long-form release notes live in
> [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md). The entries below are summary bullets that link there.
>
> The "Point Taken" release: decimal commas and plus-signed numbers are read reliably, and the
> import banner names the columns to check; Proportions draws pies; Group Plot has plot width
> and height sliders. Statistical methods are unchanged.

### Added

- **Proportions draws pies**, one per group with a slice per outcome, a chosen number per row,
  in exports and the R script. Brackets and letters show when every pie is on one row. See
  [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md#proportions-pies).
- **Group Plot: plot width and height sliders** (50–250 % of the automatic size), in Axes &
  labels. See
  [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md#group-plot-plot-width-and-height-sliders).

### Changed

- **The decimal-comma banner names the columns to check**, those whose commas could also be
  thousands, with an example (`count (1,200 read as 1.2)`). Regression: 4 tests. See
  [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md#the-decimal-comma-banner-names-the-columns-to-check).

### Fixed

- **Decimal commas with exactly three decimals are recognised.** `0,123` was taken for
  thousands grouping, so its column was read as text. It now also settles look-alike columns
  (`1,456`) in the same file. Regression: 3 tests. See
  [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md#decimal-commas-with-exactly-three-decimals).
- **Numbers written with a plus sign (`+1.5`) are read as numbers** and no longer trigger the
  formula-injection warning. Regression: 2 tests. See
  [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md#numbers-with-a-plus-sign).
- **Proportions: the R script no longer stops on larger Fisher tables**; it retries with more
  workspace. The Methods text quotes the matching call. Regression: 2 tests. See
  [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md#proportions-r-script-and-methods-text-on-larger-fisher-tables).
- **Proportions: the n labels under the bars no longer overlap**; they tilt when space is
  tight. Regression: 3 tests. See
  [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md#proportions-overlapping-n-labels).
- **RLU timecourse: the hand-off button says "Open in Group Plot"** instead of "Open in
  Boxplot". See
  [`docs/release-notes/v2.5.0.md`](docs/release-notes/v2.5.0.md#rlu-timecourse-hand-off-button).

## [2.4.0] - 2026-11-04

> Long-form release notes live in
> [`docs/release-notes/v2.4.0.md`](docs/release-notes/v2.4.0.md). The entries below are summary bullets that link there.
>
> The "Log Book" release: Volcano reads already-log-transformed p-values and your own
> significance calls, and draws points as open circles; every tool accepts files up to 4 MB.
> Statistical results for existing files are unchanged.

### Added

- **Volcano reads p-value columns that are already log-transformed.** A "Values are" switch on
  Configure (p, −log₁₀ p or log₁₀ p) is set automatically from the values or the column name,
  with a note. Regression: 10 tests. See
  [`docs/release-notes/v2.4.0.md`](docs/release-notes/v2.4.0.md#volcano-p-value-columns-that-are-already-log-transformed).
- **Volcano draws the boundary implied by your own significance calls.** An optional column of
  calls (yes / no, + / −) colours the points and replaces the straight cutoffs with a shaded
  curve y = c / |log₂FC|, mirrored when the calls are symmetric. Regression: 13 tests. See
  [`docs/release-notes/v2.4.0.md`](docs/release-notes/v2.4.0.md#volcano-the-boundary-implied-by-your-own-significance-calls).
- **Volcano points can be filled or open circles**, with or without colour / size mapping, in
  exports and the R script. Regression: 5 tests. See [`docs/release-notes/v2.4.0.md`](docs/release-notes/v2.4.0.md#volcano-filled-or-open-points).

### Changed

- **Files up to 4 MB** (was 2 MB), with the warning above 2 MB. See
  [`docs/release-notes/v2.4.0.md`](docs/release-notes/v2.4.0.md#files-up-to-4-mb).
- **A bare `+` or `-` is no longer flagged as formula injection**; longer sign-led cells still
  are. Regression: 1 test. See
  [`docs/release-notes/v2.4.0.md`](docs/release-notes/v2.4.0.md#a-bare--or---is-not-flagged-as-formula-injection).

## [2.3.0] - 2026-11-02

> Long-form release notes live in
> [`docs/release-notes/v2.3.0.md`](docs/release-notes/v2.3.0.md). The entries below are summary bullets that link there.
>
> The "Consistency" release: one set of controls across tools, Proportions reading one row per
> observation, and the statistics summary under the plot in three more tools. Statistical results
> are unchanged.

### Added

- **Proportions reads one row per observation.** The tool counts the rows; pick the group,
  outcome and optional count columns in Configure. Regression: 8 tests. See
  [`docs/release-notes/v2.3.0.md`](docs/release-notes/v2.3.0.md#proportions-reads-one-row-per-observation).
- **Statistics summary under the plot** in Proportions, qPCR and Line Plot (which also gains
  "Show ns"). Regression: 10 tests. See
  [`docs/release-notes/v2.3.0.md`](docs/release-notes/v2.3.0.md#statistics-summary-under-the-plot-in-proportions-qpcr-and-line-plot).

### Changed

- **One set of controls across tools.** Checkboxes for on / off settings, one "(recommended)"
  test picker, column cards in every Configure step, icons instead of emoji, RLU plot on the
  canvas. Regression: 1 test. See [`docs/release-notes/v2.3.0.md`](docs/release-notes/v2.3.0.md#one-set-of-controls-across-tools).

### Fixed

- **qPCR Configure no longer gets stuck** after switching between "Control group" and "Reference
  genes only", and lists what still blocks the plot. Regression: 4 tests.
- **Methods popover stays on screen**; no doubled "Statistics" heading; table cells no longer
  break mid-value; Venn legend names in dark text; the landing lists `stats.txt`. Regression: 5
  tests. See [`docs/release-notes/v2.3.0.md`](docs/release-notes/v2.3.0.md#-fixed).

## [2.2.1] - 2026-11-01

> Long-form release notes live in
> [`docs/release-notes/v2.2.1.md`](docs/release-notes/v2.2.1.md).
>
> The "Quick Spin" release: Line Plot, Heatmap and Volcano no longer stall on large files.
> Charts and statistics are identical to v2.2.0.

### Changed

- **Faster on large files, with identical results.** Line Plot's power search is a binary search
  run only for an expanded x row or the report; Heatmap clustering caches nearest neighbours;
  Volcano label placement queries a grid. Regression: 11 tests. See
  [`docs/release-notes/v2.2.1.md`](docs/release-notes/v2.2.1.md#faster-on-large-files-with-identical-results).

## [2.2.0] - 2026-10-29

> Long-form release notes live in
> [`docs/release-notes/v2.2.0.md`](docs/release-notes/v2.2.0.md). The
> entries below are summary bullets that link there.
>
> The "Clean Wells" release: a fill-in Excel template and keep / drop choices for noisy technical
> replicates in qPCR, plus plainer mapping and column-role boxes across tools. Charts and
> statistics are unchanged unless you drop wells.

### Added

- **qPCR Excel template.** The upload step offers a fill-in .xlsx (How to fill / Data / Example),
  built in the browser in English or French. Regression: 14 tests. See
  [`docs/release-notes/v2.2.0.md`](docs/release-notes/v2.2.0.md#qpcr-fill-in-excel-template).
- **qPCR flagged replicates.** Each technical-replicate set with SD > 0.5 cycles can keep all
  wells, drop its outlier well or drop the whole set; exclusions reach the statistics, report,
  R script and Methods text. Regression: 7 tests. See
  [`docs/release-notes/v2.2.0.md`](docs/release-notes/v2.2.0.md#qpcr-keep-or-drop-flagged-technical-replicates).

### Changed

- **Mapping and column-role boxes.** Scatter / Volcano mapping boxes are plain sidebar sections
  with a glyph and a detected-type tag; the Configure-step role cards in Group Plot, Line Plot,
  RLU Timecourse and Volcano are plain panels. See
  [`docs/release-notes/v2.2.0.md`](docs/release-notes/v2.2.0.md#plainer-mapping-and-column-role-boxes).
- **Smaller control fixes.** Heatmap border width as a −/+ box; Venn list row deselects on a
  second click (regression: 1 test); RLU sample selection on its own row; tighter landing steps.
  See [`docs/release-notes/v2.2.0.md`](docs/release-notes/v2.2.0.md#smaller-fixes-to-controls).

## [2.1.0] - 2026-10-23

> Long-form release notes live in
> [`docs/release-notes/v2.1.0.md`](docs/release-notes/v2.1.0.md). The
> entries below are summary bullets that link there.
>
> The "Tidy Up" release: drag-and-drop reordering, Group Plot without its Output step, an
> easier-to-find statistics strip, and SVG exports with every element named for Inkscape.
> Charts and statistics are unchanged.

### Added

- **Drag and drop to reorder.** Lists that reorder with ↑ / ↓ (Group Plot's filter step,
  Proportions, qPCR group order) also reorder by dragging a row by its grip. See
  [`docs/release-notes/v2.1.0.md`](docs/release-notes/v2.1.0.md#drag-and-drop-to-reorder).

### Changed

- **Group Plot: no Output step.** The long and wide data CSVs are in the plot step's "More" menu;
  long is one file, wide is split per facet / subgroup. See
  [`docs/release-notes/v2.1.0.md`](docs/release-notes/v2.1.0.md#group-plot-no-more-output-step).
- **Statistics strip.** The folded "Statistics" strip shows its label as a blue button. See
  [`docs/release-notes/v2.1.0.md`](docs/release-notes/v2.1.0.md#statistics-strip-is-easier-to-find).

### Fixed

- **SVG exports.** Every exported element sits in a uniquely named group for Inkscape (qPCR's
  per-gene brackets and letters, Heatmap overlays, Group Plot pies, chart backgrounds).
  Regression: 10 e2e tests. See
  [`docs/release-notes/v2.1.0.md`](docs/release-notes/v2.1.0.md#svg-exports-every-element-in-a-named-group).

## [2.0.0] - 2026-10-21

> Long-form release notes live in
> [`docs/release-notes/v2.0.0.md`](docs/release-notes/v2.0.0.md). The
> entries below are summary bullets that link there.
>
> The "Fresh Coat" release: a redesign of everything around the figures (landing page, one app
> bar, a controls | figure | statistics workspace in every plot tool). Charts and statistics are
> byte-identical to v1.12.0.

### Added

- **Statistics on demand.** In Group Plot, Line Plot, Scatter, qPCR, Proportions and RLU
  Timecourse the statistics column starts folded into a "Statistics" strip and opens on click;
  the choice is remembered per tool and marks on the plot keep working. See
  [`docs/release-notes/v2.0.0.md`](docs/release-notes/v2.0.0.md#statistics-on-demand).
- **Group Plot: optional outlier marks.** With points shown, "Mark outliers in black" (on by
  default) can drop the black dot over each outlier.

### Changed

- **New look.** Space Grotesk headings, IBM Plex Sans text, Plex Mono numbers (all
  self-hosted); a cool grey ground with one deeper blue for actions, links, the current step and
  focus; chosen options are dark pills. See [`docs/release-notes/v2.0.0.md`](docs/release-notes/v2.0.0.md#new-look).
- **One app bar for every tool.** Home, tool switcher, steps, file name, Start over, a "More"
  menu (PNG, CSV, tables, Σ sums), "Download SVG", settings, theme, language, feedback; one row
  down to 1100 px. See [`docs/release-notes/v2.0.0.md`](docs/release-notes/v2.0.0.md#one-app-bar-for-every-tool).
- **Workspace in every plot tool.** Controls as remembered tabs, the figure on a canvas with
  quick options above it, statistics in their own column. See
  [`docs/release-notes/v2.0.0.md`](docs/release-notes/v2.0.0.md#workspace-in-every-plot-tool).
- **Group Plot: one list to keep, rename and order values** in the filter step, in qPCR's style;
  rows stay in place when unticked or renamed. See
  [`docs/release-notes/v2.0.0.md`](docs/release-notes/v2.0.0.md#group-plot-one-list-to-keep-rename-and-order-values).
- **qPCR: collapsible statistics** per gene, stars still visible; "Why the tests use ΔCt"
  opens on click.
- **New landing page** with Group Plot's real example output, the four steps, tools grouped by
  question, the calculators, the benchmark count and a citation footer; on phones it opens on
  the calculators. See [`docs/release-notes/v2.0.0.md`](docs/release-notes/v2.0.0.md#landing-page).
- **Calculators, Benchmark and Privacy** on the new chrome; 44 px touch targets on phones.
- **Dark mode, French and accessibility pass**: accessible names, landmarks and headings,
  visible focus in dark mode, readable accent text in both themes, remaining English strings
  translated. See [`docs/release-notes/v2.0.0.md`](docs/release-notes/v2.0.0.md#dark-mode-french-and-accessibility).

### Fixed

- **"per group" in French.** The replication-planning sample size is now translated.

## [1.12.0] - 2026-10-20

> Long-form release notes live in
> [`docs/release-notes/v1.12.0.md`](docs/release-notes/v1.12.0.md). The
> entries below are summary bullets that link there.
>
> The "Hand in Hand" release: Group Plot's composition pies go to Proportions, Proportions
> compares groups with a control, box styling in Group Plot, and more reliable hand-offs
> between tools.

### Added

- **Composition pies → Proportions.** With composition pies on, Group Plot sends the pie counts
  (observations of each colour-by class per group) to Proportions for Fisher / χ² tests: one
  table per facet, groups labelled `facet.subgroup.group`. See
  [`docs/release-notes/v1.12.0.md`](docs/release-notes/v1.12.0.md#-added).
- **Proportions: compare with a control.** Pairwise comparisons can test each group against one
  control group only (k − 1 Fisher tests, adjusted over those) instead of every pair; the report,
  R script and Methods text follow. Matches R `fisher.test` + `p.adjust`.
- **Group Plot: box styling.** Under Shape & fill, boxes can have square corners, and the box
  outline can be drawn in a custom colour (e.g. black) instead of the group colour; the median
  line and violin edge follow it.

### Fixed

- **Inter-tool hand-off.** A mounted tool no longer deletes a hand-off meant for another tool;
  undelivered hand-offs now expire after 30 s instead.
- **Hand-off with Plöttr open in two tabs.** "Open in Group Plot / Proportions / UpSet" now
  always lands in the tab you clicked it in; a copy of the target tool open in another tab could
  previously grab the data. All three routes share one receiver. See
  [`docs/release-notes/v1.12.0.md`](docs/release-notes/v1.12.0.md#-fixed).

## [1.11.0] - 2026-10-18

> Long-form release notes live in
> [`docs/release-notes/v1.11.0.md`](docs/release-notes/v1.11.0.md). The
> entries below are summary bullets that link there.
>
> The "By the Book" release: Proportions & counts and qPCR tools, a ready-to-copy
> Methods paragraph in every stats panel, statistics that follow R's defaults, and
> fixes for large files, decimal commas and large x values.

### Added

- **Methods text.** A "📝 Methods" button in every stats panel (Group Plot, RLU, Line Plot, qPCR,
  Scatter, Proportions, UpSet) and on the Heatmap shows a ready-to-copy paragraph for a paper's
  methods section: the tests that actually ran (exact or approximate p), post-hocs, corrections,
  sample sizes, what the chart shows, the Plöttr version and the equivalent R calls. English and
  French; no references are added. See
  [`docs/release-notes/v1.11.0.md`](docs/release-notes/v1.11.0.md#-added).
- **qPCR relative expression tool.** Paste raw Ct values (long or wide) to get 2^−ΔΔCt or
  efficiency-corrected (Pfaffl) fold changes with several reference genes combined by
  geometric mean, efficiencies typed or from a standard curve, and QC for undetermined wells,
  noisy technical replicates and reference stability (geNorm M). Statistics run on ΔCt with the
  Group Plot engine (never on fold changes).
- **qPCR: no-calibrator mode and error-bar choice.** "Normalise to: Reference genes only" plots
  2^−ΔCt (expression relative to the reference genes, no group set to 1) instead of a fold
  change vs a control; statistics are unchanged. Error bars can be SEM, SD, 95 % CI or none.
  A "Calibrator column" switch hides the control's bar (always 1): its comparisons become
  "vs control" stars above each bar, with a footnote; brackets between other groups stay.
- **qPCR display options.** Box plots, horizontal orientation, a fixed axis range shared by
  every gene panel (typed in fold-change units), an editable axis title, point size / spread
  and fill opacity — directly in the qPCR tool, which no longer sends data to Group Plot.
- **Example input tables in the How-to.** The Proportions and qPCR How-to panels now show
  small example tables of the expected input (counts table; qPCR long and wide layouts).
- **Proportions & counts tool.** For counted outcomes (% germination, % colonised
  plants, phenotype classes) instead of t-tests on percentages: paste a counts table to get
  % with Wilson 95 % CIs, proportion / stacked / mosaic bars, Fisher's exact or χ² test
  (chosen by Cochran's rule), Holm-corrected pairwise Fisher tests, and goodness of fit to
  ratios such as 3:1 or 9:3:3:1. Exports CSV, a stats report and an R script; validated
  against R (69 new benchmark comparisons).
- **Heatmap outlier-skew alert.** When a few cells (≤ 2 %) stretch the colour scale so the
  rest of the matrix uses less than half of it, a warning offers to exclude exactly those
  outliers. Clipped colourbar ends read "≥ max (n=…)" / "≤ min (n=…)", and the R export
  colours clipped cells with the end colours instead of grey. The sample dataset includes
  three outlier spikes to demonstrate this.
- **Heatmap colour-range histogram.** The Colour scale section shows the value distribution
  (outliers in a broken-axis stub) with draggable Min / Max handles and Full / Outliers /
  1–99 % / 5–95 % presets; "Full" replaces "Auto from data". The distribution is also drawn
  beside the figure's colourbar, with a caption giving its scale (toggle: "Distribution
  in legend").

### Changed

- **Heatmap diverging palettes keep their neutral colour at 0.** Each side of 0 now gets
  its own colour slope (two-slope map), so Min and Max can be set independently — e.g.
  −2 … +8, or 0 … 8 — and 0 always keeps the white/grey midpoint. The colourbar marks 0,
  and the R export uses the same mapping. Lopsided ranges on diverging palettes render
  differently from before.
- **One export bar, in the same place in every tool.** On the plot step the page header is now
  slim and stays pinned while you scroll: a one-line step breadcrumb, then every download
  (SVG / PNG / CSV / R …) and Start over, which now asks for a second click. Heatmap's SVG /
  PNG buttons moved there from the plot card; stats-panel reports stay in their panel.
- **Charts display at their true size** (shrinking only when the window is narrower), so text
  sizes match across tools; Proportions and qPCR tick labels default to 11 like the rest.
- **Stats panels lead with the result.** The test's result line comes first, in bold; the
  "why this test" reasoning folds into a "Why this test?" disclosure.
- **Rank tests use R's exact p-values on small samples.** Mann-Whitney (both n < 50), Spearman
  (n ≤ 1290) and Kendall (n < 50) without ties now report the exact p that `wilcox.test` /
  `cor.test` give by default, instead of the normal / t approximation (up to 2× different at
  n ≤ 6). Ties keep the approximation. R-script exports drop `exact = FALSE`. See
  [`docs/release-notes/v1.11.0.md`](docs/release-notes/v1.11.0.md#statistics-now-follow-rs-defaults).
- **Correlation power matches `pwr::pwr.r.test`.** The calculator was a plain Fisher-z
  approximation, off by up to ~20 power points at n ≤ 8.
- **Welch effect size is R's unpooled Cohen's d.** With Welch's t, the replication-planning
  effect size is now `effectsize::cohens_d(pooled_sd = FALSE)` — √((s₁² + s₂²)/2) with a
  Welch-df CI — instead of d_av ((s₁ + s₂)/2) with a pooled-df CI.
- **Normal and noncentral-t distributions are ports of R's `pnorm` / `pt`.** z-based p-values
  and power now match R to ~1e-15 (were ~1e-7), and Cohen's d CIs stay exact at very large
  effects (they drifted up to 3 % at d ≥ 12).

### Fixed

- **Large files no longer fail silently.** Uploads past ~125,000 values did nothing in Group
  Plot, Proportions, qPCR and other tools (a JavaScript argument-limit crash). Regression: 6 tests.
  See [`docs/release-notes/v1.11.0.md`](docs/release-notes/v1.11.0.md#-fixed).
- **Calculators accept decimal commas.** Molarity read "1,5" as 1; it now reads 1.5. Power's
  list fields accept "10,5; 12; 15" (semicolons between values when decimals use commas).
- **Scatter regression line stays correct for large x** (genomic positions, timestamps): the
  slope was wrong from x ≈ 10⁷ and meaningless for epoch times. Now matches R's `lm`.
- **Heatmap clustering with missing cells** scales Euclidean / Manhattan distances like R's
  `dist()`, so rows with gaps no longer look closer than they are; the correlation R export
  uses pairwise-complete rows.
- **A stray opening quote** (e.g. `"Col-0`) no longer turns the rest of a CSV into one cell.
- **Axis ticks no longer hang the tab** on values ≳ 10¹⁶ with a small range.
- **Kendall τ on large data** runs in O(n log n): 100k points take ~0.1 s instead of ~35 s.
- **Imported settings files** must give hex colours and known palette names.
- **Sidebars no longer open scrolled down.** Sections that start expanded scrolled the sidebar
  on load, hiding its top (e.g. Group Plot's downloads); Heatmap's sidebar now stays in view
  too.
- **Heatmap**: the palette menu uses the app's dropdown style, and the outlier warning shows
  once (above the plot) instead of twice.

## [1.10.0] - 2026-09-17

> Long-form release notes live in
> [`docs/release-notes/v1.10.0.md`](docs/release-notes/v1.10.0.md). The
> entries below are summary bullets that link there.
>
> The "Vanishing Point" release: a fourth Aequorin calibration method for
> labs that report relative rundown rather than absolute [Ca²⁺], plus a pair
> of small-number display fixes so its near-zero values don't get crushed to
> an uninformative "0" on the axis.

### Added

- **L/Lmax (fractional rate) calibration for the Aequorin tool.** A fourth
  calibration option alongside Allen & Blinks / Hill / generalised Allen &
  Blinks: `k(t) = L(t) / Σₜᵉⁿᵈ L`, the classical fractional luminescence rate
  against the remaining light integral. Needs no Kr/Ktr/Kd/n parameters and
  plots on a dimensionless axis instead of [Ca²⁺]. See
  [`docs/release-notes/v1.10.0.md`](docs/release-notes/v1.10.0.md#-added).

### Fixed

- **Aequorin auto Y-axis range collapsed to zero for small-magnitude data.**
  The auto-range padding always rounded to a fixed 2 decimal places, which
  crushed sub-0.1 values (e.g. the new L/Lmax fractional rate, which lives
  in [0,1]) to an indistinguishable 0.00/0.00 range, forcing manual axis
  entry. Rounding precision now scales with the data's own magnitude.
- **Aequorin Y-axis tick labels showed "0" for small-magnitude data.** Same
  root cause as above, on the tick-label formatter this time: values under
  0.01 now render in exponential notation (e.g. `1.5e-2`) instead of a
  fixed one-decimal `toFixed(1)`, matching the convention already used by
  the scatter tool's axis ticks. See
  [`docs/release-notes/v1.10.0.md`](docs/release-notes/v1.10.0.md#-fixed).

## [1.9.3] - 2026-09-12

> Long-form release notes live in
> [`docs/release-notes/v1.9.3.md`](docs/release-notes/v1.9.3.md). The entries
> below are summary bullets that link there.
>
> The "Dash & Dot" release: every group in a Line Plot chart can now carry its
> own line style and point marker, not just its colour, so figures stay
> distinguishable in print or grayscale. Group Plot's significance letters
> also got a correctness fix for charts with an empty condition.

### Added

- **Per-group line style and point shape in Line Plot.** Each group's row in
  the Groups sidebar section now has a line-style picker (solid / dashed /
  dotted) and a point-shape picker (circle / square / triangle / diamond)
  alongside the existing colour swatch, plus a toggle for filled vs. open
  markers. The legend and exported SVG/PNG reflect the chosen style. See
  [`docs/release-notes/v1.9.3.md`](docs/release-notes/v1.9.3.md#-added).

### Fixed

- **Group letters / brackets land on the right box when a condition has no data.**
  In the Group Plot stats panel, conditions with fewer than two values are
  excluded from testing, but they are still drawn. The compact-letter-display
  labels (and significance brackets) were indexed against only the tested
  conditions, so an empty condition in the middle shifted every letter one box
  to the left. Annotations are now projected onto the full displayed-group
  ordering, leaving the untested conditions blank. See
  [`docs/release-notes/v1.9.3.md`](docs/release-notes/v1.9.3.md#-fixed).

## [1.9.2] - 2026-06-19

> Long-form release notes live in
> [`docs/release-notes/v1.9.2.md`](docs/release-notes/v1.9.2.md). The entries
> below are summary bullets that link there.
>
> The "Fine Print" release: the R cross-validation benchmark now uses
> tolerances calibrated to its real agreement with R (tightened 4–8 orders of
> magnitude) and reports normal- vs log-space deltas in separate columns;
> "Send feedback" opens an in-app dialog instead of a dead `mailto:`; and the
> chart "Text size" slider scales every label.

### Changed

- **Benchmark tolerances calibrated to observed agreement.** The R
  cross-validation suite replaced its single absolute 5e-3 bar (4–8 orders
  looser than reality) with three measured tiers — 1e-7 on test statistics and
  point estimates, 1e-5 on Cohen's d CIs, 1e-3 on Tukey HSD CI bounds — and the
  absolute p-value tolerance dropped 5e-3 → 1e-5. All 524 comparisons still
  pass. See [`docs/release-notes/v1.9.2.md`](docs/release-notes/v1.9.2.md#benchmark-tolerances-calibrated-to-observed-agreement).
- **Benchmark report splits normal-space and log-space deltas.** The single
  "|Δ|" column mixed absolute differences with deep-tail log-ratios; it is now
  distinct `|Δ|` and `|Δ ln p|` columns with both maxima in the summary, and the
  SciPy counts format deterministically so the page no longer drifts on
  regeneration. See [`docs/release-notes/v1.9.2.md`](docs/release-notes/v1.9.2.md#benchmark-report-separate-normal-space-and-log-space-delta-columns).
- **"Send feedback" opens an in-app dialog instead of a blind `mailto:`.** Users
  without a mail client previously saw nothing happen; the dialog now offers the
  mailto plus copy-to-clipboard for the address and message, and is
  keyboard-accessible. See [`docs/release-notes/v1.9.2.md`](docs/release-notes/v1.9.2.md#send-feedback-opens-an-in-app-dialog).
- **"Text size" slider scales all chart text.** The control (Group Plot,
  Scatter, Line Plot, RLU, Volcano) now scales axis labels, title, and subtitle
  too — not just tick values — and is relabelled "Text size" / "Taille du
  texte". See [`docs/release-notes/v1.9.2.md`](docs/release-notes/v1.9.2.md#text-size-slider-scales-all-chart-text).

## [1.9.1] - 2026-06-16

> Long-form release notes live in
> [`docs/release-notes/v1.9.1.md`](docs/release-notes/v1.9.1.md). The entries
> below are summary bullets that link there.
>
> The "True Colours" release: a custom regression-line colour in Scatter no
> longer snaps back to red when you change the line width, and the same
> stale-state class of bug is hardened across the colour and reference-line
> controls in four tools.

### Fixed

- **Scatter: changing the regression line width no longer reverts its colour.**
  After picking a custom trend-line colour, adjusting the width snapped the
  colour back to the default red. The width slider is a `React.memo`'d control
  that retains its first `onChange` closure; the regression setter captured a
  stale `regression` snapshot and replayed the old colour. The setter now merges
  into current state via a functional updater, and the same stale-snapshot
  pattern was hardened in the per-series/category colour and reference-line
  setters across scatter, boxplot, lineplot, and venn so they can't regress the
  same way. See [`docs/release-notes/v1.9.1.md`](docs/release-notes/v1.9.1.md#-fixed).

## [1.9.0] - 2026-06-11

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md). The entries
> below are summary bullets that link there.
>
> The "Audible" release: the heatmap and volcano plot expose their data as a
> keyboard- and screen-reader-readable table, sliders and colour pickers
> announce what they control, and chart descriptions translate — plus a path-
> traversal fix on export filenames, colour-blind-safe colormap markers, a
> reload guard for in-progress data, and a tick label-size slider on five tools.

### Security

- **Export filenames are sanitised against path traversal (Zip Slip).** A
  user-supplied label embedded in an export name (an aequorin condition, a
  boxplot facet value) could contain `/`, `\`, or `..` and escape the chosen
  folder or `.zip` root on extraction. All save paths strip path separators,
  control characters, and leading dots at one chokepoint in `_core/download.ts`,
  and `buildZip` re-sanitises every entry name as defence-in-depth. See
  [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md#-security).

### Added

- **Keyboard / screen-reader access to heatmap & volcano data.** Both charts
  render as a single SVG image with no per-value DOM, so keyboard and
  screen-reader users had no way to read individual cell/point values. Each now
  offers a collapsible "Show values as table" disclosure — a semantic `<table>`
  with `scope`-ed headers (heatmap: the matrix in display order; volcano: each
  point's label, log₂FC, p-value, significance class). Capped for very large
  data with a note, fully translated. See
  [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md#-added).
- **Colour-blind-safe markers on continuous colormaps.** The heatmap and scatter
  colormap pickers now flag colour-blind-safe schemes with 👁 (matching the
  discrete-palette picker) and a short legend, so users can avoid the one rainbow
  scheme (`spectral`) that relies on red–green discrimination. Defaults unchanged
  (viridis, already CB-safe). See
  [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md#-added).
- **Reload guard for in-progress data.** Plot data lives only in browser memory,
  so a reflexive reload or tab-close silently discarded a loaded dataset and the
  plot tuned on it. The plot tools now raise the browser's "Leave site?"
  confirmation once a dataset is loaded; tool-to-tool navigation inside the app
  is unaffected. See
  [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md#-added).
- **Tick label-size control.** Group Plot, Scatter, Line Plot, RLU time-course
  and Volcano now expose a "Tick label size" slider (in the style panel for
  Volcano), scaling x/y tick value text from 11 px up to 22 px; x-axis labels
  nudge down and the left margin widens to fit big y-tick numbers (e.g.
  uncalibrated RLU). See
  [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md#-added).

### Fixed

- **Heatmap & volcano chart descriptions now translate.** The `role="img"`
  title/description and per-group `aria-label`s (matrix dimensions, row/column
  groups, per-class point counts) were hard-coded English with English-only
  pluralisation, so a French screen-reader user heard the wrong language. They
  now come from the i18n catalogues with `Intl.PluralRules` plurals in both
  locales. See
  [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md#-fixed).
- **Heatmap clustering no longer freezes the tab on huge matrices.** Clustering
  runs on the main thread, and a pathological-but-legal CSV (under the 2 MB
  ingest limit) could lock the tab for minutes. It's now capped per axis by mode,
  matched to measured cost: hierarchical (O(N³)) at **2,000** observations,
  k-means (near-linear) at **10,000**; above the cap the axis falls back to file
  order with a note. Realistic heatmaps (the bundled demo is 500×6) are
  unaffected. See
  [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md#-fixed).
- **Sliders and colour pickers are now labelled for screen readers.** Every
  range slider (`SliderControl`) associates its visible label via
  `aria-labelledby` (announcing e.g. "Point size", not "slider"); every colour
  picker (`ColorInput`) gives its swatch and hex field an `aria-label` (the
  group/series/role name, or a translated "Color" fallback). Threaded through the
  per-group, per-set, and per-condition editors across all eight plot tools. See
  [`docs/release-notes/v1.9.0.md`](docs/release-notes/v1.9.0.md#-fixed).

## [1.8.1] - 2026-06-10

> Long-form release notes live in
> [`docs/release-notes/v1.8.1.md`](docs/release-notes/v1.8.1.md). The entries
> below are summary bullets that link there.
>
> The "Zip it" release: multi-file downloads no longer scatter across folders,
> and large exports come down as a single in-browser `.zip`.

### Fixed

- **Multi-file downloads no longer scatter.** Saving several files at once
  (faceted SVG/PNG exports, per-region Venn CSVs, UpSet intersection CSVs,
  per-set stats reports) prompted once for a location and then silently dropped
  the rest into the default Downloads folder on recent Chromium/Windows — only
  the first file's save dialog held the user gesture. Now two or three files ask
  once for a destination folder (`showDirectoryPicker`) and write every file
  there, **more than three are bundled into a single in-browser `.zip`** (no new
  dependency), and single-file saves keep the familiar Save As dialog. See
  [`docs/release-notes/v1.8.1.md`](docs/release-notes/v1.8.1.md#-fixed).

## [1.8.0] - 2026-06-09

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md). The
> entries below are summary bullets that link there.
>
> The "Sentinel" hardening release: a strict Content-Security-Policy now
> backs every page, a pasted-CSV XSS hole is closed, the last English-only
> surfaces (privacy / data-flow page, SPA topbar chrome, landing toggle) are
> localized EN/FR, Venn / UpSet selection is keyboard-reachable, and two
> statistical deep-tail bugs (non-finite samples, Kruskal-Wallis p underflow)
> are fixed.

### Added

- **Content-Security-Policy on every page.** Each static page carries a strict
  `<meta http-equiv="Content-Security-Policy">` (`script-src 'self'` +
  per-inline-script `'sha256-…'`, no `'unsafe-inline'`), so the browser refuses
  injected inline handlers — a defence-in-depth backstop to the XSS escaping
  fix. Synced by `scripts/csp-sync.js`, drift-guarded by `tests/csp.test.js`.
  See [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-added).

### Fixed

- **DOM XSS via pasted-CSV column headers.** A non-numeric header pasted into
  Group Plot was interpolated into hints via `dangerouslySetInnerHTML` without
  escaping (`<img src=x onerror=…>` could run script). A new HTML-escaping
  translate variant (`tHtml` / `ttHtml`) now backs every interpolating site.
  (regression: 5 tests) See
  [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).
- **Privacy / data-flow page now localized (EN/FR).** `privacy.html` — chrome,
  the whole data-flow SVG diagram (labels, `<title>` / `<desc>`, guard
  `aria-label`s), trust cards, self-host block, footer — now routes through a
  new `privacy` i18n catalog, with an EN/FR toggle, no-FOUC `<html lang>`, and a
  `?lang=` cross-page push. `applyStaticI18n` gained `data-i18n-aria` + SVG
  support. (`benchmark.html` stays English — generated report.) See
  [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).
- **SPA topbar chrome now localized (EN/FR).** Home / theme-toggle titles, the
  "Send feedback" button + its entire prefilled mailto draft, the lazy-chunk
  loading / stuck-fetch messages, and the landing placeholder now route through
  the shell catalog (with the mailto layout recomputed from the translated
  text). See [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).
- **Landing-page theme-toggle hover now localized (EN/FR).** The light / dark
  toggle's hardcoded English `title` / `aria-label` now reads from the `landing`
  catalog and re-renders on `plottr-lang-change`. See
  [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).
- **More UI strings now localized (EN/FR).** The Venn intersection table +
  item-list panel, the Power calculator's `e.g.` placeholders, and the shared
  discrete-palette tooltips / picker title now route through the catalogs; also
  a French typo fix ("click" → "clic"). See
  [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).
- **Keyboard access to Venn / UpSet selection.** The Venn table rows + SVG
  regions and the UpSet bars are now focusable `role="button"` targets with
  `Enter` / `Space` activation and `aria-pressed` state — previously mouse-only.
  Verified with new Playwright e2e. See
  [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).
- **Descriptive stats no longer corrupt on non-finite input.** `computeStats`,
  `quartiles`, and `kde` drop `NaN` / `±Infinity` samples before reducing,
  instead of letting one poison the mean / SD / min / max / whisker / KDE curve.
  (regression: 6 tests) See
  [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).
- **Kruskal-Wallis p-value no longer underflows to 0.** Computed directly via a
  new `chi2cdf_upper` (regularized upper incomplete gamma) instead of
  `1 - chi2cdf(H, df)`, which floored to `0` in the χ² deep tail. (regression: 5
  tests) See [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).
- **Landing toggles now match in size.** The language toggle (previously
  `width: auto`, ~34px) now shares the theme toggle's 40×40px footprint. See
  [`docs/release-notes/v1.8.0.md`](docs/release-notes/v1.8.0.md#-fixed).

## [1.7.1] - 2026-06-08

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md). The
> entries below are summary bullets that link there.
>
> The localization release: Plöttr is now fully bilingual (English ·
> French) across chrome, all tools, both calculators, the landing page,
> chart labels, and the stats rationale — plus a rebuilt landing page,
> refreshed accent UI, self-hosted fonts, and accessible toggles.

### Added

- **Full English · French localization.** A zero-dependency i18n layer
  (`plottr-lang` + BroadcastChannel + no-FOUC `<html lang>`, code-split
  per-tool catalogs) makes the entire app bilingual: chrome, all eight plot
  tools, both calculators, the static landing, chart titles/descriptions, and
  the stats panels — with an EN/FR toggle beside the theme button. See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-added).
- **Bilingual test-selection rationale.** The Welch-by-default explanation and
  scatter's correlation rationale follow the UI language, rebuilt on the
  component tier from the kernel's structured diagnostics (the kernel keeps
  canonical English for tests + exports). See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-added).
- **Drag-to-window on the RLU timecourse plot** — drag across the chart to set
  the X window, with a **Clear** button to reset. See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-added).
- **Self-hosted display + mono typefaces** (Fraunces + IBM Plex Mono, vendored
  as woff2) — zero third-party font requests at runtime. See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-added).
- **Landing-page footer** — Cite (Zenodo DOI) · GitHub · MIT · "cross-checked
  vs R + SciPy", self-contained. See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-added).

### Changed

- **Accessible, unified segmented toggles** — a shared `SegToggle` /
  `OnOffToggle` replaces the hand-rolled per-tool toggles, adding `aria-pressed`
  - focus-visible / disabled styling. No visual change. See
    [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-changed).
- **UI consistency pass — copy & symbols** — aligned tool names across header /
  registry / How-to and proper subscripts (`log₂`, `−log₁₀`) in Volcano. See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-changed).
- **Refreshed UI language across the app** — chrome accent moves to Plöttr blue
  (`#648fff`) via `theme.css` tokens, with accessible press-target contrast. See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-changed).
- **Rebuilt landing page** — two-column hero with a live boxplot specimen, a
  bold tool-tile grid, and a reduced-motion-gated page-load animation. See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-changed).
- **Editorial tool shells** — per-tool accent colours on topbar / upload icons
  (central `TOOL_ACCENT` map); chart output untouched (16 snapshots unchanged).
  See [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-changed).

### Fixed

- **Landing language + theme toggles no longer touch** — 6 px gap to match the
  topbar. See [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-fixed).
- **Language toggle shows the language it switches _to_** (EN while French is
  active, and vice-versa). See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-fixed).
- **Upload-screen info hint shows a real (themed SVG) info icon.** See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-fixed).
- **Venn → UpSet handoff link no longer 404s** on middle / ctrl-click (now
  targets `#/upset`). See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-fixed).
- **Power calculator effect-size badge adapts to dark mode.** See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-fixed).
- **RLU timecourse legend no longer clips long condition names.** See
  [`docs/release-notes/v1.7.1.md`](docs/release-notes/v1.7.1.md#-fixed).

## [1.7.0] - 2026-06-01

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md). The
> entries below are summary bullets that link there.
>
> A robustness-and-export-safety release: a plot-height slider for
> Aequorin, hardened export/ingest paths, and two statistics edge-case
> fixes.

### Added

- **Aequorin — "Plot height" slider** under the Style tile, adjusting the
  curve plot's aspect ratio (250–800 px against a fixed 800 px width,
  default 420) for multi-panel figures; the faceted view scales
  proportionally. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-added).
- **Module-layering CI gate** — the four-tier rule from
  `docs/architecture.md` §3 is now mechanically enforced by
  `dependency-cruiser` via `npm run lint:boundaries`. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-added).

### Changed

- **All chart roots wrapped in `React.memo`** so they skip re-render on
  shallow-equal props. Chart output byte-identical; all 16 SVG snapshot
  baselines unchanged. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-changed).
- **Scatter — `uniqueVals` numeric sort uses decorate-sort-undecorate**
  (`parseFloat` once per value, not twice per comparison). No behaviour
  change. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-changed).
- **Molarity calculator — batch-paste rejects data over 2 MB**, matching
  the `FILE_LIMIT_BYTES` ingest policy of every other surface. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-changed).

### Fixed

- **Aequorin — calibrated-CSV export sanitises and quotes cells**, routed
  through the shared `downloadCsv` (fixes CSV formula-injection and
  comma/quote/newline row corruption). See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-fixed).
- **Scatter — large datasets no longer crash the chart.** Auto axis-range
  and colour/size mapping replaced `Math.min/max(...vals)` (which threw
  `RangeError` past ~125k points) with a single linear pass. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-fixed).
- **Box/Group, Line, and Aequorin exports — opaque full-canvas
  background.** Added an `id="background"` rect so exported SVG matches
  the PNG. 12 SVG snapshot baselines updated (background group only). See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-fixed).
- **Power calculator — one-tailed power uses the effect _magnitude_**, so
  a negative Cohen's d or correlation no longer returns power ~0. Matches
  R's `pwr`. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-fixed).
- **Levene's test drops singleton groups** (matches `car::leveneTest`),
  no longer inflating the error df with a zero-deviation group. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-fixed).
- **PNG export surfaces rasterization failure** instead of silently
  no-op'ing and leaking the object URL. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-fixed).
- **Aequorin → Group Plot handoff quotes cells containing a carriage
  return**, so a lone `\r` no longer splits a re-parsed row. See
  [`docs/release-notes/v1.7.0.md`](docs/release-notes/v1.7.0.md#-fixed).

## [1.6.1] - 2026-05-16

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.6.1.md`](docs/release-notes/v1.6.1.md). The
> entries below are summary bullets that link there.
>
> Documentation / archival release — no functional changes to the tools.

### Added

- **A verified `References` section in the README** — the research
  literature behind Plöttr's statistics, numerics, and methodology, each
  entry checked against Crossref / PubMed / publisher pages for a correct
  DOI or authoritative URL. See
  [`docs/release-notes/v1.6.1.md`](docs/release-notes/v1.6.1.md#-added).
- **`CITATION.cff` and `.zenodo.json`** so Plöttr can be archived and
  cited through Zenodo. See
  [`docs/release-notes/v1.6.1.md`](docs/release-notes/v1.6.1.md#-added).

## [1.6.0] - 2026-05-16

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.6.0.md`](docs/release-notes/v1.6.0.md). The
> entries below are summary bullets that link there.

### Changed

- **Heatmap colorbar auto-ranges when you cross between a diverging and a
  sequential palette** — symmetric vmin/vmax for diverging, data-fit for
  sequential; a sequential→sequential swap leaves a manual range alone.
  See [`docs/release-notes/v1.6.0.md`](docs/release-notes/v1.6.0.md#-changed).

### Fixed

- **Mann-Whitney U on all-identical data returns an error, not a false
  "p = 1".** The tie-corrected variance collapses to 0 and the test is
  undefined. See
  [`docs/release-notes/v1.6.0.md`](docs/release-notes/v1.6.0.md#-fixed).
- **Games-Howell, Dunn, `selectTest`, and the distribution functions
  reject degenerate input** (n < 2 groups, empty groups, non-finite
  diagnostics, df ≤ 0) instead of a silent NaN or a wrong number. See
  [`docs/release-notes/v1.6.0.md`](docs/release-notes/v1.6.0.md#-fixed).
- **Heatmap colorbar re-ranges on a normalization-mode switch** — Z-score
  / log₂ no longer leaves the heatmap a saturated block. See
  [`docs/release-notes/v1.6.0.md`](docs/release-notes/v1.6.0.md#-fixed).
- **Heatmap dendrograms no longer draw inverted (crossed) branches** — an
  all-NaN force-merge could place a parent below its children; merge
  heights are now monotone. See
  [`docs/release-notes/v1.6.0.md`](docs/release-notes/v1.6.0.md#-fixed).
- **Aequorin auto Y-range no longer clips the mean ± SD ribbon** — it
  ranges over the drawn ribbon edges, not the raw replicate cells. See
  [`docs/release-notes/v1.6.0.md`](docs/release-notes/v1.6.0.md#-fixed).
- **UpSet multi-set p-value is exactly 0 for an impossible intersection**
  — the Poisson path no longer leaks a non-zero tail. See
  [`docs/release-notes/v1.6.0.md`](docs/release-notes/v1.6.0.md#-fixed).

## [1.5.3] - 2026-05-16

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.5.3.md`](docs/release-notes/v1.5.3.md). The
> entry below is a summary bullet that links there.

### Fixed

- **Exported R scripts no longer emit data on lines too long for R to
  parse.** Scatter inlined each x / y vector on one line and the heatmap
  export put every row / column label on one line — pasted into the
  RStudio console these could exceed R's 4094-character input limit and
  get truncated. Every inlined `c(...)` now routes through one wrapping
  helper with a hard 120-character-per-line cap. See
  [`docs/release-notes/v1.5.3.md`](docs/release-notes/v1.5.3.md#-fixed).

## [1.5.2] - 2026-05-16

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.5.2.md`](docs/release-notes/v1.5.2.md). The
> entries below are summary bullets that link there.

### Fixed

- **Long boxplot category labels no longer clip off the left edge when
  the x-axis labels are rotated.** The chart's left margin was hard-coded
  to a 62 px floor, so the down-left overhang of a long label on the
  left-most group ran off the SVG edge. `computeChartMargins` now
  reserves the rotated label's horizontal extent in the left margin. See
  [`docs/release-notes/v1.5.2.md`](docs/release-notes/v1.5.2.md#-fixed).

### Changed

- **Internal — statistics kernel re-verified with Stryker mutation
  testing.** All six `tools/_core/stats/*` modules swept (format 95.56 %,
  cluster 87.97 %, tests 87.83 %, posthoc 79.80 %, msi 72.20 %,
  dist 69.12 %); a latent Stryker loader-exhaustion bug was fixed and new
  boundary pins were added, leaving every residual survivor equivalent or
  contrived-input-only. No behaviour change. See
  [`docs/release-notes/v1.5.2.md`](docs/release-notes/v1.5.2.md#-internal).
- **Internal — the React tier is now `any`-free end to end** — no `: any`
  annotations, no `as any` / `as unknown as` casts, no `@ts-*` directives
  — and a new SVG-snapshot visual-regression suite guards chart geometry.
  Deterministic suite now 38 files / 1,734 tests. See
  [`docs/release-notes/v1.5.2.md`](docs/release-notes/v1.5.2.md#-internal).

## [1.5.1] - 2026-05-14

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.5.1.md`](docs/release-notes/v1.5.1.md). The
> entry below is a summary bullet that links there.

### Fixed

- **Boxplot color-by jitter now spreads single-point categories.** The
  Park-Miller seeded PRNG used for jitter offsets returned near-zero
  values on the first call for small seeds, pinning every dot of a
  single-point-per-category color-by source to the left edge of the
  jitter band. `seededRandom()` now burns one LCG step before returning.
  See
  [`docs/release-notes/v1.5.1.md`](docs/release-notes/v1.5.1.md#-fixed).

## [1.5.0] - 2026-05-14

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md). The
> entries below are summary bullets that link there.

### Added

- **Correlation stats panel in the scatter tool** — Pearson r,
  Spearman ρ, Kendall τ-b with per-test recommendation, 95 % CI for
  Pearson + Spearman, TXT + R-script (`cor.test`) downloads, per-group
  rows when a categorical colour column is mapped. Cross-validated
  against R 4.5 `cor.test` (16 new benchmark rows). See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-added).

- **95 % CI on Cohen's d in the Group Plot stats panel** via the
  noncentral-t pivot of Cumming & Finch 2001. New
  `cohenDCI(d, n1, n2, conf?)` global; surfaces through the panel,
  Stats CSV download, and R-script export header. ANOVA k ≥ 3 and
  Mann-Whitney remain point-estimate-only. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-added).

- **Aequorin configure step shows the calibration formula with your
  parameter values substituted in.** For Allen & Blinks at defaults:
  `[Ca²⁺] = ((1 + 118)·f^(1/3) − 1) / (7·(1 − f^(1/3)))`. Updates
  live as the K-inputs change; hides on "None (raw data)". See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-added).

- **Aequorin → Group Plot hand-off labels the destination y-axis
  "A.U.C."** Generic `yLabel` field added to `HandoffPayload`; any
  source tool can suggest a label when the auto-derived value-column
  name is an implementation detail rather than the standard scientific
  term. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-added).

- **`file://`-protocol detection banner on the landing page** so a
  user who double-clicks `index.html` gets recovery steps instead of a
  silent white page. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-added).

- **"Send feedback" button on the right edge of every tool's topbar.**
  Opens a `mailto:` draft with prefilled subject + body (incl. tool
  key, version, UA, timestamp). Opt-in: Plöttr itself does no fetches.
  See [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-added).

### Changed

- **Volcano: data layer rasterises to canvas above 1,000 points on
  screen but downloads stay vector-perfect.** New
  `registerSvgExportMutator` hook in `tools/shared.js` swaps the
  raster `<image>` for per-class `<g>` of vector `<circle>` elements
  in the export clone. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-changed).

- **Heatmap: on-screen canvas oversamples DPR × 2 (cap 6×); downloads
  branch by cell count** — ≤ 2 k cells emits one `<rect>` per cell for
  fully vector SVG, above re-rasterises at DPR × 4 (cap 8×) so PNG
  survives print zoom. Inkscape-safe-paint contract pinned by a
  property test. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-changed).

- **Cohen's d denominator now respects the chosen test's variance
  assumption** — pooled SD (`d_s`) for Student / MWU, mean unpooled
  SD (`d_av`, Lakens 2013) for Welch. Label changes to "Cohen's
  d_av" on the Welch path. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-changed).

- **Post-hoc Cohen's f now uses the η²-based formula** matching R's
  `effectsize::cohens_f`. Closes a ~10 % drift at unequal n in the
  k ≥ 3 "n for 80 % power" rows. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-changed).

- **Tukey HSD warns when (1−α, k, df) is in qtukey's pathological
  envelope** (df ≤ 2 ∧ k ≥ 10 ∧ 1−α ≥ 0.95). `result.warning` tells
  consumers the per-pair lwr / upr are approximate; suggests
  Games-Howell. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-changed).

- **Stats panel: "Power analysis" → "Replication planning" — the
  "Achieved power" column is gone.** Hoenig & Heisey 2001 says
  post-hoc power is a deterministic transform of the p-value. The
  forward-looking "n for 80 % power" column stays. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-changed).

- **Benchmark cross-validation grew from 303 → 529 R comparisons.**
  New coverage: Tukey HSD's CI bounds (69 rows), correlation
  cross-checks (16 rows), Hedges' g vs `effectsize::hedges_g`,
  shapiroWilk n=3 closed form, Brown-Forsythe Levene via
  `car::leveneTest`. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-changed).

- **Discrete-palette swatch strip shows the full palette and each
  swatch is click-to-copy.** Was clamped to `(4, 12, groupCount)` so
  small plots hid most of the catalogue. Height bumped 12 → 18 px;
  graceful fallback when `navigator.clipboard` is unavailable. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-changed).

### Fixed

- **Volcano and Heatmap charts now carry per-element `aria-label`s.**
  Closes the last per-element a11y gap surfaced in the 2026-05-12
  audit. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-fixed).

- **README + privacy.html no longer claim Plöttr runs from `file://`.**
  Since v1.3.0 the SPA shell needs `<script type="module">` which
  browsers block on `file://` origins. Docs now point to `python3 -m
http.server`. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-fixed).

- **Pre-commit hook now catches new + stale esbuild chunks correctly.**
  Wipes `tools/_app/chunks/` before each rebuild, enumerates drift via
  `git status --porcelain`, stages per path so a single no-match glob
  can't abort the whole restage. Developer-only fix. See
  [`docs/release-notes/v1.5.0.md`](docs/release-notes/v1.5.0.md#-fixed).

## [1.4.2] - "Paste" - 2026-05-11

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md). The
> entries below are summary bullets that link there.

### Added

- **Paste-from-clipboard ingest path on every plot tool.** A "Paste data"
  card sits side-by-side with "Drop a file" — Excel/Sheets selections feed
  the same `doParse` pipeline as a dropped file, gated on the same
  `FILE_LIMIT_BYTES` (2 MB) policy. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-added).

- **Prominent sample-dataset banner at the top of every upload step.**
  Green panel with hand-drawn datasheet icon, dataset title + subtitle, and
  primary "Plot this example →" CTA. Promotes the legacy buried "Try sample
  data" button into a first-class affordance. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-added).

- **`<DetectedSeparatorBadge />` surfaces the auto-detected delimiter on
  every plot tool's post-upload step** as an inline trailing fragment
  (`· detected: tab-separated`). Component + `describeSeparator()` helper
  live in `_shell/DetectedSeparatorBadge.tsx`. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-added).

- **`<DatasheetIcon />` — single shared hand-drawn notepad icon.** Dog-eared
  page outline with four hand-drawn rows; inherits `currentColor` so dark
  mode themes automatically. Replaces both the legacy emoji and the
  intermediate per-tool icons that briefly occupied the banner slot. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-added).

### Changed

- **The Column-Separator picker is no longer required upfront.** The drop
  zone is enabled immediately; the dropdown collapses behind an "Override
  ▾" disclosure and `autoDetectSep` resolves the delimiter from the data.
  See [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-changed).

- **UpSet retired its upfront Wide/Long data-format picker.** 3+ columns
  is unambiguously wide; 2-column input runs through the shared
  `detectLongFormat` heuristic Venn already used (lifted to
  `tools/_shell/long-format-detect.ts`). See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-changed).

- **Group Plot Y-axis label defaults to the selected value column's name**
  (e.g. "Biomass_mg" instead of the generic "Value"). Auto-syncs on column
  pick / rename while in default state; the moment the user types anything
  custom, the sync stops touching it. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-changed).

- **How-to card now leads with the expand/collapse chevron instead of the
  tool icon.** The topbar + the sample-dataset banner already carry the
  tool icon — a third repetition felt redundant. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-changed).

- **Topbar tool icon a touch bigger (22 → 28 px).** Slightly exceeds the
  H1 cap-height now, reinforcing "which tool am I in". See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-changed).

- **Benchmark page reorders the two reference panels so each summary sits
  next to its own collapsible.** SciPy summary → SciPy collapsible → R
  summary → R per-category tables (was interleaved). See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-changed).

### Fixed

- **Override disclosure no longer pops open after loading the sample
  dataset and navigating back to upload.** Every loader / handoff path now
  passes `""` for `sepOverride` instead of a literal delimiter; only the
  UI-state leak got closed, autoDetect already handled the parsing. Two
  new regression tests pin the closed-vs-open semantics. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-fixed).

- **Landing-page "How it works" step 1 reads "Upload CSV"** (was the
  misleading "Paste CSV" from before paste existed; left as "Upload" now
  that paste does, since one verb covers both paths). See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-fixed).

- **Scatter regression r² now stays inside [0, 1].** Catastrophic
  cancellation in the two-pass formula could lift the raw ratio to ~1.04
  on FP-degenerate inputs; clamping in `tools/scatter/helpers.ts` restores
  the invariant. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-fixed).

- **Boxplot quartile property tolerates 1-ULP rounding near the edges of
  its arbitrary's range.** Output-precondition adds an
  `8 × Number.EPSILON` magnitude-scaled tolerance rather than tightening
  the input filter. See
  [`docs/release-notes/v1.4.2.md`](docs/release-notes/v1.4.2.md#-fixed).

## [1.4.1] - 2026-05-11

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md). The
> entries below are summary bullets that link there.

### Added

- **`Plöttr v<version>` attribution mark on every chart export.** Every
  SVG (and the PNG rasterised from it) now carries a small italic
  `Plöttr v<version>` stamp in a reserved 14 px band at the bottom of
  the canvas, sourced from `window.__APP_VERSION__` so a version bump
  propagates without code changes. Wrapped in
  `<g id="plottr-attribution" data-plottr-version="…">` so journals
  that strip branding can remove it with one selector. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-added).

- **`npm run audit:contrast` — palette contrast audit script.** Walks
  every stop in the discrete + sequential + diverging palette
  catalogues plus the volcano default colours, computes WCAG 2.1 SC
  1.4.11 contrast (3:1) against the chart's white background, and
  emits a classification-aware markdown report. Informational, not a
  CI gate. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-added).

### Changed

- **Tool bundles are now lazy — first-visit download cuts ~60–95 % by
  route.** Each tool's `App` is now wrapped in
  `React.lazy(() => import("..."))` in `tools/_app/tool-registry.ts`;
  esbuild's `--splitting` flag emits one chunk per tool plus a shared
  `_shell` chunk. A calculator-only first visit drops from ~1042 KB to
  ~403 KB. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-changed).

### Fixed

- **Mobile topbar inside a tool now hides plot-tool jump icons again.**
  The SPA migration of the topbar into a React component dropped the
  `data-back` / `data-tool` attributes the `@media (max-width: 900px)`
  selector relied on, so every tool icon stayed visible on phones.
  Restored via `IconButton`'s `extraAttrs`. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

- **Stuck chunk-loading spinner now self-recovers.** Two layers of
  recovery for hung dynamic imports: the loader retries 3× with linear
  backoff; the Suspense fallback morphs after 6 s into a "Loading is
  taking longer than expected" prompt with a Reload-page button. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

- **Power Analysis: question banner spans the full row again** beneath
  the test / solve-for pickers. The flex sizing (`flex: 1 1 100%`)
  was lost in the iframe→SPA migration along with the deleted
  `power.html`. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

- **Power Analysis: tile-to-tile spacing matches the rest of the app.**
  Power's top row and main row used `gap: 20`; every other tool uses
  `gap: 10`. Brought both gaps down to 10. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

- **`prefers-reduced-motion` now honoured site-wide.** A universal
  `@media (prefers-reduced-motion: reduce)` block in `components.css`
  zeros `animation-duration` / `transition-duration` across the nine
  transition declarations the JS check in `PlotToolShell` couldn't
  reach. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

- **Volcano "not significant" default colour now passes WCAG 3:1.**
  `VOLCANO_DEFAULT_COLORS.ns` bumped from `#999999` (2.85:1) to
  `#737373` (3.27:1). E2e spec updated. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

- **`tests/helpers/shared-loader.js` was silently exporting `undefined`**
  for `COLOR_PALETTES` and `DIVERGING_PALETTES` — `const` bindings
  inside `vm.runInContext` stay script-scoped. Switched to
  `vm.runInContext("COLOR_PALETTES", ctx)`. Latent — no test currently
  consumed them. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

- **Heatmap and Volcano charts gained `role="img"` + `aria-label` +
  `<title>` + `<desc>`** to match the baseline the six other charts
  already had. Aequorin's inset bar plot also gained the `<desc>` it
  was missing. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

- **Per-element a11y enrichment for lineplot / aequorin / upset /
  scatter.** Trace paths, timecourse traces, intersection bars, and
  the regression-line group all gain `aria-label`s describing their
  payload. Boxplot already had per-rect labels; this round closes the
  four gaps to match. See
  [`docs/release-notes/v1.4.1.md`](docs/release-notes/v1.4.1.md#-fixed).

## [1.4.0] - 2026-05-09

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md). The
> entries below are summary bullets that link there.

### Fixed

- **Theme-var audit — second pass.** Widened the
  `plottr/no-chrome-hex-literal` ESLint rule to catch multi-token hex
  shorthand (`border: "1px solid #0072B2"`) and chrome literals inside
  ternary / `&&` / `||` / template-literal values; closed 17 fresh
  violations across aequorin / boxplot / molarity / power / scatter /
  venn, plus four `box-shadow` rgb literals in `tools/components.css`
  (new `--btn-*-hover-shadow` tokens) and two literals in
  `React.createElement`-style shared `.js` files. See
  [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md#-theme-var-audit--second-pass).

- **Power calculator was left-aligned instead of centered.** Missing
  `margin: "0 auto"`; now matches the molarity calculator's centered
  pattern.

- **Power calculator collapses to a single column with no plot card
  below 900 px viewport.** Mirrors molarity's `useIsMobile(900)` hook.
  The PowerCurve SVG is unreadable at that size; the numeric result
  panel still shows. Plot tools remain desktop-first by design.

- **Volcano: points at p=1 collided with the bottom x-axis line.** Auto
  y-range now opens a 3% bottom pad below 0 (~10–17 px clearance).
  User-supplied `yMin` overrides remain unchanged.

- **Sidebar control-panel spacing was inconsistent across and within
  tools.** `PlotSidebar` now carries a `dv-sidebar` class and
  `components.css` zeros `margin-bottom` on every `.dv-panel` direct
  child — uniform 10 px from the flex gap regardless of tile type.
  Boxplot's stray `marginBottom: 6` cleaned up.

- **Boxplot: rotated x-tick labels no longer clip into the legend.**
  Bottom-margin reservation now takes the larger of the angle-only
  heuristic and a sharper `maxLabelLen × charWidth × sin(angle)`
  estimate.

- **Lineplot / scatter / aequorin: long category names truncate in the
  legend** at the same 14-char ellipsis cap boxplot already used.

### Changed

- **Heavy refactor — `shared-*.js` plain-JS bundle migrated to typed
  `tools/_shell/` modules.** Every `shared-*.js` file with non-trivial
  behaviour (prefs, handoff, discrete-palette, svg-legend, core,
  color-input, long-format, file-drop, ui, stats-registry, r-export,
  stats-tile) is now a typed `_shell/` sibling. The plain-JS bundle
  shrank from 19 → 7 files (the seven that remain are intentional —
  `theme.js`, `shared.js`, and the five `stats-*.js` files load order
  matters). `_shell/index.ts` barrel exports per-symbol with
  `"sideEffects": false` for tree-shaking. See
  [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md#-sharedshell-migration--the-typed-scaffold).

- **React-tier typing campaign — every plot tool typed end-to-end.**
  Every `: any` annotation in each tool's `app.tsx` / `chart.tsx` /
  `controls.tsx` / `steps.tsx` / `plot-area.tsx` / `helpers.ts` /
  `reports.ts` / `stats-panel.tsx` replaced with concrete types:
  Aequorin (170 → 0), Boxplot (160 → 0), Heatmap (101 → 0), Scatter
  (49 → 0), Volcano (39 → 0), Lineplot (34 → 0), UpSet (8 → 0), Venn
  (6 → 0). Latent bugs surfaced and fixed (Venn aria-label reading
  `sets[name]` on a `Map`; two Volcano callers passing the wrong
  shape to `eligibleColumns`; null-narrowing gaps in Boxplot stats).
  See [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md#-react-tier-typing-campaign--every-plot-tool-typed-end-to-end).

- **`tools/stats.js` carved into five files.** `stats-dist.js`
  (distributions + bisect + power), `stats-tests.js` (Shapiro / Levene
  / t / MWU / ANOVAs / KW + effect sizes), `stats-posthoc.js` (Tukey /
  Games-Howell / Dunn / BH / CLD / `selectTest`), `stats-cluster.js`
  (distance + hclust + kmeans), `stats-msi.js` (multiset intersection).
  Bundle, every global name, every public signature unchanged. The
  single 2566-line file was the largest in the repo. See
  [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md#-toolsstatsjs-carved-into-five-focused-files).

- **Stats test/post-hoc dispatch consolidated behind a single registry.**
  The same identifier → (function, label, post-hoc, k=2 membership)
  mapping used to be duplicated across `_shell/stats-dispatch.ts`,
  `shared-stats-tile.js`, `shared-r-export.js`, and
  `aequorin/reports.ts` — eight string-matching sites. New
  `_shell/stats-registry.ts` is the single source of truth. Adding a
  new test takes one row instead of editing eight sites. See
  [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md#-stats-testpost-hoc-dispatch-consolidated-behind-one-registry).

- **Volcano label placement: smarter fallback, multi-restart,
  sub-degree refinement, density-aware cap warning.** Forced labels
  now score every in-bounds candidate by weighted overlap penalty
  (replaces the 12-o'clock pile). The wrapper runs greedy with K=4
  input orderings and returns the lowest-penalty result. Forced
  winners get a level-1 ±7.5° + level-2 ±3.75° fine sweep. The Labels
  tile shows _"N of M labels couldn't place cleanly"_ + a
  _"Use suggested"_ button calibrated to the actual layout outcome.
  See [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md#-volcano-label-placement--smarter-multi-restart-sub-degree).

- **`tools/boxplot/chart.tsx` layout/scale math extracted into typed
  sibling modules.** New `boxplot/layout.ts` (margins, annotation
  padding, band sizing, viewbox) and `boxplot/scales.ts` (y-domain
  with log handling, band/value scales, ticks, formatter); chart.tsx
  drops 1087 → 992 LOC. Bundle and visual output byte-identical.

- **Heatmap cell grid rasterizes via canvas.** Cells used to render as
  N individual SVG `<rect>` elements (≈700 ms React mount + 11 MB SVG
  for a 100 k-cell heatmap). They now paint to an off-screen canvas
  and ship as a single PNG-encoded `<image>` inside `<g id="cells">`,
  dropping the cell-grid cost to ~10 ms paint + ~10–30 ms encode and
  shrinking exported SVGs by ~50×. Hit-testing, hover, brush
  selection, and dendrograms are unaffected. See
  [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md#heatmap-cell-grid-rasterizes-via-canvas).

- **Per-tool fuzz harnesses replaced by fast-check property suites.**
  Internal/test-only: each tool's `tests/fuzz/<tool>.fuzz.js` (and the
  weekly `fuzz-release.yml` sweep) is gone; coverage now runs inside
  `npm test` via `tests/<tool>.property.test.js`, with shrinking on
  failure. 117 → 247 tool-level properties, plus 48 stats.js
  properties + 45 power properties. Suite total: 1471 tests.

- **Stryker mutation testing wired up via `npm run mutation`.**
  Internal/test-only: meta-tests the test suite itself by mutating
  source on disk and re-running `npm test`. Scopes measured this
  cycle: volcano (100 %), scatter (93.18 % raw / 100 % non-equivalent),
  lineplot (79.20 % raw / ~95 % non-equivalent), stats.js (14.87 %
  raw, dominated by no-coverage of the R cross-validation suite).
  Loader-pattern changes (require()-via-tmp-file) needed for scatter +
  lineplot + stats.js so Stryker's per-test coverage instrumentation
  can see the test → source link. Not a CI gate; quarterly exercise.
  See [`docs/release-notes/v1.4.0.md`](docs/release-notes/v1.4.0.md#stryker-mutation-testing-wired-up).

- **Test-loader plumbing extracted into `_shell-test-utils`.**
  Internal/test-only: 17 per-domain loaders now thread through one
  helper module exposing the small composable pieces (`builtins`,
  `makeDomStubs`, `makeLocalStorage`, `MINIMAL_REACT`, `bundleShell`,
  `runCjs`, `requireViaTmpFile`); ~600 lines of repeated plumbing
  removed.

- **Tukey HSD pair-coverage property tightened** to avoid occasional
  30 s timeouts at `k=6` groups with `n=2` per group. Capping at
  `k ≤ 4` and requiring `n ≥ 3` keeps the workload below budget
  without weakening the structural invariant.

- **Boxplot facets stretch to full content-column width** — the 720 px
  cap on non-subgrouped facets is gone. Subgrouped facets unchanged.

- **Boxplot stats panel gains 16 px breathing room above it**, matching
  the aequorin gap pattern.

- **Landing-page validation pill now reads "Validated against R + SciPy"**
  (was "Validated against R 4.5"). Version numbers moved to the hover
  tooltip so the visible badge doesn't drift on every reference bump.

### Removed

- **Heatmap detail-view dendrogram thin/medium/bold selector retired.**
  The toggle had no real workflow value; stroke now hard-codes to 1.5 px.

- **Landing-page footer ("N internal tests / N R cross-checks /
  view benchmark →").** The numbers were repository trivia.
  `scripts/bump-test-count.js` and `scripts/run-vitest.js` retired;
  `npm test` is now just `vitest run`. CI's
  _Verify landing-page test-count badge_ step deleted.

## [1.3.0] - 2026-05-05

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.3.0.md`](docs/release-notes/v1.3.0.md). The
> entries below are summary bullets that link there.

### Fixed

- **Venn → UpSet hand-off was silently dropped under keep-alive when
  UpSet had been visited earlier in the session.** Same fix shape as
  the boxplot keep-alive consumer — Venn dispatches the
  `plottr-handoff` CustomEvent and UpSet re-reads its sessionStorage
  channel on the event. See
  [`docs/release-notes/v1.3.0.md`](docs/release-notes/v1.3.0.md#-fixes).

### Changed

- **SPA tab-style state preservation.** The shell now keeps every
  visited tool mounted (hidden via `display:none`), so navigating
  A → B → A returns to A's original session state instead of a fresh
  mount. Same-tab cross-tool hand-off picks up a `plottr-handoff`
  CustomEvent companion. See
  [`docs/release-notes/v1.3.0.md`](docs/release-notes/v1.3.0.md#-tab-style-state-preservation-across-tool-switches).
- **iframe shell replaced by a single-page app.** Ten
  `tools/<tool>.html` files deleted, `index.html` shrunk 1303 → 1095
  lines, `tools/_app/` holds the new hash router + single React
  mount, theme + handoff plumbing simplified, build collapsed to one
  esbuild entry. Closes point 11 of `1.2.0_harsh_review.md`. See
  [`docs/release-notes/v1.3.0.md`](docs/release-notes/v1.3.0.md#-iframe-shell-replaced-by-a-single-page-app).

### Added

- **Volcano Plot now appears in the README.** Tool table row + a
  full-width screenshot grid entry, captured by a new Playwright
  helper `scripts/gen-volcano-screenshot.mjs`. Closes point 3 of
  `1.2.0_harsh_review.md`.
- **SciPy cross-check for the noncentral distributions and
  `qtukey`.** New `benchmark/run-scipy.py` + `benchmark/run-scipy.js`
  pair (847-case grid, ~1080 comparisons), wired as
  `npm run benchmark:scipy`. Five-label regime classification
  (`pass` / `deep-tail` / `underflow` / `pathological` / `fail`).
  Closes the §1.2 / point 8 gap of `1.2.0_harsh_review.md`. See
  [`docs/release-notes/v1.3.0.md`](docs/release-notes/v1.3.0.md#-scipy-cross-check-for-noncentral-distributions-and-qtukey).
- **`recommendation.suggestion` rendered in every stats panel.**
  When Shapiro-Wilk flags non-normality, `selectTest` returns a
  sibling `suggestion` pointing at Mann-Whitney / Kruskal-Wallis;
  every stats panel renders it as a themed info banner with a
  one-click "Use suggestion" override.
- **Playwright e2e suite (`e2e/`).** 18 golden-path tests across 9
  spec files covering every tool, run via `npm run e2e` (auto-spins
  a Python http.server on :8765). New CI step gates PRs; failures
  upload the HTML report + traces as a 7-day artefact.

### Changed

- **Auto-pick default switched to Welch unconditionally;
  Shapiro-Wilk and Levene downgraded to diagnostics.** `selectTest`
  in `tools/stats.js` now recommends Welch's t (k=2) or Welch's
  ANOVA + Games-Howell (k≥3) regardless of the SW / Levene outcomes
  — pre-screening for normality is a documented Type I-error-
  inflating anti-pattern (Rasch, Kubinger & Moder 2011; Zimmerman
  2004). SW + Levene stay in the decision trace; the `reason` text
  spells out what was picked, what the diagnostics found, why Welch
  is the default, and where to override. Regression: 10 `selectTest`
  tests rewritten. See
  [`docs/release-notes/v1.3.0.md`](docs/release-notes/v1.3.0.md#-statistical-methodology--welch-by-default).
- **Component render-smoke tests now use real React 18 + happy-dom.**
  The 354-line bespoke functional-React mock under
  `tests/helpers/render-loader.js` is retired; the new helper
  delegates to the real `react@^18.3.1`, `react-dom/server`, and
  `react-dom/client` packages. Component testing API:
  `renderHtml(Component, props)` (synchronous static HTML) and
  `renderWithEffects(Component, props)` (mounts through
  `react-dom/client.createRoot` + happy-dom + `act`).
- **Test runner migrated to Vitest 3.x.** The 24 `tests/*.test.js`
  files were unchanged — `tests/harness.js` shrank from 56 lines of
  bespoke runner into a ~50-line compat shim that delegates to
  `globalThis.test`. Wall-clock runtime: ~13 s under Vitest's
  parallel-by-file scheduling vs. ~3 min under the prior sequential
  chain. New scripts: `npm run test:watch`, `npm run test:coverage`.
- **Volcano tool finishes the v1.2.0 folder-split convention.**
  `tools/volcano/index.tsx` was an outlier at 1689 lines; split into
  `controls.tsx` (881 lines) + `steps.tsx` (337 lines) +
  `helpers.ts` extensions, leaving the orchestrator at 435 lines —
  same shape every other plot tool already has. +10 unit tests.
- **Volcano `chart.tsx` split.** 939 LoC monolith → 563 LoC slim
  orchestrator, 306 LoC `chart-layout.ts` (pure layout / fill /
  radius resolvers), 214 LoC `chart-legends.tsx` (in-SVG legend
  renderers). Behaviour unchanged: 49 unit tests + 500-iter fuzz
  clean.
- **HowTo tile content lifted to a uniform shared component.** New
  `tools/_shell/HowTo.tsx` renders a fixed three-card layout
  (Purpose / Data layout / Display, plus optional Tips + capability
  pills) driven by a typed `HowToContent` object; per-tool prose
  lives in tiny `tools/<tool>/howto.tsx` constants. Each tool's
  step file drops from 100–290 LoC of inline JSX to a single
  `<HowTo {...TOOL_HOWTO} />` call.
- **Downloads now prompt for a save location.** Every export tries
  the File System Access API (`window.showSaveFilePicker`) first
  (Chromium browsers on HTTPS / localhost), falling back to the
  classic `<a download>` anchor click. New `saveBlob(blob, filename)`
  helper in `tools/shared.js` centralises the picker logic.
- **Theme-var coverage retroactively audited.** Replaced the five
  remaining `rgba()` / `rgb()` literal sites in inline `style={{}}`
  attributes with new theme vars (`--shadow-md`, `--shadow-sm`,
  `--shadow-lg`, `--focus-ring`).
- **`plottr/no-chrome-hex-literal` ESLint rule scope widened.** Now
  also catches named CSS colours and functional-notation literals
  (`rgba(...)`, `rgb(...)`, `hsl(...)`, `hsla(...)` — including ones
  buried inside multi-token `boxShadow` or `linear-gradient(...)`
  strings).
- **Type the React-tier prop bags across every plot tool.** `: any`
  destructures in each tool's `steps.tsx` / `controls.tsx` /
  `plot-area.tsx` replaced with explicit prop interfaces. Latent
  bugs surfaced and fixed: 4 `Map.get(...)` derefs without nullish
  guard, several `useState` hooks narrowed from `string` to typed
  unions.
- **Sample-data convention consolidated to "all-(C)".** Every plot
  tool's `app.tsx` now carries a `const EXAMPLE_CSV = \`…\`;`(or`EXAMPLE*TSV`) at module scope with a paired `loadExample`
`useCallback`. Discoverable with
`grep -nE "^const EXAMPLE*(CSV|TSV)" tools/\*/app.tsx`. The SPA
migration silently broke six tools' "Try sample data" buttons
because per-tool `\_example.js` script tags were no longer loaded;
  the consolidation closes that whole class of bug.
- **CLAUDE.md resynced with the v1.2.0 codebase**, then re-updated
  for the SPA shape and v1.3.0 additions: new
  `## Statistical methodology` section pinning the Welch-by-default
  policy with literature citations, new "Extending the SciPy suite"
  paragraph spelling out the regime-classification contributor
  guidance, new "Sample-data convention — all-(C) / inline at
  module scope" paragraph in Tool-internal structure.
- **README no longer hard-codes the test count.** The "Statistical
  validation" paragraph and the `npm test` example both said "891
  tests" but `scripts/bump-test-count.js` only rewrites the
  landing-page badge, so the README drifted on every test addition.
  Now points at the auto-bumped landing-page badge as the source of
  truth.

### Removed

- **Zenodo DOI references dropped from the README + `THIRD_PARTY.md`.**
  Deposit isn't on the near-term roadmap. Licensing paperwork
  (`LICENSE`, `vendor/LICENSE-react.txt`, `THIRD_PARTY.md`) stays
  exactly as-is.

### Fixed

- **Aequorin auto-Y first-paint glitch.** Compute the effective
  Y-range during render via an `effYRange` `useMemo` that reads
  directly from `calData` whenever `autoYRange` is on; reset
  `autoYRange: true` on every fresh parse so a reload with a new
  dataset doesn't crop to the previous session's manual Y bounds.

## [1.2.0] - 2026-05-04

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.2.0.md`](docs/release-notes/v1.2.0.md). The
> entries below are summary bullets that link there.

### Added

- **Volcano — search points by feature name.** Paste a comma- / newline-
  separated list (or type a single name) into the Labels tile to highlight
  matching points with rings + labels. Case-insensitive substring per
  token; live match-count + unmatched-token typo finder. Rides on the
  existing `manualSelection` infra. +15 unit tests. See
  [`docs/release-notes/v1.2.0.md#-volcano--search-points-by-feature-name`](docs/release-notes/v1.2.0.md#-volcano--search-points-by-feature-name).
- **Discrete-palette picker on every plot tool.** New shared
  `tools/shared-discrete-palette.js` ships an 11-palette catalogue
  (Okabe-Ito default, Tableau10, ColorBrewer Set1/Set2/Set3/Dark2/Paired/
  Pastel1/Pastel2, ggplot2-default `hue`, viridis-discrete). Every
  per-group/per-category sidebar gains a themed dropdown that overwrites
  group colours; default `okabe-ito` is byte-identical to the prior
  `PALETTE` so existing data reloads unchanged. +17 unit tests. See
  [`docs/release-notes/v1.2.0.md#-discrete-palette-picker--all-eight-plot-tools`](docs/release-notes/v1.2.0.md#-discrete-palette-picker--all-eight-plot-tools).
- **Custom ESLint rule `plottr/no-chrome-hex-literal`.** Fires on inline
  `style={{ key: "#abc..." }}` JSX outside an SVG subtree, enforcing the
  CSS-variable theme contract while leaving SVG chart hex literals
  exempt. See
  [`docs/release-notes/v1.2.0.md#-custom-eslint-rule--plottrno-chrome-hex-literal`](docs/release-notes/v1.2.0.md#-custom-eslint-rule--plottrno-chrome-hex-literal).
- **`eslint-plugin-react-hooks`** — both `rules-of-hooks` and
  `exhaustive-deps` enforced (the latter at error level after auditing
  57 outstanding warnings).

### Changed

- **Tool-split refactor — every plot tool in its own folder.** Venn /
  lineplot / scatter / upset joined the existing folder-shaped boxplot /
  aequorin / heatmap / volcano. esbuild entrypoints rewired to
  `tools/<tool>/index.tsx`; tsconfig include broadened. See
  [`docs/release-notes/v1.2.0.md#-tool-split-refactor--every-plot-tool-in-its-own-folder`](docs/release-notes/v1.2.0.md#-tool-split-refactor--every-plot-tool-in-its-own-folder).
- **TypeScript strictness — full `strict: true` across the tool
  surface.** Six-commit phased rollout (safe flags →
  `strictNullChecks` → pure-helper `noImplicitAny` → component-prop
  types → global `noImplicitAny` → `strict: true`). See
  [`docs/release-notes/v1.2.0.md#-typescript-strictness--full-strict-true-across-the-tool-surface`](docs/release-notes/v1.2.0.md#-typescript-strictness--full-strict-true-across-the-tool-surface).
- **`exhaustive-deps` promoted from warn to error.** Audited and fixed
  all 57 outstanding warnings; several latent bugs surfaced in passing
  (facet-ref staleness, two rules-of-hooks ordering bugs).
- **DownloadTiles abstraction.** Every tool's plot-area renders export
  chips through the shared `_shell/DownloadTiles.tsx` instead of
  re-deriving the layout.
- **Aequorin Configure step** — the calibration-formula and time-axis
  tiles now use the AesBox-style themed cards introduced in boxplot,
  volcano, and scatter so the visual language matches across every plot
  tool.

### Fixed

- **tsconfig include hole** — `tools/*.tsx` (single-star glob) silently
  skipped the new `tools/<tool>/index.tsx` files after the split,
  hiding three runtime crashes (scatter / lineplot / upset) from
  `tsc --noEmit`. Glob broadened to `tools/**/*.ts(x)`.
- **`PageHeader` icon prop in `power.tsx`**, missing
  `IntersectionStatsPanel` export in `upset/` — both latent, surfaced
  once the typecheck saw every file.
- **Perl-heredoc shell-escape bug** during the `noImplicitAny` migration
  silently rewrote ~24 sites with literal `$1: any, $2: any` instead of
  the captured parameter names; recovered by hand.
- **Aequorin plot page** — the **↗ Open in Boxplot** button now matches
  the height of the adjacent ⬇ CSV chip (previously ~4 px shorter due to
  `dv-btn-secondary`'s tighter vertical padding).

## [1.1.0] - 2026-05-03

> Long-form release notes — what shipped, why, and how — live in
> [`docs/release-notes/v1.1.0.md`](docs/release-notes/v1.1.0.md). The
> entries below are summary bullets that link there.

### Added

- **Volcano Plot — eighth plot tool, ships under `tools/volcano/`.**
  Three-class significance colouring, ±|log2FC| / −log10(p) reference
  lines, top-N labels with collision-avoid layout, click-to-label override,
  optional colour / size aesthetic mappings with in-SVG legends, p = 0
  clamping, ggplot2-style R export, classified CSV export. Auto-detects
  DESeq2 / limma / edgeR column conventions. 49 unit tests + 1k×3-seed
  fuzz harness. Bundled demo dataset (`tools/volcano_example.js`) ships a
  synthetic plant-transcriptomics output with FDR + base-mean columns to
  exercise the aesthetic mappings. See
  [`docs/release-notes/v1.1.0.md#-volcano-plot--eighth-plot-tool`](docs/release-notes/v1.1.0.md#-volcano-plot--eighth-plot-tool).
- **Anti-clickjacking frame-buster on every HTML (Tier A #3).**
  Inline `<style>` + `<script>` block hides each page until same-origin
  embed is verified; cross-origin frames get a static "Open in a top-level
  tab" link. Synced across the 10 HTML files via
  `scripts/anti-clickjack-sync.js`, gated by CI. 10 regression tests.
- **Subresource Integrity pinning for vendored React / ReactDOM (Tier B
  #4).** `scripts/vendor-sri.js` writes `integrity="sha384-…"` on every
  vendor `<script>` tag, idempotent, gated by `npm run lint:sri` + CI.
  9 regression tests.
- **CSV-export sanitiser + ingest formula-injection scanner + warning
  banner (Tier A #1 & #2).** Every export goes through `buildCsvString`
  with leading-trigger escape; every parse path runs
  `scanForFormulaInjection`; new `FormulaInjectionBanner` rendered by
  `PlotToolShell`. Numbers carved out of both layers via `isNumericValue`
  so negatives don't get corrupted. `sanitizeRString` /
  `sanitizeRComment` close the R-script comment escape. 27 regression
  tests.
- **RLU timecourse — "↗ Open in Boxplot" hand-off.** New
  `tools/shared-handoff.js` (`setHandoff` / `consumeHandoff`,
  one-shot localStorage round-trip) bundles per-replicate sums and skips
  Boxplot's configure step on arrival. Tool-agnostic shape — any tool can
  opt in. 8 regression tests.

### Changed

- **Privacy-page diagram surfaces the ingest scan + export sanitise
  guards inline.** Two green pills under the data-flow arrows on
  `privacy.html`, themed via `--success-*`. SVG `<desc>` updated for
  screen readers.
- **Landing page — plot tiles arranged 4×2 instead of 2×4.** Eight tools
  pushed the previous 2-column layout into a tall vertical column. New
  `.tiles-narrow` modifier keeps the calculators group 2-wide. Below
  700px both fall back to 2-up.
- **UpSet plot — Minimum / Maximum degree controls switched from sliders
  to `−` / `+` NumberInputs**, matching "Minimum intersection size".
  Cross-clamp preserved; saved prefs rehydrate unchanged.
- **`npm test` auto-bumps the landing-page test-count badge** via a new
  `posttest` hook. CI's badge-verify step stays as a backstop.
- **Pre-commit hook prints a recovery recipe** when stash-pop conflicts
  (`git checkout --theirs <file>` → `git add` → `git stash drop`),
  including the counter-intuitive `--theirs` / `--ours` orientation note.

### Fixed

- **`postMessage` cross-frame channels origin-pinned project-wide (Tier
  2 #3).** Receivers (`index.html:1048`, `theme.js:145`) check
  `e.origin === window.location.origin`; senders (`index.html:1134`,
  `venn.tsx:441/445`, `aequorin/plot-area.tsx:435`) target
  `window.location.origin` instead of `"*"`. `file://` deploys still
  work (`null` === `null`).
- **`scripts/write-version.js` reads the version from `CHANGELOG.md`
  instead of `git describe`,** closing the 1.0.5 deploy race where the
  tag hadn't reached GitHub by the time the workflow ran.
- **`parseLatestVersion` extracted as a pure helper and pinned by 8
  tests (Tier 1 #2).** Side effects gated behind
  `if (require.main === module)` so the regex contract has a unit-test
  footprint.
- **R-script export headers rebranded "Plöttr" (Tier 1 #1).** Six
  `# Dataviz Toolbox — …` literals in the R-script builders had drifted
  past the 1.0.4 brand rename. Regression test in `r-export.test.js`
  pins both invariants.

## [1.0.5] - 2026-05-02

> Long-form release notes: [`docs/release-notes/v1.0.5.md`](docs/release-notes/v1.0.5.md).

### Changed

- **Control-tile titles unified to the heatmap convention across every plot tool.** New `.dv-tile-title` class in `tools/components.css` (12 px uppercase semibold, 0.5 px letter-spacing, `--text-muted`) becomes the single source of truth; every per-tool `ControlSection` header and shared `ActionsPanel` "Actions" tile picks it up. Pure CSS-and-className refactor.
- **Suggested citation describes Plöttr as a toolbox "for wet-lab scientists" rather than "for plant scientists".** The product never had any plant-specific code paths beyond the optional aequorin calibration formula; the narrower phrasing undersold the audience.
- **Benchmark page — third-person voice, tighter lede, consistent disclosure chrome, expand/collapse-all toggle.** Switches first-person prose to third-person, adopts the canonical `.dv-disclosure` chevron from `tools/components.css`, and adds a sync'd Expand all / Collapse all button. Edits live in the generator so `npm run benchmark` reproduces the new copy verbatim.

### Fixed

- **RLU timecourse — Series / Layout toggles no longer collide with the Sample-selection pill on narrow columns.** New CSS container query on `.dv-aeq-chart-area`: under 620 px the toggles flip to a right-aligned vertical stack and drop their absolute positioning so they re-enter normal flow.
- **RLU timecourse — first-render auto-Y glitch eliminated; range computation extracted as a pure helper.** Switched the auto-rescale from `useEffect` to `useLayoutEffect` so the corrected range commits before paint. New `computeAutoYRange` helper with 8 tests in `tests/aequorin.test.js` (891 → 899).
- **Privacy page — "GitHub" link in the "Open to scrutiny" trust-card now follows site link conventions.** Was falling back to UA-default `#0000EE` blue; new `.trust-card a` rule restores `--accent-primary` + WCAG-AA contrast.
- **Landing page — accessibility, contrast and consistency pass.** Nine fixes: three WCAG-AA contrast failures, theme-toggle magic-number positioning, Title Case casing, em-dash bookends, screen-reader-friendly footer split, `:focus-visible` outline on `.tile`, dead `letter-spacing` removal.
- **Browser favicon now matches the brand mark.** Replaces the four-blue-dot abstract scatter with the Ansuz rune used in the landing header — one consistent identity.

## [1.0.4] - 2026-05-02

> Long-form release notes: [`docs/release-notes/v1.0.4.md`](docs/release-notes/v1.0.4.md).

### Added

- **License paperwork in place for Zenodo deposit.** Root `LICENSE` (MIT), `vendor/LICENSE-react.txt`, top-level `THIRD_PARTY.md` consolidating every algorithmic reference and attribution. README's `Citing` section gains a `License` sibling.

### Changed

- **`betacf`, `gammainc`, `gammainc_upper` swapped to Cephes-derived ports (public domain).** A licensed-source audit flagged the prior implementations as near-verbatim _Numerical Recipes in C_ ports — restrictive license, real legal risk for the Zenodo deposit. Replaced with ports of `incbcf` / `igam` / `igamc` from the Cephes Mathematical Library. Cross-validated: 299/303 benchmark comparisons pass, 0 fail; deep-tail drifts inside `P_LOG_TOL`.

### Fixed

- **Benchmark page: collapsible categories restored, "Toolbox" / "dataviz" labels renamed to "Plöttr".** Two drifts rooted in the same anti-pattern — earlier fixes landed on the rendered HTML and were reverted on the next `npm run benchmark`. Both now live in the generator (`benchmark/run.js`) so they survive regenerations.
- **README — benchmark count corrected (293 → 303) and `max |Δ|` clarified as absolute.** Frames the headline figure as the absolute max across all 303 comparisons; adds the test-statistics-only max for reviewers tracking W/t/F/H accuracy independent of p-value underflow.
- **RLU timecourse — X start / X end inputs now follow the Display unit.** The inputs skipped the row-index → display-unit conversion, so switching display unit left the typed range stuck on raw row indices. Inputs now apply `* timeStep * convertTime(base→display)` and labels carry the active unit.

## [1.0.3] - 2026-05-01

> Long-form release notes: [`docs/release-notes/v1.0.3.md`](docs/release-notes/v1.0.3.md).

### Added

- **Screenshots for UpSet and Heatmap.** README screenshot grid extended from 3 × 2 to 4 × 2; capture pipeline automated in `scripts/gen-screenshots.mjs` (selenium + Inkscape + Pillow, selenium kept out of `package.json` to keep `npm install` lean).
- **Privacy / data-flow page (`privacy.html`).** The "Data stays in your browser" trust badge now links somewhere. Inline-SVG schematic of the trust boundary plus three plain-language cards (Your data is safe / No monitoring / Open to scrutiny) and a `git clone` recipe for offline operation.

### Changed

- **Aequorin tool renamed to "RLU timecourse".** Foregrounds the broader use case over the niche Ca²⁺ calibration. Internal identifiers (`tools/aequorin/`, localStorage key `aequorin`, etc.) intentionally unchanged so saved auto-prefs survive.
- **In-app "How to use" panels resynced with current feature surface.** Drift audit across all seven tools — five had aged behind the implementation. Aequorin / Boxplot / Heatmap / Scatter / Venn panels updated; lineplot + upset were already accurate.

## [1.0.2] - 2026-05-01

> Long-form release notes: [`docs/release-notes/v1.0.2.md`](docs/release-notes/v1.0.2.md).

The audit-23 closeout release: every Tier 1–5 item lands plus a shared chart-annotations module, the boxplot Facet × Subgroup gate, and a "trust badges + how-it-works strip" landing-page lift.

### Added

- **Audit-23 Tier 4 — test coverage hardening.** Direct distribution-primitive symmetry / boundary tests (`normcdf`, `tcdf`, `fcdf`, `chi2cdf`, `norminv`, `tinv`); `ncf_sf` small-d2 coverage; new `benchmark/run-r-export.js` integration test that actually executes the user-facing R-script via `Rscript --vanilla` and asserts JS p ≈ R p (initial Δ = 3.76e-6 on the t-test block).
- **Landing page — trust badges near the tagline + "How it works" step strip under the tile grid.** Promotes the `N internal tests / cross-checks vs R 4.5` story to two trust pills under the tagline; new four-pill flow (Paste CSV → Assign roles → Tweak plot → Download SVG + R) below the grid.

### Changed

- **Significance brackets + CLD-letter labels lifted into a shared `_shell/chart-annotations.tsx`.** `<SignificanceBrackets>` + `<CldLabels>` collapse three near-duplicate renderers each across boxplot + aequorin. Aequorin adopts boxplot's stroke / font-size / colour as the source of truth.
- **Boxplot — Facet by + Subgroup by are no longer mutually exclusive.** Now that the stats panel is a single lean table, all four modes (flat / facet / subgroup / facet × subgroup) are selectable. Stats reducer collapsed to a single `cellAnnotations` / `cellSummaries` dict keyed by composite `${facet}::${subgroup}` strings; new `tests/boxplot-helpers.test.js` covers per-facet annotation merging.

### Fixed

- **Audit-23 Tier 5 — tooling robustness.** `formatP` non-finite contract pinned by 5 tests; `build-shared.js` now parses the concatenated bundle (`new Function(bundle)`) before atomically replacing it; pre-commit hook switches to stash-then-index-relative-diff so it can't silently re-stage drifted compiled outputs or overwrite a developer hot-patch.
- **Audit-23 Tier 3 — prefs schema-migration scaffold.** `migratePrefs(settings, fromVersion)` lands in `shared-prefs.js`; `loadAutoPrefs` threads parsed blobs through it. Pass-through today; future-version blobs reject so the load falls back to defaults. CSP + iframe sandbox attempts reverted (incompatible with `blob:` programmatic-click downloads).
- **Audit-23 Tier 2 reliability fixes.** `guessColumnType` no longer mis-classifies year / binary columns as `value` (≤ 12 distinct integers ⇒ `group`); scatter + lineplot visual prefs now round-trip through `vis` so they survive reloads; `wideToLong` and `reshapeWide` surface their silent-drop / silent-merge counts to the user.
- **Audit-23 Tier 1 quick fixes.** Boxplot `cellKey` switched to `JSON.stringify([facet, sg])` so labels containing `::` can't collide; UpSet handoff payloads gated on `FILE_LIMIT_BYTES` + path-separator-stripped `fileName`; `downloadCsv` headers now run through the same RFC 4180 escape as data cells (extracted as a pure `buildCsvString` for round-trip tests).
- **Scatter — visual prefs no longer wiped on every file parse.** Drops the `setPointColor("#648FFF")` etc. resets that audit-23 #1's first cleanup missed; only column-index slots + filter state reset on parse.

## [1.0.1] - 2026-04-23

> Long-form release notes: [`docs/release-notes/v1.0.1.md`](docs/release-notes/v1.0.1.md).

### Added

- **UpSet — full SuperExactTest-style multi-set intersection significance pipeline.** New `multisetIntersectionPExact` / `multisetIntersectionPPoisson` / `multisetIntersectionP` in `stats.js` (cross-validated against R's `SuperExactTest::cpsets`); UpSet wires them up as a click-to-compute side panel, then a sidebar batch-compute with progress bar, then on-plot stars / `p=…` markers, then green/red bar colouring with two-sided BH adjustment so depletion is no longer invisible. Universe-size override moves into the Statistics sidebar tile.
- **UpSet — dedicated "S#" set-id lane on the plot, mirroring "I#".** Compact `S1 ∩ S3 ∩ S5` form below the plot with full names on hover keeps high-degree intersections legible.
- **Lineplot — "None" option in the Error bars selector.** Fourth segmented option for clean mean-only curves; auto-axis treats "none" as zero.
- **Landing page — Ansuz rune (ᚨ) brandmark next to the title.** Inline SVG drawn from primitives so it themes via `currentColor` and renders identically across OSes.
- **CSV/TSV parser rewritten as an RFC 4180-style state machine.** New `tokenizeDelimited` handles quoted separators, embedded newlines, escaped `""`, BOM, CRLF/LF — every plot tool inherits the fix via `parseRaw` / `parseData`. 9 + 3 regression tests.
- **`fixDecimalCommas` rewritten as per-column detection.** US thousand separators (`1,000.50`) and label cells with commas (`E,coli`) no longer corrupted by the European-decimal-comma rewrite. 7 regression tests.
- **Fuzz harnesses now run in CI.** Default-cadence sweep on every PR, 10k × 3-seed release sweep weekly + manually triggerable.
- **CI guard for the landing-page test-count badge.** Drift between `npm test` total and the `index.html` badge fails loud.

### Changed

- **AesBox header bands desaturated — pale tint + deep text.** Replaces the saturated slate / emerald / purple fills with white text. New `--aes-*-header` / `--aes-*-header-text` CSS-var pair per role.
- **AesBox role-card pattern ported to lineplot + boxplot Configure steps.** Slate / emerald / purple cards for X / Y / Group by replace the plain `<label>` + `<select>` grid; column-role pickers unified to scatter's permanent "Variables" tile pattern across all three long-format tools.
- **Boxplot Configure step — full-per-column `ColumnRoleEditor` replaced with a compact "Other columns" panel.** Single filter checkbox per non-primary column; AesBox cards own the primary roles.
- **Boxplot column roles collapsed from five to four.** The "text" role merged into "filter" — `filter` and `text` were near-synonyms with no downstream payoff for the distinction.
- **Boxplot Filter step — live delta in the preview title + 300 ms flash on the preview card.** Title reads `Preview · 856 of 1024 rows · 168 filtered out`; numeric value-column tile no longer renders its dead placeholder.
- **Sidebar `ControlSection` default-open states standardised: exactly one section open per tool.** Picked the "workflow root" section per tool; everything else closed.
- **UI consistency sweep across the plot suite.** Lineplot picks up `BaseStyleControls` (gains background + grid colour pickers); boxplot/aequorin error-bars switch to `.dv-seg`; title / subtitle / axis-label inputs standardised; UpSet's title/subtitle move to a new "Labels" section.
- **Boxplot — Y-scale picker swapped from a dropdown to a 4-button segmented (Linear / Log₁₀ / Log₂ / Ln).** Exposes every choice without a click + re-click.
- **Boxplot — "Bar outline" toggle swapped from checkbox to segmented Off / On.** Last `<input type="checkbox">` in the style section gone.
- **Heatmap + Venn — step 2 conditionally renamed "Import check".** "Configure" is misleading where the step is just a parsed-matrix preview; Venn keeps "Configure" once 4+ sets fire the real picker flow.
- **Heatmap — per-axis "Show dendrogram" toggles for hierarchical clustering.** Independent row + column toggles; reserved margin collapses when off; detail (zoomed) view respects the same prefs.
- **Power tool — result number traffic-lighted when solving for power.** ≥ 80 % default, 60–80 % amber, < 60 % red. Theme-aware vars.
- **Power tool — mobile single-column layout.** Test → Solve-for → Effect size → Parameters → Result; chart card hidden below 900 px. Test-question banner orders correctly per viewport.
- **Landing page — tool topbar on mobile shows only the theme toggle + the cross-link between calculators.** Plot-tool icons hidden on phones (1100 px desktop floor).
- **Landing page — mobile phones see the calculators only, with a short note explaining why.** Plot tile group hidden ≤ 900 px; banner pinned to 314 px so it lines up with the tile grid above.
- **Lineplot — Grid off by default, significance-stars toggle moved to the below-plot stats tile.** Aligns with the rest of the suite; mirrors boxplot's stats-panel "Display on plot" convention.
- **UpSet — "Minimum intersection size" control swapped from a fixed 0–20 slider to a `NumberInput`.** Tiny uploads no longer waste 85 % of slider travel; large datasets no longer cap at 20. Auto-clamp on dataset swap.
- **UpSet — intersection-id labels and significance markers always render rotated -90°.** Vestigial `shouldRotateColumnIds` heuristic removed.
- **UpSet — upload-step "How to use" refreshed to cover the full feature set.** Three Controls bullets + new Statistics card with 5 bullets.
- **UpSet — statistics controls extracted into their own collapsible "Statistics" sidebar tile.** Display tile keeps only chrome + visual controls.
- **UpSet — intersection-statistics BH family no longer depends on display filters.** Display filters become purely visual; the family is fixed by the active set selection. Tests every intersection once and caches.
- **Benchmark — Tukey HSD / Games-Howell rows past R's `ptukey` floor rendered as "R-floor" (amber), not as failures.** Three-way verification (R / scipy / 20M-sample MC) confirms JS continues correctly past the cancellation point.
- **Statistical benchmark compares deep-tail p-values in log space and cross-validates against `PMCMRplus`.** Hybrid tolerance: absolute Δ ≤ 5e-3 above p = 0.01, `|log(p_R) − log(p_JS)| ≤ log(1.1)` below. Games-Howell + Dunn-BH "R references" replaced with the canonical PMCMRplus implementations.
- **Test render-mock — `useEffect` / `useLayoutEffect` now actually run, plus `createContext` / `useContext` scaffolding.** Old mock silently passed every render-smoke test that contained an effect.
- **CLAUDE.md — test-loader section updated to match the current `esbuild + vm` pattern.** Stale slice-and-regex prose retired.

### Fixed

- **Group / category colour choices now round-trip through Save / Load prefs and the auto-persist slot.** Per-group colour maps moved into `vis` (lineplot's `groupColors`, boxplot's `boxplotColors` / `categoryColors`); existing prefs machinery covers them unchanged.
- **Heatmap — cell-value tooltip tracks the cursor correctly in dark mode and keeps working when the zoomed detail plot is open.** `position: fixed` re-rooted by `filter: brightness(0.85)` on `.dv-plot-card`; switched to `position: absolute` against the chart wrapper.
- **Heatmap — detail (zoomed) plot now shows the crosshair cursor like the main plot.** Cursor was keyed off `interactive`; tooltip still fires there so the cursor should still signal "pointing at a cell".
- **Heatmap — CSV-export ref moved out of the render body into a `useEffect`.** Closes a render-purity violation that Strict Mode would expose.
- **Below-plot download buttons now stay right-anchored under flex wrap across all tools.** `marginLeft: "auto"` (+ `flexShrink: 0`) added everywhere the chip wraps to its own line.
- **UpSet — intersection-size labels rotate -90° + the bar area reserves headroom for stacked rotated labels.** Dynamic `labelHeadroom` from `topAxisMax` + widest sig-marker token prevents clipping above the plot.
- **UpSet — handoff `postMessage` listener now rejects cross-origin messages.** Closes an injection surface even though nothing leaves the browser.
- **Stats — deep-tail p-values no longer underflow to 0.** New `normsf(x)` (A&S polynomial below |x|=7, asymptotic series above) plus log-space final exponentiation in `betai` / `gammainc`, plus `tcdf_upper` / `fcdf_upper` / `betai_upper` upper-tail helpers wired into every test that subtracted near-1 floats.
- **Stats — Tukey HSD / Games-Howell p-values now tail-accurate.** New `_wprob_upper(w, k)` + `ptukey_upper(q, k, df)` using a non-cancelling identity; results stay accurate to ~1e-300.
- **Stats — `_wprob_upper` now adapts its integration window to the peak at u = −w/2.** Fixed `[-8, 8]` GL window missed the peak entirely for `w > ~16`; now centres the 48-node rule on the peak.
- **Numeric detection — Unicode minus / dashes / non-breaking spaces accepted, `1e999` / leading-zero IDs rejected.** New `normalizeNumericString` + `toNumericValue`; `isNumericValue` adds a leading-zero reject and a `Number.isFinite` guard. 8 regression tests.
- **Venn long-format detection — stricter heuristic.** Four combined signals replace the prior `>= 4 rows + 2 distinct + at-least-one-repeat` rule that false-positived on dup wide files and false-negatived on 3-row long-format. New `tests/venn.test.js`.
- **`autoDetectSep` — quote-aware, consistency-ranked separator detection.** TSVs whose headers had commas in free text no longer flip to comma-detection; CV per line ranks candidates so noise separators lose to real delimiters.
- **Aequorin — auto-rescaling Y-axis no longer silently overrides a manually set range.** New `autoYRange: true` pref + `Auto` button next to `Y min` / `Y max`. Manual edits flip auto-Y off.
- **Aequorin — calibration defaults now carry provenance + snapshot regression tests.** Allen & Blinks 1978 / Knight 1991 / Plieth 2006 citations in code; 4 regression tests pin the constants and per-formula outputs.
- **Aequorin — local parse-message state renamed `parseMessage`.** Distinct name surfaces any future misroute through the shell's red-only `parseError` API as a linter error rather than a silent UX bug.
- **Boxplot — facet / subgroup mode transitions clear the keyed annotation & summary dicts.** Closes a memory accumulator; reducer extracted into a sibling for unit-test coverage.
- **FileDropZone — file-read errors surface to the UI; `Reading file…` state shown during the async read.** `reader.onerror` was never wired.
- **Shared `_shell/chart-layout.ts` lifts `buildLineD` + `CHART_MARGIN` out of per-tool helpers.** Re-exported from each tool's `helpers.ts` barrel for back-compat.
- **Fuzz harnesses for scatter and lineplot now use the real helpers.** Eliminates drift between fuzz-mirrored math and production.
- **Dev `npm run watch` rebuilds `shared.bundle.js` on shared-file edits.** New `scripts/watch.js` wrapper supervises esbuild + the shared-bundle watcher.

## [1.0.0] - 2026-04-22

> Long-form release notes: [`docs/release-notes/v1.0.0.md`](docs/release-notes/v1.0.0.md).

First release under the Plöttr name. Supersedes the `dataviz` lineage (v0.4.0 – v0.10.0 below). No code regressions — the `1.0.0` bump marks the rename and stable public surface.

### Added

- **UpSet plot — On/Off toggles to hide intersection-size and set-size bar labels.** Cosmetic option for posters / slides where the numbers on top of bars are noise. Threaded through `VIS_INIT_UPSET` so auto-prefs persist; defaults to On.

### Changed

- **Project renamed from `dataviz` to `Plöttr`.** New brand, new repo (`evompmi/plottr`), new live URL. Every `localStorage` key and cross-tab event name kept on the legacy `dataviz-…` prefix so existing users' theme + per-tool auto-prefs survive the move.
- **Step nav redesigned as a classic horizontal stepper.** 36-px numbered circles connected by a progress line replace the pill-style buttons + chevron separators. Past steps show an SVG checkmark, current shows its number on the active fill, reachable-but-unvisited use a moss outline.
- **Moss accent propagated from the stepper to download chips and stats greens.** New `--step-ready` family (with `-bg` / `-border` siblings) retargets `.dv-btn-dl` and stats-panel "significant / achieved" accents away from the generic `--success-*` family.
- **UpSet Configure step — intersection-cutoff Min/Max use the canonical `−`/`+` stepper.** Replaces the bare `<input type="number">` so the chrome matches every other numeric input.
- **Venn → UpSet handoff now preserves the long-format signal.** Hand-off payload's `format` field follows `isLongFormat`, so UpSet's existing long-format branch fires correctly.
- **UpSet Configure step — "Sets to include" checkboxes themed to the CTA accent.** Closes a drift from the browser-default blue accent.
- **Venn upload — long-format CSVs are now detected and pivoted instead of silently parsed as 2-set wide.** Detection: 2 columns + ≥ 4 non-empty rows in column 2 with at least one repeat. Pivots via `parseLongFormatSets` so the 4+ sets UpSet nudge fires correctly.
- **Venn upload step — UpSet nudge is now persistent, promoted to a pill CTA, set-picker checkboxes themed.** Banner copy tightened to state the structural limit; CTA moved to its own `--cta-primary-bg` pill; dismiss button removed (the limitation is structural, not preference).
- **Venn Configure step — set-picker tile now leads, data preview trails.** Matches the upset / boxplot / aequorin reorder so the decision tile sits above the already-seen preview.

### Removed

- **Plot-tool page-header subtitles removed.** Every tool's one-line subtitle under the title duplicated the landing-page tile description; dropped from `PageHeader` and the seven plot-tool call sites.
- **Heatmap detail view — "Cluster n° X (rows/cols)" pill removed.** The highlighted main-plot selection conveys the same info; export filenames still carry the `_clusterN` suffix.
- **HowToCard disclosure chevron enlarged.** The 14-px `›` glyph replaced with a 22×22 SVG chevron, matching the stepper's SVG checkmark.

## [0.10.0] - 2026-04-22

> Long-form release notes: [`docs/release-notes/v0.10.0.md`](docs/release-notes/v0.10.0.md).

### Changed

- **Step nav — chevron between each step button signals when the next step becomes reachable.** A `❯` glyph between buttons turns green (`--step-ready`) only when pointing forward to a reachable-but-unvisited step; reachable buttons gain a green halo. Past chevrons stay neutral so the "this way forward" cue is unambiguous.
- **All plot tools — page header compacted: step buttons inline next to the tool name.** `PageHeader` gains a `middle` slot so the row reads `[icon + title] | [step buttons] | [PrefsPanel]` with bar separators, reclaiming ~60 px of vertical space above step content.
- **All plot tools — "Visual plot settings" button now only appears on the Plot step.** Hidden during Upload / Configure / Filter / Output where there's nothing plot-related to save.
- **All plot tools — 120 ms opacity fade on step transitions.** New `StepFade` wrapper smooths the swap; respects `prefers-reduced-motion: reduce`.
- **Upload step — separator-gate caption "Required before loading a file" removed.** The disabled drop-zone placeholder already conveyed the same gate.
- **Upload step — M-tier polish pass (collapsible "How to use" card, pill-chip example button).** Tallest block on step 1 collapses behind a new shared `HowToCard` primitive with `localStorage`-persisted state. Example-data link restyled as a `dv-btn dv-btn-secondary` pill with a "Try sample data:" prefix.
- **Upload step — S-tier polish pass (microcopy, accessibility, token hygiene).** Eleven small fixes from the upload-page UI audit: terser microcopy, real `<label>` bindings, keyboard-reachable `FileDropZone`, decorative emojis aria-hidden, status / alert roles on banners, new `--accent-primary-weak` token so drag-over backgrounds stay visible in dark mode.
- **UpSet + Boxplot — Configure step reordered so the data preview is the last tile.** Matches Aequorin's pattern; the user's eye lands on the decision tile instead of on rows already seen during upload.

### Removed

- **All plot tools — bottom-of-step "Next →" / "← Back" navigation buttons removed.** Top-nav chevron + green-outline cue makes them redundant. 11 buttons removed across the seven tools; UpSet's degree-cutoff state lifted to App so the top-nav commit path honours pending edits. Two error-recovery / mode-switch buttons retained.

## [0.9.1] - 2026-04-21

> Long-form release notes: [`docs/release-notes/v0.9.1.md`](docs/release-notes/v0.9.1.md).

### Changed

- **Internal — shared `_shell/PlotSidebar.tsx` component replaces seven copies of the sidebar frame.** All seven plot tools rendered the same sidebar wrapper inline; lifted into a `_shell` component with `sticky` / `width` props so heatmap's variant is expressible without duplication.
- **Internal — Heatmap `.tsx` folder-split into six sibling modules.** Last of the "three biggest tools" the architectural review flagged. Same cohesion-keyed pattern as boxplot / aequorin; no user-visible change.
- **Internal — Aequorin `.tsx` folder-split into seven sibling modules.** Second-largest tool file split into `chart` / `stats-panel` / `reports` / `plot-area` / `steps` / `controls` / `index` siblings. Completes the per-tool folder-split for the three biggest tools.

### Added

- **Internal — dedicated unit-test files for scatter, heatmap, aequorin, and lineplot pure helpers.** Four tools had only fuzz coverage on their `helpers.ts`, where sign-flips or off-by-ones could pass unchanged. Added 74 new numerical-correctness tests (676 → 750).

## [0.9.0] - 2026-04-21

> Long-form release notes: [`docs/release-notes/v0.9.0.md`](docs/release-notes/v0.9.0.md).

### Added

- **Heatmap tool — new browser-only matrix visualisation.** Hierarchical clustering on rows / columns (Euclidean / Manhattan / 1 − Pearson × average / complete / single linkage) and k-means (Lloyd / k-means++ with deterministic seeds, 2 ≤ k ≤ 20). Twelve palettes (viridis / plasma / magma / inferno / cividis / RdBu / bwr / RdYlBu / reds / blues / greens / spectral) with invert toggle. Normalisation modes (none / Z by row / Z by col / log₂(x+1)) auto-suggest the RdBu diverging palette when active. Interactive selection (drag / dendrogram-click / k-means-band-click) drives a linked detail panel with pruned dendrogram + cluster-strip carry-over. CSV / SVG / PNG / runnable `pheatmap` R-script export with cluster-id columns and `_clusterN` filename suffixes. Ships with a deterministic 500-gene × 6-sample example.
- **UpSet plot tool — new browser-only set-intersection visualisation for 4+ sets.** Top intersection-size bar chart + matrix + left set-size bars; sort modes (size / degree / set-order); filters (min intersection size, min/max degree window); selection → item list panel; per-region + bulk "All regions" CSV downloads with stable `I#` filename ids; on-plot column-id lane + legend; horizontal scrollability affordances (edge fades + "Scroll for more →" pill). Venn → UpSet hand-off via `postMessage` so a 4+ sets dataset arrives pre-loaded.
- **Persisted visual prefs across every plot tool.** Auto-persist to `localStorage` (debounced) plus a portable `<tool>-settings.json` Save / Load file with tool-name validation, defensive type checks, and unknown-key drop. Plot/axis labels excluded from auto-persist (dataset-specific) but round-trip through Save / Load. Controls collapsed behind a single gear-icon popover in `PageHeader` with `aria-haspopup="menu"`, outside-click + `Escape` close.
- **Shared `_shell/` plot-tool scaffold.** `usePlotToolState.ts` + `PlotToolShell.tsx` + `ScrollablePlotCard.tsx` lift ~22% boilerplate (step state, upload/parse fields, `vis` reducer with auto-prefs persistence, page-frame chrome) out of every plot tool.
- **Pre-commit hook rebuilds + re-stages drifted compiled outputs.** Native git hook (no husky) installed via `prepare`; bypass with `--no-verify`.
- **Per-tool fuzz harnesses for boxplot / scatter / aequorin / lineplot / venn (heatmap + upset already had them).** Each one feeds the shared pathological-input corpus through the tool's full pure-function pipeline and asserts shape invariants. Wired into `package.json` as `fuzz:<tool>`; default 2 × 1000 iterations; configurable via `FUZZ_SEED` / `FUZZ_N` / `FUZZ_QUIET`.
- **Cell-tooltip + interactive selection + linked detail panel for the heatmap.** Brush / dendrogram / k-means-band click; spotlight-mask highlight (no SVG strokes); side-by-side main + detail tile + full-width selection-data preview; pruned-subtree dendrogram + k-means-strip carry-over to the detail.
- **Heatmap k-means + cluster-id labels + cluster-keyed downloads.** `Cluster n° N` halo labels on the main + detail plots; cluster-keyed `_clusterN` SVG / PNG / CSV filenames; main-CSV gains a `cluster` column when row k-means is active.
- **Heatmap UI polish.** "Drag to zoom" hint, sidebar tiles collapsible, k-means k & seed `NumberInput`s span full tile width, three-state cluster-mode control, deterministic 500-gene example, dendrogram stroke-width preset for the detail tile, "show row / column names" toggles, k-means inter-cluster gap, palette invert + caching fix, plot-tile header reorganisation.
- **Venn — circle outline toggle, one-click "Regions" download, 4+ column picker.** Outline On/Off in Display sidebar; `⬇ Regions` emits one CSV per non-empty region (staggered firing); files with > 3 columns now accepted with a Configure-step picker.
- **UpSet UX polish.** Configure-step cutoff gate (> 8 sets), pre-plot degree-window cutoff, "Clear selection" plot-tile button, sidebar tiles collapsible, monochrome plot + sidebar simplification, dataset-adaptive `min size` ceiling, axis ticks evenly spaced + ≥ data max.
- **Multi-set intersection significance test (SuperExactTest-style).** Phase 1 lands `multisetIntersectionPExact` / `multisetIntersectionPPoisson` / `multisetIntersectionP` in `stats.js` cross-validated against R's `SuperExactTest::cpsets`; Phase 2 wires it up in UpSet as click-to-compute, then sidebar batch-compute, then on-plot stars / `p=…` markers, then green / red bar colouring with two-sided BH adjustment so depletion is no longer invisible.
- **Benchmark — clustering primitives cross-validated against R.** `pairwiseDistance` (Euclidean / Manhattan / 1 − Pearson) and `hclust` merge-heights (5 distance × linkage combos) on a fixed-seed 100 × 15 Gaussian matrix; comparison done on sorted vectors so tie-handling differences don't spuriously fail.
- **Actions panel — every download chip carries a descriptive `title` tooltip.**

### Changed

- **Boxplot, aequorin, heatmap, venn `.tsx` folder-splits.** Helpers extracted to `tools/<tool>/helpers.ts` (and for boxplot, full folder-split into 7 cohesion-keyed sibling modules); test loaders rewritten to read `helpers.ts` via esbuild CJS transform — no more brittle slice-cutoff. Venn helpers split a second time in v0.9.0 into six cohesion-keyed modules. Lineplot / scatter / upset helpers extracted in the same pattern.
- **Per-tool stats-routing duplication consolidated to `tools/_shell/stats-dispatch.ts`.** Boxplot / lineplot / aequorin had near-identical copies that were starting to drift; now one shared TypeScript module with 20 dispatcher tests.
- **Shared browser scripts concatenated into a single `tools/shared.bundle.js`.** Every tool HTML now loads exactly one `<script>`; canonical load order lives in the `FILES` array of `scripts/build-shared.js`. `prebuild` / `prewatch` / `pretest` keep it fresh.
- **Primary chrome accent retuned to slate-700 / slate-500-600-700 (light / dark) — near-greyscale, editorial.** Functional tokens (chart palettes, DNA / molarity purple, warning amber, plot teal, success / danger families, size / shape selectors) deliberately untouched. Dark-mode accents now consistently equal or dimmer than light.
- **Disclosure indicator redesigned: neutral circle, crisp SVG chevron via `mask-image`.** `--neutral-bg` / `--neutral-text`, 200ms `cubic-bezier(0.4, 0, 0.2, 1)` rotate.
- **Sidebar disclosure auto-scroll unified into `scrollDisclosureIntoView` (works in scroll-container _and_ page-scroll layouts).** 40 px trailing clearance so the next header sits comfortably inside the viewport. Covers boxplot / lineplot / aequorin / scatter / heatmap.
- **Render-perf — three memoization wins.** Boxplot KDE caching (per-render `WeakMap` keyed on the group's `allValues` reference) so violin / raincloud render once per data shape; heatmap cells `useMemo` so a 100 × 100 grid re-renders only when data / geometry / colour scale change; `React.memo` on `SliderControl` with a comparator that ignores the inline-arrow `onChange` prop.
- **UpSet sidebar / plot-frame polish.** Sidebar tiles collapsible, filter slider labels spelled in full, set-size axis tick gap nudged, "Set size" caption gap nudged, set-size axis line + tick marks added, left margin bumped so labels don't clip, horizontal-scroll wide plots, monochrome plot, dropped top-panel gridlines, dropped the floating top panel border.
- **Heatmap layout polish.** Plot-tile headers reorganised; redundant "Detail — N rows × M cols" caption dropped; default "Detail" title fallback dropped; redundant detail-tile "Clear" button dropped; main + zoomed detail plot now sit side-by-side with the selection-data preview spanning full width beneath; pruned hierarchical dendrograms carry over to the detail; k-means cluster colour strip carries over to the detail.
- **Heatmap k-means k ceiling raised 10 → 20.**
- **Scatter sidebar — collapsible tiles, "Reference line" renamed + repositioned, filename header dropped.**
- **Settings gear button bumped to 40 × 40 px** so it matches the theme toggle.
- **Aequorin chrome retunes.** Sample-selection pill amber softened to a warning-bg wash; Pool-by-name / Individual selector promoted out of the popover into a top-right `SERIES` pill matching `LAYOUT`; Series pill switched from DNA purple to the shared slate accent; Σ Baseline-corrected toggle aligned to the slate accent.
- **Venn → UpSet nudge now hands the current dataset off** instead of opening UpSet on stale data.
- **`ColorInput` no longer auto-expands typed `#abc` to `#aabbcc` mid-keystroke.**
- **SVG export — id grouping consistency pass across all plot tools.** Scatter background promoted to a `<g>`; heatmap subtitle pulled out of `<g id="title">` into its own sibling; CLAUDE.md's "Conventional ids" list extended.
- **`--on-accent-muted` theme variable** deduplicates the white-at-75% used in five "How to use" subtitle lines.
- **Stats-tile checkboxes use the slate `accentColor`** matching the rest of the chrome.
- **Lineplot Configure-step `Plot →` button moved to the bottom of the panel and uses `dv-btn-primary`** (was top-right teal `dv-btn-plot`); Boxplot Filter / Output step nav buttons aligned to the same convention.
- **Landing page Plots row regrouped by chart family.** X-vs-Y / group plots first, then set-membership tools, then heatmap.

### Fixed

- **UpSet — column-id rotation threshold is now width-aware** (`shouldRotateColumnIds(nCols, colW, idFontSize)`), not a magic `nCols > 10` cutoff.
- **UpSet — column identifiers tilt 90° once horizontal labels collide.**
- **Venn + UpSet — top "Plot" nav tab now respects pending set selection in Configure step.** Both tools' `navigateStep` wrapper commits `pendingSelection` before calling `setStep`; `canNavigate` gates on the pending set while in Configure.
- **UpSet — bulk downloads now track the rendered plot 1:1.** Re-pointed at `truncatedIntersections` so `⬇ All regions` / `⬇ Table` / `⬇ Items` honour the same sort + filters the chart uses.
- **UpSet — many SVG / layout fixes.** Y-axis label no longer collides with tick numbers at max font size; matrix zebra stripes shrink with filters; set names no longer collide with set-size bars at max font size; matrix click-capture rect no longer renders as a black block in some viewers; horizontal-scroll fade overlays dim with the plot card in dark mode; bars reach full panel length at the max value.
- **Heatmap clustering — `hclust` no longer drops leaves when the distance matrix is all-NaN.** Force-merges the two lowest-index active clusters at a sentinel height so the returned tree always covers every leaf.
- **Heatmap — detail (zoomed) plot respects the column k-means inter-cluster gap and lines up with the main plot.** New `colGapStartPx` / `rowGapStartPx` props + authoritative `basePlotW` / `basePlotH`.
- **Heatmap SVG export — exported files no longer render as a solid black canvas in Inkscape.** Switched every `fill="transparent"` to `fill="none" pointerEvents="all"`; `serializeSvgForExport` strips root `<svg>` inline `style` and the redundant `shape-rendering="crispEdges"` on the cells group.
- **Scatter regression — R² no longer silently reports 1.0 when Y has zero variance.** Returns `NaN`, formatted as "undefined".
- **Scatter — reference-line color picker no longer shows a broken `var(--danger-text)` value.** Replaced with the hex literal `#dc2626`.
- **Aequorin — error banner colours theme correctly in dark mode.** Hardcoded hex tokens swapped for `--warning-text` / `--danger-text`.
- **Aequorin — duplicate legend removed** from the combined trace plot (HTML legend leftover from before the SVG legend was wired up).
- **Group Plot — composition-pies header uses `--accent-warning`** instead of an off-palette burnt orange.
- **Group Plot — no longer renders garbled overlays after toggling a condition back on.** React keys now combine positional index + group name across every chart-level element so siblings are unique even when display labels collide.
- **Power Analysis curve fills the plot card** with `height: 100%` + `preserveAspectRatio="xMidYMid meet"`.
- **Venn diagram no longer collides with title and legend.** `fitCirclesToViewport` uses asymmetric reserves (`marginTop ≥ 40`, `marginBottom ≥ legendRows × 22 + 20`).
- **Landing page now scrolls when the tile grid exceeds the viewport.** Body relaxed to `min-height: 100vh`.
- **Dark-mode stats-table row highlight now clearly visible.** `--row-hover-bg` brightened to `#3d52a8`.
- **Venn intersection table — selected row + hover state aligned with the shared stats-table pattern.**
- **Removed unused `puppeteer-core` devDependency.** Drops 75 packages from `node_modules`.

### Removed

- **UpSet — dropped the "Top N" slider.** Min size + Min degree already express the two filters that actually matter, and the slider's interaction with sort mode was confusing.
- **UpSet — dropped the faint border around the top intersection-size panel.**
- **Venn — redundant "← Configure" back-button removed from the Plot step.** Step nav handles it.

## [0.8.0] - 2026-04-18

> Long-form release notes: [`docs/release-notes/v0.8.0.md`](docs/release-notes/v0.8.0.md).

### Added

- **Line Plot tool — new profile plot for long-format `(x, y, group)` data.** Mean ± error per group at each shared x; per-x test routing with BH adjustment across the x-axis; aggregate ↓ TXT / ↓ R; row-expand-to-detail with per-x test override and power analysis.
- **Dark mode** across the landing page and every tool. Sun/moon toggle, follows `prefers-color-scheme` on first visit, persists in `localStorage`, syncs across iframes. Plot cards stay white so exports render identically in any reader.
- **Horizontal orientation for Group Plot.** Flips all four plot styles to groups-on-y; annotations, grids, and pies rotate to match.
- **Subgroup-by for Group Plot.** Dashed dividers + independent stats per subgroup. Mutually exclusive with faceting (relaxed in v1.0.2).
- **R-script export from the Statistics tile and from the Power Analysis result card.** Closes the no-reproducibility-trail gap called out in the README.
- **Component CSS classes (`tools/components.css`)** — `dv-panel`, `dv-input`, `dv-label`, `dv-select`, `dv-btn-*`, `dv-num` with proper `:hover` / `:focus-visible` / `:disabled` states. Plus `−`/`+` numeric steppers replacing native browser arrows.
- **Logarithmic value axis for Group Plot.** Linear / Log₁₀ / Log₂ / Ln. Visual-only; stats run on raw data; zero/negative clamped with a warning.
- **Named SVG group ids for Inkscape.** Chart exports wrap elements in `<g id="…">` groups (`background`, `grid`, `axis-x`, `data-points`, `legend`, `cld-annotations`, …).
- **Export filenames carry the uploaded file's name.** `analysis1.csv` → `analysis1_groupplot.svg`. Faceted exports append the facet category.
- **Group Plot bar charts gain "None" + 95% CI error-bar options.** SEM / SD / 95% CI / None matching Aequorin; CI uses `tinv(0.975, n−1) · SEM`. Surfaces SEM + 95% CI columns in stats tables, TXT exports, and R-script descriptive blocks.
- **Error-bar type called out in the on-plot stats summary for barplots.**
- **Group Plot configure step requires group + value columns.** Filter & Rename disabled with a warning banner when either role is missing.
- **Bar outline controls** unified across Group Plot bar style and Aequorin inset barplot.

### Changed

- **Group Plot + Aequorin stats panels redesigned as a single unified summary table.** One row per facet / subgroup / aequorin set; expand inline for Groups / Assumptions / Test / Post-hoc / Power; aggregate ↓ TXT / ↓ R replace the old per-tile pairs. Per-row test override + "Use recommendation" affordance.
- **"Print summary below plot" is now a lean four-line recap.** Normality / Equal variance / Test / Post-hoc — full detail moves to the ↓ TXT / ↓ R downloads.
- **Per-facet / per-subgroup / per-x stats downloads split into separate files.** `<stem>_<slug>_stats.txt` / `.R` per set when more than one is eligible; staggered firing.
- **Stats-panel row hover uses a navy tint.** New `--row-hover-bg` token (light + dark) replacing the near-identical `--surface-sunken`.
- **Group Plot stats panel preferences persist across flat / subgroup / facet switches.** Lifted to App so panel re-mounts don't reset Display on plot / Show ns / Print summary toggles.
- **Subgroup summary below plot left-aligned under each subgroup band.** `textAnchor="start"` per subgroup so wide summaries don't overflow into neighbours.
- **Aequorin plot-page control panel restructured.** Axes / Labels / Style / Summary barplot regrouping; collapsible sections; X/Y inputs paired; debug column-grouping block removed.
- **Plot tools reflow on narrow viewports.** Dropped the `min-width: 1100px` floor from boxplot / aequorin / scatter / venn (later put back in v0.10.0 for plot tools — now a desktop-first design rule).
- **Toolbar icon buttons 32 × 32 → 40 × 40 px** with clearer focus rings; topbar height 46 → 50 px; landing page follows `prefers-color-scheme` on first visit.
- **Bar chart merged into `BoxplotChart`** — the standalone `BarChart` (~400 lines) becomes a `plotStyle === "bar"` branch sharing legend, annotation, and facet pipelines.
- Plus: scatter regression Label-position mini icons, segmented-toggle migration across scatter / venn / aequorin / power / molarity, `.dv-seg` / `.dv-seg-btn` extraction in `components.css`, lineplot axis-input rounding (2 decimals, step 0.1), internal stats-state cleanup (`statsUi` reducer), `renderSubgroupSummaries` extraction, aequorin setter-pattern simplification.

### Fixed

- **Bar-chart whisker overrun and missing end-caps under clipping.** Auto-y no longer extends to negative whiskers; whiskers clip to `[yMin, yMax]` in data-space and drop the end-cap on a clipped end (matplotlib `coord_cartesian` convention).
- **Boxplot stats-panel race conditions across flat / subgroup / facet mode switches.** Stable `key`s on each call site force fresh mounts; toggle-off paths now wipe every key in the keyed dicts; `App`-level `useEffect` reset of summaries on column change is removed (turned out to be unnecessary and was racing against `onSummaryForKey`).
- **`tinv` rewritten** — closed forms for df ≤ 2, Newton-Raphson + Cornish-Fisher seeding for df ≥ 3. Matches R's `qt()` to machine precision; the old pure-bisection `[-50, 50]` bracket silently clamped at extreme quantiles.
- **Zero-variance guards across stats** — `tTest`, `tukeyHSD`, `gamesHowell`, `oneWayANOVA`, `welchANOVA`, `leveneTest`, `cohenD`, `hedgesG` now return a populated `error` field instead of silently emitting NaN/Infinity.
- **`hedgesG` exact gamma-ratio bias correction.** Replaces the asymptotic shortcut; matches R's `effectsize::hedges_g()` at small n.
- **`sampleVariance` → Welford one-pass; `chi2inv` → Newton-Raphson** with Wilson-Hilferty seeding.
- **`compactLetterDisplay` and `kruskalWallis` degenerate-input guards.** CLD skips NaN pairs; KW all-tied case returns NaN + error instead of misleading `H = 0, p = 1`.
- **Root-finder bracket expansion in `bisect`, `qtukey`, `powerAnova`.** Fixed brackets were silently clamping to stale endpoints.
- Plus: dark-mode Σ Baseline pill dimmed, aequorin Y auto-rescale rounded to 2 decimals, scatter regression default uses a hex literal (CSS vars leaked into SVG), aequorin inset CLD-letter wiring fix, Group Plot enforces one `value` column, dark-mode chrome dim fixes across molarity / disclosure / Σ pills / `.dv-btn-primary` / power / aequorin Combined-Faceted toggle.

## [0.7.1] - 2026-04-13

> Long-form release notes: [`docs/release-notes/v0.7.1.md`](docs/release-notes/v0.7.1.md).

### Fixed

- **StatsTile test assertions** updated from `el.type === "div"` to `"Fragment"` after the component switched to returning a fragment.
- **Prettier formatting** reformatted files flagged by `format:check` in CI.

## [0.7.0] - 2026-04-13

> Long-form release notes: [`docs/release-notes/v0.7.0.md`](docs/release-notes/v0.7.0.md).

### Added

- **Bar gap control in Group Plot bar style** and bar-width + gap controls in the Aequorin inset barplot.
- **Show ns toggle for bracket annotations.** Hides non-significant brackets when on-plot brackets are selected.

### Changed

- **StatsTile split into two tiles.** "Statistics display" (non-collapsible) for on-plot controls; "Statistics summary" (collapsible) for assumptions / test / post-hoc / power / TXT report.
- **Stats-summary SVG print is now opt-in.** Separate "Print summary below plot" checkbox, unchecked by default, so post-hoc tables don't eat plot space.
- **Dark-mode chrome themed.** Plot cards dim via `filter: brightness(0.85)` (render-only); scatter selectors, "How to use" tiles, and the step-nav active pill gain dedicated CSS variables.
- **Tool top bar redesigned as an icon strip** (theme-toggle │ home │ other tools); current tool's icon omitted as the you-are-here marker.
- **Unified download chip style** (single green `⬇ SVG / PNG / CSV / TXT`) and prominent accent disclosure indicator across all tools.
- **Plot-page control panels share a 279 px width.** Group Plot, Aequorin, Scatter, Power normalised to one number.
- **Plot frame exported as four named lines** so sides can be deleted individually in Inkscape.
- **Venn layout refinement.** Iterative circle-position refinement + a Readability slider that blends strict proportionality and balanced layout.
- **Group Plot stats run per facet.** Each facet gets its own `StatsTile`, annotations, and TXT download. Stats files renamed for context (`groupplot_<category>_stats.txt`).
- **Group Plot rename panel — every group/filter column is reorderable.** Drag handles + per-column orderings preserved when a column becomes primary group or facet.
- **Group Plot enforces a single `group` column.** Selecting `group` demotes the previous holder to `filter`.
- **Aequorin inset barplot tile** gains a three-state model (hidden / expanded / minimised); per-replicate table moves to its own collapsible tile; Combined/Faceted toggle sits as a quiet segmented toggle.
- Plus: scatter grid off by default; "Show ns" off by default; power tool no longer rearranges on narrow viewports; landing-page theme toggle aligned with the rightmost tile; inward-whisker math fix.

### Removed

- **"← Calibration" back button** above Aequorin's plot area (redundant with step navigation).
- **Duplicate theme toggle** inside tool `PageHeader`s — top-bar toggle is the single source of truth.

### Fixed

- **Aequorin plot tiles stayed bright white in dark mode.** Outer `ChartTile` / `IntegralTile` now use themed `--surface` / `--border-strong`.
- **Aequorin Combined/Faceted toggle not responding to clicks.** Sticky Sample-selection row was eating clicks; added `width: fit-content`.
- **Aequorin condition rename lag + stale chart.** Split heavy numeric memos from label merges so edits skip the full recompute; added `label` to the `series` memo dep signature.
- **Group Plot facet re-render storm.** Extracted a memoised `FacetTrio` so each facet only re-renders on its own input changes.
- **Group Plot facet radio buttons flickered across facets.** Per-facet `StatsTile`s shared a hardcoded `name`; now generated via `React.useId()`.
- **Venn exports rendered as black blobs in Inkscape.** Click-hit circles used `fill="transparent"` (HTML/CSS-only). Swapped to `fill="none" pointer-events="all"`.
- Plus: aequorin sample-selector empty-state, Venn region click target, on-plot annotation ink, bar-style "Color by" point colours, benchmark page theme sync, power-tool premature horizontal scrollbar, top-bar theme toggle iframe sync via `postMessage`, dark-mode nested-`.dv-plot-card` over-dim.

## [0.6.0] - 2026-04-12

> Long-form release notes: [`docs/release-notes/v0.6.0.md`](docs/release-notes/v0.6.0.md).

### Added

- **`tools/stats.js`** — new plain-JS module: distributions, descriptive helpers, normality / equal-variance tests, two-sample and k-sample tests, effect sizes, post-hocs, CLD, and `selectTest` for auto-picking. Benchmarked against R at ±5×10⁻³.
- **`StatsTile` in boxplot and aequorin** — assumption checks → recommended test → post-hocs → on-plot CLD / brackets → embedded summary block in exports. Hidden for k < 2 or faceted views.
- **Statistical benchmark vs R.** `benchmark/run-r.R` + `benchmark/run.js` produce `benchmark.html`; 285 comparisons, max |Δ| ≈ 8.2×10⁻⁷.
- **Landing page benchmark link.** Replaces the Twain quote with a live test count.
- **Load example dataset links** in bargraph + boxplot upload panels (seeded Arabidopsis 3 × 3 × 8 long format) and aequorin (CO7 elicitor time-course).
- **Aequorin jitter points** — optional jittered overlay on the integral barplot.

### Changed

- **StatsTile gains a Power analysis section.** Observed effect size, achieved power at α = 0.05, and required n to reach 80 %. Rank tests estimated from parametric analogs, flagged as approximations.
- **StatsTile gains a "Download report" button** — plain-text TXT export with descriptives, assumptions, chosen test, post-hoc pairs.
- **Stats summary embedded in SVG.** Grey monospace block below the legend, included in SVG/PNG exports.
- **Aequorin plot page restructured.** Collapsible time-course tile + single Integral tile with a Raw / Baseline-corrected toggle and per-replicate CSV. Replaces the dual-barplot layout.
- **Merged bargraph into Group Plot.** Box / violin / raincloud / bar picked from one dropdown; `bargraph.html` becomes a redirect shim.
- **Tool pages have `min-width: 1100px`.** Narrow viewports get a horizontal scrollbar instead of broken layout.
- **Calculator tool mobile-friendly.** Removes the 1100 px floor and stacks vertically below 600 px.
- **Power primitives moved into `stats.js`.** Single home for all numeric code.
- Plus: StatsTile assumption captions clarified, bargraph CSV/style polish, power table shows α = 0.05 / 0.01 / 0.001, brackets show all pairs with non-significant labelled "ns".

### Removed

- **Bargraph remnants.** `bargraph.tsx`, `bargraph.html`, the `bargraph` icon, `?style=bar` URL handling. Merge into Group Plot complete.

### Fixed

- **Power tool ANOVA n-solver jumped to 100000 for large effect sizes at k ≥ 6.** Root cause: `ncf_sf` truncating its Poisson mixture at a fixed ±500-step window. Widens to ±8σ with early exit and a normal-approx short-circuit for λ > 1000.
- **`gammainc` silently wrong at large `a`.** Series loop's fixed 200-iter cap insufficient at a ≈ 10000. Scaled the cap with √a; propagated into `chi2cdf` and large-df F-tails.
- **`ncchi2cdf` truncated Poisson mixture.** Same fix as `ncf_sf`.
- Plus: missing `BracketPair.pAdj` type, unused `maxW` / `insetStrokeColors`, missing filter-panel checkboxes for numeric `filter` / `text` columns, calculator mobile scrolling.

## [0.5.1] - 2026-04-11

> Long-form release notes: [`docs/release-notes/v0.5.1.md`](docs/release-notes/v0.5.1.md).

### Added

- **Landing page shows real git version.** Derived from `git describe --tags` via a build-time script writing `tools/version.js`.

### Fixed

- **`kde()` mean-in-reduce bug.** Precompute the mean before the variance reduce; bandwidth selection was O(n²) and violin/raincloud on ~10k points hung for seconds. Output unchanged.

## [0.5.0] - 2026-04-11

> Long-form release notes: [`docs/release-notes/v0.5.0.md`](docs/release-notes/v0.5.0.md).

### Added

- **Source maps** alongside compiled `tools/*.js` for debuggable stack traces.
- **`CHANGELOG.md`** following Keep a Changelog.
- **Error boundary around every tool's root `<App />`.** Readable fallback with copyable technical details and a reload button, replacing the blank-screen crash mode.

### Changed

- **CI and deploy run on Node.js 22.** `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24` opt-in ahead of GitHub's June 2026 Node 20 deprecation.
- **`ColorInput` accepts 3-digit hex.** `#abc` → `#aabbcc`, normalised to lowercase 6-digit.
- **README trimmed** to a single overview table; per-tool walkthroughs live in each tool's How-to panel.

## [0.4.0] - 2026-04-11

> Long-form release notes: [`docs/release-notes/v0.4.0.md`](docs/release-notes/v0.4.0.md).

First tracked release. Baseline of features shipped to GitHub Pages prior to the introduction of this changelog.

### Added

- **Six browser-only tools.** Aequorin, Boxplot, Bargraph, Scatter, Venn, plus the Molarity and Power calculators.
- **Landing page + iframe-loaded tools.** Vendor prefetch progress bar; SVG / PNG / CSV export everywhere.
- **Shared scaffolding.** `tools/shared.js` utilities, plain-JS React components, CSV/TSV parsing with auto-separator + decimal-comma fix.
- **CI + tooling baseline.** TypeScript typecheck, ESLint + Prettier, GitHub Actions workflow, custom test harness, minified esbuild bundles.

[Unreleased]: https://github.com/evompmi/plottr/compare/v1.7.0...HEAD
[1.7.0]: https://github.com/evompmi/plottr/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/evompmi/plottr/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/evompmi/plottr/compare/v1.5.3...v1.6.0
[1.5.3]: https://github.com/evompmi/plottr/compare/v1.5.2...v1.5.3
[1.5.2]: https://github.com/evompmi/plottr/compare/v1.5.1...v1.5.2
[1.1.0]: https://github.com/evompmi/plottr/compare/v1.0.5...v1.1.0
[1.0.0]: https://github.com/evompmi/plottr/compare/v0.10.0...v1.0.0
[0.7.1]: https://github.com/evompmi/dataviz/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/evompmi/dataviz/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/evompmi/dataviz/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/evompmi/dataviz/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/evompmi/dataviz/compare/v0.4.0...v0.5.0
