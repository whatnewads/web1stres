import { NAVY, SLATE } from "./tokens";

export function FactsStrip({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-xl overflow-hidden m-0" style={{ backgroundColor: "#E2E8F0" }}>
      {facts.map((f) => (
        <div key={f.label} className="p-4 bg-white">
          <dt style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: SLATE }}>
            {f.label}
          </dt>
          <dd className="m-0 mt-1" style={{ fontSize: "15px", fontWeight: 600, color: NAVY }}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
