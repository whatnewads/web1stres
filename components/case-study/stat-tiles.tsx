import { NAVY, ORANGE } from "./tokens";

export function StatTiles({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
      {stats.map((s) => (
        <li key={s.label} className="rounded-xl p-5" style={{ backgroundColor: NAVY }}>
          <p className="m-0" style={{ color: ORANGE, fontSize: "32px", fontWeight: 800, lineHeight: 1.1 }}>
            {s.value}
          </p>
          <p className="m-0 mt-2 text-white" style={{ fontSize: "14px", lineHeight: 1.45 }}>
            {s.label}
          </p>
        </li>
      ))}
    </ul>
  );
}
