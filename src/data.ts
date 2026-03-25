import type { EraColor } from "./types";
import {connections2} from "./connections2.ts";
import {connections1} from "./connections1.ts";


export { WORKS } from "./literature";

export const CONNECTIONS = [...connections1, ...connections2];

export const ERA_COLORS: { [key: string]: EraColor } = {
  "Родното и чуждото": { bg: "#1F1A0E", accent: "#C4A45A", glow: "rgba(196,164,90,0.15)" },
  "Миналото и паметта": { bg: "#1F0E14", accent: "#C4718A", glow: "rgba(196,113,138,0.15)" },
  "Обществото и властта": { bg: "#0E1F14", accent: "#6ABF8A", glow: "rgba(106,191,138,0.15)" },
  "Животът и смъртта": { bg: "#0E1420", accent: "#6A8CBF", glow: "rgba(106,140,191,0.15)" },
  "Природата": { bg: "#1F160E", accent: "#C4814A", glow: "rgba(196,129,74,0.15)" },
  "Любовта": { bg: "#170E1F", accent: "#9A6ABF", glow: "rgba(154,106,191,0.15)" },
  "Вярата и надеждата": { bg: "#0E1A1F", accent: "#4AABBF", glow: "rgba(74,171,191,0.15)" },
  "Трудът и творчеството": { bg: "#1A1F0E", accent: "#99BF4A", glow: "rgba(153,191,74,0.15)" },
  "Изборът и раздвоението": { bg: "#1F0E1A", accent: "#BF4A8C", glow: "rgba(191,74,140,0.15)" },
};

export const ERA_ORDER = [
  "Родното и чуждото",
  "Миналото и паметта",
  "Обществото и властта",
  "Животът и смъртта",
  "Природата",
  "Любовта",
  "Вярата и надеждата",
  "Трудът и творчеството",
  "Изборът и раздвоението",
];
