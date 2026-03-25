import React, { useState } from "react";
import { ERA_COLORS, ERA_ORDER } from "../data";
import type { Work } from "../types";

function groupByEra(works: Work[]): Record<string, Work[]> {
  const groups: Record<string, Work[]> = {};
  for (const era of ERA_ORDER) {
    groups[era] = works.filter((w: Work) => w.era === era);
  }
  return groups;
}

interface ShelfProps {
  works: Work[];
  selected: number[];
  availableConnections: number[];
  onToggleSelect: (id: number) => void;
}

function Shelf({ works, selected, availableConnections, onToggleSelect }: ShelfProps) {
  const [openEras, setOpenEras] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    ERA_ORDER.forEach((era: string) => { initial[era] = true; });
    return initial;
  });

  const toggleEra = (era: string) => {
    setOpenEras(prev => ({ ...prev, [era]: !prev[era] }));
  };
 
  const grouped = groupByEra(works);
 
  return (
    <div className="panel-right">
      <p style={{
        fontFamily: "'Spectral', serif",
        fontSize: "10px",
        letterSpacing: "2px",
        textTransform: "uppercase",
        color: "#4A4740",
        marginBottom: "16px",
        paddingLeft: "4px",
      }}>
        The Shelf
      </p>
 
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {ERA_ORDER.map(era => {
          const eraWorks = grouped[era];
          if (!eraWorks || eraWorks.length === 0) return null;
          const colors = ERA_COLORS[era];
          const isOpen = openEras[era];

 
          return (
            <div key={era} className="era-accordion">
              {/* Accordion header */}
              <button
                className="era-accordion-header"
                onClick={() => toggleEra(era)}
                style={{
                  "--era-accent": colors.accent,
                  "--era-glow": colors.glow,
                } as React.CSSProperties}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: colors.accent,
                    opacity: isOpen ? 0.9 : 0.4,
                    transition: "opacity 0.3s",
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: isOpen ? colors.accent : "#6B6860",
                    transition: "color 0.3s",
                  }}>
                    {era}
                  </span>
                  <span style={{
                    fontFamily: "'Spectral', serif",
                    fontSize: "10px",
                    color: "#3A3730",
                    marginLeft: "auto",
                    marginRight: "4px",
                  }}>
                    {eraWorks.length}
                  </span>
                </div>
                <svg
                  width="12" height="12" viewBox="0 0 12 12"
                  style={{
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    flexShrink: 0,
                  }}
                >
                  <path d="M2 4.5 L6 8 L10 4.5" stroke={isOpen ? colors.accent : "#5A5750"} strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
 
              {/* Accordion body */}
              <div
                className={`era-accordion-body ${isOpen ? "open" : ""}`}
                style={{
                  "--era-accent": colors.accent,
                  "--era-glow": colors.glow,
                } as React.CSSProperties}
              >
                <div className="era-accordion-inner">
                  {eraWorks.map(work => {
                    const isSelected = selected.includes(work.id);
                    const hasConnection = availableConnections.includes(work.id);
                    return (
                      <div
                        key={work.id}
                        className={`work-card ${isSelected ? "selected" : ""} ${hasConnection ? "has-connection" : ""}`}
                        style={{ "--accent": colors.accent } as React.CSSProperties}
                        onClick={() => onToggleSelect(work.id)}
                      >
                        <div style={{
                          fontSize: "15px",
                          fontWeight: isSelected ? 500 : 400,
                          color: isSelected ? "#E8E4DC" : "#A8A49C",
                          fontStyle: "italic",
                          transition: "color 0.3s",
                          lineHeight: 1.3,
                        }}>
                          {work.title}
                        </div>
                        <div style={{
                          fontFamily: "'Spectral', serif",
                          fontSize: "11px",
                          color: isSelected ? colors.accent : "#5A5750",
                          marginTop: "3px",
                          transition: "color 0.3s",
                        }}>
                          {work.author}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
 
export default Shelf;