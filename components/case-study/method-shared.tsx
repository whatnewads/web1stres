import { ASSUMPTIONS, HOW_WE_COUNT } from "@/content/method-shared";
import { NAVY, SLATE } from "./tokens";

export function HowWeCount({ siteRules }: { siteRules?: string[] }) {
  const rules = [...HOW_WE_COUNT, ...(siteRules ?? [])];
  return (
    <ul className="list-disc pl-5 space-y-2 m-0">
      {rules.map((r) => (
        <li key={r} style={{ color: SLATE, fontSize: "15px", lineHeight: 1.65 }}>
          {r}
        </li>
      ))}
    </ul>
  );
}

export function Assumptions({ omitRecordable }: { omitRecordable?: boolean }) {
  const items = ASSUMPTIONS.filter((a) => !(omitRecordable && a.recordableOnly));
  return (
    <ul className="list-disc pl-5 space-y-2 m-0">
      {items.map((a) => (
        <li key={a.term} style={{ color: SLATE, fontSize: "15px", lineHeight: 1.65 }}>
          <strong style={{ color: NAVY }}>{a.term}</strong> {a.detail}
        </li>
      ))}
    </ul>
  );
}
