// English catalog for the shared shell chrome (namespace "shell").
// This is the completeness anchor: `ShellKey` is derived from these keys
// and `fr.ts` is typed `Record<ShellKey, string>`, so a missing French
// entry is a tsc error. Keep keys dotted + grouped by component.

import type { Catalog } from "../../_core/i18n";

const en = {
  // CommaFixBanner
  "shell.commaFix.title": "Decimal commas automatically converted to dots",
  "shell.commaFix.detail.one":
    '{count} value had commas as decimal separators (e.g. "0,5" → "0.5").',
  "shell.commaFix.detail.other":
    '{count} values had commas as decimal separators (e.g. "0,5" → "0.5").',
  "shell.commaFix.check":
    "Check these columns, which could also be thousands: {list}. If they are, remove the commas from your data and load it again.",
  "shell.commaFix.guess": "{column} ({from} read as {to})",
  "shell.commaFix.more.one": "{count} more column",
  "shell.commaFix.more.other": "{count} more columns",

  // DetectedSeparatorBadge
  "shell.separator.comma": "comma",
  "shell.separator.semicolon": "semicolon",
  "shell.separator.tab": "tab",
  "shell.separator.space": "space",
  "shell.separator.whitespace": "whitespace",
  "shell.separator.badge": "· detected: {sep}-separated",

  // FormulaInjectionBanner
  "shell.formula.title.one": "Suspicious cells in uploaded data ({count} cell)",
  "shell.formula.title.other": "Suspicious cells in uploaded data ({count} cells)",
  "shell.formula.explain":
    "Cells starting with = + - @ tab CR are treated as formulas by Excel / LibreOffice / Sheets and could exfiltrate or run code if you re-open this data there. Plöttr exports prefix them with a leading apostrophe to neutralise them — but the original file is unchanged, so handle with care.",
  "shell.formula.headerLabel": "Header — ",
  "shell.formula.colLabel": "column {n}",
  "shell.formula.cellWithHeader": "“{header}” row {row}",
  "shell.formula.cellNoHeader": "row {row} col {col}",
  "shell.formula.overflow": "…and {count} more.",

  // ErrorBoundary
  "shell.error.heading": "Something went wrong",
  "shell.error.body":
    "{tool} hit an unexpected error and can't continue. Your data is still on your machine — nothing was sent anywhere. Try reloading; if it keeps crashing, use “Copy error details” and open an issue.",
  "shell.error.toolFallback": "This tool",
  "shell.error.technical": "Technical details",
  "shell.error.reload": "Reload tool",
  "shell.error.copy": "Copy error details",

  // FileDropZone
  "shell.upload.dropAria": "Drop a data file here or press Enter to browse",
  "shell.upload.dropMain": "Drop CSV, TSV, or TXT — or click to browse",
  "shell.upload.dropHint": "CSV · TSV · TXT · DAT — 4 MB max",
  "shell.upload.tooLarge":
    "File too large ({mb} MB). Maximum is 4 MB — split the file or sample rows and try again.",
  "shell.upload.largeWarn": "Large file ({mb} MB) — parsing may take a moment.",
  "shell.upload.readError": "Couldn't read the file ({msg}). Check permissions and try again.",
  "shell.upload.unknownError": "unknown error",
  "shell.upload.reading": "Reading file…",

  // DataPreview
  "shell.preview.more": "… {n} more ({total} total)",

  // ColumnRoleEditor — column-role names (display labels; the <option>
  // value attrs stay the English ColumnRole enum).
  "shell.preview.unnamedCol": "Column {n}",
  "shell.roles.group": "group",
  "shell.roles.value": "value",
  "shell.roles.filter": "filter",
  "shell.roles.ignore": "ignore",
  "shell.cols.heading": "Column roles",
  // The help line is rendered with the role words as inline coloured spans
  // between these fragments (order: group, value, group, value, filter).
  "shell.cols.name": "Name of column {n}",
  "shell.cols.role": "Role of column {name}",
  "shell.cols.help.exactlyOne": "Exactly one ",
  "shell.cols.help.xAxisAndOne": " (x-axis) and one ",
  "shell.cols.help.numericPicking": " (numeric) column. Picking ",
  "shell.cols.help.or": " or ",
  "shell.cols.help.demotesTo": " on another column demotes the previous one to ",
  "shell.cols.help.period": ".",

  // StepNavBar — default step labels (tools may override via stepLabels)
  "shell.step.upload": "Upload",
  "shell.step.configure": "Configure",
  "shell.step.filter": "Filter",
  "shell.step.plot": "Plot",
  "shell.step.aria": "Step {n} of {total}: {label}",
  "shell.step.navLabel": "Steps",
  "shell.statsui.whyThisTest": "Why this test?",

  // UploadPanel — separator picker + options (both variants)
  "shell.sep.label": "Column separator",
  "shell.sep.force": "Force separator",
  "shell.sep.select": "— Select —",
  "shell.sep.auto": "Auto-detect",
  "shell.sep.comma": "Comma (,)",
  "shell.sep.semicolon": "Semicolon (;)",
  "shell.sep.tab": "Tab (\\t)",
  "shell.sep.space": "Space",
  "shell.sep.pickToEnable": "Pick a column separator above to enable file loading",
  "shell.sep.overrideHint": "Only needed when the detector picks the wrong delimiter.",
  "shell.sep.autoInfo":
    "Plöttr auto-detects the column separator (comma, tab, semicolon, …) from the data.",
  "shell.sep.overrideShow": "Override ▾",
  "shell.sep.overrideHide": "Hide override ▴",

  // UploadPanel — sample-dataset CTA
  "shell.sample.try": "Try sample data:",
  "shell.sample.loadExample": "Load example →",
  "shell.sample.tryDataset": "Try a sample dataset",
  "shell.sample.plotThis": "Plot this example →",
  "shell.sample.quickStart": "New here? Quick start",

  // UploadPanel — paste card
  "shell.paste.dropTitle": "Drop a file",
  "shell.paste.pasteTitle": "Paste data",
  "shell.paste.placeholder":
    "Paste comma-, tab-, or semicolon-separated rows here.\nTip: a selection copied from Excel or Google Sheets becomes tab-separated automatically.",
  "shell.paste.aria": "Paste tabular data",
  "shell.paste.parse": "Parse pasted data",
  "shell.paste.clear": "Clear",
  "shell.paste.maxSize": "4 MB max",
  "shell.paste.empty": "Paste some data first — copy a selection from Excel, Sheets, or any CSV.",
  "shell.paste.tooLarge":
    "Pasted data too large ({mb} MB). Maximum is 4 MB — split the data or sample rows and try again.",
  "shell.paste.largeWarn": "Large paste ({mb} MB) — parsing may take a moment.",

  // ActionsPanel — plot-step download / reset chrome
  "shell.actions.title": "Actions",
  "shell.actions.svgTitle":
    "Download the plot as SVG — vector graphics, editable in Inkscape or Illustrator",
  "shell.actions.pngTitle": "Download the plot as PNG — 2× raster at the plot's native resolution",
  "shell.actions.startOver": "Start over",
  "shell.actions.confirmReset": "Really clear?",
  "shell.actions.resetTitle":
    "Clear all data, controls, and current session — returns to the upload step",

  // HowTo — sub-card section labels (content is supplied per tool)
  "shell.howto.purpose": "Purpose",
  "shell.howto.dataLayout": "Data layout",
  "shell.howto.display": "Display",
  "shell.howto.tips": "Tips",

  "shell.inspector.show": "Show {name}",
  "shell.inspector.hide": "Hide",
  "shell.reorder.drag": "Drag to reorder",

  // ValueListPanel (filter step: keep / rename / order values)
  "shell.values.heading": "Groups & filters",
  "shell.values.kept": "{shown} of {total} rows kept",
  "shell.values.hint":
    "Untick a value to drop its rows, type to rename it (two values with the same name merge), and drag a row by its grip or use ↑ ↓ to set the order on the plot.",
  "shell.values.colKept": "{kept} of {total} kept",
  "shell.values.allFor": "Keep every value of {name}",
  "shell.values.noneFor": "Drop every value of {name}",
  "shell.values.keep": "Keep {name}",
  "shell.values.up": "Move {name} up",
  "shell.values.down": "Move {name} down",
  "shell.values.was": "was {name}",
  "shell.values.merged": "merged · {name}",
  "shell.filter.all": "All",
  "shell.filter.none": "None",
  "shell.rename.empty": "(empty)",

  // DiscretePaletteRow
  "shell.rename.to": "Rename {name}",
  "shell.palette.copied": "✓ Copied {hex}",
  "shell.palette.label": "Palette",
  "shell.palette.clickToCopy": "Click a swatch to copy its hex",
  "shell.palette.swatchTitle": "{hex} — click to copy",
  "shell.palette.swatchAria": "Copy {hex} to clipboard",
  "shell.palette.pickerTitle":
    "Pick a discrete palette. Picking a palette overwrites every group's colour. Colour-blind-safe palettes are listed first.",
  "shell.palette.groupSafe": "Colour-blind safe",
  "shell.palette.groupOther": "Other palettes",

  // PrefsPanel
  "shell.prefs.title": "Visual plot settings",
  "shell.prefs.save": "Save to file",
  "shell.prefs.saveTitle": "Download current visual plot settings as a JSON file",
  "shell.prefs.load": "Load from file",
  "shell.prefs.loadTitle": "Apply visual plot settings from a previously saved JSON file",
  "shell.prefs.reset": "Reset to defaults",
  "shell.prefs.resetTitle": "Restore default visual plot settings and clear stored preferences",
  "shell.prefs.loadError": "Could not load settings file.",

  // StatsTable — summary table headers + caption (SD / SEM / n / Min / Max
  // are kept as the universal stats abbreviations in both languages).
  "shell.stats.summaryBy": 'Summary — grouped by "{group}"',
  "shell.stats.group": "Group",
  "shell.stats.n": "n",
  "shell.stats.mean": "Mean",
  "shell.stats.median": "Median",
  "shell.stats.sd": "SD",
  "shell.stats.sem": "SEM",
  "shell.stats.min": "Min",
  "shell.stats.max": "Max",

  // BaseStyleControls
  "shell.style.background": "Background",
  "shell.style.grid": "Grid",
  "shell.style.gridColor": "Grid color",

  // ColorInput accessible names
  "shell.color.swatch": "{label}, color",
  "shell.color.hex": "{label}, hex value",
  "shell.color.swatchGeneric": "Color",
  "shell.color.hexGeneric": "Color hex value",

  // NumberInput stepper
  "shell.group.show": "Show {name}",
  "shell.group.name": "Display name for {name}",
  "shell.num.increment": "Increment",
  "shell.num.decrement": "Decrement",

  // ScrollablePlotCard
  "shell.scroll.more": "Scroll for more →",

  // SPA topbar chrome + shell-level fallbacks (tools/_app/App.tsx)
  "shell.chrome.home": "Home",
  "shell.chrome.homeAria": "Plöttr home",
  "shell.chrome.switchTool": "Switch tool",
  "shell.chrome.cat.compare": "Compare groups",
  "shell.chrome.cat.trends": "Trends & relationships",
  "shell.chrome.cat.sets": "Sets & omics",
  "shell.chrome.cat.bench": "At the bench",
  "shell.actions.more": "More ▾",
  "shell.actions.downloadSvg": "Download SVG",
  "shell.tabs.label": "Plot controls",
  // GroupTestSections — inspector sections for a selectTest result
  "shell.gt.omnibus": "Omnibus test",
  "shell.gt.twoGroupTest": "Two-group test",
  "shell.gt.test": "Test",
  "shell.gt.recommendedSuffix": "  (recommended)",
  "shell.gt.useRecommendation": "Use recommendation",
  "shell.gt.suggestConsider": "Shapiro-Wilk flagged non-normal data — consider",
  "shell.gt.useSuggestion": "Use suggestion",
  "shell.gt.assumptions": "Assumptions checked",
  "shell.gt.normality": "Normality · Shapiro-Wilk",
  "shell.gt.nNormal": "{k} / {n} normal",
  "shell.gt.notNormalList": "Not normal: {list}",
  "shell.gt.equalVariance": "Equal variance · Levene",
  "shell.gt.posthoc": "Post-hoc · {name}",
  "shell.gt.pair": "Pair",
  "shell.gt.meanDiff": "Mean diff",
  "shell.gt.rankDiff": "Rank diff",
  "shell.gt.signif": "Significance",
  "shell.gt.groups": "Groups",
  "shell.gt.group": "Group",
  "shell.gt.mean": "Mean",
  "shell.gt.sd": "SD",
  "shell.gt.sem": "SEM",
  "shell.gt.ci95": "95% CI",
  "shell.gt.replication": "Replication planning",
  "shell.gt.replicationLine": "{effect} → {n} for 80% power at α = {alpha}",
  "shell.gt.atAlpha": "At α = {alpha}: {n}",
  "shell.gt.perGroup": "{n} per group",
  "shell.gt.approxNote":
    "Approximation — rank-based test power estimated from its parametric analog.",
  "shell.gt.analysisExports": "Analysis exports",
  "shell.gt.rScript": "R script",
  "shell.gt.reportTxt": "Report .txt",
  "shell.chrome.themeToLight": "Switch to light mode",
  "shell.chrome.themeToDark": "Switch to dark mode",

  // FeedbackButton — title/aria + the prefilled mailto draft. The body is
  // assembled in App.tsx from these pieces; the section underlines and the
  // field-label padding are computed in code so they stay aligned in any
  // language. Field labels keep "Plöttr" as the product name.
  "shell.feedback.title": "Send feedback (nothing is sent automatically)",
  "shell.feedback.aria": "Send feedback",
  "shell.feedback.subject": "[Plöttr feedback] {tool}",
  "shell.feedback.intro":
    "Thanks for sending feedback! This is a draft in your mail client —\nPlöttr itself sends nothing. The lines below were filled in\nclient-side so we can reproduce; edit or strip any of them before\nclicking Send if you'd rather not share that detail.",
  "shell.feedback.whatHappened": "What happened",
  "shell.feedback.whatHappenedHint": "(describe what you saw)",
  "shell.feedback.whatExpected": "What you expected",
  "shell.feedback.whatExpectedHint":
    "(describe what you thought would happen, or what you'd like to see instead)",
  "shell.feedback.fieldTool": "Tool:",
  "shell.feedback.fieldVersion": "Plöttr:",
  "shell.feedback.fieldBrowser": "Browser:",
  "shell.feedback.fieldReported": "Reported:",
  // Feedback dialog — shown in-app so users without a mail client can copy
  // the message into webmail instead of hitting a silent dead mailto: link.
  "shell.feedback.dialogTitle": "Send feedback",
  "shell.feedback.dialogIntro":
    "Nothing is sent automatically. Open this as a draft in your email app — or, if you don't have one, copy the message and paste it into webmail (Gmail, Outlook, …).",
  "shell.feedback.toLabel": "To",
  "shell.feedback.subjectLabel": "Subject",
  "shell.feedback.messageLabel": "Message",
  "shell.feedback.openDraft": "Open in email app",
  "shell.feedback.copyAddress": "Copy address",
  "shell.feedback.copyMessage": "Copy message",
  "shell.feedback.copied": "Copied!",
  "shell.feedback.close": "Close",

  // ChunkLoadingFallback — lazy-chunk spinner + stuck-fetch reload prompt.
  "shell.chunk.loading": "Loading {label}…",
  "shell.chunk.slow": "Loading {label} is taking longer than expected.",
  "shell.chunk.reload": "Reload page",
  "shell.chunk.persist": "Your data, settings, and theme stay in browser storage.",

  // LandingPlaceholder — fallback shown only if index.html's route-toggle
  // CSS fails ("Plöttr" wordmark stays untranslated by design).
  "shell.landing.lead": "Pick a tool from the registry.",

  // Test-selection rationale — rebuilt on the component tier from the kernel's
  // structured diagnostics (the kernel keeps the canonical English `reason` for
  // tests + exports). EN text matches the kernel string verbatim.
  "shell.selreason.base2":
    "Default pick: Welch's t-test. Welch's t is the recommended default for two independent groups (Rasch, Kubinger & Moder 2011; Zimmerman 2004) — it does not assume equal variances and matches Student's t closely when variances are in fact equal.",
  "shell.selreason.baseK":
    "Default pick: Welch's ANOVA with Games-Howell post-hoc. Welch's ANOVA is the recommended default for k ≥ 3 independent groups (Delacre et al. 2019; Rasch et al. 2011) — it does not assume equal variances across groups and matches one-way ANOVA closely when variances are in fact equal.",
  "shell.selreason.swNormalAll":
    "Shapiro-Wilk did not reject normality in any group at α = {alpha}.",
  "shell.selreason.swFlaggedLabel": "group {i} (W={w}, p={p})",
  "shell.selreason.swFlagged":
    "Shapiro-Wilk flagged {n} of {k} group(s) as non-normal at α = {alpha}: {labels}.",
  "shell.selreason.swCannotRun":
    "Shapiro-Wilk could not run on every group (n < 3 in at least one).",
  "shell.selreason.levError": "Levene (Brown-Forsythe) could not run: {err}.",
  "shell.selreason.levRejected":
    "Levene (Brown-Forsythe) rejected equal variances (F={f}, p={p}); Welch handles this without further intervention.",
  "shell.selreason.levNotRejected":
    "Levene (Brown-Forsythe) did not reject equal variances (F={f}, p={p}); Welch is still the safe default and matches the equal-variance test closely here.",
  "shell.selreason.suggest":
    " If the non-normality looks substantive (heavy tails, strong skew, ordinal data), consider switching to {test} from the test dropdown.",
  "shell.selreason.override":
    " You can override this pick from the stats panel's per-test dropdown; the trace below shows the diagnostics the recommendation is based on.",

  // Correlation-selection rationale (scatter; selectCorrelation narrative).
  "shell.correason.needPairs": "Need ≥3 complete pairs to test a correlation.",
  "shell.correason.base":
    "Default pick: Pearson product-moment correlation. Pearson is the most powerful test when both axes are approximately normal; Spearman and Kendall stay available as rank-based alternatives.",
  "shell.correason.swNormal": "Shapiro-Wilk did not reject normality on x or y at α = {alpha}.",
  "shell.correason.swFlaggedLabel": "{axis} (W={w}, p={p})",
  "shell.correason.swFlagged": "Shapiro-Wilk flagged {labels} as non-normal at α = {alpha}.",
  "shell.correason.swCannotRun": "Shapiro-Wilk could not run on one or both axes (n < 3).",
  "shell.correason.suggest":
    " If the non-normality looks substantive (heavy tails, strong skew, ordinal data), consider switching to Spearman ρ from the test dropdown; for very small or heavily-tied samples Kendall τ-b is a further alternative.",
  // Methods-section text (methods-text.ts / MethodsButton)
  "shell.methods.button": "Methods",
  "shell.methods.buttonTitle":
    "Show a methods-section paragraph describing these statistics, ready to copy",
  "shell.methods.title": "Methods text",
  "shell.methods.copy": "Copy",
  "shell.methods.copied": "Copied ✓",
  "shell.methods.close": "Close",
  "shell.methods.note":
    "Generated from the analysis above — check it matches your design before use.",
  "shell.methods.software": "Analyses were performed with Plöttr{version} ({url})",
  "shell.methods.rEquivalent": "; equivalent R calls: {calls}",
  "shell.methods.test.studentT": "a two-sided Student's t-test",
  "shell.methods.test.welchT": "a two-sided Welch's t-test",
  "shell.methods.test.mannWhitney": "a two-sided Mann-Whitney U test",
  "shell.methods.test.oneWayANOVA": "one-way ANOVA",
  "shell.methods.test.welchANOVA": "Welch's one-way ANOVA",
  "shell.methods.test.kruskalWallis": "the Kruskal-Wallis test",
  "shell.methods.mwExact": " (exact p-values)",
  "shell.methods.mwApprox": " (normal approximation with continuity correction)",
  "shell.methods.mwMixed": " (exact p-values without ties, normal approximation otherwise)",
  "shell.methods.followedBy": ", followed by {posthoc} for pairwise comparisons",
  "shell.methods.posthoc.tukeyHSD": "Tukey's HSD",
  "shell.methods.posthoc.gamesHowell": "the Games-Howell test",
  "shell.methods.posthoc.dunn": "Dunn's test with Benjamini-Hochberg adjustment",
  "shell.methods.valueNote": "The values analysed were {what}.",
  "shell.methods.compareTwo": "The two groups ({n} per group) were compared with {test}.",
  "shell.methods.compareK": "The {k} groups ({n} per group) were compared with {test}.",
  "shell.methods.eachSet": "each subset",
  "shell.methods.compareWithinSame":
    "Groups were compared within {scope} ({count} analyses) with {test}.",
  "shell.methods.compareWithinMixed": "Groups were compared within {scope}: {list}.",
  "shell.methods.listSep": "; ",
  "shell.methods.testFor": "{test} for {names}",
  "shell.methods.sizes": "Group sizes were {n}.",
  "shell.methods.adjustBH":
    "P-values were adjusted across the {count} analyses with the Benjamini-Hochberg procedure.",
  "shell.methods.policyWelch":
    "Welch's tests were used by default because they do not assume equal variances; normality (Shapiro-Wilk test) and equality of variances (median-centred Levene test) were checked as diagnostics only.",
  "shell.methods.diagnostics":
    "Normality (Shapiro-Wilk test) and equality of variances (median-centred Levene test) were assessed.",
  "shell.methods.alpha": "P < 0.05 was considered significant.",
  "shell.methods.display": "Data are shown as {display}.",
  "shell.methods.disp.sem": "mean ± SEM",
  "shell.methods.disp.sd": "mean ± SD",
  "shell.methods.disp.ci95": "mean ± 95% confidence interval",
  "shell.methods.disp.none": "means",
  "shell.methods.disp.box":
    "box plots (median and interquartile range; whiskers extend to the most extreme values within 1.5 × IQR)",
  "shell.methods.scopeLevel": "each level of “{label}”",
  "shell.methods.scopeX": "each value of “{label}”",
} as const satisfies Catalog;

export default en;
export type ShellKey = keyof typeof en;
