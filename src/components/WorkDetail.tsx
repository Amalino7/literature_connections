import { ERA_COLORS } from "../data";
import type { Work } from "../types";

type Props = {
  work: Work;
  connectionCount: number;
};

export default function WorkDetail({ work, connectionCount }: Props) {
  const era = ERA_COLORS[work.era];
  return (
    <div className="single-detail">
      <div
        className="era-tag"
        style={{ "--glow": era?.glow, "--accent": era?.accent } as React.CSSProperties}
      >
        {work.era}
      </div>
      <h2 className="work-detail-title">{work.title}</h2>
      <p className="work-detail-author" style={{ color: era?.accent || "#888" }}>
        {work.author}
      </p>
      <div
        className="work-detail-divider"
        style={{ background: `linear-gradient(90deg, ${era?.accent || "#888"}44, transparent)` }}
      />
      <p className="body-text">{work.description}</p>
      <p className="hint-text" style={{ marginTop: "24px" }}>
        Select a second work to explore a connection
        {connectionCount > 0 && ` · ${connectionCount} connections available`}
      </p>
    </div>
  );
}
