"use client";

import { useMemo, useState } from "react";
import { categoryColor, categoryLabel } from "@/lib/categories";
import { formatCurrency } from "@/lib/format";
import type { CategoryId, Expense } from "@/lib/types";

interface CategoryTotal {
  category: CategoryId;
  totalCents: number;
}

export function CategoryChart({ expenses }: { expenses: Expense[] }) {
  const [hovered, setHovered] = useState<CategoryId | null>(null);

  const totals = useMemo<CategoryTotal[]>(() => {
    const map = new Map<CategoryId, number>();
    for (const e of expenses) {
      map.set(e.category, (map.get(e.category) ?? 0) + e.amountCents);
    }
    return [...map.entries()]
      .map(([category, totalCents]) => ({ category, totalCents }))
      .sort((a, b) => b.totalCents - a.totalCents);
  }, [expenses]);

  const grandTotal = totals.reduce((sum, t) => sum + t.totalCents, 0);
  const maxTotal = totals[0]?.totalCents ?? 1;

  if (totals.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm text-slate-400">
        Agrega gastos para ver el desglose por categoría.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <p className="mb-4 text-xs font-medium uppercase tracking-wide text-slate-400">Por categoría</p>
      <div className="space-y-3">
        {totals.map((t) => {
          const pct = grandTotal > 0 ? (t.totalCents / grandTotal) * 100 : 0;
          const widthPct = (t.totalCents / maxTotal) * 100;
          const isHovered = hovered === t.category;

          return (
            <div
              key={t.category}
              className="relative"
              onMouseEnter={() => setHovered(t.category)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">{categoryLabel(t.category)}</span>
                <span className="font-mono text-slate-500">
                  {formatCurrency(t.totalCents)} · {pct.toFixed(0)}%
                </span>
              </div>
              <div className="h-4 rounded-sm bg-slate-100">
                <div
                  className="h-4 rounded-r-[4px] transition-[width] duration-200"
                  style={{
                    width: `${widthPct}%`,
                    backgroundColor: categoryColor(t.category),
                    opacity: isHovered || hovered === null ? 1 : 0.45,
                  }}
                />
              </div>
              {isHovered && (
                <div className="pointer-events-none absolute -top-8 left-0 rounded-md bg-slate-900 px-2 py-1 text-xs text-white shadow-lg">
                  {categoryLabel(t.category)}: {formatCurrency(t.totalCents)} ({pct.toFixed(1)}%)
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
