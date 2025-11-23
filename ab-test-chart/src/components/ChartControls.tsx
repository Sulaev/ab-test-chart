import React from "react";
import type { Period, VariationState, LineStyle } from "../types";
import styles from "../styles/ChartControls.module.css";

interface Props {
  period: Period;
  onPeriodChange: (p: Period) => void;
  variations: VariationState[];
  selectedVariations: string[];
  onToggleVariation: (key: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  lineStyle: LineStyle;
  onLineStyleChange: (style: LineStyle) => void;
  onResetZoom: () => void;
  onExportPng: () => void;
}

export const ChartControls: React.FC<Props> = ({
  period,
  onPeriodChange,
  variations,
  selectedVariations,
  onToggleVariation,
  darkMode,
  onToggleDarkMode,
  lineStyle,
  onLineStyleChange,
  onResetZoom,
  onExportPng,
}) => {
  return (
    <div className={styles.controls}>
      <div className={styles.group}>
        <span className={styles.label}>Period:</span>
        <button
          className={`${styles.button} ${
            period === "day" ? styles.buttonActive : ""
          }`}
          onClick={() => onPeriodChange("day")}
        >
          Day
        </button>
        <button
          className={`${styles.button} ${
            period === "week" ? styles.buttonActive : ""
          }`}
          onClick={() => onPeriodChange("week")}
        >
          Week
        </button>
      </div>

      <div className={styles.group}>
        <span className={styles.label}>Variations:</span>
        {variations.map((v) => {
          const checked = selectedVariations.includes(v.key);
          return (
            <label key={v.key} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleVariation(v.key)}
              />
              {v.label}
            </label>
          );
        })}
      </div>

      <div className={styles.group}>
        <span className={styles.label}>Line style:</span>
        <button
          className={`${styles.button} ${
            lineStyle === "line" ? styles.buttonActive : ""
          }`}
          onClick={() => onLineStyleChange("line")}
        >
          Line
        </button>
        <button
          className={`${styles.button} ${
            lineStyle === "smooth" ? styles.buttonActive : ""
          }`}
          onClick={() => onLineStyleChange("smooth")}
        >
          Smooth
        </button>
        <button
          className={`${styles.button} ${
            lineStyle === "area" ? styles.buttonActive : ""
          }`}
          onClick={() => onLineStyleChange("area")}
        >
          Area
        </button>
      </div>

      <div className={styles.group}>
        <span className={styles.label}>Theme:</span>
        <button
          className={`${styles.button} ${darkMode ? styles.buttonActive : ""}`}
          onClick={onToggleDarkMode}
        >
          {darkMode ? "Dark" : "Light"}
        </button>
      </div>

      <div className={styles.group}>
        <button className={styles.button} onClick={onResetZoom}>
          Reset zoom
        </button>
        <button className={styles.button} onClick={onExportPng}>
          Export PNG
        </button>
      </div>
    </div>
  );
};
