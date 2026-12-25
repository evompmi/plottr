// boxplot/index.tsx — App orchestrator for the Group Plot tool. This file is
// the esbuild entry point (bundles to tools/boxplot/index.js) and only holds state
// wiring — chart rendering, step panels, sidebar controls, and stats-panel
// live in sibling modules under tools/boxplot/.

import {
  type ActionsPanelDownload,
  PlotToolShell,
  WorkspaceLayout,
  navigateToTool,
  setHandoff,
  useExampleLink,
  useHandoff,
  usePlotToolState,
} from "../_shell";
import {
  ERROR_BAR_LABELS,
  mergeSubgroupAnnotations,
  AnnotationSpec,
  BoxplotGroup,
  CompositionTable,
  FacetCell,
  OrderableCol,
  Subgroup,
  SubgroupedData,
  compositionTableCsv,
} from "./helpers";
import {
  FLAT_KEY,
  buildCompositionTables,
  buildGroups,
  buildStatsPanelSets,
  cellKey,
  firstSeenOrder,
  mergeStoredOrder,
  renameInOrder,
  splitBySubgroup,
  splitRowsForExport,
  type ExportSplit,
  statsPanelModeOf,
} from "./derive";
import { UploadStep, ConfigureStep, FilterStep } from "./steps";
import { PlotControls } from "./controls";
import { PlotArea, FacetPlotList } from "./plot-area";
import { BoxplotStatsDisplayBar, BoxplotStatsPanel, statsInit, statsReducer } from "./stats-panel";
import "./i18n";
import { tt, useT } from "./i18n";

import { isNumericValue, seededRandom } from "../_core/numeric";
import {
  autoDetectSep,
  detectWideFormat,
  fixDecimalCommas,
  guessColumnType,
  parseRaw,
  reshapeWide,
  wideToLong,
} from "../_core/csv";
import {
  downloadCsv,
  downloadCsvs,
  downloadPng,
  downloadPngs,
  downloadSvg,
  downloadSvgs,
} from "../_core/download";
import { fileBaseName } from "../_core/download";
import type { ColumnRole } from "../_core/csv";
const { useState, useReducer, useMemo, useCallback, useRef } = React;

const VIS_INIT_BOXPLOT = {
  plotTitle: "",
  yLabel: "Value",
  plotBg: "#ffffff",
  showGrid: false,
  gridColor: "#e0e0e0",
  boxFillOpacity: 0.15,
  boxCorners: "rounded",
  boxOutline: "group",
  boxOutlineColor: "#000000",
  boxWidth: 70,
  boxGap: 0,
  // Plot-area size, as % of the automatic size (100 = default).
  plotWidthPct: 100,
  plotHeightPct: 100,
  pointSize: 2.5,
  showPoints: true,
  markOutliers: true,
  jitterWidth: 0.6,
  pointOpacity: 0.6,
  xLabelAngle: 0,
  tickFontSize: 11,
  yMinCustom: "",
  yMaxCustom: "",
  yScale: "linear",
  showCompPie: false,
  plotStyle: "box",
  horizontal: false,
  errorType: "sem",
  errStrokeWidth: 1.2,
  showBarOutline: false,
  barOutlineWidth: 1.5,
  barOutlineColor: "#333333",
  barOpacity: 0.25,
  // Per-group / per-colour-category colours, keyed by name. Live in `vis`
  // (rather than local useState) so they auto-persist to localStorage +
  // round-trip through the PrefsPanel file save/load. Names that don't
  // match a saved entry fall back to the palette default.
  boxplotColors: {},
  categoryColors: {},
  // Discrete-palette key driving the per-group colour seed. Default
  // "okabe-ito" is byte-identical to PALETTE so existing behaviour is
  // preserved exactly. User picks from DISCRETE_PALETTES via the
  // <DiscretePaletteRow> dropdown in the Conditions section.
  discretePalette: "okabe-ito",
  // Independent palette for the per-point Color-by aesthetic — shown only
  // when the user picks a "Color by" column under Plot style → Color by.
  // Stored separately so picking a Set1 group palette doesn't surprise the
  // user by also recolouring point categories (and vice versa).
  categoryPalette: "okabe-ito",
};

// ── Bundled example dataset ──
// Arabidopsis biomass × 3 genotypes × 3 treatments × 8 replicates = 72
// rows. Effects are tuned so k=3 ANOVA + Tukey is meaningful, facet-by-
// Treatment works, and group colours / filters / renames all have
// something interesting to show. Generated once at module-eval time
// from a seeded RNG so the example is reproducible across reloads —
// same convention every other tool's app.tsx uses for its EXAMPLE_*
// bundled-data const (heatmap's IIFE pattern; the literal CSV / TSV
// strings in scatter / lineplot / aequorin / venn / upset / volcano).
const EXAMPLE_CSV = (() => {
  const rng = seededRandom(42);
  // Box–Muller standard normal from the seeded uniform RNG.
  const norm = () => {
    const u = Math.max(rng(), 1e-9);
    const v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const genotypes = [
    { name: "WT", base: 100 },
    { name: "abi4", base: 96 },
    { name: "oxSOS1", base: 128 },
  ];
  const treatments = [
    { name: "control", delta: 0, sd: 8 },
    { name: "drought", delta: -24, sd: 10 },
    { name: "salt", delta: -5, sd: 9 },
  ];
  const lines = ["Genotype,Treatment,Replicate,Biomass_mg"];
  for (const g of genotypes) {
    for (const t of treatments) {
      for (let r = 1; r <= 8; r++) {
        const v = g.base + t.delta + norm() * t.sd;
        lines.push(`${g.name},${t.name},${r},${v.toFixed(1)}`);
      }
    }
  }
  return lines.join("\n");
})();

/* ── Main App (orchestrator) ───────────────────────────────────────────────── */

export function App() {
  const trApp = useT();
  const shell = usePlotToolState("boxplot", VIS_INIT_BOXPLOT);
  const {
    step,
    setStep,
    fileName,
    setFileName,
    setParseError,
    sepOverride,
    setSepOverride,
    setCommaFixed,
    setCommaFixCount,
    setCommaGuesses,
    setInjectionWarning,
    vis,
    updVis,
  } = shell;

  // Upload & navigation
  const [rawText, setRawText] = useState<string | null>(null);
  const [dataFormat, setDataFormat] = useState<"long" | "wide">("long");
  // Count of cells dropped by wideToLong on the last parse. 0 means clean
  // reshape; >0 means the user should know about silent shrinkage from
  // empty / non-numeric cells in their wide-format input.
  const [wideSkipped, setWideSkipped] = useState(0);

  // Parsing
  const [parsedHeaders, setParsedHeaders] = useState<string[]>([]);
  const [parsedRows, setParsedRows] = useState<string[][]>([]);
  const [hasHeader, setHasHeader] = useState(true);

  // Column config & filtering
  const [colRoles, setColRoles] = useState<ColumnRole[]>([]);
  const [colNames, setColNames] = useState<string[]>([]);
  const [filters, setFilters] = useState<Record<number, FilterEntry>>({});
  const [valueRenames, setValueRenames] = useState<Record<number, Record<string, string>>>({});

  // Plot state. boxplotColors + categoryColors now live in `vis` so the
  // PrefsPanel's Save / Load file and the auto-persist localStorage slot
  // cover them. Exposed as read-through variables with function-capable
  // setters so existing call sites (including functional updaters) work
  // unchanged.
  // Wrap the `|| {}` fallback in useMemo so the empty-object reference is
  // stable across renders. Otherwise downstream useMemo / useCallback that
  // depend on `boxplotColors` would re-fire every render even when the
  // underlying vis state didn't change. Same pattern for categoryColors
  // below and the scatter mapping dicts.
  const boxplotColors: Record<string, string> = useMemo(
    () => vis.boxplotColors || {},
    [vis.boxplotColors]
  );
  const setBoxplotColors = useCallback(
    (
      updater: Record<string, string> | ((prev: Record<string, string>) => Record<string, string>)
    ) =>
      updVis((s) => ({
        boxplotColors:
          typeof updater === "function" ? updater(s.boxplotColors || {}) : updater || {},
      })),
    [updVis]
  );
  const [plotGroupRenames, setPlotGroupRenames] = useState<Record<string, string>>({});
  const [disabledGroups, setDisabledGroups] = useState<Record<string, boolean>>({});
  // Per-column ordering keyed by column index. Any column that can appear in
  // the rename panel (group/filter role) gets its own order array here, so the
  // user can reorder values during the filter step before ever picking a
  // "Facet by" or "Color by" column in the plot step.
  const [columnOrders, setColumnOrders] = useState<Record<number, string[]>>({});
  const setOrderForCol = (i: number, newOrder: string[]) =>
    setColumnOrders((prev) => ({ ...prev, [i]: newOrder }));
  const [colorByCol, setColorByCol] = useState(-1);
  const categoryColors = useMemo(() => vis.categoryColors || {}, [vis.categoryColors]);
  const setCategoryColors = useCallback(
    (
      updater: Record<string, string> | ((prev: Record<string, string>) => Record<string, string>)
    ) =>
      updVis((s) => ({
        categoryColors:
          typeof updater === "function" ? updater(s.categoryColors || {}) : updater || {},
      })),
    [updVis]
  );
  const [facetByCol, _setFacetByCol] = useState(-1);
  const [subgroupByCol, _setSubgroupByCol] = useState(-1);
  // Facet and subgroup are independent. The only cross-guard is that they
  // can't be the same column (degenerate: every facet has one subgroup).
  // The dropdowns also filter each other's pool so the user can't pick a
  // collision. Each column change clears the keyed cell-annotation /
  // summary dicts so stale entries from previous categories don't
  // accumulate across long sessions.
  const handleSetFacetByCol = (v: number) => {
    if (facetByCol !== v) dispatchStats({ type: "clearCells" });
    _setFacetByCol(v);
    if (v >= 0 && v === subgroupByCol) _setSubgroupByCol(-1);
  };
  const handleSetSubgroupByCol = (v: number) => {
    if (subgroupByCol !== v) dispatchStats({ type: "clearCells" });
    _setSubgroupByCol(v);
    if (v >= 0 && v === facetByCol) _setFacetByCol(-1);
  };
  // One composite-key dict covers every plot mode. The active mode shapes
  // the keys (App composes `${facet}::${subgroup}`, with empty strings for
  // missing dimensions) and the panel below stamps annotations / summaries
  // back into the dict via setCell*.
  const [statsUi, dispatchStats] = useReducer(statsReducer, statsInit);
  const handleStatsShowSummaryChange = (v: boolean) =>
    dispatchStats({ type: "setShowSummary", value: v });
  const handleStatsDisplayModeChange = (v: "none" | "cld" | "brackets") =>
    dispatchStats({ type: "setDisplayMode", value: v });
  const setStatsShowNs = (v: boolean) => dispatchStats({ type: "setShowNs", value: v });
  // Stable references so `FacetTrio`'s shallow-compare memo can skip
  // re-rendering unaffected facets when one map entry updates.
  const setCellAnnotation = useCallback(
    (key: string, spec: AnnotationSpec | null) =>
      dispatchStats({ type: "setCellAnnotation", key, value: spec }),
    []
  );
  const setCellSummary = useCallback(
    (key: string, txt: string | null) => dispatchStats({ type: "setCellSummary", key, value: txt }),
    []
  );

  const facetRefs = useRef<Record<string, SVGSVGElement | null>>({});
  const chartRef = useRef<SVGSVGElement>(null);

  const resetDerived = useCallback(() => {
    setValueRenames({});
    setBoxplotColors({});
    setPlotGroupRenames({});
    setDisabledGroups({});
    setColumnOrders({});
    setColorByCol(-1);
    setCategoryColors({});
    _setFacetByCol(-1);
    _setSubgroupByCol(-1);
    dispatchStats({ type: "reset" });
    updVis({ yMinCustom: "", yMaxCustom: "" });
  }, [setBoxplotColors, setCategoryColors, updVis]);

  const buildFilters = (hdrs: string[], rws: string[][]) => {
    const f: Record<number, FilterEntry> = {};
    hdrs.forEach((_, i) => {
      const u = [...new Set(rws.map((r) => r[i]))].sort();
      f[i] = { unique: u, included: new Set(u) };
    });
    return f;
  };

  // Detected separator from the most recent parse, surfaced to the user on
  // the Configure step ("(detected: tab)") so they can sanity-check what
  // auto-detect picked. Stays empty until the first successful parse.
  const [detectedSep, setDetectedSep] = useState<string>("");

  const doParse = useCallback(
    (text: string, sep: string) => {
      // Resolve "auto" (sep === "") before fixDecimalCommas so European
      // semicolon-CSVs ("1,5;2,3") still get their decimal commas fixed
      // — `fixDecimalCommas` short-circuits on sep === "". The shared
      // detector returns the override unchanged when non-empty, or its
      // best guess (string for known delimiters, RegExp /\s+/ as the
      // whitespace fallback) when empty.
      const resolved = autoDetectSep(text, sep);
      const effectiveSep = typeof resolved === "string" ? resolved : "";
      setDetectedSep(effectiveSep);
      const dc = fixDecimalCommas(text, effectiveSep);
      const fixedText = dc.text;
      setCommaFixed(dc.commaFixed);
      setCommaFixCount(dc.count);
      setCommaGuesses(dc.guesses);
      setRawText(fixedText);

      const { headers, rows, hasHeader: hh, injectionWarnings } = parseRaw(fixedText, effectiveSep);
      setInjectionWarning(injectionWarnings);
      if (!headers.length || !rows.length) {
        setParseError(tt("boxplot.err.empty"));
        return;
      }
      setParseError(null);

      const isWide = detectWideFormat(headers, rows);
      if (isWide) {
        const { headers: lh, rows: lr, skipped } = wideToLong(headers, rows);
        setParsedHeaders(lh);
        setParsedRows(lr);
        setHasHeader(true);
        setColRoles(["group", "value"]);
        setColNames([...lh]);
        setFilters(buildFilters(lh, lr));
        resetDerived();
        setDataFormat("wide");
        setWideSkipped(skipped || 0);
        setStep("plot");
      } else {
        setWideSkipped(0);
        setParsedHeaders(headers);
        setParsedRows(rows);
        setHasHeader(hh);
        // guessColumnType is per-column, so it can hand back multiple "group"
        // or "value" roles (e.g. two low-cardinality categorical columns or two
        // numeric columns). Group Plot only uses one x-axis grouping column and
        // one numeric value column — keep the first guess of each and demote
        // any later ones to "filter" so the configure step never starts in a
        // state the user can't reach via the UI.
        {
          let seenGroup = false;
          let seenValue = false;
          setColRoles(
            headers.map((_, i) => {
              const r = guessColumnType(rows.map((row) => row[i] ?? ""));
              if (r === "group") {
                if (seenGroup) return "filter";
                seenGroup = true;
                return r;
              }
              if (r === "value") {
                if (seenValue) return "filter";
                seenValue = true;
                return r;
              }
              return r;
            })
          );
        }
        setColNames([...headers]);
        setFilters(buildFilters(headers, rows));
        resetDerived();
        setDataFormat("long");
        setStep("configure");
      }
    },
    [
      resetDerived,
      setCommaFixed,
      setCommaFixCount,
      setCommaGuesses,
      setInjectionWarning,
      setParseError,
      setStep,
    ]
  );

  const handleFileLoad = useCallback(
    (text: string, name: string) => {
      setFileName(name);
      doParse(text, sepOverride);
    },
    [sepOverride, doParse, setFileName]
  );
  const loadExample = useCallback(() => {
    // sepOverride is intentionally cleared so the Override disclosure in
    // AutoDetectUploadPanel stays closed when the user navigates back to
    // the upload step — the auto-detector will resolve "," from the
    // bundled example just as well as a hard-coded value. Skipping the
    // reset would leak the legacy gated-mode default into the new flow.
    setSepOverride("");
    setFileName("example_plant_growth.csv");
    doParse(EXAMPLE_CSV, "");
  }, [doParse, setFileName, setSepOverride]);

  // The landing's "Try it on example data" link (#/boxplot?example) opens the
  // example straight on the plot step.
  useExampleLink("boxplot", () => {
    loadExample();
    setStep("plot");
  });

  // Paste-data ingestion path. UploadPanel hands us raw text + a synthetic
  // file name ("pasted_data.csv"); size has already been gated against
  // FILE_LIMIT_BYTES inside the panel. We funnel through the same doParse
  // pipeline as a dropped file with sep="" so auto-detect kicks in.
  const handleTextPaste = useCallback(
    (text: string, name: string) => {
      setFileName(name);
      setSepOverride("");
      doParse(text, "");
    },
    [doParse, setFileName, setSepOverride]
  );

  // Inter-tool hand-off consumer (e.g. RLU timecourse's Σ barplot tile →
  // "↗ Open in Group Plot"). The source tool already produced clean structured
  // data and the user implicitly confirmed the column roles by choosing this
  // destination, so the configure step is skipped.
  useHandoff("boxplot", (payload) => {
    if (typeof payload.csv !== "string" || !payload.csv) return;
    // Same reasoning as `loadExample`: leave sepOverride empty so the
    // Override disclosure doesn't pop open if the user backtracks to
    // upload. Handoff payloads are always emitted as comma-separated by
    // the source tool, so `autoDetectSep` resolves correctly.
    setSepOverride("");
    setFileName(payload.fileName || "from_handoff.csv");
    doParse(payload.csv, "");
    // Apply the source-tool-supplied y-axis label after doParse so the
    // batched update lands before the next render's valueColName useEffect
    // fires. That effect treats the label as "auto" only when current ===
    // "" || === VIS_INIT_BOXPLOT.yLabel || === prevAutoYLabel.current —
    // none of which match a source-supplied override, so the auto-sync
    // silently leaves it alone. The user can still rename via the Labels
    // tile; the override doesn't lock anything.
    if (typeof payload.yLabel === "string" && payload.yLabel.trim() !== "") {
      updVis({ yLabel: payload.yLabel.trim() });
    }
    setStep("plot");
  });

  const resetAll = () => {
    setRawText(null);
    setParsedRows([]);
    setParsedHeaders([]);
    setFileName("");
    setInjectionWarning(null);
    setStep("upload");
  };

  const applyRename = (ci: number, v: string) =>
    valueRenames[ci] && valueRenames[ci][v] != null ? valueRenames[ci][v] : v;

  const filteredRows = useMemo(
    () => parsedRows.filter((r) => r.every((v, ci) => !filters[ci] || filters[ci].included.has(v))),
    [parsedRows, filters]
  );

  const renamedRows = useMemo(
    () => filteredRows.map((r) => r.map((v, ci) => applyRename(ci, v))),
    // applyRename is a closure over valueRenames; depending on valueRenames
    // is sufficient to invalidate this memo when renames change. Including
    // applyRename itself would re-fire on every render since the closure
    // is re-created each time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filteredRows, valueRenames]
  );

  const activeColIdxs = useMemo(
    () =>
      colRoles.reduce<number[]>((acc, r, i) => {
        if (r !== "ignore") acc.push(i);
        return acc;
      }, []),
    [colRoles]
  );

  const groupColIdx = colRoles.indexOf("group");
  const valueColIdx = colRoles.indexOf("value");

  // Auto-default the Y-axis label to the selected value column's name.
  // The label is considered "auto" — and gets resynced when the value
  // column changes or is renamed — as long as it still equals the
  // baseline placeholder ("Value"), the empty string, or the previous
  // column name we'd set it to ourselves. The moment the user types
  // anything else into the label control tile, the label diverges from
  // all three sentinels and we stop touching it, so customisations
  // survive subsequent column picks and renames.
  const valueColName = valueColIdx >= 0 ? colNames[valueColIdx] || "" : "";
  const prevAutoYLabel = useRef<string>(VIS_INIT_BOXPLOT.yLabel);
  React.useEffect(() => {
    if (!valueColName) return;
    const current = vis.yLabel || "";
    const isAuto =
      current === "" || current === VIS_INIT_BOXPLOT.yLabel || current === prevAutoYLabel.current;
    if (isAuto && current !== valueColName) {
      updVis({ yLabel: valueColName });
    }
    prevAutoYLabel.current = valueColName;
    // Intentionally narrow deps: re-run only when the selected value
    // column (index or name) changes. Including `vis.yLabel` or
    // `updVis` would re-fire on every user keystroke inside the label
    // control tile and risk a feedback loop where user input gets
    // overwritten by its own auto-sync.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valueColName]);

  const naturalGroupOrder = useMemo(
    () => (groupColIdx < 0 || valueColIdx < 0 ? [] : firstSeenOrder(renamedRows, groupColIdx)),
    [renamedRows, groupColIdx, valueColIdx]
  );

  const effectiveOrder = useMemo(
    () => mergeStoredOrder(naturalGroupOrder, columnOrders[groupColIdx]),
    [columnOrders, groupColIdx, naturalGroupOrder]
  );

  const colorByCandidates = useMemo(
    () =>
      parsedHeaders
        .map((_, i) => i)
        .filter(
          (i) =>
            i !== groupColIdx &&
            i !== valueColIdx &&
            (colRoles[i] === "filter" || colRoles[i] === "group")
        ),
    [parsedHeaders, groupColIdx, valueColIdx, colRoles]
  );

  const colorByCategories = useMemo(() => {
    if (colorByCol < 0) return [];
    return [...new Set(renamedRows.map((r) => r[colorByCol]))].sort();
  }, [colorByCol, renamedRows]);

  // Shared by the flat plot and every facet / subgroup cell. Facet and
  // subgroup cells also hide disabled groups; the flat list keeps them so
  // the Conditions tile can show and re-enable them.
  const groupSpec = useMemo(
    () => ({
      groupCol: groupColIdx,
      valueCol: valueColIdx,
      colorByCol,
      colorByCategories,
      order: effectiveOrder,
      colors: boxplotColors,
      palette: vis.discretePalette,
    }),
    [
      groupColIdx,
      valueColIdx,
      colorByCol,
      colorByCategories,
      effectiveOrder,
      boxplotColors,
      vis.discretePalette,
    ]
  );

  const boxplotGroups = useMemo(
    () => buildGroups(renamedRows, { ...groupSpec, disabled: {} }),
    [renamedRows, groupSpec]
  );

  const allDisplayGroups = useMemo(
    () =>
      boxplotGroups.map((g) => ({
        ...g,
        displayName: plotGroupRenames[g.name] ?? g.name,
        enabled: !disabledGroups[g.name],
      })),
    [boxplotGroups, plotGroupRenames, disabledGroups]
  );

  const displayBoxplotGroups = useMemo(
    () => allDisplayGroups.filter((g) => g.enabled).map((g) => ({ ...g, name: g.displayName })),
    [allDisplayGroups]
  );

  // Facet column candidates (same pool as colorBy). The natural order is the
  // first-seen order of unique values in the (renamed) data so it matches what
  // the user sees in the rename panel.
  const naturalFacetOrder = useMemo(
    () => (facetByCol < 0 ? [] : firstSeenOrder(renamedRows, facetByCol)),
    [facetByCol, renamedRows]
  );

  const effectiveFacetOrder = useMemo(
    () => mergeStoredOrder(naturalFacetOrder, columnOrders[facetByCol]),
    [columnOrders, facetByCol, naturalFacetOrder]
  );

  const facetByCategories = effectiveFacetOrder;

  // Every group/filter column (except the numeric value column) is
  // reorderable. `order` is the plot order: first-seen in renamedRows (kept
  // rows only) with the user's order merged on top. `fullOrder` covers every
  // value, filtered out or not, so the filter step's list keeps each row in
  // its slot when it is unticked; the stored order is that full list.
  // Computed here so that reordering works at the filter step — before the
  // user has even chosen which column feeds "Facet by" or "Color by".
  const orderableCols = useMemo(() => {
    const m: Record<number, OrderableCol> = {};
    parsedHeaders.forEach((_, i) => {
      if (i === valueColIdx) return;
      if (colRoles[i] !== "group" && colRoles[i] !== "filter") return;
      const order = mergeStoredOrder(firstSeenOrder(renamedRows, i), columnOrders[i]);
      const renames = valueRenames[i] || {};
      const allLabels = [
        ...new Set(firstSeenOrder(parsedRows, i).map((v) => (renames[v] != null ? renames[v] : v))),
      ];
      const fullOrder = mergeStoredOrder(allLabels, columnOrders[i]);
      m[i] = { order, fullOrder, onReorder: (newOrder: string[]) => setOrderForCol(i, newOrder) };
    });
    return m;
  }, [parsedHeaders, parsedRows, colRoles, valueColIdx, renamedRows, columnOrders, valueRenames]);

  // Groups for one facet / subgroup cell: disabled groups hidden, colours
  // taken from the flat plot so a group keeps one colour across cells.
  const buildCellGroups = useMemo(() => {
    const colorOverrides: Record<string, string> = {};
    for (const g of boxplotGroups) colorOverrides[g.name] = g.color;
    const spec = { ...groupSpec, disabled: disabledGroups, colorOverrides };
    return (cellRows: string[][]) => buildGroups(cellRows, spec);
  }, [groupSpec, disabledGroups, boxplotGroups]);

  // Faceted data with optional subgroup nesting. `groups` is what
  // BoxplotChart consumes (== flatGroups when subgrouped, else the per-facet
  // boxes); `subgroups` carries the band metadata when subgroupByCol is active.
  const facetedData = useMemo((): FacetCell[] => {
    if (facetByCol < 0) return [];
    const sgOrder = subgroupByCol >= 0 ? orderableCols[subgroupByCol]?.order || [] : null;
    return facetByCategories.map((cat) => {
      const catRows = renamedRows.filter((r) => r[facetByCol] === cat);
      if (sgOrder && sgOrder.length > 0) {
        const { subgroups, flatGroups } = splitBySubgroup(
          catRows,
          subgroupByCol,
          sgOrder,
          buildCellGroups
        );
        return { category: cat, groups: flatGroups, subgroups, flatGroups };
      }
      return { category: cat, groups: buildCellGroups(catRows), subgroups: null, flatGroups: null };
    });
  }, [facetByCol, facetByCategories, subgroupByCol, orderableCols, renamedRows, buildCellGroups]);

  // Subgroup-only data: single plot with groups partitioned by subgroup column.
  // (Facet+subgroup mode threads subgroups through facetedData above instead.)
  const subgroupedData = useMemo((): SubgroupedData | null => {
    if (subgroupByCol < 0 || facetByCol >= 0 || groupColIdx < 0 || valueColIdx < 0) return null;
    const sgOrder = orderableCols[subgroupByCol]?.order || [];
    const data = splitBySubgroup(renamedRows, subgroupByCol, sgOrder, buildCellGroups);
    return data.subgroups.length > 0 ? data : null;
  }, [
    subgroupByCol,
    facetByCol,
    orderableCols,
    renamedRows,
    groupColIdx,
    valueColIdx,
    buildCellGroups,
  ]);

  // Merge per-subgroup annotation specs (from the unified cellAnnotations
  // dict) into a single chart-level spec with offset indices. Used by
  // both subgroup-only mode and (per-facet) facet+subgroup mode to
  // project per-cell brackets / CLD letters onto the flat axis.
  const mergeAnnotForSubgroups = useCallback(
    (subgroups: Subgroup[], flatGroups: BoxplotGroup[], facetCat: string) => {
      const renamedFlat = flatGroups.map((g) => ({
        ...g,
        name: plotGroupRenames[g.name] ?? g.name,
      }));
      const perKeySpecs: Record<string, AnnotationSpec | null> = {};
      for (const sg of subgroups) {
        perKeySpecs[sg.name] =
          (statsUi.cellAnnotations[cellKey(facetCat, sg.name)] as AnnotationSpec | undefined) ||
          null;
      }
      return mergeSubgroupAnnotations(subgroups, renamedFlat, perKeySpecs);
    },
    [statsUi.cellAnnotations, plotGroupRenames]
  );

  const mergedSubgroupAnnot = useMemo(() => {
    if (!subgroupedData) return null;
    return mergeAnnotForSubgroups(subgroupedData.subgroups, subgroupedData.flatGroups, "");
  }, [subgroupedData, mergeAnnotForSubgroups]);

  // The non-facet chart gets a single annotation spec and a single summary
  // line chosen by the active mode.
  const chartAnnotations: AnnotationSpec | null =
    subgroupByCol >= 0 && subgroupedData
      ? mergedSubgroupAnnot
      : (statsUi.cellAnnotations[FLAT_KEY] as AnnotationSpec | undefined) || null;
  const chartSummary =
    subgroupByCol >= 0 && subgroupedData ? null : statsUi.cellSummaries[FLAT_KEY] || null;

  // Per-facet annotation + per-subgroup-band summaries for the FacetTrio
  // chart. Computed once here so FacetPlotList can pass typed maps in
  // without each FacetTrio recomputing on every parent render.
  const perFacetChartAnnotations = useMemo<Record<string, AnnotationSpec | null>>(() => {
    if (facetByCol < 0) return {};
    const out: Record<string, AnnotationSpec | null> = {};
    for (const fd of facetedData) {
      if (fd.subgroups && fd.flatGroups) {
        out[fd.category] = mergeAnnotForSubgroups(fd.subgroups, fd.flatGroups, fd.category);
      } else {
        out[fd.category] =
          (statsUi.cellAnnotations[cellKey(fd.category, "")] as AnnotationSpec | undefined) || null;
      }
    }
    return out;
  }, [facetByCol, facetedData, statsUi.cellAnnotations, mergeAnnotForSubgroups]);

  const perFacetSubgroupSummaries = useMemo(() => {
    if (facetByCol < 0) return {};
    const out: Record<string, Record<string, string | null>> = {};
    for (const fd of facetedData) {
      if (!fd.subgroups) continue;
      const map: Record<string, string | null> = {};
      for (const sg of fd.subgroups) {
        map[sg.name] = statsUi.cellSummaries[cellKey(fd.category, sg.name)] || null;
      }
      out[fd.category] = map;
    }
    return out;
  }, [facetByCol, facetedData, statsUi.cellSummaries]);

  const perFacetSummaries = useMemo(() => {
    if (facetByCol < 0) return {};
    const out: Record<string, string | null> = {};
    for (const fd of facetedData) {
      if (fd.subgroups) continue;
      out[fd.category] = statsUi.cellSummaries[cellKey(fd.category, "")] || null;
    }
    return out;
  }, [facetByCol, facetedData, statsUi.cellSummaries]);

  // One bottom stats panel for every mode. The set list is shaped per mode so
  // each tile's `name` makes its scope obvious — flat / facet / subgroup /
  // facet × subgroup — and the `key` matches the cellAnnotations / cellSummaries
  // dict the panel writes back into. ≥2-group filter mirrors the panel's own
  // skip rule (a single group can't be tested against itself).
  const statsPanelMode = statsPanelModeOf(facetByCol, subgroupByCol);
  const statsPanelLabel = useMemo(() => {
    if (statsPanelMode === "facet") return trApp("boxplot.set.facet");
    if (statsPanelMode === "subgroup") return trApp("boxplot.set.subgroup");
    if (statsPanelMode === "facetSubgroup") return trApp("boxplot.set.facetSubgroup");
    return "";
  }, [statsPanelMode, trApp]);
  const statsPanelSets = useMemo(
    () =>
      buildStatsPanelSets(
        statsPanelMode,
        displayBoxplotGroups,
        facetedData,
        subgroupedData,
        plotGroupRenames
      ),
    [statsPanelMode, displayBoxplotGroups, facetedData, subgroupedData, plotGroupRenames]
  );

  const toggleFilter = (ci: number, v: string) =>
    setFilters((p) => {
      const f = { ...p },
        s = new Set(f[ci].included);
      if (s.has(v)) s.delete(v);
      else s.add(v);
      f[ci] = { ...f[ci], included: s };
      return f;
    });

  const toggleAllFilter = (ci: number, allOn: boolean) =>
    setFilters((p) => {
      const f = { ...p };
      f[ci] = { ...f[ci], included: allOn ? new Set(f[ci].unique) : new Set() };
      return f;
    });

  const setRenameVal = (ci: number, ov: string, nv: string) => {
    // If the rename touches the active facet or subgroup column, drop every
    // cellAnnotation / cellSummary entry — the cellKey is built from the
    // (renamed) category name, so stale entries would orphan under the old
    // name and silently leak across the session.
    if (ci === facetByCol || ci === subgroupByCol) {
      dispatchStats({ type: "clearCells" });
    }
    // Keep the value's slot in the stored order under its new label.
    const oldLabel = applyRename(ci, ov);
    const oldStillUsed = Array.from(filters[ci]?.unique || []).some(
      (v) => v !== ov && applyRename(ci, v) === oldLabel
    );
    setColumnOrders((prev) => {
      const next = renameInOrder(prev[ci], oldLabel, nv, oldStillUsed);
      return next === prev[ci] ? prev : { ...prev, [ci]: next || [] };
    });
    setValueRenames((p) => {
      const r = { ...p };
      if (!r[ci]) r[ci] = {};
      r[ci] = { ...r[ci], [ov]: nv };
      return r;
    });
  };

  // Group Plot has exactly one x-axis grouping column and one numeric value
  // column, so "group" and "value" are exclusive roles. Picking either on a
  // new column demotes any previous column with the same role to "filter"
  // instead of silently ending up with two columns whose role select says
  // the same thing but only the first one actually drives the plot
  // (valueColIdx / groupColIdx are both `colRoles.indexOf(...)`).
  const updateRole = (i: number, role: ColumnRole) => {
    // Demoting the column that's currently driving facet-by or subgroup-by
    // would leave cellAnnotations / cellSummaries keyed against categories
    // that no longer correspond to the active split. Wipe to avoid stale
    // reads.
    if (i === facetByCol || i === subgroupByCol) {
      dispatchStats({ type: "clearCells" });
    }
    setColRoles((p) =>
      p.map((r, j) => {
        if (j === i) return role;
        if ((role === "group" || role === "value") && r === role) return "filter";
        return r;
      })
    );
  };
  const updateColName = (i: number, nm: string) =>
    setColNames((p) => p.map((n, j) => (j === i ? nm : n)));

  const yMinVal = vis.yMinCustom !== "" ? Number(vis.yMinCustom) : null;
  const yMaxVal = vis.yMaxCustom !== "" ? Number(vis.yMaxCustom) : null;

  const valueColIsNumeric = useMemo(() => {
    if (valueColIdx < 0 || !parsedRows.length) return false;
    const vals = parsedRows.map((r) => r[valueColIdx] ?? "").filter((v) => v !== "");
    return vals.length > 0 && vals.filter((v) => isNumericValue(v)).length / vals.length > 0.5;
  }, [parsedRows, valueColIdx]);

  const canPlot =
    groupColIdx >= 0 && valueColIdx >= 0 && valueColIsNumeric && boxplotGroups.length > 0;
  const handleToggleGroup = (i: number) => {
    const name = boxplotGroups[i].name;
    setDisabledGroups((p) => ({ ...p, [name]: !p[name] }));
  };

  const fileStem = `${fileBaseName(fileName, "groupplot")}_groupplot`;
  const handleDownloadSvg = useCallback(() => {
    if (facetByCol >= 0 && facetedData.length > 0) {
      downloadSvgs(
        facetedData.map((fd) => ({
          svgEl: facetRefs.current[fd.category],
          filename: `${fileStem}_${fd.category}.svg`,
        }))
      );
    } else {
      downloadSvg(chartRef.current, `${fileStem}.svg`);
    }
  }, [facetByCol, facetedData, fileStem]);

  const handleDownloadPng = useCallback(() => {
    if (facetByCol >= 0 && facetedData.length > 0) {
      downloadPngs(
        facetedData.map((fd) => ({
          svgEl: facetRefs.current[fd.category],
          filename: `${fileStem}_${fd.category}.png`,
        }))
      );
    } else {
      downloadPng(chartRef.current, `${fileStem}.png`);
    }
  }, [facetByCol, facetedData, fileStem]);

  // The filtered, renamed table as CSV. Long is one file: every row keeps its
  // facet / subgroup columns. Wide keeps only one column per group, so it is
  // split into one file per facet × subgroup to keep those apart.
  const wideParts = useMemo(() => {
    const splits: ExportSplit[] = [];
    if (facetByCol >= 0) splits.push({ col: facetByCol, order: facetByCategories });
    if (subgroupByCol >= 0)
      splits.push({ col: subgroupByCol, order: orderableCols[subgroupByCol]?.order || [] });
    return splitRowsForExport(renamedRows, splits);
  }, [renamedRows, facetByCol, facetByCategories, subgroupByCol, orderableCols]);
  const dataStem = fileBaseName(fileName, "data");
  const dataDownloads: ActionsPanelDownload[] = [
    {
      label: trApp("boxplot.dl.longCsv"),
      title: trApp("boxplot.dl.longCsvTitle"),
      onClick: () =>
        downloadCsv(
          activeColIdxs.map((i) => colNames[i]),
          renamedRows.map((r) => activeColIdxs.map((i) => r[i])),
          `${dataStem}_long.csv`
        ),
    },
    {
      label: trApp("boxplot.dl.wideCsv"),
      title: trApp("boxplot.dl.wideCsvTitle"),
      onClick: () =>
        downloadCsvs(
          wideParts.map((p) => {
            const wide = reshapeWide(p.rows, groupColIdx, valueColIdx);
            return {
              headers: wide.headers,
              rows: wide.rows,
              filename: [dataStem, ...p.labels, "wide"].join("_") + ".csv",
            };
          })
        ),
    },
  ];

  // Composition pies → Proportions: one counts table per facet.
  const compositionTables = useMemo(
    (): CompositionTable[] =>
      colorByCol < 0 || !vis.showCompPie || groupColIdx < 0
        ? []
        : buildCompositionTables({
            colNames,
            groupCol: groupColIdx,
            facetByCol,
            subgroupByCol,
            colorByCategories,
            facetedData,
            subgroupedData,
            displayGroups: displayBoxplotGroups,
            renames: plotGroupRenames,
          }),
    [
      colorByCol,
      vis.showCompPie,
      groupColIdx,
      facetByCol,
      subgroupByCol,
      colNames,
      colorByCategories,
      facetedData,
      subgroupedData,
      displayBoxplotGroups,
      plotGroupRenames,
    ]
  );

  const handleSendComposition = useCallback(
    (i: number) => {
      const t = compositionTables[i];
      if (!t) return;
      const suffix = t.facet !== null ? `_${t.facet}` : "";
      setHandoff({
        tool: "proportions",
        csv: compositionTableCsv(t),
        source: "Group Plot",
        fileName: `${fileStem}_composition${suffix}.csv`,
        composition: {
          classColumn: colNames[colorByCol] || "",
          groupColumn: t.header,
          facet: t.facet,
        },
      });
      navigateToTool("proportions");
    },
    [compositionTables, fileStem, colNames, colorByCol]
  );

  return (
    <PlotToolShell
      state={shell}
      toolName="boxplot"
      title="Group Plot"
      visInit={VIS_INIT_BOXPLOT}
      steps={["upload", "configure", "filter", "plot"]}
      canNavigate={(s) => s === "upload" || parsedRows.length > 0}
    >
      {step === "upload" && (
        <UploadStep
          sepOverride={sepOverride}
          onSepChange={setSepOverride}
          rawText={rawText}
          doParse={doParse}
          handleFileLoad={handleFileLoad}
          handleTextPaste={handleTextPaste}
          setStep={setStep}
          onLoadExample={loadExample}
        />
      )}

      {step === "configure" && parsedRows.length > 0 && (
        <ConfigureStep
          fileName={fileName}
          parsedHeaders={parsedHeaders}
          parsedRows={parsedRows}
          hasHeader={hasHeader}
          colRoles={colRoles}
          colNames={colNames}
          valueColIdx={valueColIdx}
          valueColIsNumeric={valueColIsNumeric}
          detectedSep={detectedSep}
          onRoleChange={updateRole}
          onNameChange={updateColName}
        />
      )}

      {step === "filter" && parsedRows.length > 0 && (
        <FilterStep
          parsedHeaders={parsedHeaders}
          parsedRows={parsedRows}
          colRoles={colRoles}
          colNames={colNames}
          filters={filters}
          filteredRows={filteredRows}
          renamedRows={renamedRows}
          activeColIdxs={activeColIdxs}
          valueRenames={valueRenames}
          orderableCols={orderableCols}
          applyRename={applyRename}
          toggleFilter={toggleFilter}
          toggleAllFilter={toggleAllFilter}
          setRenameVal={setRenameVal}
        />
      )}

      {step === "plot" && canPlot && (
        <WorkspaceLayout
          controlsLabel={trApp("boxplot.ctrl.controlsLabel")}
          inspectorLabel={trApp("boxplot.sp.statistics")}
          inspectorToggle="boxplot"
          controls={
            <PlotControls
              dataFormat={dataFormat}
              setDataFormat={setDataFormat}
              setStep={setStep}
              resetAll={resetAll}
              allDisplayGroups={allDisplayGroups}
              boxplotGroups={boxplotGroups}
              renamedRows={renamedRows}
              setPlotGroupRenames={setPlotGroupRenames}
              setBoxplotColors={setBoxplotColors}
              onToggleGroup={handleToggleGroup}
              vis={vis}
              updVis={updVis}
              colorByCol={colorByCol}
              setColorByCol={setColorByCol}
              colorByCandidates={colorByCandidates}
              colNames={colNames}
              categoryColors={categoryColors}
              setCategoryColors={setCategoryColors}
              colorByCategories={colorByCategories}
              facetByCol={facetByCol}
              setFacetByCol={handleSetFacetByCol}
              subgroupByCol={subgroupByCol}
              setSubgroupByCol={handleSetSubgroupByCol}
              onDownloadSvg={handleDownloadSvg}
              onDownloadPng={handleDownloadPng}
              dataDownloads={dataDownloads}
              compositionTables={compositionTables}
              onSendComposition={handleSendComposition}
            />
          }
          toolbar={
            statsPanelSets.length > 0 ? (
              <BoxplotStatsDisplayBar
                sets={statsPanelSets}
                displayMode={statsUi.displayMode}
                onDisplayModeChange={handleStatsDisplayModeChange}
                showNs={statsUi.showNs}
                onShowNsChange={setStatsShowNs}
                showSummary={statsUi.showSummary}
                onShowSummaryChange={handleStatsShowSummaryChange}
              />
            ) : null
          }
          figure={
            <>
              {wideSkipped > 0 && (
                <div
                  role="status"
                  style={{
                    background: "var(--warning-bg)",
                    color: "var(--warning-text)",
                    border: "1px solid var(--warning-border)",
                    borderRadius: 6,
                    padding: "8px 12px",
                    fontSize: 12,
                    marginBottom: 12,
                  }}
                >
                  Wide-to-long reshape skipped <strong>{wideSkipped}</strong>{" "}
                  {wideSkipped === 1 ? "cell" : "cells"} that were empty or non-numeric. Sample size
                  shrank silently — verify the kept rows match what you expected.
                </div>
              )}
              {vis.yScale !== "linear" &&
                boxplotGroups.some((g) => g.allValues.some((v) => v <= 0)) && (
                  <div
                    style={{
                      background: "var(--warning-bg)",
                      color: "var(--warning-text)",
                      border: "1px solid var(--warning-border)",
                      borderRadius: 6,
                      padding: "6px 10px",
                      fontSize: 12,
                      marginBottom: 8,
                    }}
                  >
                    Some values are &le; 0 and cannot be shown on a{" "}
                    {vis.yScale === "log10"
                      ? "log\u2081\u2080"
                      : vis.yScale === "log2"
                        ? "log\u2082"
                        : "ln"}{" "}
                    scale.
                  </div>
                )}
              {facetByCol < 0 ? (
                <PlotArea
                  colorByCol={colorByCol}
                  colorByCategories={colorByCategories}
                  colNames={colNames}
                  categoryColors={categoryColors}
                  facetByCol={facetByCol}
                  facetedData={facetedData}
                  chartRef={chartRef}
                  displayBoxplotGroups={
                    subgroupByCol >= 0 && subgroupedData
                      ? subgroupedData.flatGroups.map((g) => ({
                          ...g,
                          name: plotGroupRenames[g.name] ?? g.name,
                          color: boxplotColors[g.name] ?? g.color,
                        }))
                      : displayBoxplotGroups
                  }
                  vis={vis}
                  yMinVal={yMinVal}
                  yMaxVal={yMaxVal}
                  chartAnnotations={chartAnnotations}
                  chartSummary={chartSummary}
                  subgroups={subgroupByCol >= 0 && subgroupedData ? subgroupedData.subgroups : null}
                  subgroupSummaries={
                    subgroupByCol >= 0 && subgroupedData
                      ? Object.fromEntries(
                          subgroupedData.subgroups.map((sg) => [
                            sg.name,
                            statsUi.cellSummaries[cellKey("", sg.name)] || null,
                          ])
                        )
                      : null
                  }
                />
              ) : (
                <FacetPlotList
                  facetedData={facetedData}
                  facetRefs={facetRefs}
                  vis={vis}
                  yMinVal={yMinVal}
                  yMaxVal={yMaxVal}
                  plotGroupRenames={plotGroupRenames}
                  boxplotColors={boxplotColors}
                  categoryColors={categoryColors}
                  colorByCol={colorByCol}
                  colorByCategories={colorByCategories}
                  colNames={colNames}
                  facetStatsAnnotations={perFacetChartAnnotations}
                  facetStatsSummary={perFacetSummaries}
                  facetSubgroupSummaries={perFacetSubgroupSummaries}
                />
              )}
            </>
          }
          inspector={
            statsPanelSets.length > 0 ? (
              <BoxplotStatsPanel
                key={`stats-panel-${statsPanelMode}`}
                sets={statsPanelSets}
                setLabel={statsPanelLabel}
                fileStem={fileStem}
                onAnnotationForKey={setCellAnnotation}
                onSummaryForKey={setCellSummary}
                displayMode={statsUi.displayMode}
                showNs={statsUi.showNs}
                showSummary={statsUi.showSummary}
                errorBarLabel={vis.plotStyle === "bar" ? ERROR_BAR_LABELS[vis.errorType] : null}
                displayKind={
                  vis.plotStyle === "bar" ? vis.errorType : vis.plotStyle === "box" ? "box" : null
                }
              />
            ) : null
          }
        />
      )}

      {step === "plot" && !canPlot && (
        <div
          className="dv-panel"
          style={{ background: "var(--warning-bg)", borderColor: "var(--warning-border)" }}
        >
          <p
            style={{ fontSize: 12, color: "var(--warning-text)" }}
            dangerouslySetInnerHTML={{ __html: trApp("boxplot.app.cantPlot") }}
          />
          <button
            onClick={() => setStep("configure")}
            className="dv-btn dv-btn-secondary"
            style={{ marginTop: 8 }}
          >
            ← Configure
          </button>
        </div>
      )}
    </PlotToolShell>
  );
}
