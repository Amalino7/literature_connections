export type EraColor = {
  bg: string;
  accent: string;
  glow: string;
};

export type Work = {
  id: number;
  title: string;
  author: string;
  era: string;
  description: string;
};

export type Connection = {
  source: string;
  target: string;
  title?: string;
  description: string;
};
