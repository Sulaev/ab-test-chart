import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  Brush,
} from "recharts";
import type { ChartPoint, VariationState, LineStyle } from "../types";
import styles from "../styles/ConversionChart.module.css";

interface Props {
  data: ChartPoint[];
  variations: VariationState[];
  selectedVariations: string[];
  yDomain: [number, number];
  darkMode: boolean;
  lineStyle: LineStyle;
  brushKey: number;
}

const lineColors = ["#007bff", "#ff5722", "#4caf50", "#9c27b0", "#ff9800"];

export const ConversionChart: React.FC<Props> = ({
  data,
  variations,
  selectedVariations,
  yDomain,
  darkMode,
  lineStyle,
  brushKey,
}) => {
  const visibleVariations = useMemo(
    () =>
      variations.filter((v: VariationState) =>
        selectedVariations.includes(v.key)
      ),
    [variations, selectedVariations]
  );

  const themeClass = darkMode ? styles.chartDark : styles.chartLight;

  const lineType = lineStyle === "smooth" ? "monotone" : "linear";

  return (
    <div id="conversion-chart" className={`${styles.wrapper} ${themeClass}`}>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart
          data={data}
          margin={{ top: 16, right: 24, left: 0, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12 }}
            padding={{ left: 10, right: 10 }}
          />
          <YAxis
            domain={yDomain}
            tickFormatter={(v: number) => `${v.toFixed(1)}%`}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            formatter={(value: unknown) =>
              typeof value === "number" ? `${value.toFixed(2)}%` : String(value)
            }
            labelFormatter={(label: string) => `Date: ${label}`}
            cursor={{ strokeDasharray: "3 3" }}
          />
          <Legend />
          {visibleVariations.map((v: VariationState, index: number) =>
            lineStyle === "area" ? (
              <Area
                key={v.key}
                type={lineType}
                dataKey={v.key}
                stroke={lineColors[index % lineColors.length]}
                fill={lineColors[index % lineColors.length]}
                fillOpacity={0.15}
                connectNulls
              />
            ) : (
              <Line
                key={v.key}
                type={lineType}
                dataKey={v.key}
                dot={false}
                stroke={lineColors[index % lineColors.length]}
                strokeWidth={2}
                connectNulls
              />
            )
          )}
          <Brush key={brushKey} dataKey="label" height={24} stroke="#8884d8" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};
