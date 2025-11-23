import React, { useMemo, useState } from "react";
import { Layout } from "./components/Layout";
import { ChartControls } from "./components/ChartControls";
import { ConversionChart } from "./components/ConversionChart";
import { useChartData } from "./hooks/useChartData";
import type { Period, ChartPoint, VariationState, LineStyle } from "./types";
import html2canvas from "html2canvas";

const App: React.FC = () => {
  const [period, setPeriod] = useState<Period>("day");
  const [selectedVariations, setSelectedVariations] = useState<string[] | null>(
    null
  );
  const [darkMode, setDarkMode] = useState(false);
  const [lineStyle, setLineStyle] = useState<LineStyle>("smooth");
  const [brushKey, setBrushKey] = useState(0);

  const { loading, chartData, variations } = useChartData(period);

  const effectiveSelectedVariations = useMemo<string[]>(
    () => selectedVariations ?? variations.map((v: VariationState) => v.key),
    [selectedVariations, variations]
  );

  const filteredData = useMemo<ChartPoint[]>(
    () =>
      chartData.filter((p) =>
        effectiveSelectedVariations.some((key) => typeof p[key] === "number")
      ),
    [chartData, effectiveSelectedVariations]
  );

  const yDomain = useMemo<[number, number]>(() => {
    if (!filteredData.length || !effectiveSelectedVariations.length) {
      return [0, 100];
    }

    let min = Infinity;
    let max = -Infinity;

    filteredData.forEach((p) => {
      effectiveSelectedVariations.forEach((key) => {
        const val = p[key] as number | null | undefined;
        if (typeof val === "number") {
          if (val < min) min = val;
          if (val > max) max = val;
        }
      });
    });

    if (!isFinite(min) || !isFinite(max)) {
      return [0, 100];
    }

    const padding = (max - min) * 0.1 || 5;
    return [Math.max(0, min - padding), max + padding];
  }, [filteredData, effectiveSelectedVariations]);

  const handleToggleVariation = (key: string) => {
    setSelectedVariations((prev) => {
      const current = prev ?? variations.map((v: VariationState) => v.key);

      if (current.includes(key)) {
        if (current.length === 1) return current;
        return current.filter((v) => v !== key);
      }

      return [...current, key];
    });
  };

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const handleResetZoom = () => {
    setBrushKey((prev) => prev + 1);
  };

  const handleExportPng = async () => {
    const el = document.getElementById("conversion-chart");
    if (!el) return;

    const canvas = await html2canvas(el);
    const dataUrl = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "conversion-chart.png";
    link.click();
  };

  return (
    <Layout>
      {loading ? (
        <div>Loading data...</div>
      ) : (
        <div style={{ width: "100%", maxWidth: 1200 }}>
          <ChartControls
            period={period}
            onPeriodChange={setPeriod}
            variations={variations}
            selectedVariations={effectiveSelectedVariations}
            onToggleVariation={handleToggleVariation}
            darkMode={darkMode}
            onToggleDarkMode={handleToggleDarkMode}
            lineStyle={lineStyle}
            onLineStyleChange={setLineStyle}
            onResetZoom={handleResetZoom}
            onExportPng={handleExportPng}
          />
          <ConversionChart
            data={filteredData}
            variations={variations}
            selectedVariations={effectiveSelectedVariations}
            yDomain={yDomain}
            darkMode={darkMode}
            lineStyle={lineStyle}
            brushKey={brushKey}
          />
        </div>
      )}
    </Layout>
  );
};

export default App;
