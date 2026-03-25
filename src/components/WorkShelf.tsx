import { ERA_COLORS } from "../data";
import type { Work } from "../types";

type Props = {
  works: Work[];
  selected: number[];
  availableConnections: number[];
  onToggle: (id: number) => void;
};

export default function WorkShelf({ works, selected, availableConnections, onToggle }: Props) {
  return (
    <div className="panel-right">
      <p className="label-caps" style={{ marginBottom: "16px", paddingLeft: "4px" }}>The Shelf</p>

      <div className="shelf-list">
        {works.map((work) => {
          const era = ERA_COLORS[work.era];
          const isSelected = selected.includes(work.id);
          const hasConnection = availableConnections.includes(work.id);
          return (
            <div
              key={work.id}
              className={`work-card ${isSelected ? "selected" : ""} ${hasConnection ? "has-connection" : ""}`}
              style={{ "--accent": era?.accent || "#888" } as React.CSSProperties}
              onClick={() => onToggle(work.id)}
            >
              <div
                className="work-card-title"
                style={{ fontWeight: isSelected ? 500 : 400, color: isSelected ? "#E8E4DC" : "#A8A49C" }}
              >
                {work.title}
              </div>
              <div
                className="work-card-meta"
                style={{ color: isSelected ? (era?.accent || "#888") : "#5A5750" }}
              >
                {work.author}
              </div>
            </div>
          );
        })}
      </div>

      <div className="shelf-legend">
        <p className="label-caps" style={{ color: "#3A3730", marginBottom: "10px" }}>Thematic Circles</p>
        {Object.entries(ERA_COLORS).map(([era, colors]) => (
          <div key={era} className="era-legend-row">
            <div className="era-dot" style={{ background: colors.accent }} />
            <span className="work-card-meta" style={{ color: "#5A5750", marginTop: 0 }}>{era}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
