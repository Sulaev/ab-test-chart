import { useEffect, useMemo, useState } from "react";
import type { ChartPoint, Period, RawPoint, VariationState } from "../types";

function getWeekKey(date: Date): string {
  const tmp = new Date(date.getTime());
  tmp.setHours(0, 0, 0, 0);
  const firstDay = new Date(tmp.getFullYear(), 0, 1);
  const diff = tmp.getTime() - firstDay.getTime();
  const day = 1000 * 60 * 60 * 24;
  const week = Math.floor(diff / (7 * day));
  return `${tmp.getFullYear()}-W${week + 1}`;
}

type Bucket = {
  date: Date;
  label: string;
  stats: Record<string, { visits: number; conversions: number }>;
};

export function useChartData(period: Period) {
  const [raw, setRaw] = useState<RawPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const url = `${import.meta.env.BASE_URL}data.json`;
        const res = await fetch(url);

        if (!res.ok) {
          throw new Error(
            `Failed to load data.json: ${res.status} ${res.statusText}`
          );
        }

        const data: RawPoint[] = await res.json();
        setRaw(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);
  const { chartData, variations } = useMemo(() => {
    if (!raw.length) {
      return {
        chartData: [] as ChartPoint[],
        variations: [] as VariationState[],
      };
    }

    const variationSet = new Set<string>();
    raw.forEach((p) => variationSet.add(p.variation));

    const variations: VariationState[] = Array.from(variationSet).map((v) => ({
      key: v,
      label: `Variation ${v}`,
    }));

    const buckets = new Map<string, Bucket>();

    raw.forEach((p) => {
      const date = new Date(p.date);
      const key = period === "day" ? p.date : getWeekKey(date);

      if (!buckets.has(key)) {
        buckets.set(key, {
          date,
          label: period === "day" ? p.date : key,
          stats: {},
        });
      }

      const bucket = buckets.get(key)!;
      const existing = bucket.stats[p.variation] || {
        visits: 0,
        conversions: 0,
      };

      bucket.stats[p.variation] = {
        visits: existing.visits + p.visits,
        conversions: existing.conversions + p.conversions,
      };
    });

    const chartData: ChartPoint[] = Array.from(buckets.values())
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .map((bucket) => {
        const point: ChartPoint = {
          date: bucket.date,
          label: bucket.label,
        };

        variationSet.forEach((variation) => {
          const stats = bucket.stats[variation];
          if (stats && stats.visits > 0) {
            point[variation] = (stats.conversions / stats.visits) * 100;
          } else {
            point[variation] = null as unknown as number;
          }
        });

        return point;
      });

    return { chartData, variations };
  }, [raw, period]);

  return { loading, chartData, variations };
}
