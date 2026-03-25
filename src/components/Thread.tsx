import { useEffect, useRef, useState } from "react";
import { ERA_COLORS } from "../data";
import type { Work } from "../types";

export default function Thread({ selected, works }: { selected: number[]; works: Work[] }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const update = () => {
      if (svgRef.current) {
        const rect = svgRef.current.getBoundingClientRect();
        setDims({ w: rect.width, h: rect.height });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (selected.length !== 2 || dims.w === 0) return <svg ref={svgRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }} />;

  // const midX = dims.w * 0.5;
  const midY = dims.h * 0.5;

  return (
    <svg ref={svgRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }}>
      <defs>
        <linearGradient id="thread-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={ERA_COLORS[works.find(w => w.id === selected[0])?.era  ?? ""]?.accent || "#888"} stopOpacity="0.6" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="100%" stopColor={ERA_COLORS[works.find(w => w.id === selected[1])?.era  ?? ""]?.accent || "#888"} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <line x1={0} y1={midY - 40} x2={dims.w} y2={midY + 40} stroke="url(#thread-grad)" strokeWidth="1" opacity="0.4">
        <animate attributeName="opacity" values="0;0.4" dur="0.8s" fill="freeze" />
      </line>
      <line x1={0} y1={midY + 20} x2={dims.w} y2={midY - 20} stroke="url(#thread-grad)" strokeWidth="0.5" opacity="0.25">
        <animate attributeName="opacity" values="0;0.25" dur="1s" fill="freeze" />
      </line>
    </svg>
  );
}