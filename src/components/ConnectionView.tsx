import { ERA_COLORS, WORKS } from "../data";
import type { Connection } from "../types";

type Props = {
  selected: [number, number];
  connection: Connection | null;
  revealed: boolean;
};

export default function ConnectionView({ selected, connection, revealed }: Props) {
  const works = selected.map((id) => WORKS.find((w) => w.id === id)!);

  return (
    <div className="connection-panel">
      <div className="connection-titles">
        {works.map((w, i) => {
          const era = ERA_COLORS[w.era];
          return (
            <div
              key={w.id}
              className={`connection-work ${i === 0 ? "connection-work-right" : "connection-work-left"}`}
            >
              <div
                className="era-tag"
                style={{ "--glow": era?.glow, "--accent": era?.accent, marginBottom: "8px" } as React.CSSProperties}
              >
                {w.era}
              </div>
              <h3 className="italic-heading" style={{ fontSize: "20px" }}>{w.title}</h3>
              <p className="connection-work-meta" style={{ color: era?.accent || "#888" }}>
                {w.author}
              </p>
            </div>
          );
        })}
      </div>

      <div
        className={`theme-line ${revealed ? "visible" : ""}`}
        style={{
          "--accent1": ERA_COLORS[works[0].era]?.accent,
          "--accent2": ERA_COLORS[works[1].era]?.accent,
        } as React.CSSProperties}
      />

      <div className={`connection-reveal ${revealed ? "visible" : ""}`}>
        {connection ? (
          <>
            <h4 className="connection-theme-label">{connection.title}</h4>
            <p className="body-text" style={{ textAlign: "center" }}>{connection.description}</p>
          </>
        ) : (
          <p className="hint-text" style={{ textAlign: "center", paddingTop: "12px" }}>
            No documented connection between these works — yet. Every reading creates new ones.
          </p>
        )}
      </div>
    </div>
  );
}
