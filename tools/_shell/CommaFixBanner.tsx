// `CommaFixBanner` — yellow status banner shown when the parser auto-
// converted decimal commas to dots during ingest. `commaFixed` is the
// boolean toggle, `commaFixCount` is the number of values fixed.
// `commaGuesses` lists converted columns that could also have been thousands
// grouping, each with one example, so a wrong guess can be spotted.

import { useShellT } from "./i18n";

import type { CommaGuess } from "../_core/csv";

const h = React.createElement;

const MAX_LISTED = 3;

interface CommaFixBannerProps {
  commaFixed: boolean;
  commaFixCount: number;
  commaGuesses: CommaGuess[];
}

export function CommaFixBanner(props: CommaFixBannerProps) {
  const tr = useShellT();
  if (!props.commaFixed) return null;
  const listed = props.commaGuesses.slice(0, MAX_LISTED).map((g) =>
    tr("shell.commaFix.guess", {
      column: g.header || tr("shell.formula.colLabel", { n: g.column }),
      from: g.from,
      to: g.to,
    })
  );
  const more = props.commaGuesses.length - listed.length;
  if (more > 0) listed.push(tr("shell.commaFix.more", { count: more }));
  return h(
    "div",
    {
      className: "dv-panel",
      role: "status",
      style: {
        background: "var(--warning-bg)",
        borderColor: "var(--warning-border)",
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 16px",
      },
    },
    h("span", { style: { fontSize: 18 }, "aria-hidden": "true" }, "🔄"),
    h(
      "div",
      { style: { flex: 1 } },
      h(
        "p",
        { style: { margin: 0, fontSize: 12, color: "var(--warning-text)", fontWeight: 600 } },
        tr("shell.commaFix.title")
      ),
      h(
        "p",
        {
          style: { margin: "2px 0 0", fontSize: 11, color: "var(--warning-text)", opacity: 0.85 },
        },
        tr("shell.commaFix.detail", { count: props.commaFixCount })
      ),
      listed.length > 0 &&
        h(
          "p",
          { style: { margin: "4px 0 0", fontSize: 11, color: "var(--warning-text)" } },
          tr("shell.commaFix.check", { list: listed.join("; ") })
        )
    )
  );
}
