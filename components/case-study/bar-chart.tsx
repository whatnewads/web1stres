import type { Chart } from "@/content/case-studies";
import { NAVY, ORANGE, SLATE } from "./tokens";

/**
 * Accessible bar chart: CSS bars with every value also present as visible
 * text, so the figures survive for screen readers, search engines and anyone
 * who turns images or CSS off. No canvas, no chart library.
 */
export function BarChart({ chart }: { chart: Chart }) {
  const max = Math.max(...chart.rows.map((r) => r.value));

  return (
    <figure className="m-0 rounded-xl p-5 h-full" style={{ backgroundColor: "#F1F5F9" }}>
      <h3 className="m-0" style={{ fontSize: "15px", fontWeight: 700, color: NAVY }}>{chart.title}</h3>
      <figcaption className="m-0 mt-1 mb-4" style={{ fontSize: "13px", color: SLATE }}>
        {chart.caption}
      </figcaption>

      <ul className="list-none p-0 m-0 space-y-3">
        {chart.rows.map((row) => {
          const pct = max > 0 ? Math.max((row.value / max) * 100, 2) : 0;
          return (
            <li key={row.label}>
              <div className="flex items-baseline justify-between gap-3 mb-1">
                <span style={{ fontSize: "13px", color: NAVY, fontWeight: row.reference ? 400 : 600 }}>
                  {row.label}
                </span>
                <span style={{ fontSize: "13px", color: NAVY, fontWeight: 700 }}>
                  {row.display ?? String(row.value)}
                </span>
              </div>
              <div
                className="w-full rounded-full overflow-hidden"
                style={{ height: 10, backgroundColor: "#E2E8F0" }}
              >
                <div
                  aria-hidden="true"
                  className="h-full rounded-full"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: row.reference ? "#94A3B8" : ORANGE,
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
