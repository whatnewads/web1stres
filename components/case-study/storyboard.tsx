import { NAVY, ORANGE, SLATE } from "./tokens";

type Props = {
  challenge: string;
  whatWeDid: { service: string; detail: string }[];
  result: string;
};

function StepHeading({ n, text }: { n: number; text: string }) {
  return (
    <h2 className="flex items-center gap-3 m-0 mb-3" style={{ fontSize: "18px", fontWeight: 700, color: NAVY }}>
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center rounded-full shrink-0"
        style={{ width: 28, height: 28, backgroundColor: ORANGE, color: "#fff", fontSize: "15px", fontWeight: 800 }}
      >
        {n}
      </span>
      {text}
    </h2>
  );
}

export function Storyboard({ challenge, whatWeDid, result }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <section>
        <StepHeading n={1} text="The challenge" />
        <p className="m-0" style={{ color: SLATE, fontSize: "15px", lineHeight: 1.65 }}>{challenge}</p>
      </section>

      <section>
        <StepHeading n={2} text="What we did" />
        <ul className="list-none p-0 m-0 space-y-3">
          {whatWeDid.map((w) => (
            <li key={w.service} style={{ color: SLATE, fontSize: "15px", lineHeight: 1.65 }}>
              <strong style={{ color: NAVY }}>{w.service}</strong> {w.detail}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <StepHeading n={3} text="The result" />
        <p className="m-0" style={{ color: SLATE, fontSize: "15px", lineHeight: 1.65 }}>{result}</p>
      </section>
    </div>
  );
}
