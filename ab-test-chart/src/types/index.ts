export type Period = "day" | "week";

export interface RawPoint {
  date: string;
  variation: string;
  visits: number;
  conversions: number;
}

export interface ChartPoint {
  date: Date;
  label: string;
  [key: string]: number | string | Date | null;
}

export interface VariationState {
  key: string;
  label: string;
  color?: string;
}

export type LineStyle = "line" | "smooth" | "area";
